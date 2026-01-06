import Header from "./components/Header"
import AgeComponets from "./components/AgeComponents"
import "./App.css"
import { useEffect, useState } from "react";
function App() {

  const [theme,setTheme]= useState("light")

  return(
    <div className={`App ${theme}`}>
      <Header title="My Application" theme={theme} setTheme={setTheme}/>
  <main>
    <AgeComponets />
    
  </main>

  </div>
  );
}

export default App
