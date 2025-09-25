function primeFactors(n) {
  let res = "";
  let divisor = 2;

  while (n > 1) {
    let count = 0;
    while (n % divisor === 0) {
      n /= divisor;
      count++;
    }
    if (count > 0) {
      res += count === 1 ? `(${divisor})` : `(${divisor}**${count})`;
    }
    divisor++;
  }

  return res;
}
