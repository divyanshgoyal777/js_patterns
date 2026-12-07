const { isEqual } = require("./deep_equality");

const getSymbol = function (isPassed) {
  return isPassed ? "✅" : "❌";
};

const getMessage = function (desc, isPassed, result, expected) {
  const failureMsg = `\nActual: ${result}\nExpected: ${expected}`;
  const message = isPassed ? desc : `${desc}${failureMsg}`;

  return `${getSymbol(isPassed)} | ${message}`;
};

const test = function (desc, fn, input, expected) {
  const result = fn(input);
  const isPassed = isEqual(result, expected);
  const message = getMessage(desc, isPassed, result, expected);

  console.log(message);
};

module.exports = {
  test,
};
