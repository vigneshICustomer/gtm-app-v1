import { useRef, useCallback } from 'react';
import _ from 'lodash';
import { tableConfig, generateJoinClause, hasTableConfig } from '../components/SegmentComponents/EventFilter/eventTableConfig';

export const useQueryBuilder = () => {
  const qryBldrObj = useRef(null);

  const generateEventFilterSQL = (eventRules) => {
    if (!eventRules || eventRules.length === 0) return '';

    // Group rules by event type
    const eventGroups = eventRules.reduce((acc, rule) => {
      if (rule.isEventProperty) {
        const eventType = rule.eventType || 'default';
        if (!acc[eventType]) {
          acc[eventType] = {
            category: rule.eventCategory,
            name: rule.event,
            conditions: {}
          };
        }
        acc[eventType].conditions[rule.field] = rule.value;
      }
      return acc;
    }, {});

    // Generate JOIN clauses for each event group
    return Object.values(eventGroups)
      .map(group => {
        if (hasTableConfig(group.category, group.name)) {
          return generateJoinClause(group.category, group.name, group.conditions);
        }
        return '';
      })
      .filter(Boolean)
      .join('\n');
  };

  const handleRuleChange = useCallback((args) => {
    if (!qryBldrObj.current) return;

    const { condition, rules } = qryBldrObj.current.getRules();
    const filteredRulesData = rules.filter(({ field, operator, value }) => 
      !_.isEmpty(field) && !_.isEmpty(operator) && !_.isEmpty(value)
    );

    // Separate event rules from regular rules
    const eventRules = filteredRulesData.filter(rule => rule.isEventProperty);
    const regularRules = filteredRulesData.filter(rule => !rule.isEventProperty);

    // Get base SQL from regular rules
    const baseSql = qryBldrObj.current.getSqlFromRules({ 
      condition, 
      rules: regularRules 
    }, false);

    // Generate event filter joins
    const eventJoins = generateEventFilterSQL(eventRules);

    // Combine base SQL with event joins
    const finalSql = baseSql.replace(
      /FROM\s+([^\s]+)/i,
      `FROM ${tableConfig.baseTable.name} AS base_query ${eventJoins}`
    );

    if (args && (args.type === 'value' || args.type === 'operator' || args.type === 'field' || args.type === 'condition')) {
      console.log(`${args.type} changed:`, {
        rule: args.rule,
        newValue: args.value
      });
      // Here you would call your debouncedGetSegmentFilterCount function
      // debouncedGetSegmentFilterCount(finalSql, filteredRulesData);
    }

    return { sqlFromRules: finalSql, filteredRulesData };
  }, []);

  const handleSalesforceClick = useCallback((rowData) => {
    if (!qryBldrObj.current) return;

    qryBldrObj.current.addRules(
      [
        {
          label: rowData.label,
          field: rowData.field,
          type: rowData.type,
          operator: 'equal',
          value: '',
        },
      ],
      'group0'
    );
  }, []);

  const handleClick = useCallback((rowData) => {
    if (!qryBldrObj.current) return;

    qryBldrObj.current.addRules(
      [
        {
          label: rowData.label,
          field: rowData.field,
          type: rowData.type,
          operator: 'equal',
          value: '',
        },
      ],
      'group0'
    );
  }, []);

  const handleRelationshipFilterEntry = useCallback((rowData) => {
    if (!qryBldrObj.current) return;

    qryBldrObj.current.addRules(
      [
        {
          label: rowData.label,
          field: rowData.field,
          type: rowData.type,
          operator: 'equal',
          value: '',
        },
      ],
      'group0'
    );
  }, []);

  return {
    qryBldrObj,
    handleClick,
    handleRuleChange,
    handleSalesforceClick,
    handleRelationshipFilterEntry,
  };
};
