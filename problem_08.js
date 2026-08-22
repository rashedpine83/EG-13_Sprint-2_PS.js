function findSecondLargest(nums) {
  if (!Array.isArray(nums) || !nums.every(Number.isFinite)) {
    return null;
  }

  let largest = null;
  let secondLargest = null;

  for (const num of nums) {
    if (largest === null || num > largest) {
      secondLargest = largest;
      largest = num;
    } else if (
      num < largest &&
      (secondLargest === null || num > secondLargest)
    ) {
      secondLargest = num;
    }
  }

  return secondLargest;
}

console.log(findSecondLargest([10, 20, 4, 45, 99, 99]));
