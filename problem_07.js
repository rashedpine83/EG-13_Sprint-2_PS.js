function findMedian(nums) {
  if (
    !Array.isArray(nums) ||
    nums.length === 0 ||
    !nums.every(Number.isFinite)
  ) {
    return null;
  }

  const sorted = [...nums].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);

  return sorted.length % 2 === 0
    ? (sorted[middle - 1] + sorted[middle]) / 2
    : sorted[middle];
}

console.log(findMedian([7, 1, 3, 4, 9]));
