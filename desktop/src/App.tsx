import { useState } from "react";
import reactLogo from "./assets/react.svg";
import { invoke } from "@tauri-apps/api/core";
import "./App.css";

import { Titlebar } from "./components/Titlebar";


export function App() {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", backgroundColor: "#0b0e14" }}>
      <Titlebar />
      <div style={{ flex: 1, color: "#e2e8f0", padding: "20px" }}>
        Контент окна
      </div>
    </div>
  );
}

export default App;
