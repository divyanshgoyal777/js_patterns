const assert = require("node:assert");
const { describe, it } = require("node:test");
const { generatePattern } = require("../src/pattern2");

describe("Filled Rectangle", () => {
  it("should return an empty string when both rows and columns are zero", () => {
    assert.strictEqual(generatePattern(["filled-rectangle", 0, 0]), "");
  });

  it("should return an empty string when the number of rows is zero", () => {
    assert.strictEqual(generatePattern(["filled-rectangle", 0, 1]), "");
  });

  it("should return an empty string when the number of columns is zero", () => {
    assert.strictEqual(generatePattern(["filled-rectangle", 1, 0]), "");
  });

  it("should return a single asterisk when both dimensions are one", () => {
    assert.strictEqual(generatePattern(["filled-rectangle", 1, 1]), "*");
  });

  it("should return a filled rectangle with 5 rows and 4 columns", () => {
    assert.strictEqual(
      generatePattern(["filled-rectangle", 5, 4]),
      "****\n****\n****\n****\n****",
    );
  });

  it("should return a filled rectangle with 3 rows and 7 columns", () => {
    assert.strictEqual(
      generatePattern(["filled-rectangle", 3, 7]),
      "*******\n*******\n*******",
    );
  });

  it("should return a filled square when both dimensions are equal", () => {
    assert.strictEqual(generatePattern(["filled-rectangle", 2, 2]), "**\n**");
  });

  it("should return a horizontal line when the number of rows is one", () => {
    assert.strictEqual(generatePattern(["filled-rectangle", 1, 4]), "****");
  });

  it("should return a vertical line when the number of columns is one", () => {
    assert.strictEqual(
      generatePattern(["filled-rectangle", 4, 1]),
      "*\n*\n*\n*",
    );
  });
});

describe("Empty Rectangle", () => {
  it("should return an empty string when both rows and columns are zero", () => {
    assert.strictEqual(generatePattern(["empty-rectangle", 0, 0]), "");
  });

  it("should return an empty string when the number of columns is zero", () => {
    assert.strictEqual(generatePattern(["empty-rectangle", 1, 0]), "");
  });

  it("should return an empty string when the number of rows is zero", () => {
    assert.strictEqual(generatePattern(["empty-rectangle", 0, 1]), "");
  });

  it("should return a single asterisk when both dimensions are one", () => {
    assert.strictEqual(generatePattern(["empty-rectangle", 1, 1]), "*");
  });

  it("should return an empty rectangle with 5 rows and 7 columns", () => {
    assert.strictEqual(
      generatePattern(["empty-rectangle", 5, 7]),
      "*******\n*     *\n*     *\n*     *\n*******",
    );
  });

  it("should return an empty square when both dimensions are equal", () => {
    assert.strictEqual(
      generatePattern(["empty-rectangle", 3, 3]),
      "***\n* *\n***",
    );
  });

  it("should return a filled rectangle when the number of rows is two", () => {
    assert.strictEqual(
      generatePattern(["empty-rectangle", 2, 5]),
      "*****\n*****",
    );
  });

  it("should return a horizontal line when the number of rows is one", () => {
    assert.strictEqual(generatePattern(["empty-rectangle", 1, 4]), "****");
  });

  it("should return a vertical line when the number of columns is one", () => {
    assert.strictEqual(
      generatePattern(["empty-rectangle", 4, 1]),
      "*\n*\n*\n*",
    );
  });
});

describe("Alternate Pattern", () => {
  it("should return an empty string when both rows and columns are zero", () => {
    assert.strictEqual(generatePattern(["alternate", 0, 0]), "");
  });

  it("should return an empty string when the number of columns is zero", () => {
    assert.strictEqual(generatePattern(["alternate", 1, 0]), "");
  });

  it("should return an empty string when the number of rows is zero", () => {
    assert.strictEqual(generatePattern(["alternate", 0, 1]), "");
  });

  it("should return a single asterisk when both dimensions are one", () => {
    assert.strictEqual(generatePattern(["alternate", 1, 1]), "*");
  });

  it("should return an alternate pattern with 3 rows and 6 columns", () => {
    assert.strictEqual(
      generatePattern(["alternate", 3, 6]),
      "******\n------\n******",
    );
  });

  it("should return an alternate pattern with 4 rows and 5 columns", () => {
    assert.strictEqual(
      generatePattern(["alternate", 4, 5]),
      "*****\n-----\n*****\n-----",
    );
  });

  it("should return an alternate pattern with 5 rows and 3 columns", () => {
    assert.strictEqual(
      generatePattern(["alternate", 5, 3]),
      "***\n---\n***\n---\n***",
    );
  });

  it("should return a horizontal line when the number of rows is one", () => {
    assert.strictEqual(generatePattern(["alternate", 1, 4]), "****");
  });

  it("should return an alternating vertical line when the number of columns is one", () => {
    assert.strictEqual(generatePattern(["alternate", 4, 1]), "*\n-\n*\n-");
  });
});

describe("Left Triangle", () => {
  it("should return an empty string when the size is zero", () => {
    assert.strictEqual(generatePattern(["left-triangle", 0]), "");
  });

  it("should return a single asterisk when the size is one", () => {
    assert.strictEqual(generatePattern(["left-triangle", 1]), "*");
  });

  it("should return a left triangle with 4 rows", () => {
    assert.strictEqual(
      generatePattern(["left-triangle", 4]),
      "*\n**\n***\n****",
    );
  });

  it("should return a left triangle with 6 rows", () => {
    assert.strictEqual(
      generatePattern(["left-triangle", 6]),
      "*\n**\n***\n****\n*****\n******",
    );
  });

  it("should return a left triangle with 10 rows", () => {
    assert.strictEqual(
      generatePattern(["left-triangle", 10]),
      "*\n**\n***\n****\n*****\n******\n*******\n********\n*********\n**********",
    );
  });
});

describe("Left Empty Triangle", () => {
  it("should return an empty string when the size is zero", () => {
    assert.strictEqual(generatePattern(["left-empty-triangle", 0]), "");
  });

  it("should return a single asterisk when the size is one", () => {
    assert.strictEqual(generatePattern(["left-empty-triangle", 1]), "*");
  });

  it("should return a left triangle with 2 rows", () => {
    assert.strictEqual(generatePattern(["left-empty-triangle", 2]), "*\n**");
  });

  it("should return a left triangle with 3 rows", () => {
    assert.strictEqual(
      generatePattern(["left-empty-triangle", 3]),
      "*\n**\n***",
    );
  });

  it("should return a hollow left triangle with 4 rows", () => {
    assert.strictEqual(
      generatePattern(["left-empty-triangle", 4]),
      "*\n**\n* *\n****",
    );
  });

  it("should return a hollow left triangle with 6 rows", () => {
    assert.strictEqual(
      generatePattern(["left-empty-triangle", 6]),
      "*\n**\n* *\n*  *\n*   *\n******",
    );
  });

  it("should return a hollow left triangle with 10 rows", () => {
    assert.strictEqual(
      generatePattern(["left-empty-triangle", 10]),
      "*\n**\n* *\n*  *\n*   *\n*    *\n*     *\n*      *\n*       *\n**********",
    );
  });
});

describe("Left Alternate Triangle", () => {
  it("should return an empty string when the size is zero", () => {
    assert.strictEqual(generatePattern(["left-alternate-triangle", 0]), "");
  });

  it("should return a single asterisk when the size is one", () => {
    assert.strictEqual(generatePattern(["left-alternate-triangle", 1]), "*");
  });

  it("should return an alternate triangle with 2 rows", () => {
    assert.strictEqual(
      generatePattern(["left-alternate-triangle", 2]),
      "*\n--",
    );
  });

  it("should return an alternate triangle with 3 rows", () => {
    assert.strictEqual(
      generatePattern(["left-alternate-triangle", 3]),
      "*\n--\n***",
    );
  });

  it("should return an alternate triangle with 4 rows", () => {
    assert.strictEqual(
      generatePattern(["left-alternate-triangle", 4]),
      "*\n--\n***\n----",
    );
  });

  it("should return an alternate triangle with 6 rows", () => {
    assert.strictEqual(
      generatePattern(["left-alternate-triangle", 6]),
      "*\n--\n***\n----\n*****\n------",
    );
  });

  it("should return an alternate triangle with 10 rows", () => {
    assert.strictEqual(
      generatePattern(["left-alternate-triangle", 10]),
      "*\n--\n***\n----\n*****\n------\n*******\n--------\n*********\n----------",
    );
  });
});

describe("Right Aligned Triangle", () => {
  it("should return an empty string when the size is zero", () => {
    assert.strictEqual(generatePattern(["right-triangle", 0]), "");
  });

  it("should return a single asterisk when the size is one", () => {
    assert.strictEqual(generatePattern(["right-triangle", 1]), "*");
  });

  it("should return a right-aligned triangle with 2 rows", () => {
    assert.strictEqual(generatePattern(["right-triangle", 2]), " *\n**");
  });

  it("should return a right-aligned triangle with 3 rows", () => {
    assert.strictEqual(generatePattern(["right-triangle", 3]), "  *\n **\n***");
  });

  it("should return a right-aligned triangle with 4 rows", () => {
    assert.strictEqual(
      generatePattern(["right-triangle", 4]),
      "   *\n  **\n ***\n****",
    );
  });

  it("should return a right-aligned triangle with 6 rows", () => {
    assert.strictEqual(
      generatePattern(["right-triangle", 6]),
      "     *\n    **\n   ***\n  ****\n *****\n******",
    );
  });

  it("should return a right-aligned triangle with 10 rows", () => {
    assert.strictEqual(
      generatePattern(["right-triangle", 10]),
      "         *\n        **\n       ***\n      ****\n     *****\n    ******\n   *******\n  ********\n *********\n**********",
    );
  });
});

describe("Diamond", () => {
  it("should return an empty string when the size is zero", () => {
    assert.strictEqual(generatePattern(["diamond", 0]), "");
  });

  it("should return a single asterisk when the size is one", () => {
    assert.strictEqual(generatePattern(["diamond", 1]), "*");
  });

  it("should return a single asterisk when the size is two", () => {
    assert.strictEqual(generatePattern(["diamond", 2]), "*");
  });

  it("should return a diamond with 3 rows", () => {
    assert.strictEqual(generatePattern(["diamond", 3]), " *\n***\n *");
  });

  it("should return a diamond with 4 rows", () => {
    assert.strictEqual(generatePattern(["diamond", 4]), " *\n***\n *");
  });

  it("should return a diamond with 5 rows", () => {
    assert.strictEqual(
      generatePattern(["diamond", 5]),
      "  *\n ***\n*****\n ***\n  *",
    );
  });

  it("should return a diamond with 7 rows", () => {
    assert.strictEqual(
      generatePattern(["diamond", 7]),
      "   *\n  ***\n *****\n*******\n *****\n  ***\n   *",
    );
  });

  it("should return a diamond with 10 rows", () => {
    assert.strictEqual(
      generatePattern(["diamond", 10]),
      "    *\n   ***\n  *****\n *******\n*********\n *******\n  *****\n   ***\n    *",
    );
  });
});

describe("Hollow Diamond", () => {
  it("should return an empty string when the size is zero", () => {
    assert.strictEqual(generatePattern(["hollow-diamond", 0]), "");
  });

  it("should return a single asterisk when the size is one", () => {
    assert.strictEqual(generatePattern(["hollow-diamond", 1]), "*");
  });

  it("should return a single asterisk when the size is two", () => {
    assert.strictEqual(generatePattern(["hollow-diamond", 2]), "*");
  });

  it("should return a hollow diamond with 3 rows", () => {
    assert.strictEqual(generatePattern(["hollow-diamond", 3]), " *\n* *\n *");
  });

  it("should return a hollow diamond with 4 rows", () => {
    assert.strictEqual(generatePattern(["hollow-diamond", 4]), " *\n* *\n *");
  });

  it("should return a hollow diamond with 5 rows", () => {
    assert.strictEqual(
      generatePattern(["hollow-diamond", 5]),
      "  *\n * *\n*   *\n * *\n  *",
    );
  });

  it("should return a hollow diamond with 7 rows", () => {
    assert.strictEqual(
      generatePattern(["hollow-diamond", 7]),
      "   *\n  * *\n *   *\n*     *\n *   *\n  * *\n   *",
    );
  });

  it("should return a hollow diamond with 10 rows", () => {
    assert.strictEqual(
      generatePattern(["hollow-diamond", 10]),
      "    *\n   * *\n  *   *\n *     *\n*       *\n *     *\n  *   *\n   * *\n    *",
    );
  });
});

describe("Angled Hollow Diamond", () => {
  it("should return an empty string when the size is zero", () => {
    assert.strictEqual(generatePattern(["angled-hollow-diamond", 0]), "");
  });

  it("should return a single asterisk when the size is one", () => {
    assert.strictEqual(generatePattern(["angled-hollow-diamond", 1]), "*");
  });

  it("should return a single asterisk when the size is two", () => {
    assert.strictEqual(generatePattern(["angled-hollow-diamond", 2]), "*");
  });

  it("should return an angled hollow diamond with 3 rows", () => {
    assert.strictEqual(
      generatePattern(["angled-hollow-diamond", 3]),
      " *\n* *\n *",
    );
  });

  it("should return an angled hollow diamond with 4 rows", () => {
    assert.strictEqual(
      generatePattern(["angled-hollow-diamond", 4]),
      " *\n* *\n *",
    );
  });

  it("should return an angled hollow diamond with 5 rows", () => {
    assert.strictEqual(
      generatePattern(["angled-hollow-diamond", 5]),
      "  *\n / \\\n*   *\n \\ /\n  *",
    );
  });

  it("should return an angled hollow diamond with 7 rows", () => {
    assert.strictEqual(
      generatePattern(["angled-hollow-diamond", 7]),
      "   *\n  / \\\n /   \\\n*     *\n \\   /\n  \\ /\n   *",
    );
  });

  it("should return an angled hollow diamond with 10 rows", () => {
    assert.strictEqual(
      generatePattern(["angled-hollow-diamond", 10]),
      "    *\n   / \\\n  /   \\\n /     \\\n*       *\n \\     /\n  \\   /\n   \\ /\n    *",
    );
  });
});
