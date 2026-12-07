const filledRectangle = (rows, cols) => {
  return ("*".repeat(Number(cols)) + "\n").repeat(Number(rows)).trim();
};

const emptyRectangle = (rows, cols) => {
  if (rows === 1 && cols === 1) return "*";
  if (rows < 2 || cols < 2) return "";

  return (
    "*".repeat(cols) +
    "\n" +
    ("*" + " ".repeat(cols - 2) + "*" + "\n").repeat(rows - 2) +
    "*".repeat(cols)
  );
};

const func = {
  "filled-rectangle": filledRectangle,
  "empty-rectangle": emptyRectangle,
};

const generatePattern = (args) => {
  const argsWithNoSpaces = args.filter((a) => a !== " ");
  const [operation, rows, cols] = argsWithNoSpaces;

  return func[operation](rows, cols);
};

module.exports = { generatePattern };
