function isLeapYear(year) {
  return (
    Number.isInteger(year) &&
    (year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0))
  );
}

function generateFibonacci(n) {
  if (!Number.isInteger(n) || n < 0) return [];

  const sequence = [];
  let previous = 0;
  let current = 1;
  for (let index = 0; index < n; index++) {
    sequence.push(previous);
    [previous, current] = [current, previous + current];
  }
  return sequence;
}

function findGCD(a, b) {
  if (!Number.isInteger(a) || !Number.isInteger(b) || a < 0 || b < 0)
    return null;

  while (b !== 0) [a, b] = [b, a % b];
  return a;
}

function findLCM(a, b) {
  if (!Number.isInteger(a) || !Number.isInteger(b) || a <= 0 || b <= 0)
    return null;

  return (a * b) / findGCD(a, b);
}

function isPrime(num) {
  if (!Number.isInteger(num) || num < 2) return false;

  for (let divisor = 2; divisor * divisor <= num; divisor++) {
    if (num % divisor === 0) return false;
  }
  return true;
}

function mergeSortedArrays(arr1, arr2) {
  const merged = [];
  let firstIndex = 0;
  let secondIndex = 0;

  while (firstIndex < arr1.length && secondIndex < arr2.length) {
    if (arr1[firstIndex] <= arr2[secondIndex]) merged.push(arr1[firstIndex++]);
    else merged.push(arr2[secondIndex++]);
  }

  return merged.concat(arr1.slice(firstIndex), arr2.slice(secondIndex));
}

function findMedian(nums) {
  if (!Array.isArray(nums) || nums.length === 0 || !nums.every(Number.isFinite))
    return null;

  const sorted = [...nums].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0
    ? (sorted[middle - 1] + sorted[middle]) / 2
    : sorted[middle];
}

function findSecondLargest(nums) {
  if (!Array.isArray(nums) || !nums.every(Number.isFinite)) return null;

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

function findMode(arr) {
  if (!Array.isArray(arr) || arr.length === 0) return null;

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

function naturalSort(arr) {
  if (!Array.isArray(arr) || !arr.every((value) => typeof value === "string"))
    return [];

  return [...arr].sort((first, second) =>
    first.localeCompare(second, undefined, {
      numeric: true,
      sensitivity: "base",
    }),
  );
}

console.log(isLeapYear(2024));
console.log(generateFibonacci(7));
console.log(findGCD(48, 18));
console.log(findLCM(12, 18));
console.log(isPrime(29));
console.log(mergeSortedArrays([1, 3, 5], [2, 4, 6]));
console.log(findMedian([7, 1, 3, 4, 9]));
console.log(findSecondLargest([10, 20, 4, 45, 99, 99]));
console.log(findMode([1, 3, 3, 2, 1, 3, 4]));
console.log(naturalSort(["file10.txt", "file2.txt", "file1.txt"]));
