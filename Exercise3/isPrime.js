const isPrime = num => {
  if(!isFinite(num)) return false
  else return num % 2 ? false : true
}

console.log(isPrime('we'))