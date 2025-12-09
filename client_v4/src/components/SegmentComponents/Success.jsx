import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { LoadingOutlined, CheckCircleOutlined } from '@ant-design/icons';
import AgentCustomBtn from "../AgentCustomBtn/AgentCustomBtn";

const Success = ({ setModalOpen }) => {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate()

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="mt-2 flex flex-col items-center justify-center">
      <div className="flex justify-center mb-4">
        {loading ? (
          <LoadingOutlined style={{ fontSize: '150px', color: '#73D297', animation: 'spin 1s infinite linear' }} />
        ) : (
          <CheckCircleOutlined style={{ fontSize: '150px', color: '#73D297', animation: 'fadeIn 1s forwards' }} />
        )}
      </div>
      <div className="mb-8 text-xl text-[#2966BC] flex flex-col gap-2 text-center" style={{fontWeight: 600}}>
        <p>Sync Started</p>
        <p>Your data is now syncing in the background. Feel free to explore other features while the process completes</p>
      </div>
      <AgentCustomBtn otherClasses={"rounded hover:bg-blue-700"} onClick={() => {setModalOpen(false); navigate("/audiences")}}>
        Done
      </AgentCustomBtn>
      <style jsx>{`
        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        @keyframes fadeIn {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default Success;