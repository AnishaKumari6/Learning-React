// import { Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Navbar from "./components/Navbar";
import { Routes,Route } from "react-router-dom";
// import PropsProj from "./components/PropsProj";

export default function App() {
  // const student = [
  //   { name: "Anisha", roll: 23 },
  //   { name: "Arpit", roll: 17 }
  // ];

  return (
    <>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
      </Routes>
    </>
  );
}

