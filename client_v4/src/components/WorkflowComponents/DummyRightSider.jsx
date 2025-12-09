import { useRecoilValue, useSetRecoilState } from "recoil";
import { progCollapsibleAtom } from "../../store/index.js";
import { Collapse, Spin } from "antd";
import ReactMarkdown from "react-markdown";
import { useState, useEffect, useRef } from "react";
import "./WorkflowRightSider.css";
import { championFocusNodeIdAtom } from "../../store/atoms/ChampionTrackingAtoms.js";
import remarkGfm from 'remark-gfm';

const DummyRightSider = ({
  siderWidth,
  nodesList,
  isCollapsed,
}) => {
  const [currentIndex, setCurrentIndex] = useState(1); // Start from the klaviyoPull node
  const [activeNodes, setActiveNodes] = useState([]);

  const markdown = `- **Security Packages**:  
  - **Experiment Groups Created**: 2 (Email Path and Ad Path)  
    - **Email Path**:  
      - Emails Sent: 1,000  
      - Average Open Rate: 40%  
      - Average Click Rate: 15%  
      - Conversions: 60  
    - **Ad Path**:  
      - Ads Served: 1 Million Impressions  
      - Click-Through Rate: 6%  
      - Conversion Rate: 8%  
      - Total Conversions: 4,800  
  
- **Smart Home Products**:  
  - **Experiment Groups Created**: 2 (Email Path and Ad Path)  
    - **Email Path**:  
      - Emails Sent: 1,200  
      - Average Open Rate: 45%  
      - Average Click Rate: 18%  
      - Conversions: 100  
    - **Ad Path**:  
      - Ads Served: 1.5 Million Impressions  
      - Click-Through Rate: 8%  
      - Conversion Rate: 10%  
      - Total Conversions: 12,000  
  
- **Monitoring Services**:  
  - **Experiment Groups Created**: 2 (Email Path and Ad Path)  
    - **Email Path**:  
      - Emails Sent: 800  
      - Average Open Rate: 38%  
      - Average Click Rate: 14%  
      - Conversions: 35  
    - **Ad Path**:  
      - Ads Served: 800,000 Impressions  
      - Click-Through Rate: 7%  
      - Conversion Rate: 9%  
      - Total Conversions: 5,040  
  
- **Environmental Hazard Protection**:  
  - **Experiment Groups Created**: 2 (Email Path and Ad Path)  
    - **Email Path**:  
      - Emails Sent: 700  
      - Average Open Rate: 42%  
      - Average Click Rate: 12%  
      - Conversions: 25  
    - **Ad Path**:  
      - Ads Served: 500,000 Impressions  
      - Click-Through Rate: 5%  
      - Conversion Rate: 7%  
      - Total Conversions: 1,750  
  
- **Summary of All Branches**:  
  | Branch                         | Email Conversions | Ad Conversions | Total Conversions |
  |--------------------------------|-------------------|----------------|-------------------|
  | **Security Packages**          | 60                | 4,800          | 4,860             |
  | **Smart Home Products**        | 100               | 12,000         | 12,100            |
  | **Monitoring Services**        | 35                | 5,040          | 5,075             |
  | **Environmental Hazard Protection** | 25            | 1,750          | 1,775             |`

  const ref = useRef()

  const setFocusNodeId = useSetRecoilState(championFocusNodeIdAtom)

  // Initial node (klaviyoPull) is added immediately
  useEffect(() => {
    setActiveNodes([
      {
        key: "klaviyoPull",
        label: (
          <p style={{ color: "#0EA5E9" }} className="h5_Regular !font-bold tracking-wider">
            AUDIENCE SELECTION  
          </p>
        ),
        children: (
          <p className="w-full overflow-auto px-4 markdown">
            <p>Processing... <Spin /></p>
          </p>
        ),
      },
    ]);
    // After 10 seconds, update the current node's content to show markdown
    setTimeout(() => {
      setActiveNodes((prevActiveNodes) => {
        const updatedNodes = [...prevActiveNodes];
        updatedNodes[updatedNodes.length - 1].children = (
          <p className="w-full overflow-auto px-4 markdown">
            <ReactMarkdown>{nodesList[0]?.markdown}</ReactMarkdown>
          </p>
        );
        return updatedNodes;
      });
    }, 3000); // Wait for 10 seconds before showing markdown

  }, []); // Only run once when the component mounts to add the first node

  const exclusionList = [
    "sendEmail",
    "abTest",
    "wait",
    "trackEmailPerformance",
    "trackAdPerformance"
  ]

  useEffect(() => {
    const intervalId = setInterval(() => {
      if (currentIndex < nodesList.length) {
        setFocusNodeId(nodesList?.[currentIndex]?.id)
        // Add the current node to the activeNodes list with Processing...
        if (!exclusionList?.includes(nodesList?.[currentIndex]?.type)) {
          setActiveNodes((prevActiveNodes) => [
            ...prevActiveNodes,
            {
              key: nodesList[currentIndex]?.id,
              label: (
                <p style={{ color: nodesList[currentIndex]?.borderColor }} className="h5_Regular !font-bold tracking-wider">
                  {nodesList[currentIndex]?.type === "createExperiment" 
                    ? "PRODUCT CATEGORY BRANCHES"
                    : nodesList[currentIndex]?.label?.split(":").map((part, i) => 
                        i === 0 ? (part === "oGraph" ? part : part.toUpperCase()) : `: ${part.toUpperCase()}`
                      ).join("")}
                </p>
              ),
              children: (
                <p className="w-full overflow-auto px-4 markdown">
                  <p>Processing... <Spin /></p> {/* Show Processing initially */}
                </p>
              ),
            },
          ]);
          
          if (nodesList?.[currentIndex]?.type !== "createExperiment") {
            // After 10 seconds, update the current node's content to show markdown
            setTimeout(() => {
              setActiveNodes((prevActiveNodes) => {
                const updatedNodes = [...prevActiveNodes];
                updatedNodes[updatedNodes.length - 1].children = (
                  <p className="w-full overflow-auto px-4 markdown">
                    <ReactMarkdown>{nodesList[currentIndex]?.markdown}</ReactMarkdown>
                  </p>
                );
                return updatedNodes;
              });
            }, 5000); // Wait for 10 seconds before showing markdown
          }
        }

        if (nodesList?.[currentIndex]?.type === "trackAdPerformance") {
          // After 10 seconds, update the current node's content to show markdown
          setTimeout(() => {
            setActiveNodes((prevActiveNodes) => {
              const updatedNodes = [...prevActiveNodes];
              updatedNodes[updatedNodes.length - 1].children = (
                <p className="w-full overflow-auto px-4 markdown">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>{markdown}</ReactMarkdown>
                </p>
              );
              return updatedNodes;
            });
          }, 5000); // Wait for 10 seconds before showing markdown
        }
        setCurrentIndex((prevIndex) => prevIndex + 1); // Move to the next node
      } else {
        setFocusNodeId("whole")
        clearInterval(intervalId); // Stop adding nodes once all nodes are processed
      }
    }, 5000); // Every 10 seconds, add a new node to the list

    return () => clearInterval(intervalId); // Cleanup interval
  }, [currentIndex, nodesList]);

  useEffect(() => {
    let timeout;
    // console.log(ref, "ref----------------")
    if (ref) {
      timeout = setTimeout(() => {
        ref?.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }

    console.log(currentIndex, "currentIndex----------->")

    return () => clearTimeout(timeout);
  }, [currentIndex]);

  return (
    <div
      className={`workflow-right-sider bg-white ${isCollapsed ? "collapsed" : ""}`}
      style={{ width: isCollapsed ? 0 : siderWidth }}
    >
      <div className="sider-content flex gap-4">
        <Collapse
          className="w-full max-h-[38rem] overflow-auto"
          defaultActiveKey={nodesList.map((node) => node.id)} // Ensure only active nodes are expanded
        >
          {activeNodes?.map((node) => (
            <Collapse.Panel key={node.key} header={node.label} ref={ref}>
              {node.children} {/* Display Processing... or markdown */}
            </Collapse.Panel>
          ))}
        </Collapse>
      </div>
    </div>
  );
};

export default DummyRightSider;
