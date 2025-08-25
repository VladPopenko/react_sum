import MagicFunction from './MagicFunction.js';

/**
 * Тестування MagicFunction
 */
export const testMagicFunction = () => {
  console.log('=== Тестування MagicFunction ===\n');

  // Тест 1: Базове функціонування з числами
  console.log('Тест 1: Виклик з числами');
  const result1 = MagicFunction(1, 2, 3);
  console.log('MagicFunction(1, 2, 3) =', result1); // Очікуємо: 6
  
  // Тест 2: Наступний виклик повинен додати попередній результат
  console.log('\nТест 2: Наступний виклик з накопиченням');
  const result2 = MagicFunction(4, 5);
  console.log('MagicFunction(4, 5) =', result2); // Очікуємо: 15 (6 + 4 + 5)
  
  // Тест 3: Нечислові параметри
  console.log('\nТест 3: Нечислові параметри');
  const result3 = MagicFunction('hello', 10, null, 'world', 5);
  console.log("MagicFunction('hello', 10, null, 'world', 5) =", result3); // Очікуємо: 30 (15 + 0 + 10 + 0 + 0 + 5)
  
  // Тест 4: Виклик без параметрів
  console.log('\nТест 4: Виклик без параметрів');
  const result4 = MagicFunction();
  console.log('MagicFunction() =', result4); // Очікуємо: 30 (попередній результат + 0)
  
  // Тест 5: Від'ємні числа
  console.log('\nТест 5: Від\'ємні числа');
  const result5 = MagicFunction(-10, 5);
  console.log('MagicFunction(-10, 5) =', result5); // Очікуємо: 25 (30 + (-10) + 5)
  
  // Тест 6: Булеві значення та спеціальні випадки
  console.log('\nТест 6: Булеві значення та спеціальні випадки');
  const result6 = MagicFunction(true, false, undefined, 3);
  console.log('MagicFunction(true, false, undefined, 3) =', result6); // Очікуємо: 29 (25 + 1 + 0 + 0 + 3)
  
  // Тест 7: Рядки, які можуть бути числами
  console.log('\nТест 7: Рядки-числа');
  const result7 = MagicFunction('10', '5.5', 'not a number', 2.5);
  console.log("MagicFunction('10', '5.5', 'not a number', 2.5) =", result7); // Очікуємо: 47 (29 + 10 + 5.5 + 0 + 2.5)

  console.log('\n=== Тестування завершено ===');
  
  return {
    result1,
    result2,
    result3,
    result4,
    result5,
    result6,
    result7
  };
};