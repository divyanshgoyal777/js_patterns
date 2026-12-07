const { test } = require("./test.js");
const { generatePattern } = require("../src/pattern.js");

const printTitle = function (title) {
  console.log("-".repeat(15) + title + "-".repeat(15));
};

const filledRectangle = () => {
  printTitle("Filled Rectangle");
  test(
    "Filled Rectangle with 1 rows and 1 columns with spaces",
    generatePattern,
    ["filled-rectangle", " ", 1, " ", " ", 1],
    "*",
  );
  test(
    "Filled Rectangle with 0 rows and 0 columns",
    generatePattern,
    ["filled-rectangle", 0, 0],
    "",
  );
  test(
    "Filled Rectangle with 0 rows and 1 columns",
    generatePattern,
    ["filled-rectangle", 0, 1],
    "",
  );
  test(
    "Filled Rectangle with 1 rows and 0 columns",
    generatePattern,
    ["filled-rectangle", 1, 0],
    "",
  );
  test(
    "Filled Rectangle with 1 rows and 1 columns",
    generatePattern,
    ["filled-rectangle", 1, 1],
    "*",
  );
  test(
    "Filled Rectangle with 5 rows and 4 columns",
    generatePattern,
    ["filled-rectangle", 5, 4],
    "****\n****\n****\n****\n****",
  );
  test(
    "Filled Rectangle with 3 rows and 7 columns",
    generatePattern,
    ["filled-rectangle", 3, 7],
    "*******\n*******\n*******",
  );
  test(
    "Filled Rectangle with 2 rows and 2 columns",
    generatePattern,
    ["filled-rectangle", 2, 2],
    "**\n**",
  );
};

filledRectangle();
