const Die = ({ value, isHeld, hold, id }) => {
  const handleClick = () => {
    hold(id);
  };
  return (
    <div>
      <button
        aria-pressed={isHeld}
        aria-label={`Die with ${value}, ${isHeld ? "held" : "not held"}`}
        onClick={handleClick}
        className={`die-elem ${isHeld ? "isHeld" : ""}`}
      >
        {value}
      </button>
    </div>
  );
};
export default Die;
