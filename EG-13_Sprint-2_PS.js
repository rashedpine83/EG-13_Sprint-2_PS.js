/**
 * 1. Reverse a String
 * @param {string} str
 * @return {string}
 */
function reverseString(str) {
  return str.split("").reverse().join("");
}

/**
 * 2. Find Maximum
 * @param {number[]} nums
 * @return {number}
 */
function findMax(nums) {
  return Math.max(...nums);
}

/**
 * 3. Check for Palindrome
 * @param {string} str
 * @return {boolean}
 */
function isPalindrome(str) {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  return cleaned === cleaned.split("").reverse().join("");
}

/**
 * 4. Sum Array Elements
 * @param {number[]} nums
 * @return {number}
 */
function sumArray(nums) {
  return nums.reduce((sum, num) => sum + num, 0);
}

/**
 * 5. Count Vowels
 * @param {string} str
 * @return {number}
 */
function countVowels(str) {
  const vowels = str.toLowerCase().match(/[aeiou]/g);
  return vowels ? vowels.length : 0;
}

/**
 * 6. Two Sum
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }
  return [];
}

/**
 * 7. Flatten a Nested Array
 * @param {Array} arr
 * @return {Array}
 */
function flattenArray(arr) {
  return arr.reduce((flat, item) => {
    return flat.concat(Array.isArray(item) ? flattenArray(item) : item);
  }, []);
}

/**
 * 8. Group Anagrams
 * @param {string[]} strs
 * @return {string[][]}
 */
function groupAnagrams(strs) {
  const map = new Map();
  for (const str of strs) {
    const sorted = str.split("").sort().join("");
    if (!map.has(sorted)) {
      map.set(sorted, []);
    }
    map.get(sorted).push(str);
  }
  return Array.from(map.values());
}

/**
 * 9. Longest Substring Without Repeating Characters
 * @param {string} s
 * @return {number}
 */
function lengthOfLongestSubstring(s) {
  const charIndex = new Map();
  let maxLength = 0;
  let start = 0;

  for (let end = 0; end < s.length; end++) {
    if (charIndex.has(s[end])) {
      start = Math.max(start, charIndex.get(s[end]) + 1);
    }
    charIndex.set(s[end], end);
    maxLength = Math.max(maxLength, end - start + 1);
  }

  return maxLength;
}

/**
 * 10. Deep Clone an Object
 * @param {Object} obj
 * @return {Object}
 */
function deepClone(obj) {
  if (obj === null || typeof obj !== "object") {
    return obj;
  }

  if (Array.isArray(obj)) {
    return obj.map((item) => deepClone(item));
  }

  const cloned = {};
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      cloned[key] = deepClone(obj[key]);
    }
  }
  return cloned;
}
