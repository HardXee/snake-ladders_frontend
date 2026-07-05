import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home/Home";
import InGame from "./Pages/InGame/InGame";
import Create_Room from "./Pages/Create_Room/Create_Room";
import Join_Room from "./Pages/Join_Room/Join_Room";
import Waiting_Room from "./Pages/Waiting_Room/Waiting_Room";
import { useEffect } from "react";
import socket from "./socket";

import "./App.css";

function App() {
  useEffect(() => {
    socket.connect();

    socket.on("connect", () => {
      console.log("Connected:", socket.id);
    });

    socket.on("disconnect", () => {
      console.log("Disconnected");
    });

    return () => {};
  }, []);
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/InGame" element={<InGame />} />
      <Route path="/create_room" element={<Create_Room />} />
      <Route path="/join_room" element={<Join_Room />} />
      <Route path="/waiting_room" element={<Waiting_Room />} />
    </Routes>
  );
}

export default App;
