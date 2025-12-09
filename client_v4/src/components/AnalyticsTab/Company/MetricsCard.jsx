import { Card } from "antd";
import { ArrowDownOutlined, ArrowUpOutlined } from "@ant-design/icons"

const MetricCard = ({ title, value, change, trend }) => {
  return (
    <Card className="px-6 shadow-lg">
      <h3 className="text-md font-semibold mb-2 flex justify-start items-center min-h-16">{title}</h3>
      <div className="text-2xl font-bold mb-2">{value}</div>
      <div
        className={`flex items-center ${
          trend === "up" ? "text-green-500" : "text-red-500"
        }`}
      >
        {trend === "up" ? (
          <ArrowUpOutlined className="w-4 h-4 mr-1" />
        ) : (
          <ArrowDownOutlined className="w-4 h-4 mr-1" />
        )}
        <span>{change}%</span>
      </div>
      <div className="text-sm text-muted-foreground mt-1">
        {trend === "up" ? "Increased" : "Decreased"} over 2023
      </div>
    </Card>
  );
};

export default MetricCard;
