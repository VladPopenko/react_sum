/**
 * MagicFunction - функція, яка приймає будь-яку кількість параметрів,
 * повертає їх суму, зберігає останній результат для наступних викликів
 */

// Зберігаємо останній результат в замиканні
function createMagicFunction() {
  let lastResult = 0;

  function MagicFunction(...args) {
    // Перетворюємо всі аргументи в числа, неправильні значення стають 0
    const numbers = args.map(arg => {
      const num = Number(arg);

      return isNaN(num) || !isFinite(num) ? 0 : num;
    });

    // Обчислюємо суму всіх переданих параметрів
    const currentSum = numbers.reduce((sum, num) => sum + num, 0);

    // Додаємо останній збережений результат
    const result = currentSum + lastResult;

    // Зберігаємо поточний результат як останній
    lastResult = result;

    return result;
  }

  // Додаємо метод для скидання останнього результату (корисно для тестування)
  MagicFunction.reset = function () {
    lastResult = 0;
  };

  // Додаємо метод для отримання поточного збереженого значення
  MagicFunction.getLastResult = function () {
    return lastResult;
  };

  return MagicFunction;
}

// Створюємо екземпляр функції
const MagicFunction = createMagicFunction();

export default MagicFunction;
