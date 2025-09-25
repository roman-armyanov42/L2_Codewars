function toWeirdCase(str) {
  const result = [];
  let charIndex = 0;

  for (const c of str) {
    if (c === " ") {
      result.push(" ");
      charIndex = 0;
    } else {
      result.push(charIndex % 2 === 0 ? c.toUpperCase() : c.toLowerCase());
      charIndex++;
    }
  }

  return result.join("");
}
