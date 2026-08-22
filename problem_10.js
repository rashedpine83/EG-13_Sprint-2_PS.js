function naturalSort(arr) {
  if (!Array.isArray(arr) || !arr.every((value) => typeof value === "string")) {
    return [];
  }

  return [...arr].sort((first, second) =>
    first.localeCompare(second, undefined, {
      numeric: true,
      sensitivity: "base",
    }),
  );
}

console.log(naturalSort(["file10.txt", "file2.txt", "file1.txt"]));
