class ExtendedArray extends Array {
  square() {
    return this.map((x) => x ** 2);
  }

  cube() {
    return this.map((x) => x ** 3);
  }

  sum() {
    return this.reduce((acc, x) => acc + x, 0);
  }

  average() {
    return this.length === 0 ? NaN : this.sum() / this.length;
  }

  even() {
    return this.filter((x) => x % 2 === 0);
  }

  odd() {
    return this.filter((x) => x % 2 !== 0);
  }
}
