import React, { useState } from 'react'
import { Card, Button, Select, Input, Typography } from 'antd'
import { DeleteOutlined } from '@ant-design/icons'

const { Option } = Select
const { Title } = Typography

const tables = {
  users: ['id', 'name', 'email'],
  orders: ['id', 'user_id', 'total', 'created_at'],
  products: ['id', 'name', 'price'],
}

const operators = ['=', '>', '<', '>=', '<=', 'LIKE', 'IN']

export default function RelationFilter() {
  const [selectedTables, setSelectedTables] = useState([])
  const [filters, setFilters] = useState([])
  const [query, setQuery] = useState('')

  const addTable = (table) => {
    if (!selectedTables.includes(table)) {
      setSelectedTables([...selectedTables, table])
    }
  }

  const removeTable = (table) => {
    setSelectedTables(selectedTables.filter(t => t !== table))
    setFilters(filters.filter(f => f.table !== table))
  }

  const addFilter = () => {
    setFilters([...filters, { table: '', column: '', operator: '', value: '' }])
  }

  const updateFilter = (index, field, value) => {
    const newFilters = [...filters]
    newFilters[index] = { ...newFilters[index], [field]: value }
    setFilters(newFilters)
  }

  const removeFilter = (index) => {
    setFilters(filters.filter((_, i) => i !== index))
  }

  const generateQuery = () => {
    if (selectedTables.length === 0) {
      setQuery('')
      return
    }

    let queryString = `SELECT * FROM ${selectedTables[0]}`

    // Add JOIN clauses
    for (let i = 1; i < selectedTables.length; i++) {
      queryString += ` JOIN ${selectedTables[i]} ON ${selectedTables[0]}.id = ${selectedTables[i]}.${selectedTables[0].slice(0, -1)}_id`
    }

    // Add WHERE clauses
    if (filters.length > 0) {
      queryString += ' WHERE '
      queryString += filters
        .filter(f => f.table && f.column && f.operator && f.value)
        .map(f => `${f.table}.${f.column} ${f.operator} '${f.value}'`)
        .join(' AND ')
    }

    setQuery(queryString)
  }

  return (
    <Card style={{ width: '100%', maxWidth: '700px', margin: 'auto' }}>
      <Title level={3}>SQL Query Builder</Title>
      <div style={{ marginBottom: '16px' }}>
        <label>Add Table:</label>
        <Select
          placeholder="Select a table"
          onChange={addTable}
          style={{ width: '100%' }}
        >
          {Object.keys(tables).map(table => (
            <Option key={table} value={table}>
              {table}
            </Option>
          ))}
        </Select>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {selectedTables.map(table => (
          <Button
            key={table}
            type="default"
            onClick={() => removeTable(table)}
            icon={<DeleteOutlined />}
          >
            {table}
          </Button>
        ))}
      </div>

      <div style={{ marginTop: '16px' }}>
        {filters.map((filter, index) => (
          <div key={index} style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
            <Select
              placeholder="Table"
              value={filter.table}
              onChange={(value) => updateFilter(index, 'table', value)}
              style={{ width: '20%' }}
            >
              {selectedTables.map(table => (
                <Option key={table} value={table}>
                  {table}
                </Option>
              ))}
            </Select>

            <Select
              placeholder="Column"
              value={filter.column}
              onChange={(value) => updateFilter(index, 'column', value)}
              style={{ width: '20%' }}
            >
              {filter.table && tables[filter.table].map(column => (
                <Option key={column} value={column}>
                  {column}
                </Option>
              ))}
            </Select>

            <Select
              placeholder="Operator"
              value={filter.operator}
              onChange={(value) => updateFilter(index, 'operator', value)}
              style={{ width: '20%' }}
            >
              {operators.map(op => (
                <Option key={op} value={op}>
                  {op}
                </Option>
              ))}
            </Select>

            <Input
              placeholder="Value"
              value={filter.value}
              onChange={(e) => updateFilter(index, 'value', e.target.value)}
              style={{ width: '20%' }}
            />

            <Button
              type="primary"
              danger
              icon={<DeleteOutlined />}
              onClick={() => removeFilter(index)}
            />
          </div>
        ))}
      </div>

      <Button type="dashed" onClick={addFilter} style={{ marginTop: '16px' }}>
        Add Filter
      </Button>

      <Button type="primary" onClick={generateQuery} style={{ marginTop: '16px', width: '100%' }}>
        Generate Query
      </Button>

      {query && (
        <pre style={{ padding: '16px', backgroundColor: '#f5f5f5', borderRadius: '4px', marginTop: '16px' }}>
          <code>{query}</code>
        </pre>
      )}
    </Card>
  )
}
