const filledRectangle = (rows, cols) => {
  return ("*".repeat(cols) + "\n").repeat(rows).trim();
};

const generatePattern = (args) => {
  const [operation, rows, cols] = args;

  switch (operation) {
    case "filled-rectangle":
      const pattern = filledRectangle(rows, cols);
      return pattern;

    default:
      break;
  }
};

module.exports = { generatePattern };
