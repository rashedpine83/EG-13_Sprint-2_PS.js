function mergeSortedArrays(arr1, arr2) {
  const merged = [];
  let firstIndex = 0;
  let secondIndex = 0;

  while (firstIndex < arr1.length && secondIndex < arr2.length) {
    if (arr1[firstIndex] <= arr2[secondIndex]) {
      merged.push(arr1[firstIndex++]);
    } else {
      merged.push(arr2[secondIndex++]);
    }
  }

  return merged.concat(arr1.slice(firstIndex), arr2.slice(secondIndex));
}

console.log(mergeSortedArrays([1, 3, 5], [2, 4, 6]));
