const stars = (n) => "*".repeat(n);
const dashes = (n) => "-".repeat(n);
const spaces = (n) => " ".repeat(n);
const spacesBetweenStars = (n) =>
  n <= 2 ? stars(n) : "*" + spaces(n - 2) + "*";
const slash = (n) => "/" + spaces(n) + "\\";
const toString = (array) => array.join("\n");

const range = (n, fn = (x) => x) => {
  const array = [];

  for (let i = 0; i < n; i++) {
    array.push(fn(i));
  }

  return array;
};

const rectangle = (r, c) => range(r, () => c).map(stars);

const emptyRectangle = (r, c) => {
  if (r <= 0 || c <= 0) return [];

  if (r <= 2 || c <= 2) {
    return rectangle(r, c);
  }

  const topAndBottom = stars(c);
  const middle = range(r - 2, () => c).map(spacesBetweenStars);

  return [topAndBottom, ...middle, topAndBottom];
};

const alternate = (r, c) =>
  range(r, () => c).map((e, i) => (i % 2 === 0 ? stars(e) : dashes(e)));

const leftAlignedTraingle = (n) => range(n, (x) => x + 1).map(stars);

const leftAlignedEmptyTraingle = (n) => [
  ...range(n - 1, (x) => x + 1).map(spacesBetweenStars),
  stars(n),
];

const leftAlignedAlternateTriangle = (n) =>
  range(n, (x) => x + 1).map((e, i) => (i % 2 === 0 ? stars(e) : dashes(e)));

const rightAlignedTriangle = (n) =>
  range(n, () => n).map((e, i) => spaces(e - i - 1) + stars(i + 1));

const diamond = (s) => {
  const n = s % 2 === 0 ? s - 1 : s;
  const top = range((n + 1) / 2, (i) => i).map(
    (i) => spaces((n - 1) / 2 - i) + stars(2 * i + 1),
  );
  const bottom = top.slice(0, -1).reverse();

  return [...top, ...bottom];
};

const hollowDiamond = (s) => {
  const n = s % 2 === 0 ? s - 1 : s;
  const top = range(
    (n + 1) / 2,
    (i) => spaces((n - 1) / 2 - i) + spacesBetweenStars(2 * i + 1),
  );
  return [...top, ...top.slice(0, -1).reverse()];
};

const angledHollowDiamond = (s) => {
  const n = s % 2 === 0 ? s - 1 : s;

  const top = range((n + 1) / 2, (i) => {
    const outer = spaces((n - 1) / 2 - i);

    if (i === 0) return outer + "*";
    if (i === (n - 1) / 2) return spacesBetweenStars(n);

    return outer + slash(2 * i - 1);
  });

  const bottom = top
    .slice(0, -1)
    .reverse()
    .map((row) => row.replace("/", "#").replace("\\", "/").replace("#", "\\"));

  return [...top, ...bottom];
};

const func = {
  "filled-rectangle": rectangle,
  "empty-rectangle": emptyRectangle,
  alternate: alternate,
  "left-triangle": leftAlignedTraingle,
  "left-empty-triangle": leftAlignedEmptyTraingle,
  "left-alternate-triangle": leftAlignedAlternateTriangle,
  "right-triangle": rightAlignedTriangle,
  diamond: diamond,
  "hollow-diamond": hollowDiamond,
  "angled-hollow-diamond": angledHollowDiamond,
};

const generatePattern = (args) => {
  const argsWithNoSpaces = args.filter((a) => a !== " ");
  const [operation, rows, cols] = argsWithNoSpaces;

  return toString(func[operation](Number(rows), Number(cols)));
};

module.exports = { generatePattern };
