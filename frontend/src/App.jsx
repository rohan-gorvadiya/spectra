import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Signin } from "./pages/signin";
import { Signup } from "./pages/Signup";
import { HomePage } from "./pages/HomePage";
import { DashBoard } from "./pages/DashBoard";
import { CPU, GPU, Memory } from "./pages/View";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />}></Route>
          <Route path="/signin" element={<Signin />}></Route>
          <Route path="/signup" element={<Signup />}></Route>
          <Route path="/dashboard" element={<DashBoard />}></Route>
          <Route path="/cpu" element={<CPU />}></Route>
          <Route path="/gpu" element={<GPU />}></Route>
          <Route path="/memory" element={<Memory />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
