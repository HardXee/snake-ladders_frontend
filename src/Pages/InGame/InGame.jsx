import { useState, useEffect } from "react";
import "./InGame.css";
import g1 from "../../assets/dice_gifs/g1.gif";
import g2 from "../../assets/dice_gifs/g2.gif";
import g3 from "../../assets/dice_gifs/g3.gif";
import g4 from "../../assets/dice_gifs/g4.gif";
import g5 from "../../assets/dice_gifs/g5.gif";
import g6 from "../../assets/dice_gifs/g6.gif";

import s1 from "../../assets/snakes/s1.png";
import s2 from "../../assets/snakes/s2.png";
import s3 from "../../assets/snakes/s3.png";

import h1 from "../../assets/ladders/h1.png";
import h2 from "../../assets/ladders/h2.png";
import h3 from "../../assets/ladders/h3.png";

import bg from "../../assets/background/bg.png";

import dice_audio from "../../assets/audio/dice_audio.mp3";
import walking from "../../assets/audio/walking.mp3";

import socket from "../../socket";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";

import { Socket } from "socket.io-client";

let images = [g1, g2, g3, g4, g5, g6];

function InGame() {
  const walk = useRef(new Audio(walking));

  const navigate = useNavigate();

  const [roomData, setRoomData] = useState();
  const [timer, setTimer] = useState();
  const [diceImage, setDiceImage] = useState();
  const [flag, setFlag] = useState(false);
  const board = [];

  for (let row = 9; row >= 0; row--) {
    const currentRow = [];

    const start = row * 10 + 1;

    for (let col = 0; col < 10; col++) {
      currentRow.push(start + col);
    }

    // Reverse every second row
    if (row % 2 === 1) {
      currentRow.reverse();
    }

    board.push(...currentRow);
  }

  const rollDice = () => {
    let roomCode = roomData.roomCode;

    const dice = new Audio(dice_audio);
    dice.playbackRate = 0.5;
    dice.play();

    socket.emit("roll_dice", { roomCode });
    setFlag(true);
    setTimeout(() => {
      setFlag(false);
    }, 2500);
  };

  useEffect(() => {
    const handleInGame = (data) => {
      // console.log(data)
      setRoomData(data);
    };

    const animateDiceResult = (data) => {
      let dice_result = data.lastDice;
      setRoomData(data);

      setTimeout(() => {
        setDiceImage(null);
      }, 2500);
      setDiceImage(images[dice_result - 1]);
    };

    const handleDiceResult = (data) => {
      setRoomData(data);

      walk.current.play();
    };

    const handletimer = (data) => {
      //console.log(data);
      setTimer(data);
    };

    const handleWinner = (data) => {
      alert(`Winner is ${data}`);
      socket.disconnect();
      setTimeout(() => {
        window.location.replace("/");
      }, 3500);
    };

    socket.on("in_game", handleInGame);
    socket.on("dice_animaton", animateDiceResult);
    socket.on("dice_result", handleDiceResult);
    socket.on("timer", handletimer);
    socket.on("winner", handleWinner);

    socket.on("game_closed", () => {
      walk.current.pause();
      alert("game is closed as user left the game");
      navigate("/");
    });
  }, []);

  useEffect(() => {
    const handleBeforeUnload = (event) => {
      event.preventDefault();

      // Required for Chrome and most modern browsers
      event.returnValue = "";
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  useEffect(() => {
    const handleBack = () => {
      // console.log("User pressed Back");

      const roomCode = sessionStorage.getItem("roomCode");

      console.log(roomCode);
      socket.emit("left", { roomCode });
      sessionStorage.clear();
      socket.disconnect();
      window.location.replace("/");
    };

    window.addEventListener("popstate", handleBack);
  }, []);

  return (
    <div className="board-wrapper">
      {diceImage && <img src={diceImage} alt="Dice" className="Dice_gif" />}
      <div className="Game_container">
        <img src={bg} className="game_bg" />

        {board.map((e) => (
          <div key={e} className="cell">
            <p>{e}</p>
            {roomData?.players
              ?.filter((player) => player.position == e)
              .map((player) => (
                <div key={player.id} className={player.color}></div>
              ))}
          </div>
        ))}
      </div>
      <div>
        <p>
          Waiting for player {roomData?.players?.[roomData?.currentTurn]?.name}{" "}
          for {timer}
        </p>
      </div>
      <div className="users_tile">
        {roomData?.players?.map((player, index) => (
          <div className="User" key={player.id}>
            <div className="player-info">
              <div
                className="player-token"
                style={{ backgroundColor: player.color }}
              ></div>

              <span className="player-name">{player.name}</span>
            </div>

            {roomData?.currentTurn == index &&
            roomData.players[roomData.currentTurn].id == socket.id ? (
              <button
                className="active_dice"
                disabled={flag}
                onClick={rollDice}
              >
                {"🎲" ?? "..."}
              </button>
            ) : (
              <button disabled onClick={rollDice}>
                {"..."}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default InGame;
