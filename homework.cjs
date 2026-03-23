function asyncOperationDemo(callback) {
    console.log('Перший виклик');

    process.nextTick(() => {
      console.log('Виконано nextTick');
      callback('nextTick');
    });

    setTimeout(() => {
      console.log('Виконано setTimeout');
      callback('setTimeout');
    }, 0);

    setImmediate(() => {
      console.log('Виконано setImmediate');
      callback('setImmediate');
    });

    console.log('Останній виклик');
}

asyncOperationDemo(operation => {
  console.log(`Завершено виконання: ${operation}`);
});
