const filledRectangle = (rows, cols) => {
  return ("*".repeat(cols) + "\n").repeat(rows).trim();
};

const emptyRectangle = (rows, cols) => {
  if (rows < 1 || cols < 1) return "";
  if (cols === 1) return "*\n".repeat(rows).trim();
  if (rows === 1) return "*".repeat(cols).trim();

  const delimiter = "*".repeat(cols);
  const field = ("*" + " ".repeat(cols - 2) + "*" + "\n").repeat(rows - 2);

  return (delimiter + "\n" + field + delimiter).trim();
};

const alternatePattern = (rows, cols) => {
  const symbol = ["*", "-"];
  let pattern = "";

  for (let i = 0; i < rows; i++) {
    pattern += symbol[i % 2].repeat(cols) + "\n";
  }

  return pattern.trim();
};

const leftTriangle = (size) => {
  return size === 0
    ? ""
    : (leftTriangle(size - 1) + "\n" + "*".repeat(size)).trim();
};

const leftEmptyTriangle = (size) => {
  if (size <= 1) return filledRectangle(size, size);

  return (
    "*\n" +
    [..." ".repeat(size - 2)].reduce((acc, elem, i) => {
      return (acc += "*" + " ".repeat(i) + "*\n");
    }, "") +
    "*".repeat(size).trim()
  );
};

const func = {
  "filled-rectangle": filledRectangle,
  "empty-rectangle": emptyRectangle,
  alternate: alternatePattern,
  "left-triangle": leftTriangle,
  "left-empty-triangle": leftEmptyTriangle,
};

const generatePattern = (args) => {
  const argsWithNoSpaces = args.filter((a) => a !== " ");
  const [operation, rows, cols] = argsWithNoSpaces;

  return func[operation](Number(rows), Number(cols));
};

module.exports = { generatePattern };
