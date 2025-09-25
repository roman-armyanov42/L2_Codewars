function longest(arr, n) {
  return arr
    .slice() // чтобы не менять исходный массив
    .sort((a, b) => b.length - a.length)[n - 1];
}
