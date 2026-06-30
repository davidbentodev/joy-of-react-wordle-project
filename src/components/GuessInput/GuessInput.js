import React from "react";

function GameEndBanner({ checkWin, guessCount, answer }) {
  const gameWin = checkWin();
  const winMessage =
    gameWin === true ? (
      <>
        <strong>Congratulations</strong>, got it in{" "}
        <strong>
          {guessCount <= 1 ? `${guessCount} guess` : `${guessCount} guesses`}
        </strong>
      </>
    ) : (
      <>
        Sorry, the correct answer is <strong>{answer}</strong>
      </>
    );
  return (
    gameWin !== undefined && (
      <div className={`${gameWin ? "happy" : "sad"} banner`}>
        <p>{winMessage}</p>
      </div>
    )
  );
}

function GuessInput({ handleUserGuess, checkWin, answer, guessCount }) {
  const [guessInput, setGuessInput] = React.useState("");

  return (
    <>
      <form
        className="guess-input-wrapper"
        onSubmit={(event) => {
          event.preventDefault();
          handleUserGuess(guessInput);
          setGuessInput("");
        }}
      >
        <label htmlFor="guess-input">Enter guess:</label>
        <input
          disabled={checkWin()}
          id="guess-input"
          type="text"
          value={guessInput}
          pattern="[A-Za-z]{5}"
          title="Please use a 5-letter word."
          onChange={(event) => {
            setGuessInput(event.target.value.toUpperCase());
          }}
        ></input>
      </form>
      <GameEndBanner
        checkWin={checkWin}
        answer={answer}
        guessCount={guessCount}
      ></GameEndBanner>
    </>
  );
}

export default GuessInput;
