const filledRectangle = (rows, cols) => {
  return ("*".repeat(Number(cols)) + "\n").repeat(Number(rows)).trim();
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
