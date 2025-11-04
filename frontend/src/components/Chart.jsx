import {
  ResponsiveContainer,
  AreaChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Area,
} from "recharts";

export const Chart = ({ data, name }) => {
  const domain = name === "gpu" ? [0, 1] : [0, 100];
  const dataKey = name === "gpu" ? "ram" : "utilization";

  const colorMap = {
    cpu: "#f87171",
    memory: "#60a5fa",
    gpu: "#34d399",
  };
  const color = colorMap[name] || "#8884d8";

  return (
    <div className="w-full h-64 mt-5">
      <h3 className="text-lg font-semibold text-gray-700 capitalize mb-2">
        {name} usage
      </h3>
      {data?.length ? (
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis domain={domain} />
            <Tooltip />
            <Area
              type="monotone"
              dataKey={dataKey}
              stroke={color}
              strokeWidth={3}
              dot={{ r: 3 }}
              activeDot={{ r: 6 }}
              fill={color}
              fillOpacity={0.3}
            />
          </AreaChart>
        </ResponsiveContainer>
      ) : (
        <p className="text-gray-400 text-center mt-10">No data available</p>
      )}
    </div>
  );
};
