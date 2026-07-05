import { useState } from "react";
import "./Home.css";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="start-screen">
      <h1>🎲 Snake & Ladders</h1>
      <p>Roll the dice, climb the ladders, and avoid the snakes!</p>

      <button
        onClick={() => {
          navigate("create_room");
        }}
      >
        Create Room
      </button>
      <button
        onClick={() => {
          navigate("join_room");
        }}
      >
        Join Room
      </button>
    </div>
  );
}

export default Home;
