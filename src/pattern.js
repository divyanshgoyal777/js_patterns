const filledRectangle = (rows, cols) => {
  return ("*".repeat(Number(cols)) + "\n").repeat(Number(rows)).trim();
};

const func = {
  "filled-rectangle": filledRectangle,
};

const generatePattern = (args) => {
  const argsWithNoSpaces = args.filter((a) => a !== " ");
  const [operation, rows, cols] = argsWithNoSpaces;

  return func[operation](rows, cols);
};

module.exports = { generatePattern };
