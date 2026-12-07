const { generatePattern } = require("./src/pattern");

const main = (...args) => {
  const pattern = generatePattern(args[0].slice(2));
  console.log(pattern);

  return pattern;
};

main(process.argv);
