import { useState } from "react";
import "./Create_Room.css";
import socket from "../../socket";

import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function Create_Room() {
  const [playerName, setPlayerName] = useState("");
  const [roomCode, setRoomCode] = useState("");

  const navigate = useNavigate();

  const generateRoomCode = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let code = "";

    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    setRoomCode(code);
  };

  const createRoom = () => {
    sessionStorage.setItem("roomCode", roomCode.toString());

    if (!playerName.trim()) {
      alert("Please enter your name");
      return;
    }

    if (!roomCode) {
      generateRoomCode();
      return;
    }

    // console.log({  playerName, roomCode,   });

    socket.emit("create_room", {
      playerName,
      roomCode,
    });

    // navigate("/waiting_room");
    // Call your backend API here
  };

  useEffect(() => {
    socket.on("room_created", (data) => {
      //  console.log(data);

      navigate("/waiting_room");
    });
  }, []);

  return (
    <div className="create-room-container">
      <h2>Create Room</h2>

      <input
        type="text"
        placeholder="Enter Your Name"
        value={playerName}
        onChange={(e) => setPlayerName(e.target.value)}
      />

      <div className="room-code-container">
        <input type="text" value={roomCode} placeholder="Room Code" readOnly />

        <button
          onClick={() => {
            if (!roomCode) {
              alert("Generate a room code first!");
              return;
            }

            navigator.clipboard.writeText(roomCode);
            alert("Room code copied!");
          }}
        >
          ⧉
        </button>

        <button onClick={generateRoomCode}>Generate</button>
      </div>

      <button className="create-btn" onClick={createRoom}>
        Create Room
      </button>
    </div>
  );
}

export default Create_Room;
