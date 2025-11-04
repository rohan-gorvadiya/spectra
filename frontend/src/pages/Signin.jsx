import { useState } from "react";
import { Button } from "../components/Button";
import { Heading } from "../components/Heading";
import { InputBox } from "../components/inputBox";
import { Subheading } from "../components/Subheading";
import { useNavigate } from "react-router-dom";
import { Warning } from "../components/Warning";
import axios from "axios";

export const Signin = () => {
  const [userName, setUserName] = useState();
  const [password, setPassword] = useState();
  const navigate = useNavigate();

  const handleSignin = async () => {
    try {
      const res = await axios.post("http://127.0.0.1:8000/signin", {
        userName,
        password,
      });

      console.log("Signin success:", res.data);

      // Save token to localStorage
      localStorage.setItem("authToken", res.data.token);

      alert("Signin successful!");
      navigate("/dashboard"); // change path if needed
    } catch (err) {
      console.error("Signin failed:", err.response?.data || err.message);
      alert("Signin failed: " + (err.response?.data?.error || err.message));
    }
  };
  return (
    <>
      <div className="bg-slate-400 flex flex-col justify-center h-screen">
        <div className="flex justify-center">
          <div className="bg-white content-center w-95 rounded-lg p-6">
            <Heading label={"Sign in"} />
            <Subheading
              label={"Enter your credentials to access your account"}
            />
            <InputBox
              onChange={(e) => {
                setUserName(e.target.value);
              }}
              label={"Email"}
              placeHolder={"Jim@gmail.com"}
            ></InputBox>
            <InputBox
              onChange={(e) => {
                setPassword(e.target.value);
              }}
              label={"Password"}
              placeHolder={"Jim@123"}
            ></InputBox>
            <Button onClick={handleSignin} label={"Signin"}></Button>
            <Warning
              label={"Don't have an account? "}
              buttonText={"Sign up"}
              to={"/signup"}
            />
          </div>
        </div>
      </div>
    </>
  );
};
