function taskA() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("A готово");
      resolve();
    }, 2000);
  });
}

function taskB() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("B готово");
      resolve();
    }, 1000);
  });
}

function taskC() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("C готово");
      resolve();
    }, 3000);
  });
}

Promise.all([taskA(), taskB(), taskC()]).then(() => {
  console.log("Все задачи выполнены");
});
