const symbol = { 0: "*", 1: "-" };

const masterReduce = (reducer, rows) => {
  return [..." ".repeat(rows)].reduce((acc, e, i) => reducer(acc, i), "");
};

const filledRectangle = (rows, cols) =>
  ("*".repeat(cols) + "\n").repeat(rows).trim();

const emptyRectangle = (rows, cols) => {
  if (rows < 2 || cols < 2) return filledRectangle(rows, cols);

  const delimiter = "*".repeat(cols) + "\n";
  const field = masterReduce(
    (acc) => acc + "*" + " ".repeat(cols - 2) + "*" + "\n",
    rows - 2,
  );

  return (delimiter + field + delimiter).trim();
};

const alternatePattern = (rows, cols) =>
  masterReduce(
    (acc, i) => acc + symbol[i % 2].repeat(cols) + "\n",
    rows,
  ).trim();

const leftTriangle = (size) =>
  (
    masterReduce((acc, i) => acc + "*".repeat(i) + "\n", size) +
    "*".repeat(size)
  ).trim();

const leftEmptyTriangle = (size) =>
  size <= 1
    ? filledRectangle(size, size)
    : (
        "*\n" +
        masterReduce((acc, i) => acc + "*" + " ".repeat(i) + "*\n", size - 2) +
        "*".repeat(size)
      ).trim();

const leftAlternateTriangle = (size) =>
  masterReduce(
    (acc, i) => acc + symbol[i % 2].repeat(i + 1) + "\n",
    size,
  ).trim();

const rightAlignedTriangle = (size) => {
  return size === 0
    ? ""
    : " ".repeat(size - 1) +
        (
          masterReduce(
            (acc, i) => acc + " ".repeat(size - i) + "*".repeat(i) + "\n",
            size,
          ) + "*".repeat(size)
        ).trim();
};

const diamondPattern = (size) => {};

const func = {
  "filled-rectangle": filledRectangle,
  "empty-rectangle": emptyRectangle,
  alternate: alternatePattern,
  "left-triangle": leftTriangle,
  "left-empty-triangle": leftEmptyTriangle,
  "left-alternate-triangle": leftAlternateTriangle,
  "right-triangle": rightAlignedTriangle,
  diamond: diamondPattern,
};

const generatePattern = (args) => {
  const argsWithNoSpaces = args.filter((a) => a !== " ");
  const [operation, rows, cols] = argsWithNoSpaces;

  return func[operation](Number(rows), Number(cols));
};

module.exports = { generatePattern };
