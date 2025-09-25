function hasTwoCubeSums(n) {
  const pairs = [];
  const lim = Math.floor(Math.cbrt(n - 1));
  for (let a = 1; a <= lim; a++) {
    const a3 = a * a * a;
    const rest = n - a3;
    if (rest <= 0) continue;
    const b = Math.round(Math.cbrt(rest));
    if (b > a && b * b * b === rest) {
      pairs.push([a, b]);
    }
  }
  for (let i = 0; i < pairs.length; i++) {
    for (let j = i + 1; j < pairs.length; j++) {
      const [a, b] = pairs[i];
      const [c, d] = pairs[j];
      if (a !== c && a !== d && b !== c && b !== d) return true;
    }
  }
  return false;
}
