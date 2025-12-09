import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const DonutChart = ({ data, centeredText }) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        {/* Donut Chart */}
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          innerRadius="70%"
          outerRadius="90%"
          fill="#8884d8"
          //   label={({ name, percent }) =>
          //     `${name}: ${(percent * 100).toFixed(0)}%`
          //   }
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>

        {/* Centered Label */}
        <text
          x={"47%"}
          //   y={title === "Mobile Devices" ? "40%" : "40%"}
          y="8%"
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize="13"
          fontWeight="bold"
          fill="#333"
        >
          {centeredText}
        </text>

        {/* Tooltip and Legend */}
        <Tooltip />
        <Legend layout="horizontal" verticalAlign="bottom" align="center" />
      </PieChart>
    </ResponsiveContainer>
  );
};

export default DonutChart;
