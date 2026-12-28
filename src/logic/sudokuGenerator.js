import { isValidPlacement } from "./sudokuRules.js";

const shuffle = (items) => {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};

const getCandidates = (board, row, col) => {
  const candidates = [];
  for (let num = 1; num <= 9; num++) {
    if (isValidPlacement(board, row, col, num)) candidates.push(num);
  }
  return candidates;
};

const fillBoard = (board) => {
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (board[r][c] === 0) {
        for (const num of shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9])) {
          if (isValidPlacement(board, r, c, num)) {
            board[r][c] = num;
            if (fillBoard(board)) return true;
            board[r][c] = 0;
          }
        }
        return false;
      }
    }
  }
  return true;
};

const countSolutions = (board, limit = 2) => {
  const grid = board.map((row) => [...row]);
  let count = 0;

  const solve = () => {
    if (count >= limit) return;

    let bestRow = -1;
    let bestCol = -1;
    let bestCandidates = null;

    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (grid[r][c] === 0) {
          const candidates = getCandidates(grid, r, c);
          if (candidates.length === 0) return;
          if (!bestCandidates || candidates.length < bestCandidates.length) {
            bestCandidates = candidates;
            bestRow = r;
            bestCol = c;
          }
        }
      }
    }

    if (bestRow === -1) {
      count++;
      return;
    }

    for (const num of bestCandidates) {
      grid[bestRow][bestCol] = num;
      solve();
      grid[bestRow][bestCol] = 0;
      if (count >= limit) return;
    }
  };

  solve();
  return count;
};

export const generatePuzzle = (difficulty = "easy") => {
  const targets = { easy: 36, medium: 44, hard: 52 };
  const targetBlanks = targets[difficulty] ?? targets.easy;

  const solution = Array.from({ length: 9 }, () => Array(9).fill(0));
  fillBoard(solution);

  const puzzle = solution.map((row) => [...row]);
  const cells = shuffle(
    Array.from({ length: 81 }, (_, i) => [Math.floor(i / 9), i % 9]),
  );

  let removed = 0;
  for (const [r, c] of cells) {
    if (removed >= targetBlanks) break;

    const mirror = [8 - r, 8 - c];
    const pair =
      r === mirror[0] && c === mirror[1] ? [[r, c]] : [[r, c], mirror];

    if (pair.some(([pr, pc]) => puzzle[pr][pc] === 0)) continue;

    const backup = pair.map(([pr, pc]) => puzzle[pr][pc]);
    pair.forEach(([pr, pc]) => {
      puzzle[pr][pc] = 0;
    });

    if (countSolutions(puzzle, 2) === 1) {
      removed += pair.length;
    } else {
      pair.forEach(([pr, pc], index) => {
        puzzle[pr][pc] = backup[index];
      });
    }
  }

  return { puzzle, solution };
};
