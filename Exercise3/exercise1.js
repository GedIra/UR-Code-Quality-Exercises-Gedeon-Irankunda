// Corrected version to find max depth
function getArrayDepth(arr) {
  const depth = arr => {
    if (!Array.isArray(arr)) return 0
    if (arr.length === 0) return 1
    return 1 + Math.max(0, ...arr.map(depth))
  }
  return arr.flat(depth(arr))
}

//const nested = [1, [2, [3, [4]]]];

console.log(getArrayDepth([1, [2, [3, [4]]]]))