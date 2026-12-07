const { test } = require("./test.js");
const { generatePattern } = require("../src/pattern.js");

const printTitle = function (title) {
  console.log("-".repeat(15) + title + "-".repeat(15));
};

const filledRectangle = () => {
  printTitle("Filled Rectangle");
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
  test(
    "Filled Rectangle with 1 rows and 4 columns",
    generatePattern,
    ["filled-rectangle", 1, 4],
    "****",
  );
  test(
    "Filled Rectangle with 4 rows and 1 columns",
    generatePattern,
    ["filled-rectangle", 4, 1],
    "*\n*\n*\n*",
  );
};

const emptyRectangle = () => {
  printTitle("Empty Rectangle");
  test(
    "Empty Rectangle with 0 rows and 0 columns",
    generatePattern,
    ["empty-rectangle", 0, 0],
    "",
  );
  test(
    "Empty Rectangle with 1 rows and 0 columns",
    generatePattern,
    ["empty-rectangle", 1, 0],
    "",
  );
  test(
    "Empty Rectangle with 0 rows and 1 columns",
    generatePattern,
    ["empty-rectangle", 0, 1],
    "",
  );
  test(
    "Empty Rectangle with 1 rows and 1 columns",
    generatePattern,
    ["empty-rectangle", 1, 1],
    "*",
  );
  test(
    "Empty Rectangle with 5 rows and 7 columns",
    generatePattern,
    ["empty-rectangle", 5, 7],
    "*******\n*     *\n*     *\n*     *\n*******",
  );
  test(
    "Empty Rectangle with 3 rows and 3 columns",
    generatePattern,
    ["empty-rectangle", 3, 3],
    "***\n* *\n***",
  );
  test(
    "Empty Rectangle with 2 rows and 5 columns",
    generatePattern,
    ["empty-rectangle", 2, 5],
    "*****\n*****",
  );
  test(
    "Empty Rectangle with 1 rows and 4 columns",
    generatePattern,
    ["empty-rectangle", 1, 4],
    "****",
  );
  test(
    "Empty Rectangle with 4 rows and 1 columns",
    generatePattern,
    ["empty-rectangle", 4, 1],
    "*\n*\n*\n*",
  );
};

filledRectangle();
emptyRectangle();
