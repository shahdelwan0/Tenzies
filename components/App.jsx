import { useEffect, useRef, useState } from "react";
import Die from "./Die";
import useSound from "use-sound";
import sound_1 from "../1.mp3";
// import { useWindowSize } from "react-use";
import Confetti from "react-confetti";
const App = () => {
  const newGameRef = useRef(null);
  const [play] = useSound(sound_1, { loop: false });
  const [played, setPlayed] = useState(false);
  // const { width, height } = useWindowSize();
  const [numbers, setNumbers] = useState(() => generateAllNewDice());
  const gameWon = numbers.every(
    (obj) => obj.isHeld === true && obj.value === numbers[0].value
  );
  useEffect(() => {
    if (gameWon && !played) {
      newGameRef.current.focus();
      play();
      setPlayed(true);
    }
  }, [gameWon, played]);

  // if (gameWon) {
  //   return <Confetti />;
  // }
  function generateAllNewDice() {
    let arr = [];
    for (let i = 1; i < 11; i++) {
      // let obj = {};
      let value = Math.floor(Math.random() * 7);
      // obj.value = value;
      // obj.isHeld = false;
      arr.push({ value: value, isHeld: false, ID: i });
    }
    // console.log(arr);
    return arr;
  }
  // console.log("res", generateAllNewDice());
  // console.log("numbers", numbers);
  const hold = (id) => {
    // console.log(id);
    setNumbers((prev) =>
      prev.map((item) =>
        item.ID === id ? { ...item, isHeld: !item.isHeld } : item
      )
    );
  };
  const DIES = numbers.map((num) => {
    return (
      <Die
        key={num.ID}
        value={num.value}
        isHeld={num.isHeld}
        id={num.ID}
        hold={hold}
      />
    );
  });
  const handleReRoll = () => {
    if (!gameWon) {
      setNumbers((prev) => {
        return prev.map((num) => {
          return num.isHeld === false
            ? { ...num, value: Math.ceil(Math.random() * 6) }
            : num;
        });
      });
    } else {
      setNumbers(() => generateAllNewDice());
      setPlayed(false);
    }
  };
  return (
    <div className="container">
      <div aria-live="polite" className="sr-only">
        {gameWon && <p>You won</p>}
      </div>
      <main>{DIES}</main>
      {gameWon ? <Confetti /> : null}
      <button ref={newGameRef} className="reRoll" onClick={handleReRoll}>
        {gameWon ? "New Game" : "Roll"}
      </button>
    </div>
  );
};

export default App;
