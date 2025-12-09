import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import driveImg from '../../assets/images/driveImg.png';
import sfImg from '../../assets/images/sfImg.png';
import { useSetRecoilState } from 'recoil';
import { agentValAtom } from '../../store';

const AgentCard = ({ values }) => {
    const navigate = useNavigate();
    const setAgentVal = useSetRecoilState(agentValAtom);
    const pathname = useLocation();

    const handleClick = () => {
        if(pathname?.pathname !== '/agentsUIdemoIDfh54s5gdfhg5v5srtsf4hfssdf5'){
            setAgentVal({
                name: values?.name,
                des: values?.des,
                href: values?.href,
                initialNodes: values?.initialNodes,
                initialEdges: values?.initialEdges,
                genOutput: values?.genOutput,
                works: values?.works,
                nodes: values?.nodes,
                process: values?.process,
                tools: values?.tools,
                output: values?.output,
                route: values?.route
            });
            navigate(values?.route ? `/templates/${values?.route}` : `/templates/enable/${values?.name.toLowerCase().replace(/\s+/g, '_')}`);
        } else{
            localStorage.setItem("agentVal", JSON.stringify({
                name: values?.name,
                des: values?.des,
                href: values?.href,
                initialNodes: values?.initialNodes,
                initialEdges: values?.initialEdges,
                genOutput: values?.genOutput,
                works: values?.works,
                nodes: values?.nodes,
                process: values?.process,
                tools: values?.tools,
                output: values?.output,
                route: values?.route
            }))
            setAgentVal({
                name: values?.name,
                des: values?.des,
                href: values?.href,
                initialNodes: values?.initialNodes,
                initialEdges: values?.initialEdges,
                genOutput: values?.genOutput,
                works: values?.works,
                nodes: values?.nodes,
                process: values?.process,
                tools: values?.tools,
                output: values?.output,
                route: values?.route
            });
            navigate(values?.route ? `/templatesUIdemoIDfh54s5gdfhg5v5srtsf4hfssdf5/${values?.route}` : `/templatesUIdemoIDfh54s5gdfhg5v5srtsf4hfssdf5/enable/${values?.name.toLowerCase().replace(/\s+/g, '_')}`);   
        }
    };

    return (
        <div 
            className="flex flex-col gap-4 justify-center border rounded-md px-6 py-4 shadow-md cursor-pointer"
            onClick={handleClick}
        >
            <div className="flex justify-between items-center">
                <p className="text-base md:text-lg lg:text-xl text-[15px] mr-2 w-1/2">{values?.name}</p>
                <div className="flex justify-center items-center gap-2">
                    <img src={sfImg} alt="sfImg" className="border rounded-md px-1.5 py-3 bg-cover" />
                    <img src={driveImg} alt="driveImg" className="border rounded-md px-1 py-1.5 bg-cover" />
                    <p className="body_Regular text-character border p-2.5 rounded-md bg-light-primary">+2</p>
                </div>
            </div>
            <div className="text-secondary w-3/3 text-[13px] md:text-base lg:text-xl">
                {values?.des}
            </div>
            <p className="text-primary border-t border-secondary w-full pt-4 text-[11px] md:text-base lg:text-lg">
                Output: {values?.output || 'CRM or Warehouse'}
            </p>
        </div>
    );
};

export default AgentCard;
