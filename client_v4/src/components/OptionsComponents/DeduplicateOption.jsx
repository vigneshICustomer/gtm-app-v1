import {
	Divider,
	Table,
	message,
	Spin,
	Tooltip,
	Button,
	Row,
	Col,
	Layout,
	Input,
} from 'antd';
import { useState, useCallback, useMemo, useEffect, useId } from 'react';
import axios from 'axios';
import {
	CopyOutlined,
	ArrowLeftOutlined,
	ReloadOutlined,
  InfoCircleFilled
} from '@ant-design/icons';
import { useRecoilState, useRecoilValue, useSetRecoilState } from 'recoil';
import {
  formulaFinalResults,
	formulaFormulaAtom,
	formulaFormulaFormDirty,
	formulaPromptAtom,
	formulaShowResultsAtom,
} from '../../store/atoms/FormulaAtoms';
import { updateDataforSpreadsheet } from '../../services/InsightsServices';

export default function DeduplicateOption({ modalVisible, data, query_id, setReloadChatTable, handleCloseModal }) {
	const [prompt, setPrompt] = useState('');
	const [generatedFormula, setGeneratedFormula] =
		useRecoilState(formulaFormulaAtom);
  const [formulaResults, setFormulaResults] = useRecoilState(formulaFinalResults)
	const [sampleRecords, setSampleRecords] = useState([]);
	const [loading, setLoading] = useState(false);
	const [showResults, setShowResults] = useState(false);
	const [suggestionsLoading, setSuggestionsLoading] = useState(false);
	const [isDirty, setIsDirty] = useRecoilState(formulaFormulaFormDirty);
  const [applying, setApplying] = useState(false)
	console.log('loading', { loading, prompt });

	const columns = useMemo(() => {
		if (data && data.length > 0) {
			return Object.keys(data[0]).map(key => ({ label: key, value: key }));
		}
		return [];
	}, [data]);

	{
		console.log('dirty', { isDirty });
	}

	console.log('first', { showResults });

	const generateFormula = useCallback(async formulaDescription => {
		setLoading(true);
		try {
			const config = {
				method: 'POST',
				url: 'https://api.icustomer.ai/v1/formula/generate-apply-formula',
				data: {
					prompt: formulaDescription,
					schema_name: 'insighttables',
					table_name: `new_table_${query_id.replaceAll('-', '_')}`,
					records: data,
					formula: '',
				},
				headers: {
					accept: 'application/json',
					'api-key': 'y7RbL2xZ9uVgH3aFpK5qW8iU0sX1oJ6',
					'Content-Type': 'application/json',
				},
			};
      console.log(config.data, "++++++++++++++++++++++++++++");
      
			const response = await axios.request(config);
			// const response = mockData64();
			// const response = mockSuggestions;
			console.log({ response });
			if (response.data.status) {
				// message.success('Formula generated successfully!');
				setGeneratedFormula(response.data.formula);
				setSampleRecords(response.data.records.slice(0, 10));
        setFormulaResults(response?.data?.records)
        console.log(formulaResults)
				setShowResults(true);
			} else {
        message.error('We might not able to serve this, Try different prompt')
      }
		} catch (error) {
			console.error('Error generating formula:', error);
			message.error('Failed to generate formula. Please try again.');
		} finally {
			setLoading(false);
		}
	}, []);

	const ApplyFormula = useCallback(async formulaDescription => {
		if (!formulaDescription.trim()) {
			message.warning('Please enter a formula.');
			return;
		}
		setLoading(true);
		try {
			const config = {
				method: 'POST',
				url: 'https://api.icustomer.ai/v1/formula/generate-apply-formula',
				data: {
					prompt: '',
					schema_name: 'insighttables',
					table_name: `new_table_${query_id.replaceAll('-', '_')}`,
					records: data,
					formula: formulaDescription,
				},
				headers: {
					accept: 'application/json',
					'api-key': 'y7RbL2xZ9uVgH3aFpK5qW8iU0sX1oJ6',
					'Content-Type': 'application/json',
				},
			};
      console.log(config.data, "------------------")
			const response = await axios.request(config);
			// const response = mockData64();
			// const response = mockSuggestions;
			console.log({ response });
			if (response.data.status) {
				// message.success('Formula generated successfully!');
				setGeneratedFormula(response.data.formula);
				setSampleRecords(response.data.records.slice(0, 10));
				setShowResults(true);
			}
		} catch (error) {
			console.error('Error generating formula:', error);
			message.error('Failed to generate formula. Please try again.');
		} finally {
			setLoading(false);
		}
	}, []);

	const handleFormulaGeneration = useCallback(() => {
		if (!prompt.trim()) {
			message.warning('Please enter a formula description.');
			return;
		}
		generateFormula(prompt);
	}, [prompt, generateFormula]);

	const handleColumnInsertion = useCallback(
		(e, setter) => {
			if (e.key === '/') {
				e.preventDefault();
				// Show a dropdown of available columns
				const column = prompt(
					'Select a column:',
					columns.map(c => c.label).join(', ')
				);
				if (column) {
					setter(prev => prev + `{{${column}}}`);
				}
			}
		},
		[columns]
	);

	// const handleCustomFormulaApply = useCallback(() => {
	// 	if (!customFormula.trim()) {
	// 		message.warning('Please enter a custom formula.');
	// 		return;
	// 	}
	// 	generateFormula(customFormula);
	// }, [customFormula, generateFormula]);
	const handleCustomFormulaApply = useCallback(() => {
		if (!generatedFormula.trim()) {
			message.warning('Please enter a custom formula.');
			return;
		}
		ApplyFormula(generatedFormula);
	}, [generatedFormula, ApplyFormula]);

	const handleCopyFormula = useCallback(() => {
		navigator.clipboard.writeText(generatedFormula);
		message.success('Formula copied to clipboard!');
	}, [generatedFormula]);

	const handleBack = useCallback(() => {
		setShowResults(false);
	}, []);

	const handleApply = useCallback(async () => {
    try {
      setApplying(true)
      console.log({formulaResults, query_id})
      const {data: apiRes} = await updateDataforSpreadsheet({
        query_id: query_id,
        tableData: formulaResults
      });
      console.log(apiRes)
      if(apiRes?.status === "success"){
        message.success('Formula applied successfully!');
        setReloadChatTable(Date.now)
        handleCloseModal()
      } else {
        throw new Error(apiRes?.message || "Failed to save spreadsheet data")
      }
    } catch (error) {
      console.error(error)
      message.error(error)
    } finally {
      setApplying(false)
    }
    
	}, [generatedFormula]);

	const tableColumns =
		sampleRecords.length > 0
			? Object.keys(sampleRecords[0]).map(key => ({
					title: key,
					dataIndex: key,
					key: key,
					ellipsis: true,
			  }))
			: [];

      const determinePrompt = useCallback((type) => {
        if (data && data.length > 0) {
          const { account_name, account_url } = data[0];
          let deduplicatePrompt = '';
          if (account_name && account_url) {
            deduplicatePrompt = `${type === 'delete' ? "drop" : "tag"} duplicate rows based 'account_url and account_name'`;
          } else if (account_name) {
            deduplicatePrompt = `${type === 'delete' ? "drop" : "tag"} duplicate rows based on account_name`;
          } else if (account_url) {
            deduplicatePrompt = `${type === 'delete' ? "drop" : "tag"} duplicate rows based on account_url`;
          } else {
            deduplicatePrompt = `${type === 'delete' ? "drop" : "tag"} exactly duplicate rows`
          }
          setPrompt(deduplicatePrompt);
        }
      }, [data]);

  useEffect(() => {
    console.log(query_id)
    if(prompt) {
      handleFormulaGeneration()
      setPrompt('')
    }
  }, [prompt])
  useEffect(()=>{
    setShowResults(false)
  },[modalVisible])
	return (
		<Spin spinning={loading || suggestionsLoading}>
			{!showResults ? (
				<>
					<Layout className="flex items-center justify-center bg-white">
						<div className="container">
							<div className="flex justify-between items-center mb-4">
								<h1 className="text-2xl font-bold text-gray-800">
									De-Duplicate
								</h1>
							</div>
							<Divider />
							<Row
								gutter={5}
								className="max-h-[750dvh] overflow-y-auto overflow-x-hidden"
							>
								<Col span={24} className="pr-3">
									<div className="mb-6 w-full">
                    <div className='flex flex-col h-[30vh] w-full p-2'>
                      <div className="flex text-[16px]" style={{fontWeight: 600}}>
                          {/* Deduplicate */}
                      </div>
                        {/* <div className="flex border mt-4 justify-center items-center gap-2 p-2">  
                        AI Deduplicate and Merge Duplicate Rows
                        <InfoCircleFilled />
                        </div> */}
                        <Button onClick={() => determinePrompt('delete')} className="flex border mt-4 justify-center items-center gap-2 p-2">  
                        AI Deduplicate and Delete Duplicate Rows 
                        <InfoCircleFilled />
                        </Button>
                        {/* <Button onClick={() => determinePrompt('tag')} className="flex border mt-4 justify-center items-center gap-2 p-2">  
                        AI Deduplicate and Tag Duplicate Rows
                        <InfoCircleFilled />
                        </Button> */}
                    </div>
									</div>
								</Col>

							</Row>
						</div>
					</Layout>
				</>
			) : (
				<>
					<Layout className="flex items-center justify-center bg-white">
						<div className="container">
							<div className="flex justify-start items-center mb-4">
								<Tooltip title="Go back to main">
									<div onClick={handleBack} className="cursor-pointer p-4">
										<ArrowLeftOutlined />
									</div>
								</Tooltip>
								<h1 className="ml-8 text-2xl font-bold text-gray-800">
									De-duplicate Results
								</h1>
							</div>
							{sampleRecords.length > 0 && (
								<div className="mt-6 ">
									<h2 className="text-lg font-semibold mb-2 text-gray-700">
										Sample Output (up to 10 records)
									</h2>
									<div className="overflow-y-auto no-scrollbar max-h-[40dvh] ">
										<Table
											dataSource={sampleRecords}
											columns={tableColumns}
											pagination={false}
											scroll={{ x: true }}
										/>
									</div>
								</div>
							)}
							<div className="mt-6 flex justify-end">
								<Button type="primary" size="large" onClick={handleApply}>
                  {applying ? 'Updating Data...' : 'Apply'}
								</Button>
							</div>
						</div>
					</Layout>
				</>
			)}
		</Spin>
	);
}


