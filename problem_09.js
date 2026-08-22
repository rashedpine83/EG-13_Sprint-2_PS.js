function findMode(arr) {
  if (!Array.isArray(arr) || arr.length === 0) {
    return null;
  }

  const frequencies = new Map();
  let mode = arr[0];
  let highestFrequency = 0;

  for (const value of arr) {
    const frequency = (frequencies.get(value) || 0) + 1;
    frequencies.set(value, frequency);

    if (frequency > highestFrequency) {
      highestFrequency = frequency;
      mode = value;
    }
  }

  return mode;
}

console.log(findMode([1, 3, 3, 2, 1, 3, 4]));
