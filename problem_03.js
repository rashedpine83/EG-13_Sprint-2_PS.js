function findGCD(a, b) {
  if (!Number.isInteger(a) || !Number.isInteger(b) || a < 0 || b < 0) {
    return null;
  }

  while (b !== 0) {
    [a, b] = [b, a % b];
  }

  return a;
}

console.log(findGCD(48, 18));
