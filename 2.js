function countdown(n) {
  let current = n;

  const timerId = setInterval(() => {
    if (current > 0) {
      console.log(current);
      current--;
    } else {
      console.log("Старт!");
      clearInterval(timerId);
    }
  }, 1000);
}

