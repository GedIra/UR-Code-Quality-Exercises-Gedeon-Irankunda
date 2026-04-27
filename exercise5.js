const calculateFactorial = n =>
  n > 0 ? n * calculateFactorial(n-1) : 1
