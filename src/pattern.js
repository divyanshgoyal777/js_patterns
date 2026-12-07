const filledRectangle = (rows, cols) => {
  return ("*".repeat(Number(cols)) + "\n").repeat(Number(rows)).trim();
};

const emptyRectangle = (rows, cols) => {
  if (Number(rows) < 1 || Number(cols) < 1) return "";
  if (Number(cols) === 1) return "*\n".repeat(rows).trim();
  if (Number(rows) === 1) return "*".repeat(cols).trim();

  return (
    "*".repeat(cols) +
    "\n" +
    ("*" + " ".repeat(cols - 2) + "*" + "\n").repeat(rows - 2) +
    "*".repeat(cols)
  ).trim();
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
