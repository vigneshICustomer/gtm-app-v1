import React, { useState } from 'react';
import Select from 'react-select';

const AttributionTable = () => {
  const data = [
    { channel: 'Direct', lastClick: 1482681, firstTouch: 993689, linear: 4260630, timeDecay: 2856254, wShaped: 3104054 },
    { channel: 'Events', lastClick: 1932268, firstTouch: 3917290, linear: 6343295, timeDecay: 4823275, wShaped: 6338974 },
    { channel: 'G2', lastClick: 802926, firstTouch: 125255, linear: 2441941, timeDecay: 2198836, wShaped: 1722738 },
    { channel: 'Google Ads', lastClick: 445278, firstTouch: 698192, linear: 2395923, timeDecay: 917683, wShaped: 1204519 },
    { channel: 'LinkedIn', lastClick: 1632740, firstTouch: 543069, linear: 2277207, timeDecay: 1451745, wShaped: 1541718 },
    { channel: 'Meta', lastClick: 222005, firstTouch: 787535, linear: 2314297, timeDecay: 1133945, wShaped: 1186242 },
    { channel: 'Organic', lastClick: 3463669, firstTouch: 3022676, linear: 10358769, timeDecay: 7275965, wShaped: 7207081 },
    { channel: 'Organic Search', lastClick: 4210929, firstTouch: 4539793, linear: 12997379, timeDecay: 8437238, wShaped: 10076453 },
  ];

  const modelOptions = [
    { value: 'lastClick', label: 'Last Click' },
    { value: 'firstTouch', label: 'First Touch' },
    { value: 'linear', label: 'Linear' },
    { value: 'timeDecay', label: 'Time Decay' },
    { value: 'wShaped', label: 'W Shaped' },
  ];

  const [selectedModels, setSelectedModels] = useState([]);

  const handleModelChange = (selectedOptions) => {
    setSelectedModels(selectedOptions || []);
  };

  const visibleColumns = selectedModels.length > 0 ? selectedModels.map((option) => option.value) : modelOptions.map((option) => option.value);

  return (
    <div className="w-full p-4 mt-4" style={{ border: '2px solid black' }}>
      <div className="flex justify-between gap-2 mb-4">
        {/* <h2 className="text-xl">Attribution Models Table</h2> */}
        <Select
          isMulti
          options={modelOptions}
          value={selectedModels}
          onChange={handleModelChange}
          placeholder="Select Models"
          className="w-1/2"
        />
      </div>
      <div className="overflow-auto">
        <table className="table-auto w-full border-collapse border border-gray-300">
          <thead>
            <tr>
              <th className="border border-gray-300 px-4 py-2">Channel</th>
              {visibleColumns.includes('lastClick') && <th className="border border-gray-300 px-4 py-2">Last Click</th>}
              {visibleColumns.includes('firstTouch') && <th className="border border-gray-300 px-4 py-2">First Touch</th>}
              {visibleColumns.includes('linear') && <th className="border border-gray-300 px-4 py-2">Linear</th>}
              {visibleColumns.includes('timeDecay') && <th className="border border-gray-300 px-4 py-2">Time Decay</th>}
              {visibleColumns.includes('wShaped') && <th className="border border-gray-300 px-4 py-2">W Shaped</th>}
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr key={index} className="hover:bg-gray-100">
                <td className="border border-gray-300 px-4 py-2">{row.channel}</td>
                {visibleColumns.includes('lastClick') && <td className="border border-gray-300 px-4 py-2">{row.lastClick}</td>}
                {visibleColumns.includes('firstTouch') && <td className="border border-gray-300 px-4 py-2">{row.firstTouch}</td>}
                {visibleColumns.includes('linear') && <td className="border border-gray-300 px-4 py-2">{row.linear}</td>}
                {visibleColumns.includes('timeDecay') && <td className="border border-gray-300 px-4 py-2">{row.timeDecay}</td>}
                {visibleColumns.includes('wShaped') && <td className="border border-gray-300 px-4 py-2">{row.wShaped}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AttributionTable;
