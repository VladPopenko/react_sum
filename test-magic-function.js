// Простий тест MagicFunction
function createMagicFunction() {
  let lastResult = 0;

  function MagicFunction(...args) {
    const numbers = args.map(arg => {
      const num = Number(arg);
      return isNaN(num) || !isFinite(num) ? 0 : num;
    });

    const currentSum = numbers.reduce((sum, num) => sum + num, 0);
    const result = currentSum + lastResult;
    lastResult = result;
    
    return result;
  }

  MagicFunction.reset = function() {
    lastResult = 0;
  };

  MagicFunction.getLastResult = function() {
    return lastResult;
  };

  return MagicFunction;
}

const MagicFunction = createMagicFunction();

// Тести
console.log('=== Тестування MagicFunction ===');

console.log('Тест 1: Сума чисел (2, 3, 4)');
console.log('Результат:', MagicFunction(2, 3, 4)); // Очікується: 9

console.log('Тест 2: З не-числовими параметрами ("hello", 5, "world", 3)');
console.log('Результат:', MagicFunction("hello", 5, "world", 3)); // Очікується: 8 + 9 = 17

console.log('Тест 3: Тільки число (2)');
console.log('Результат:', MagicFunction(2)); // Очікується: 2 + 17 = 19

console.log('Останній збережений результат:', MagicFunction.getLastResult());

console.log('\\nСкидання функції...');
MagicFunction.reset();

console.log('Тест 4: Після скидання (1, 2)');
console.log('Результат:', MagicFunction(1, 2)); // Очікується: 3

console.log('Тест 5: Відємні числа (-5, 10, -2)');
console.log('Результат:', MagicFunction(-5, 10, -2)); // Очікується: 3 + 3 = 6

console.log('Тест 6: Без параметрів');
console.log('Результат:', MagicFunction()); // Очікується: 0 + 6 = 6

console.log('Тест 7: Десяткові числа (1.5, 2.7, 0.8)');
console.log('Результат:', MagicFunction(1.5, 2.7, 0.8)); // Очікується: 5.0 + 6 = 11

console.log('\\n=== Всі тести виконано! ===');