import { ClockCircleOutlined, FileTextOutlined } from "@ant-design/icons";
import { Card } from "antd";
import homePageBounce from "../../../assets/images/homePageBounce.png";
import undoImg from "../../../assets/images/undoImg.png";

const EngagementSection = () => {
  return (
    <Card className="shadow-lg">
      <h2 className="text-lg font-semibold mb-4">Engagement</h2>
      <div className="grid grid-rows-2 grid-flow-col gap-6 mt-20">
        <div className="flex items-center gap-4 px-1">
          <ClockCircleOutlined className="text-2xl text-muted-foreground" />
          <div>
            <div className="text-2xl font-semibold">4:06</div>
            <div className="text-sm text-muted-foreground">Time on Site</div>
            <div className="text-sm text-red-500">-2.1%</div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <img src={homePageBounce} alt="homePageBounce" className="w-8" />
          <div>
            <div className="text-2xl font-semibold">24%</div>
            <div className="text-sm text-muted-foreground">
              Home Page Bounce Rate
            </div>
            {/* <div className="text-sm text-red-500">↑</div> */}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <FileTextOutlined className="text-2xl text-muted-foreground" />
          <div>
            <div className="text-2xl font-semibold">7.1</div>
            <div className="text-sm text-muted-foreground">Pages/Visit</div>
            <div className="text-sm text-green-500">+2.2%</div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <img src={undoImg} alt="undoImg" className="w-8" />
          <div>
            <div className="text-2xl font-semibold">36%</div>
            <div className="text-sm text-muted-foreground">Bounce Rate</div>
            {/* <div className="text-sm text-red-500">↑</div> */}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default EngagementSection;
