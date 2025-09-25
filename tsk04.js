function findMissing(list) {
  const n = list.length + 1;
  const totalDiff = list[list.length - 1] - list[0];
  const d = totalDiff / (n - 1);

  for (let i = 0; i < list.length - 1; i++) {
    if (list[i + 1] - list[i] !== d) {
      return list[i] + d;
    }
  }
}
