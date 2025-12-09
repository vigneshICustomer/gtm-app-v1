import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Button, Tabs, message, Badge, Modal, Tag, Checkbox, Divider } from 'antd';
import chatgpt from '../../../assets/images/chatgpt.jpg';
import mistral from '../../../assets/images/mistral.png';
import gemini from '../../../assets/images/gemini.png';
import claude from '../../../assets/images/claude.png';
import llama from '../../../assets/images/llama.png';
import deepSeek from '../../../assets/images/deepSeek.webp';
import { CheckCard } from '@ant-design/pro-components';
import { Ribbon, RibbonContainer } from 'react-ribbons';

const CheckboxGroup = Checkbox.Group

const plainOptions = ['Assistant', 'Agents', 'Reports'];

// Define an object that maps card titles to image paths
const imageMap = {
    'ChatGPT 4': chatgpt,
    'Claude 3 Opus': claude,
    'Gemini Pro': gemini,
    'Mistral': mistral,
    'Llama 3': llama,
    'Deep Seek': deepSeek,
};

const cardData = [
    {
        title: 'ChatGPT 4',
        description: 'Standard ChatGPT 4 from OpenAI',
        value: 'openai',
        disabled: false
    },
    {
        title: 'Claude 3 Opus',
        description: 'Standard Claude 3 Opus from Anthropic',
        value: 'claude',
        disabled: true
    },
      {
        title: 'Deep Seek',
        description: 'Advanced AI model with powerful language understanding and generation capabilities',
        value: 'deepseek',
        disabled: true,
      },
    {
        title: 'Gemini Pro',
        description: 'Standard Gemini 1.5 Pro from Google',
        value: 'gemini_pro',
        disabled: true
    },
    {
        title: 'Mistral',
        description: 'Mistral AI product',
        value: 'mistral',
        disabled: true
    },
    {
        title: 'Llama 3',
        description: 'Standard Llama 3 from Meta.',
        value: 'llama',
        disabled: true
    },
];

const LLMOptions = () => {
    const [selectedLLM, setSelectedLLM] = useState("");
    const [open, setOpen] = useState(false);
    const [checkedList, setCheckedList] = useState(["Assistant"]);
    const [currentModel, setCurrentModel] = useState(null);
    const [modelConfigs, setModelConfigs] = useState({});
    const [tempModelConfigs, setTempModelConfigs] = useState({});

    useEffect(() => {
        // Load modelConfigs from localStorage on component mount
        const storedModelConfigs = localStorage.getItem('modelConfigs');
        if (storedModelConfigs) {
            const parsedConfigs = JSON.parse(storedModelConfigs);
            setModelConfigs(parsedConfigs);
            setTempModelConfigs(parsedConfigs);
            
            // Set the selected LLM based on the Assistant's configuration
            const assistantModel = parsedConfigs['Assistant'];
            if (assistantModel) {
                setSelectedLLM(assistantModel);
                setCurrentModel(assistantModel);
            } else {
                // If no model is set for Assistant, default to 'openai'
                setSelectedLLM('openai');
                setCurrentModel('openai');
                const defaultConfig = { ...parsedConfigs, 'Assistant': 'openai' };
                setModelConfigs(defaultConfig);
                setTempModelConfigs(defaultConfig);
                localStorage.setItem('modelConfigs', JSON.stringify(defaultConfig));
            }
        } else {
            // If no configurations exist, set default to 'openai'
            const defaultConfig = { 'Assistant': 'openai' };
            setSelectedLLM('openai');
            setCurrentModel('openai');
            setModelConfigs(defaultConfig);
            setTempModelConfigs(defaultConfig);
            localStorage.setItem('modelConfigs', JSON.stringify(defaultConfig));
        }
    }, []);

    const handleChange = (value) => {
        setSelectedLLM(value);
        setCurrentModel(value);
        setTempModelConfigs(prevConfigs => ({ ...prevConfigs, 'Assistant': value }));
        setCheckedList(["Assistant"]);
        setOpen(true);
    };

    const handleOk = () => {
        if (checkedList.length > 0) {
            const updatedModelConfigs = { ...tempModelConfigs };
            
            // Remove current model from all resources
            Object.keys(updatedModelConfigs).forEach(resource => {
                if (updatedModelConfigs[resource] === currentModel) {
                    delete updatedModelConfigs[resource];
                }
            });
            
            // Add current model to selected resources
            checkedList.forEach(resource => {
                updatedModelConfigs[resource] = currentModel;
            });

            setModelConfigs(updatedModelConfigs);
            localStorage.setItem('modelConfigs', JSON.stringify(updatedModelConfigs));
            message.success(`Configuration saved for ${currentModel}`);
        } else {
            message.warning("No resources selected. Configuration not saved.");
        }
        setOpen(false);
    };
    
    const handleCancel = () => {
        setTempModelConfigs(modelConfigs);
        setSelectedLLM(modelConfigs['Assistant']);
        setCheckedList(["Assistant"]);
        setOpen(false);
    };

    const onChange = (list) => {
        setCheckedList(["Assistant", ...list.filter(item => item !== "Assistant")]);
    };

    return (
        <>
        <Modal
            title="Model Configurations"
            open={open}
            onOk={handleOk}
            onCancel={handleCancel}
            footer={[
                <Button key="back" onClick={handleCancel}>
                  Return
                </Button>,
                <Button key="submit" type="primary" onClick={handleOk}>
                  Save Changes
                </Button>
              ]}
        >
            <Divider />
            <h1 className='text-[16px] font-bold'>Resources Alloted</h1>
            
            <div className='mt-3'>
                <CheckboxGroup disabled options={plainOptions} value={checkedList} onChange={onChange} />
            </div>
            <div className='mt-3 p-2 border-2 border-red-300 bg-red-200'>
                <p className='text-[13px]'>Please note, after making updates, it may take a few seconds for the assistant chat to reflect the changes during the first query.</p>
            </div>
        </Modal>
        <CheckCard.Group
            onChange={handleChange}
            value={selectedLLM}
            className='flex flex-wrap gap-4'
        >
            {cardData.map((card, index) => (
                <CheckCard
                    key={index}
                    checked={selectedLLM === card.value}
                    className='bg-[#f3f3f3] w-[430px]'
                    avatar={imageMap[card.title]}
                    title={card.title}
                    disabled={card.disabled}
                    value={card.value}
                    description={
                        <>
                            {card.description}
                            {modelConfigs['Assistant'] === card.value && (
                                <div className="mt-2">
                                    <strong>Allocated Resources:</strong> Assistant
                                </div>
                            )}
                        </>
                    }
                    bordered={false}
                    hoverable
                />
            ))}
        </CheckCard.Group>
        </>
    )
}

const LLM = () => (
    <Row className='mt-4' gutter={[16, 16]}>
        <div className='flex justify-between items-center gap-6 w-[95%]'>
            <div className='text-[16px] font-[600] m-4'>Select LLM Model</div>
            <Button type='primary' disabled>+ Add LLM</Button>
        </div>
        <LLMOptions/>
    </Row>
);

export default LLM;
