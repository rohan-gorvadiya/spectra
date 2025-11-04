import { useNavigate } from "react-router-dom";
import { Button } from "../components/Button";

export const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-slate-400 flex flex-col justify-center h-screen">
      <div className="flex justify-center">
        <div className="bg-white w-90 content-center p-6 rounded-lg">
          <Button label={"Sign up"} onClick={() => navigate("/signup")} />
          <Button label={"Sign in"} onClick={() => navigate("/signin")} />
        </div>
      </div>
    </div>
  );
};
