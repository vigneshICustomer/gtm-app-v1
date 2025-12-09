import { Select, Table } from "antd";
import React from "react";
import "./CombinedTable.css";
import { ArrowDownOutlined, ArrowUpOutlined } from "@ant-design/icons";

const { Option } = Select;

const CombinedTable = () => {
  const columns = [
    {
      title: (
        <div className="flex items-center justify-center mt-12 text-xl font-normal">
          Channel
        </div>
      ),
      dataIndex: "channel",
      key: "channel",
      align: "center",
      rowSpan: 3, // Spanning multiple rows
      render: (value, _, index) => (
        <div className="flex items-center justify-start h-full text-primary font-[500]">
            <span className="text-character mr-2">{index+1}.</span> {value}
        </div>
      ),
    },
    {
      title: (
        <div className="flex items-center justify-center h-full">
          <Select defaultValue="Conversions & Value" className="w-60">
            <Option value="Conversions & CPA">Conversions & CPA</Option>
            <Option value="Conversion Value & ROAS">
              Conversion Value & ROAS
            </Option>
            <Option value="Conversions & Value">Conversions & Value</Option>
          </Select>
        </div>
      ),
      children: [
        {
          title: (
            <div className="flex items-center justify-around h-full">
              <span>Last Non-Direct Click</span>
              <span>Direct Click</span>
            </div>
          ),
          children: [
            {
              title: (
                <div className="flex items-center justify-center h-full">
                  Conversions
                </div>
              ),
              dataIndex: "x1",
              key: "x1",
              align: "end",
              render: (value) => (
                <p className="font-bold">{value}</p>
              )
            },
            {
              title: (
                <div className="flex items-center justify-center h-full">
                  Conversion Value
                </div>
              ),
              dataIndex: "x2",
              key: "x2",
              align: "end",
              render: (value) => (
                `US$${value}`
              )
            },
            {
              title: (
                <div className="flex items-center justify-center h-full">
                  Conversions
                </div>
              ),
              dataIndex: "y1",
              key: "y1",
              align: "end",
              render: (value) => (
                <p className="font-bold">{value}</p>
              )
            },
            {
              title: (
                <div className="flex items-center justify-center h-full">
                  Conversion Value
                </div>
              ),
              dataIndex: "y2",
              key: "y2",
              align: "end",
              render: (value) => (
                `US$${value}`
              )
            },
          ],
        },
      ],
    },
    {
      title: (
        <div className="flex items-center justify-center text-center h-full">
          <Select
            defaultValue="% change in Conversions"
            className="w-40"
            dropdownStyle={{ width: "fit-content" }}
          >
            <Option value="% change in Conversions">
              % change in Conversions
            </Option>
            <Option value="% change in Conversion Value">
              % change in Conversion Value
            </Option>
          </Select>
        </div>
      ),
      children: [
        {
          title: (
            <div className="flex items-center justify-center h-full mt-6 text-lg font-normal">
              Conversion Rates
            </div>
          ),
          dataIndex: "test",
          key: "test",
          align: "end",
          rowSpan: 2,
          render: (value) => (
            <div className="flex justify-end items-center gap-2">
              <p>{`${value}%`}</p>
              {value > 0 ? (
                <ArrowUpOutlined
                  style={{ color: "green", fontWeight: "bold" }}
                  className="mb-0.5"
                />
              ) : (
                <ArrowDownOutlined
                  style={{ color: "red" }}
                  className="mb-0.5"
                />
              )}
            </div>
          ),
        },
      ],
    },
  ];

  const data = [
    {
      key: "1",
      channel: "(direct) / (none)",
      x1: "7,036.00",
      x2: "1,040,234.73",
      y1: "7,111.00",
      y2: "1,498,839.84",
      test: 26.32,
    },
    {
      key: "2",
      channel: "mail.googleplex.com / referral",
      x1: "5,031.00",
      x2: "840,702.73",
      y1: "4,018.00",
      y2: "650,035.87",
      test: -20.14,
    },
    {
        key: "3",
        channel: "google / organic",
        x1: "3,328.00",
        x2: "418,276.40",
        y1: "3,106.00",
        y2: "350,569.41",
        test: 6.67,
      },
      {
        key: "4",
        channel: "gdeals.googleplex.com / referral",
        x1: "2,545.00",
        x2: "625,482.59",
        y1: "1,972.00",
        y2: "486,264.45",
        test: -22.51,
      },
  ];
  return (
    <div className="w-full p-4 mt-4" style={{ border: "2px solid black" }}>
      <Table
        columns={columns}
        dataSource={data}
        bordered
        pagination={false}
        rowClassName={(record, index) =>
          index % 2 !== 0 ? "bg-gray-100" : "bg-white"
        }
        className="combined-custom-table"
      />
    </div>
  );
};

export default CombinedTable;
