import { useState } from "react";
import { Heading } from "../components/Heading";
import { Subheading } from "../components/Subheading";
import { InputBox } from "../components/inputBox";
import { Button } from "../components/Button";
import { Warning } from "../components/Warning";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export const Signup = () => {
  const [userName, setUserName] = useState();
  const [password, setPassword] = useState();
  const [firstName, setFirstName] = useState();
  const [lastName, setLastName] = useState();
  const navigate = useNavigate();

  const handleSignup = async () => {
    try {
      const res = await axios.post("http://127.0.0.1:8000/signup", {
        userName,
        password,
        firstName,
        lastName,
      });

      console.log("Signup success:", res.data);
      alert("Signup successful!");

      // Optional: save token in localStorage
      localStorage.setItem("authToken", res.data.Token);
      navigate("/dashboard");
    } catch (err) {
      console.error("Signup failed:", err.response?.data || err.message);
      alert("Signup failed: " + (err.response?.data?.detail || err.message));
    }
  };
  return (
    <div className="bg-slate-400 flex min-h-screen justify-center">
      <div className="flex flex-col justify-center">
        <div className="bg-white w-95 content-center h-auto rounded-lg mx-20 px-10 pb-5 pt-5">
          <Heading label={"Sign up"} />
          <Subheading label={"Enter your details to create an account"} />
          <InputBox
            onChange={(e) => {
              setUserName(e.target.value);
            }}
            label={"Email"}
            placeHolder={"jim@gmail.com"}
          />
          <InputBox
            onChange={(e) => {
              setFirstName(e.target.value);
            }}
            label={"First name"}
            placeHolder={"jim"}
          />
          <InputBox
            onChange={(e) => {
              setLastName(e.target.value);
            }}
            label={"Last name"}
            placeHolder={"Helpert"}
          />
          <InputBox
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            label={"Password"}
            placeHolder={"jimLovesPam@123"}
          />
          <Button onClick={handleSignup} label={"Sign up"} />
          <Warning
            label={"Already have an account? "}
            buttonText={"Sign in"}
            to={"/signin"}
          />
        </div>
      </div>
    </div>
  );
};
