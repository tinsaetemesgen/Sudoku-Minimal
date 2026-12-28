import Box from "./Box";

const Board = ({ board, puzzle, selected, conflicts, onSelect }) => {
  const selectedValue =
    selected && board[selected[0]][selected[1]] !== 0
      ? board[selected[0]][selected[1]]
      : null;

  return (
    <div className="grid grid-cols-9 w-[min(120vw,500px)] bg-white border-2 border-slate-800 select-none">
      {board.map((row, r) =>
        row.map((value, c) => {
          const isSelected =
            selected !== null && selected[0] === r && selected[1] === c;
          const isPeer =
            selected !== null &&
            !isSelected &&
            (selected[0] === r ||
              selected[1] === c ||
              (Math.floor(selected[0] / 3) === Math.floor(r / 3) &&
                Math.floor(selected[1] / 3) === Math.floor(c / 3)));
          const isSameValue =
            selectedValue !== null && value === selectedValue && !isSelected;
          const hasError = conflicts[r][c] && value !== 0;
          const isGiven = puzzle[r][c] !== 0;

          let bgClass = "bg-white";
          if (isSelected) bgClass = "bg-sky-200";
          else if (isSameValue) bgClass = "bg-sky-100";
          else if (isPeer) bgClass = "bg-slate-50";

          const textClass = hasError
            ? "text-red-600"
            : isGiven
              ? "text-slate-900 font-semibold"
              : "text-sky-700";

          const rightBorder =
            c === 8
              ? ""
              : (c + 1) % 3 === 0
                ? "border-r-2 border-r-slate-800"
                : "border-r border-slate-300";
          const bottomBorder =
            r === 8
              ? ""
              : (r + 1) % 3 === 0
                ? "border-b-2 border-b-slate-800"
                : "border-b border-slate-300";

          const className =
            `aspect-square flex items-center justify-center text-xl sm:text-2xl tabular-nums cursor-pointer focus:outline-none ${bgClass} ${textClass} ${rightBorder} ${bottomBorder}`.trim();

          return (
            <Box
              key={`${r}-${c}`}
              value={value}
              className={className}
              onClick={() => onSelect([r, c])}
            />
          );
        }),
      )}
    </div>
  );
};

export default Board;
