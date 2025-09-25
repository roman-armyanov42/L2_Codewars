function howManyTimes(time1, time2) {
  const start = new Date(time1);
  const end = new Date(time2);
  let total = 0;
  let current = new Date(start);

  while (current < end) {
    const hour = current.getHours() % 12 || 12;
    const minute = current.getMinutes();
    if (minute === 0) total += hour;
    else if (minute === 30) total += 1;
    current.setMinutes(current.getMinutes() + 1);
  }

  return total;
}
