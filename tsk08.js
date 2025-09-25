function expandedForm(num) {
  const digits = String(num).split("").map(Number);
  return digits
    .map((d, i) => d * Math.pow(10, digits.length - i - 1))
    .filter((n) => n !== 0)
    .join(" + ");
}
