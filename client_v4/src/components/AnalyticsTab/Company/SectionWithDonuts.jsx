import { Card } from "antd";
import DonutChart from "./DonutChart";

const SectionWithDonuts = ({ title, trafficData, revenueData }) => {
  return (
    <Card className="shadow-lg">
      <h2 className="text-lg font-semibold mb-4">{title}</h2>
      <div className="grid grid-cols-2 gap-4">
        <DonutChart data={trafficData} centeredText="% Traffic" />
        <DonutChart data={revenueData} centeredText="% Revenue" />
      </div>
    </Card>
  );
};

export default SectionWithDonuts;
