import { Card } from "antd";

const ActionCard = ({ title, description, actions, children }) => {
  return (
    <Card
      title={
        <div className="flex justify-between items-center py-[14px] px-[0px]">
          <div>
            {title ? <div className="text-base font-bold">{title}</div> : null}
            {description ? (
              <div className="text-sm font-normal">{description}</div>
            ) : null}
          </div>
          <div className="flex gap-[8px]">{actions}</div>
        </div>
      }
      bordered={false}
    >
      {children}
    </Card>
  );
};

export default ActionCard;
