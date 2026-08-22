function generateFibonacci(n) {
  if (!Number.isInteger(n) || n < 0) {
    return [];
  }

  const sequence = [];
  let previous = 0;
  let current = 1;

  for (let index = 0; index < n; index++) {
    sequence.push(previous);
    [previous, current] = [current, previous + current];
  }

  return sequence;
}

console.log(generateFibonacci(7));
