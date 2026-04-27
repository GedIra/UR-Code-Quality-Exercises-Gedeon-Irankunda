const reverseString = str => 
  [...str].reduceRight((rev, c) => `${rev}${c}`, '')