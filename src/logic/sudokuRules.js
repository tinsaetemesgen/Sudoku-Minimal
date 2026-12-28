export const isValidPlacement = (board, row, col, num) => {
  if (num === 0) return true;

  for (let i = 0; i < 9; i++) {
    if (i !== col && board[row][i] === num) return false;
    if (i !== row && board[i][col] === num) return false;
  }

  const boxRow = Math.floor(row / 3) * 3;
  const boxCol = Math.floor(col / 3) * 3;
  for (let r = boxRow; r < boxRow + 3; r++) {
    for (let c = boxCol; c < boxCol + 3; c++) {
      if ((r !== row || c !== col) && board[r][c] === num) return false;
    }
  }

  return true;
};

export const getConflicts = (board) => {
  const conflicts = Array.from({ length: 9 }, () => Array(9).fill(false));

  const checkGroup = (cells) => {
    for (let i = 0; i < cells.length; i++) {
      const [r1, c1] = cells[i];
      const value = board[r1][c1];
      if (value === 0) continue;
      for (let j = i + 1; j < cells.length; j++) {
        const [r2, c2] = cells[j];
        if (board[r2][c2] === value) {
          conflicts[r1][c1] = true;
          conflicts[r2][c2] = true;
        }
      }
    }
  };

  for (let i = 0; i < 9; i++) {
    checkGroup(Array.from({ length: 9 }, (_, c) => [i, c]));
    checkGroup(Array.from({ length: 9 }, (_, r) => [r, i]));
    const boxRow = Math.floor(i / 3) * 3;
    const boxCol = (i % 3) * 3;
    const boxCells = [];
    for (let r = boxRow; r < boxRow + 3; r++) {
      for (let c = boxCol; c < boxCol + 3; c++) {
        boxCells.push([r, c]);
      }
    }
    checkGroup(boxCells);
  }

  return conflicts;
};

export const isBoardComplete = (board) => {
  if (board.some((row) => row.some((value) => value === 0))) return false;
  return !getConflicts(board).some((row) => row.some(Boolean));
};
