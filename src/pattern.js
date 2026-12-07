const filledRectangle = (rows, cols) => {
  let pattern = "";

  [..." ".repeat(rows)].reduce(() => {
    pattern += "*".repeat(cols) + "\n";
  }, "");

  return pattern.trim();
};

const generatePattern = (args) => {
  const rows = args[1];
  const cols = args[2];

  switch (args[0]) {
    case "filled-rectangle":
      const pattern = filledRectangle(rows, cols);
      return pattern;

    default:
      break;
  }
};

module.exports = { generatePattern };
