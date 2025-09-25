function wave(str) {
  const arr = [];

  for (let i = 0; i < str.length; i++) {
    const c = str[i];
    if (c === " ") continue;
    arr.push(str.slice(0, i) + c.toUpperCase() + str.slice(i + 1));
  }

  return arr;
}
