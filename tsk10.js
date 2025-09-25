function bingo(ticket, win) {
  let count = 0;

  for (let i = 0; i < ticket.length; i++) {
    const word = ticket[i][0];
    const n = ticket[i][1];

    for (let j = 0; j < word.length; j++) {
      if (word[j].charCodeAt(0) === n) {
        count++;
        break;
      }
    }
  }

  return count >= win ? "Winner!" : "Loser!";
}
