import { useEffect, useState } from "react";
import { Chart } from "./Chart";
import { Heading } from "./Heading"; // assuming you already have this
import { useLiveStats } from "./useLiveStates";
import { Subheading } from "./Subheading";

export function StatsView({ type }) {
  const { cpu, gpu, memory } = useLiveStats();
  const [data, setData] = useState([]);
  console.log(gpu);
  // Select which data source to use based on type
  const stat =
    type === "cpu"
      ? cpu
      : type === "gpu"
      ? gpu
      : type === "memory"
      ? memory
      : null;

  useEffect(() => {
    if (!stat) return;

    let utilization = 0;
    if (type === "gpu") {
      utilization = parseFloat(stat.ram) || 0;
    } else if (type === "cpu") {
      utilization = stat.utilization ?? 0;
    } else if (type === "memory") {
      utilization = stat.percentUsed ?? 0;
    }
    console.log(utilization);
    const newData = {
      time: new Date(stat.created_at).toLocaleTimeString(),
      [type === "gpu" ? "ram" : "utilization"]: utilization,
    };

    setData((prev) => {
      const updated = [...prev, newData];
      return updated.slice(-60);
    });
  }, [stat, type]);

  if (!stat) return <p className="text-gray-500">Loading {type} data...</p>;
  const infoFields = [
    { label: "Current Speed", value: stat?.currentSpeed },
    { label: "Max Speed", value: stat?.maxSpeed },
    { label: "Cores", value: stat?.cores },
    { label: "Logical Processors", value: stat?.logicalProcessors },
    { label: "Video Processor", value: stat?.videoProcessor },
    { label: "Version", value: stat?.version },
    { label: "Total", value: stat?.total },
    { label: "Free", value: stat?.free },
    { label: "Used", value: stat?.used },
  ].filter((item) => item.value !== undefined && item.value !== "");

  return (
    <div className="bg-slate-400 flex flex-col min-h-screen sm:h-auto">
      <div className="grid place-items-center-safe">
        <div className="bg-white w-[95%] rounded-lg p-10 my-10 px-12">
          <Heading label={type.toUpperCase()} />
          <Subheading label={stat?.name || ""} />
          <Chart data={data} name={type} />
        </div>

        {/* below cards */}
        <div className="bg-white w-[95%] rounded-2xl shadow-md p-10 my-10 px-12">
          <Heading label={`${type.toUpperCase()} INFORMATION`} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {infoFields.length > 0 ? (
              infoFields.map((field, idx) => (
                <div
                  key={idx}
                  className="flex flex-col bg-slate-50 rounded-xl p-4 border border-gray-100 shadow-sm hover:shadow-md transition-all"
                >
                  <span className="text-gray-500 text-sm">{field.label}</span>
                  <span className="text-gray-800 text-lg font-semibold mt-1">
                    {field.value}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-gray-400 col-span-full text-center">
                No detailed information available.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
