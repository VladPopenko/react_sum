/**
 * MagicFunction - функція, яка накопичує результати між викликами
 * 
 * Особливості:
 * - Приймає будь-яку кількість параметрів
 * - Повертає суму всіх заданих параметрів
 * - Нечислові параметри вважаються рівними 0
 * - Наступний виклик додає до результату попередній результат
 */

// Створюємо замикання для збереження останнього результату
const createMagicFunction = () => {
  let lastResult = 0;

  return function MagicFunction(...params) {
    // Перетворюємо всі параметри на числа, нечислові стають 0
    const validNumbers = params.map(param => {
      const num = Number(param);
      // Перевіряємо, чи є результат валідним числом (не NaN)
      return isNaN(num) ? 0 : num;
    });

    // Обчислюємо суму параметрів
    const currentSum = validNumbers.reduce((sum, num) => sum + num, 0);
    
    // Додаємо попередній результат до поточної суми
    const totalResult = currentSum + lastResult;
    
    // Зберігаємо результат для наступного виклику
    lastResult = totalResult;
    
    return totalResult;
  };
};

// Створюємо екземпляр функції
const MagicFunction = createMagicFunction();

export default MagicFunction;