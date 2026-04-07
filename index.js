const colorize = (colorNumber) => {
  return (text) => {
    return `\x1b[${colorNumber}m${text}\x1b[0m`
  }
}

// const red = colorize(31)
// const green = colorize(32)
// const yellow = colorize(33)
// const blue = colorize(34)
// const magenta = colorize(35)
// const cyan = colorize(36)
// console.log(`color is ${red("red")}`);
// console.log(`color is ${green("green")}`);
// console.log(`color is ${yellow("yellow")}`);
// console.log(`color is ${blue("blue")}`);
// console.log(`color is ${magenta("magenta")}`);
// console.log(`color is ${cyan("cyan")}`);

var example = `Cannot implicitly convert type 'System.Threading.Tasks.Task<System.Collections.Generic.List<System.Collections.Generic.IEnumerable<Budget.Web.Models.BudgetLine>>>' to 'System.Collections.Generic.List<System.Collections.Generic.IEnumerable<Budget.Web.Models.BudgetLine>>'`


const tokenizeQuotes = (str) => {
  var [warning, firstType, to, secondType, _] = str.split("'")
  return [warning, firstType, to, secondType]
}

const tokenizeTypes = (str) => {
  var typeTokens = str.split('<')
  var lastType = typeTokens[typeTokens.length-1].split('>')
  return [...typeTokens.slice(0, -1), lastType[0]]
}

let [warning, firstType, to, secondType] = tokenizeQuotes(example)

let firstTypeTokens = tokenizeTypes(firstType)
let secondTypeTokens = tokenizeTypes(secondType)

const formatType = (tokens, colorMap) => {
  let str = ''
  for (let i = 0; i<tokens.length; i++) {
    str += colorize(colorMap.get(tokens[i]))(tokens[i])
    if (i != tokens.length-1) {
      str += '<'
    }
  }
  for (let i = 0; i<tokens.length; i++) {
    if (i != tokens.length-1) {
      str += '>'
    }
  }
  return str
}

function getColorCodes(referenceArray, targetArray) {
  const colorMap = new Map();

  // 1. Map each unique string in the reference array to a color code '31'-'36'
  referenceArray.forEach((str, index) => {
    // We only map the first occurrence to keep colors consistent
    if (!colorMap.has(str)) {
      // (index % 6) gives 0-5, adding 31 gives 31-36
      const colorCode = (31 + (index % 6));
      colorMap.set(str, colorCode);
    }
  });

  return colorMap
}

// Example usage:
const first = firstTypeTokens // ['apple', 'banana', 'cherry', 'date', 'elderberry', 'fig', 'grape'];
const second = secondTypeTokens // ['banana', 'kiwi', 'fig', 'apple', 'mango'];

let map
if (first.length > second.length) {
  map = getColorCodes(first, second)
} else {
  map = getColorCodes(second, first) 
}

console.log(
  warning + "\n",
  formatType(firstTypeTokens, map) + "\n",
  to + "\n",
  formatType(secondTypeTokens, map)
)
console.log('')
