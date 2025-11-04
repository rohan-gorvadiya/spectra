import { useNavigate } from "react-router-dom";
import { Appbar } from "../components/Appbar";
import { Heading } from "../components/Heading";
import { Subheading } from "../components/Subheading";
import { useLiveStats } from "../components/useLiveStates";
import { useEffect } from "react";
import axios from "axios";

export const DashBoard = () => {
  useEffect(() => {
    const token = localStorage.getItem("authToken");
    if (token) {
      axios
        .post("http://127.0.0.1:9000/set_token", { token }) // 5000 = agent's FastAPI port
        .then((res) => console.log("✅ Token sent to agent:", res.data))
        .catch((err) => console.error("❌ Failed to send token:", err));
    } else {
      console.warn("⚠️ No token found in localStorage");
    }
  }, []);
  const { cpu, gpu, memory } = useLiveStats();
  const navigate = useNavigate();
  const cards = [
    {
      id: 1,
      title: "CPU",
      name: cpu?.name || "Unknown",
      value: cpu?.utilization ?? "N/A",
      bg: "bg-blue-100",
      route: "/cpu",
    },
    {
      id: 2,
      title: "GPU",
      name: gpu?.name || "Unknown",
      value: gpu?.ram ?? "N/A",
      bg: "bg-green-100",
      route: "/gpu",
    },
    {
      id: 3,
      title: "Memory",
      name: "Used vs available",
      value: memory?.percentUsed ? `${memory.percentUsed}%` : "N/A",
      bg: "bg-purple-100",
      route: "/memory",
    },
  ];
  return (
    <div className="bg-slate-400 flex flex-col min-h-screen sm:h-auto">
      <div className="grid place-items-center-safe">
        <div className="bg-white w-[95%] rounded-lg p-5 my-5">
          <Appbar />
        </div>
      </div>
      <div className="grid place-items-center">
        <div className="min-h-auto w-[95%] bg-white rounded-lg flex flex-col items-center my-5 py-10">
          <Heading label="System Dashboard" />
          <Subheading label="Click on a card to view detailed charts" />

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10 w-[90%]">
            {cards.map((card) => (
              <div
                key={card.id}
                onClick={() => navigate(card.route)}
                className={`${card.bg} cursor-pointer rounded-2xl p-6 shadow-lg hover:scale-105 transition-transform`}
              >
                <h2 className="text-2xl font-semibold">{card.title}</h2>
                <p className="text-slate-500">{card.name}</p>
                <div className="text-4xl font-bold mt-4">{card.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
