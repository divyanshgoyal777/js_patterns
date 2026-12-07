const filledRectangle = (rows, cols) => {
  return ("*".repeat(Number(cols)) + "\n").repeat(Number(rows));
};

const emptyRectangle = (rows, cols) => {
  if (rows < 1 || cols < 1) return "";
  if (rows === 1) return "*".repeat(cols);
  if (cols === 1) return "*\n".repeat(rows);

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

  return func[operation](rows, cols).trim();
};

module.exports = { generatePattern };
