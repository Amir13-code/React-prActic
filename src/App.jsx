import React from "react";
import Navbar from "./components/Navbar"
import Contact from "./components/Contact"
import Startpage from "./components/startpage";
import Projects from "./components/Projects";
import About from "./components/about";

function App() {
  return (
    <div>
      <Navbar/>
      <Startpage/>
       <Projects/>
       <About/>
      <Contact/>
    </div>
  );
}

export default App;
