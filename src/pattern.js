const masterReduce = (reducer, rows) => {
  return [..." ".repeat(rows)].reduce((acc, e, i) => reducer(acc, i), "");
};

const filledRectangle = (rows, cols) => ("*".repeat(cols) + "\n").repeat(rows);

const emptyRectangle = (rows, cols) => {
  if (rows < 1 || cols < 1) return "";
  if (cols === 1) return "*\n".repeat(rows);
  if (rows === 1) return "*".repeat(cols);

  const delimiter = "*".repeat(cols) + "\n";
  const field = masterReduce(
    (acc) => acc + "*" + " ".repeat(cols - 2) + "*" + "\n",
    rows - 2,
  );

  return delimiter + field + delimiter;
};

const alternatePattern = (rows, cols) => {
  const row = { 0: "*".repeat(cols) + "\n", 1: "-".repeat(cols) + "\n" };

  return masterReduce((acc, i) => acc + row[i % 2], rows);
};

const leftTriangle = (size) => {
  return (
    masterReduce((acc, i) => acc + "*".repeat(i) + "\n", size) +
    "*".repeat(size)
  );
};

const leftEmptyTriangle = (size) => {
  if (size <= 1) return filledRectangle(size, size);

  return (
    "*\n" +
    masterReduce((acc, i) => acc + "*" + " ".repeat(i) + "*\n", size - 2) +
    "*".repeat(size)
  );
};

const leftAlternateTriangle = (size) => {
  const row = { 0: "*", 1: "-" };

  return masterReduce((acc, i) => acc + row[i % 2].repeat(i + 1) + "\n", size);
};

const func = {
  "filled-rectangle": filledRectangle,
  "empty-rectangle": emptyRectangle,
  alternate: alternatePattern,
  "left-triangle": leftTriangle,
  "left-empty-triangle": leftEmptyTriangle,
  "left-alternate-triangle": leftAlternateTriangle,
};

const generatePattern = (args) => {
  const argsWithNoSpaces = args.filter((a) => a !== " ");
  const [operation, rows, cols] = argsWithNoSpaces;

  return func[operation](Number(rows), Number(cols)).trim();
};

module.exports = { generatePattern };
