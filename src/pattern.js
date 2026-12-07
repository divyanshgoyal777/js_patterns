const generatePattern = (args) => {
  let pattern = "";

  switch (args[0]) {
    case "filled-rectangle":
      for (let i = 0; i < args[1]; i++) {
        pattern += "*".repeat(args[2]);
        pattern += "\n";
      }
      break;

    default:
      break;
  }

  return pattern.slice(0, pattern.length - 1);
};

module.exports = { generatePattern };
