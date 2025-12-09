import React, { useEffect } from 'react';
import Plot from 'react-plotly.js';
import { saveFreshReportsInDB } from '../../services/InsightsServices';
import { jwtDecode } from 'jwt-decode';
import { message } from 'antd';
import {debounce} from 'lodash';
import { useRecoilValue } from 'recoil';
import { loginToken } from '../../store/atoms/AuthUserAtoms';
const DynamicChart = ({ chartData, query_id, postgres_query, description, topic, onlySummary, type="write", isEditMode, staticVal }) => {
  if (!chartData) return <></>
  const { data, layout } = JSON.parse(chartData)
  const jwtToken = useRecoilValue(loginToken)
  const updatedLayout = { ...layout, paper_bgcolor: "#fffff" }

  const saveFreshReport = debounce(async () => {
    console.log("Before saving the payload => ", chartData[0]);
    const payload = {
      user_id: jwtDecode(jwtToken )?.id,
      query_id: query_id,
      base64Img: chartData[0],
      postgres_query: postgres_query,
      description: description,
      name: topic
    };

    let response = await saveFreshReportsInDB(payload);
    console.log(response);
    if (response.data.status === "success") {
      message.success("Insight has been saved in Reports");
    }
  }, 300); // Adjust the delay as needed

  useEffect(() => {
    if(type === 'write' && !onlySummary){
      try {
        console.log('Saving Plotly Code...');
        saveFreshReport();
      } catch (error) {
        console.error('Error executing Plotly code:', error);
      }
    }

  }, [])


  // console.log
  return (
    <div style={{ width: '100%', height: '100%', minHeight: '300px' }} className={`drag-handle ${isEditMode && !staticVal && '!cursor-move'}`}>
      <Plot
        data={data}
        layout={{
          ...updatedLayout,
          autosize: true,
          margin: { l: 50, r: 50, t: 50, b: 50 },
          height: null,
          width: null
        }}
        config={{
          responsive: true,
          displayModeBar: false,
          displaylogo: false
        }}
        useResizeHandler={true}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
};

export default DynamicChart;
