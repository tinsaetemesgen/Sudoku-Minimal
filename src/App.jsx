import { useCallback, useEffect, useMemo, useState } from "react";
import Board from "./components/Board";
import Controls from "./components/Controls";
import { generatePuzzle } from "./logic/sudokuGenerator";
import { getConflicts, isBoardComplete } from "./logic/sudokuRules";

const DIFFICULTIES = ["easy", "medium", "hard"];

const createGame = (difficulty) => {
  const { puzzle, solution } = generatePuzzle(difficulty);
  return {
    puzzle,
    solution,
    board: puzzle.map((row) => [...row]),
  };
};

const App = () => {
  const [difficulty, setDifficulty] = useState("easy");
  const [game, setGame] = useState(() => createGame("easy"));
  const [selected, setSelected] = useState(null);

  const conflicts = useMemo(() => getConflicts(game.board), [game.board]);
  const isSolved = useMemo(() => isBoardComplete(game.board), [game.board]);

  const startNewGame = useCallback((level) => {
    setGame(createGame(level));
    setSelected(null);
  }, []);

  const handleDifficultyChange = (level) => {
    if (level === difficulty) return;
    setDifficulty(level);
    startNewGame(level);
  };

  const enterNumber = useCallback(
    (num) => {
      if (!selected || isSolved) return;
      const [r, c] = selected;
      if (game.puzzle[r][c] !== 0) return;

      setGame((prev) => {
        const nextBoard = prev.board.map((row) => [...row]);
        nextBoard[r][c] = num;
        return { ...prev, board: nextBoard };
      });
    },
    [selected, isSolved, game.puzzle],
  );

  const moveSelection = useCallback((key) => {
    setSelected((prev) => {
      const [r, c] = prev ?? [0, 0];
      if (key === "ArrowUp") return [Math.max(0, r - 1), c];
      if (key === "ArrowDown") return [Math.min(8, r + 1), c];
      if (key === "ArrowLeft") return [r, Math.max(0, c - 1)];
      return [r, Math.min(8, c + 1)];
    });
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key >= "1" && e.key <= "9") {
        e.preventDefault();
        enterNumber(Number(e.key));
      } else if (e.key === "Backspace" || e.key === "Delete" || e.key === "0") {
        e.preventDefault();
        enterNumber(0);
      } else if (e.key.startsWith("Arrow")) {
        e.preventDefault();
        moveSelection(e.key);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [enterNumber, moveSelection]);

  return (
    <main className="min-h-screen bg-slate-100 flex flex-col items-center justify-center gap-4 px-4 py-8 font-sans">
      <h1 className="text-xl font-semibold tracking-tight text-slate-800">
        Sudoku
      </h1>

      <div className="flex items-center justify-between gap-2 w-[min(92vw,440px)]">
        <div className="flex gap-1.5">
          {DIFFICULTIES.map((level) => {
            const isActive = difficulty === level;
            return (
              <button
                key={level}
                type="button"
                onClick={() => handleDifficultyChange(level)}
                className={`px-2.5 py-1.5 text-xs sm:text-sm capitalize border cursor-pointer focus:outline-none ${
                  isActive
                    ? "bg-slate-800 text-white border-slate-800"
                    : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"
                }`}
              >
                {level}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => startNewGame(difficulty)}
          className="px-3 py-1.5 text-xs sm:text-sm bg-white text-slate-800 border border-slate-300 hover:bg-slate-50 cursor-pointer focus:outline-none"
        >
          New game
        </button>
      </div>

      <Board
        board={game.board}
        puzzle={game.puzzle}
        selected={selected}
        conflicts={conflicts}
        onSelect={setSelected}
      />

      <p
        className={`h-5 text-sm ${
          isSolved ? "text-emerald-700 font-medium" : "text-slate-400"
        }`}
      >
        {isSolved ? "Solved" : "Click a cell, then type or tap 1–9"}
      </p>

      <Controls onNumber={enterNumber} onErase={() => enterNumber(0)} />
    </main>
  );
};

export default App;
