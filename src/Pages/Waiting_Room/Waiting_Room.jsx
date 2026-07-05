import { useState, useEffect } from "react";
import "./Waiting_Room.css";
import socket from "../../socket";
import { useNavigate } from "react-router-dom";

function Waiting_Room() {
  const [roomData, setRoomData] = useState({
    players: [],
  });

  const [isHost, setIsHost] = useState(false);
  const [startIn, setStartIn] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleWaitingRoom = (data) => {
      // console.log(data);

      setRoomData(data);
      setIsHost(socket.id === data.host);
    };

    const handleRoomUpdated = (data) => {
      // console.log(data);

      setRoomData(data);
      setIsHost(socket.id === data.host);
    };

    const handleStartsIn = (count) => {
      // console.log(count);
      setStartIn(count);
    };

    const started = () => {
      navigate("/InGame");
    };

    socket.on("waiting_room", handleWaitingRoom);
    socket.on("room_updated", handleRoomUpdated);
    socket.on("starts_in", handleStartsIn);
    socket.on("game_started", started);

    return () => {
      socket.off("waiting_room", handleWaitingRoom);
      socket.off("room_updated", handleRoomUpdated);
      socket.off("starts_in", handleStartsIn);
    };
  }, []);

  function handleStartGame() {
    socket.emit("start_game", {
      roomCode: roomData.roomCode,
    });
  }

  return (
    <div className="waiting-room">
      <h1>🎲 Waiting Room</h1>

      {/* Host Card */}
      <div className="host-card">
        <h2>👑 Host</h2>

        <div className="host-name">
          {roomData.players?.[0]?.name ?? "Waiting..."}
        </div>

        <p className="host-status">
          Room Code: <b>{roomData.roomCode}</b>
        </p>

        <p className="host-status">Waiting for other players to join...</p>
      </div>

      {/* Players */}
      <div className="players-section">
        <h3>Players Joined ({roomData.players.length}/4)</h3>

        <div className="player-list">
          {[0, 1, 2, 3].map((index) => {
            const player = roomData.players[index];

            return (
              <div key={index} className={`player ${!player ? "empty" : ""}`}>
                {player ? (
                  <>
                    <div className="player-name">
                      {index === 0 ? "👑" : "🎮"}

                      {player.name}
                    </div>

                    <div
                      className="player-color"
                      style={{
                        backgroundColor: player.color,
                      }}
                    ></div>
                  </>
                ) : (
                  <>Waiting for player...</>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Start Button */}
      {isHost && roomData.players.length >= 2 && startIn === null && (
        <button className="start-btn" onClick={handleStartGame}>
          🚀 Start Game
        </button>
      )}

      {/* Countdown */}
      {startIn !== null && (
        <div className="countdown-container">
          <p className="countdown-title">🎲 Game Starting In</p>

          <div className="countdown-circle">{startIn}</div>
        </div>
      )}
    </div>
  );
}

export default Waiting_Room;
