function findLCM(a, b) {
  if (!Number.isInteger(a) || !Number.isInteger(b) || a <= 0 || b <= 0) {
    return null;
  }

  let first = a;
  let second = b;
  while (second !== 0) {
    [first, second] = [second, first % second];
  }

  return (a * b) / first;
}

console.log(findLCM(12, 18));
