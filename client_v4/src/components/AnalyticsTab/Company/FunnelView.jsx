import React, { useState } from "react";
import { Card } from "antd";
import AnalyticsNavbar from "./AnalyticsNavbar";

const FunnelView = () => {
  const initialFunnelData = [
    {
      stage: "Unique Visitors",
      count: 32102,
      dropoff: "Click & Bounced",
      dropoffCount: 12361,
      dropoffPercentage: "38.5%",
      barHeight: "100%",
      visible: false
    },
    {
      stage: "View Product",
      count: 19741,
      dropoff: "View & Bounce",
      dropoffCount: 15535,
      dropoffPercentage: "78.7%",
      conversionRate: "61.5%",
      barHeight: "60%",
      visible: false
    },
    {
      stage: "Add to Cart",
      count: 4206,
      dropoff: "Abandoned Cart",
      dropoffCount: 2059,
      dropoffPercentage: "48.9%",
      conversionRate: "13.1%",
      barHeight: "15%",
      visible: false
    },
    {
      stage: "Start Checkout",
      count: 2147,
      dropoff: "Abandoned Checkout",
      dropoffCount: 605,
      dropoffPercentage: "28.1%",
      conversionRate: "6.7%",
      barHeight: "8%",
      visible: false
    },
    {
      stage: "Complete Purchase",
      count: 1542,
      conversionRate: "4.8%",
      barHeight: "5%",
      visible: false
    },
  ];

  const [funnelData, setFunnelData] = useState(initialFunnelData)

  const handleMouseEnter = (index) => {
    setFunnelData(prevFunnelData => {
      const updatedFunnelData = [...prevFunnelData]
      updatedFunnelData[index]["visible"] = true
      return updatedFunnelData
    })
  }

  const handleMouseLeave = (index) => {
    setFunnelData(prevFunnelData => {
      const updatedFunnelData = [...prevFunnelData]
      updatedFunnelData[index]["visible"] = false
      return updatedFunnelData
    })
  }

  return (
    <Card className="shadow-lg">
      <div className="px-6 py-4">
        <h2 className="text-2xl font-semibold text-gray-900">Funnel View</h2>
        <AnalyticsNavbar type="channel" />
        <div className="border border-gray-200 rounded">
          <div className="grid grid-cols-5">
            {funnelData.map((item, index) => (
              <div key={index} className="flex flex-col items-center border-r last:border-r-0 p-4">
                {/* Header Box */}
                <div className="w-full mb-3">
                  <div className="border border-gray-300 rounded p-2 text-center bg-white">
                    {item.stage}
                  </div>
                  <div className="text-center font-bold mt-1">
                    {item.count.toLocaleString()}
                  </div>
                </div>

                {/* Bar Section */}
                <div className="w-full h-40 flex justify-center relative mb-4" onMouseEnter={() => handleMouseEnter(index)} onMouseLeave={() => handleMouseLeave(index)}>
                  <div className="relative" style={{ width: "40px" }}>
                    <div
                      className={`bg-primary absolute bottom-0 ${item?.visible && "opacity-50"}`}
                      style={{
                        height: item.barHeight,
                        width: "100%",
                      }}
                    />
                    <div className={`absolute ml-12 bg-black rounded-md text-white text-xs p-1 ${item?.visible ? "opacity-50" : "opacity-0"}`}>
                      {item?.count?.toLocaleString()}
                    </div>
                    {item?.conversionRate && (
                      <div className="absolute -right-16 top-1/2 transform -translate-y-1/2">
                        <div
                          className="bg-gray-200 text-gray-600 pl-1 py-0.5 text-xs relative flex items-center pr-4"
                          style={{
                            clipPath:
                              "polygon(0% 0%, calc(100% - 10px) 0%, 100% 50%, calc(100% - 10px) 100%, 0% 100%)",
                          }}
                        >
                          {item?.conversionRate}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Arrow and Bottom Box */}
                {index < funnelData.length - 1 && (
                  <>
                    <div className="text-blue-600 text-2xl mb-2">↓</div>
                    <div className="w-full">
                      <div className="border border-gray-300 rounded p-2 text-center bg-white">
                        {item.dropoff}
                      </div>
                      <div className="text-center mt-1">
                        <span className="font-semibold">
                          {item.dropoffCount.toLocaleString()}
                        </span>
                        <span className="text-red-500 text-xs ml-1">
                          {item.dropoffPercentage}
                        </span>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default FunnelView;
