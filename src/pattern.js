const filledRectangle = (rows, cols) => {
  return ("*".repeat(cols) + "\n").repeat(rows).trim();
};

const emptyRectangle = (rows, cols) => {
  if (rows < 1 || cols < 1) return "";
  if (cols === 1) return "*\n".repeat(rows).trim();
  if (rows === 1) return "*".repeat(cols).trim();

  return (
    "*".repeat(cols) +
    "\n" +
    ("*" + " ".repeat(cols - 2) + "*" + "\n").repeat(rows - 2) +
    "*".repeat(cols)
  ).trim();
};

const alternatePattern = (rows, cols) => {
  let pattern = "";

  for (let i = 0; i < rows; i++) {
    if (i % 2 === 0) {
      pattern += "*".repeat(cols) + "\n";
    } else {
      pattern += "-".repeat(cols) + "\n";
    }
  }

  return pattern.trim();
};

const func = {
  "filled-rectangle": filledRectangle,
  "empty-rectangle": emptyRectangle,
  alternate: alternatePattern,
};

const generatePattern = (args) => {
  const argsWithNoSpaces = args.filter((a) => a !== " ");
  const [operation, rows, cols] = argsWithNoSpaces;

  return func[operation](Number(rows), Number(cols));
};

module.exports = { generatePattern };
