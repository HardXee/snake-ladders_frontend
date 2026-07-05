import { useState, useEffect } from "react";
import "./Join_Room.css";
import socket from "../../socket";

import { useNavigate } from "react-router-dom";

function Join_Room() {
  const [playerName, setPlayerName] = useState("");
  const [roomCode, setRoomCode] = useState("");

  const navigate = useNavigate();

  const joinRoom = () => {
    if (!playerName.trim()) {
      alert("Please enter your name");
      return;
    }

    if (!roomCode) {
      generateRoomCode();
      return;
    }

    // console.log({playerName, roomCode, });

    sessionStorage.setItem("roomCode", roomCode.toString());

    socket.emit("join_room", { playerName, roomCode });

    // Call your backend API here
  };

  useEffect(() => {
    socket.on("room_joined", (data) => {
      //  console.log(data);

      navigate("/waiting_room");
    });
  }, []);

  return (
    <div className="create-room-container">
      <h2>Join Room</h2>

      <input
        type="text"
        placeholder="Enter Your Name"
        value={playerName}
        onChange={(e) => setPlayerName(e.target.value)}
      />

      <div className="room-code-container">
        <input
          type="text"
          value={roomCode}
          placeholder="Room Code"
          onChange={(e) => {
            setRoomCode(e.target.value);
          }}
        />
      </div>

      <button className="create-btn" onClick={joinRoom}>
        Join Room
      </button>
    </div>
  );
}

export default Join_Room;
