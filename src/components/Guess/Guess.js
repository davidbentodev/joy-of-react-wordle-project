import React from "react";
import { NUM_OF_GUESSES_ALLOWED } from "../../constants";
import { range } from "../../utils.js";

function Guess({ userGuess }) {
  return (
    <div className="guess-results">
      {range(0, NUM_OF_GUESSES_ALLOWED).map((_, index1) => (
        <p className="guess" key={index1}>
          {range(0, 5).map((_, index2) => {
            const cellClass =
              userGuess[index1]?.correction?.[index2]?.status || "";
            const cellValue = userGuess[index1]?.guessInput?.[index2] || "";
            return (
              <span className={`cell ${cellClass}`} key={index2}>
                {cellValue}
              </span>
            );
          })}
        </p>
      ))}
    </div>
  );
}

export default Guess;
