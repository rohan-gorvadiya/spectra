import { useState, useEffect } from "react";
import axios from "axios";

export function useLiveStats() {
  const [cpu, setCpu] = useState(null);
  const [gpu, setGpu] = useState(null);
  const [memory, setMemory] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("authToken"); // or however you store it

        const response = await axios.get(
          "http://localhost:8000/api/v1/getinstance",
          {
            headers: {
              Authorization: `Token ${token}`,
            },
          }
        );

        const { cpu, gpu, memory } = response.data;
        setCpu(cpu);
        setGpu(gpu);
        setMemory(memory);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 5000);

    return () => clearInterval(interval);
  }, []);

  return { cpu, gpu, memory };
}
