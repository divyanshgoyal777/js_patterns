const filledRectangle = (rows, cols) => {
  return ("*".repeat(cols) + "\n").repeat(rows).trim();
};

const generatePattern = (args) => {
  const argsWithNoSpaces = args.filter((a) => a !== " ");
  const [operation, rows, cols] = argsWithNoSpaces;

  switch (operation) {
    case "filled-rectangle":
      const pattern = filledRectangle(rows, cols);
      return pattern;

    default:
      break;
  }
};

module.exports = { generatePattern };
