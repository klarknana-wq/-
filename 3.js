function delayedLog(message, delay) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(message);
      resolve();
    }, delay);
  });
}

delayedLog("Первое сообщение", 1000)
  .then(() => delayedLog("Второе сообщение", 2000))
  .then(() => delayedLog("Третье сообщение", 1500));
