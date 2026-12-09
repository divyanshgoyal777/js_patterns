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

const alternatePattern = () => {
  printTitle("Alternate");
  test(
    "Alternate with 0 rows and 0 columns",
    generatePattern,
    ["alternate", 0, 0],
    "",
  );
  test(
    "Alternate with 1 rows and 0 columns",
    generatePattern,
    ["alternate", 1, 0],
    "",
  );
  test(
    "Alternate with 0 rows and 1 columns",
    generatePattern,
    ["alternate", 0, 1],
    "",
  );
  test(
    "Alternate with 1 rows and 1 columns",
    generatePattern,
    ["alternate", 1, 1],
    "*",
  );
  test(
    "Alternate with 3 rows and 6 columns",
    generatePattern,
    ["alternate", 3, 6],
    "******\n------\n******",
  );
  test(
    "Alternate with 4 rows and 5 columns",
    generatePattern,
    ["alternate", 4, 5],
    "*****\n-----\n*****\n-----",
  );
  test(
    "Alternate with 5 rows and 3 columns",
    generatePattern,
    ["alternate", 5, 3],
    "***\n---\n***\n---\n***",
  );
  test(
    "Alternate with 1 rows and 4 columns",
    generatePattern,
    ["alternate", 1, 4],
    "****",
  );
  test(
    "Alternate with 4 rows and 1 columns",
    generatePattern,
    ["alternate", 4, 1],
    "*\n-\n*\n-",
  );
};

const leftTriangle = () => {
  printTitle("Left triangle");
  test("Left triangle with 0 size", generatePattern, ["left-triangle", 0], "");
  test("Left triangle with 1 size", generatePattern, ["left-triangle", 1], "*");
  test(
    "Left triangle with 4 size",
    generatePattern,
    ["left-triangle", 4],
    "*\n**\n***\n****",
  );
  test(
    "Left triangle with 6 size",
    generatePattern,
    ["left-triangle", 6],
    "*\n**\n***\n****\n*****\n******",
  );
  test(
    "Left triangle with 10 size",
    generatePattern,
    ["left-triangle", 10],
    "*\n**\n***\n****\n*****\n******\n*******\n********\n*********\n**********",
  );
};

const leftEmptyTriangle = () => {
  printTitle("Left empty triangle");
  test(
    "Left empty triangle with 0 size",
    generatePattern,
    ["left-empty-triangle", 0],
    "",
  );
  test(
    "Left empty triangle with 1 size",
    generatePattern,
    ["left-empty-triangle", 1],
    "*",
  );
  test(
    "Left empty triangle with 2 size",
    generatePattern,
    ["left-empty-triangle", 2],
    "*\n**",
  );
  test(
    "Left empty triangle with 3 size",
    generatePattern,
    ["left-empty-triangle", 3],
    "*\n**\n***",
  );
  test(
    "Left empty triangle with 4 size",
    generatePattern,
    ["left-empty-triangle", 4],
    "*\n**\n* *\n****",
  );
  test(
    "Left empty triangle with 6 size",
    generatePattern,
    ["left-empty-triangle", 6],
    "*\n**\n* *\n*  *\n*   *\n******",
  );
  test(
    "Left empty triangle with 10 size",
    generatePattern,
    ["left-empty-triangle", 10],
    "*\n**\n* *\n*  *\n*   *\n*    *\n*     *\n*      *\n*       *\n**********",
  );
};

const leftAlternateTriangle = () => {
  printTitle("Left alternate triangle");
  test(
    "Left alternate triangle with 0 size",
    generatePattern,
    ["left-alternate-triangle", 0],
    "",
  );
  test(
    "Left alternate triangle with 1 size",
    generatePattern,
    ["left-alternate-triangle", 1],
    "*",
  );
  test(
    "Left alternate triangle with 2 size",
    generatePattern,
    ["left-alternate-triangle", 2],
    "*\n--",
  );
  test(
    "Left alternate triangle with 3 size",
    generatePattern,
    ["left-alternate-triangle", 3],
    "*\n--\n***",
  );
  test(
    "Left alternate triangle with 4 size",
    generatePattern,
    ["left-alternate-triangle", 4],
    "*\n--\n***\n----",
  );
  test(
    "Left alternate triangle with 6 size",
    generatePattern,
    ["left-alternate-triangle", 6],
    "*\n--\n***\n----\n*****\n------",
  );
  test(
    "Left alternate triangle with 10 size",
    generatePattern,
    ["left-alternate-triangle", 10],
    "*\n--\n***\n----\n*****\n------\n*******\n--------\n*********\n----------",
  );
};

const rightAlignedTriangle = () => {
  printTitle("Right aligned triangle");
  test(
    "Right aligned triangle with 0 size",
    generatePattern,
    ["right-triangle", 0],
    "",
  );
  test(
    "Right aligned triangle with 1 size",
    generatePattern,
    ["right-triangle", 1],
    "*",
  );
  test(
    "Right aligned triangle with 2 size",
    generatePattern,
    ["right-triangle", 2],
    " *\n**",
  );
  test(
    "Right aligned triangle with 3 size",
    generatePattern,
    ["right-triangle", 3],
    "  *\n **\n***",
  );
  test(
    "Right aligned triangle with 4 size",
    generatePattern,
    ["right-triangle", 4],
    "   *\n  **\n ***\n****",
  );
  test(
    "Right aligned triangle with 6 size",
    generatePattern,
    ["right-triangle", 6],
    "     *\n    **\n   ***\n  ****\n *****\n******",
  );
  test(
    "Right aligned triangle with 10 size",
    generatePattern,
    ["right-triangle", 10],
    "         *\n        **\n       ***\n      ****\n     *****\n    ******\n   *******\n  ********\n *********\n**********",
  );
};

// const diamond = () => {
//   printTitle("Diamond");
//   test("Diamond with 0 size", generatePattern, ["diamond", 0], "");
//   test("Diamond with 1 size", generatePattern, ["diamond", 1], "*");
//   test("Diamond with 2 size", generatePattern, ["diamond", 2], "*");
//   test("Diamond with 3 size", generatePattern, ["diamond", 3], " *\n***\n *");
//   test("Diamond with 4 size", generatePattern, ["diamond", 4], " *\n***\n *");
//   test(
//     "Diamond with 5 size",
//     generatePattern,
//     ["diamond", 5],
//     "  *\n ***\n*****\n ***\n  *",
//   );
//   test(
//     "Diamond with 7 size",
//     generatePattern,
//     ["diamond", 7],
//     "   *\n  ***\n *****\n*******\n *****\n  ***\n   *",
//   );
//   test(
//     "Diamond with 10 size",
//     generatePattern,
//     ["diamond", 10],
//     "    *\n   ***\n  *****\n *******\n*********\n *******\n  *****\n   ***\n    *",
//   );
// };

// const hollowDiamond = () => {
//   printTitle("Hollow Diamond");

//   test(
//     "Hollow Diamond with 0 size",
//     generatePattern,
//     ["hollow-diamond", 0],
//     "",
//   );

//   test(
//     "Hollow Diamond with 1 size",
//     generatePattern,
//     ["hollow-diamond", 1],
//     "*",
//   );

//   test(
//     "Hollow Diamond with 2 size",
//     generatePattern,
//     ["hollow-diamond", 2],
//     "*",
//   );

//   test(
//     "Hollow Diamond with 3 size",
//     generatePattern,
//     ["hollow-diamond", 3],
//     " *\n* *\n *",
//   );

//   test(
//     "Hollow Diamond with 4 size",
//     generatePattern,
//     ["hollow-diamond", 4],
//     " *\n* *\n *",
//   );

//   test(
//     "Hollow Diamond with 5 size",
//     generatePattern,
//     ["hollow-diamond", 5],
//     "  *\n * *\n*   *\n * *\n  *",
//   );

//   test(
//     "Hollow Diamond with 7 size",
//     generatePattern,
//     ["hollow-diamond", 7],
//     "   *\n  * *\n *   *\n*     *\n *   *\n  * *\n   *",
//   );

//   test(
//     "Hollow Diamond with 10 size",
//     generatePattern,
//     ["hollow-diamond", 10],
//     "    *\n   * *\n  *   *\n *     *\n*       *\n *     *\n  *   *\n   * *\n    *",
//   );
// };

// const angledHollowDiamond = () => {
//   printTitle("Angled Hollow Diamond");

//   test(
//     "Angled Hollow Diamond with 0 size",
//     generatePattern,
//     ["angled-hollow-diamond", 0],
//     "",
//   );

//   test(
//     "Angled Hollow Diamond with 1 size",
//     generatePattern,
//     ["angled-hollow-diamond", 1],
//     "*",
//   );

//   test(
//     "Angled Hollow Diamond with 2 size",
//     generatePattern,
//     ["angled-hollow-diamond", 2],
//     "*",
//   );

//   test(
//     "Angled Hollow Diamond with 3 size",
//     generatePattern,
//     ["angled-hollow-diamond", 3],
//     " *\n* *\n *",
//   );

//   test(
//     "Angled Hollow Diamond with 4 size",
//     generatePattern,
//     ["angled-hollow-diamond", 4],
//     " *\n* *\n *",
//   );

//   test(
//     "Angled Hollow Diamond with 5 size",
//     generatePattern,
//     ["angled-hollow-diamond", 5],
//     "  *\n / \\\n*   *\n \\ /\n  *",
//   );

//   test(
//     "Angled Hollow Diamond with 7 size",
//     generatePattern,
//     ["angled-hollow-diamond", 7],
//     "   *\n  / \\\n /   \\\n*     *\n \\   /\n  \\ /\n   *",
//   );

//   test(
//     "Angled Hollow Diamond with 10 size",
//     generatePattern,
//     ["angled-hollow-diamond", 10],
//     "    *\n   / \\\n  /   \\\n /     \\\n*       *\n \\     /\n  \\   /\n   \\ /\n    *",
//   );
// };

filledRectangle();
emptyRectangle();
alternatePattern();
leftTriangle();
leftEmptyTriangle();
leftAlternateTriangle();
rightAlignedTriangle();
// diamond();
// hollowDiamond();
// angledHollowDiamond();
