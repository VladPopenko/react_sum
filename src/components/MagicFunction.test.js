import MagicFunction from './MagicFunction';

describe('MagicFunction Unit Tests', () => {
  beforeEach(() => {
    // Скидаємо функцію перед кожним тестом
    MagicFunction.reset();
  });

  test('should sum numeric parameters correctly', () => {
    const result = MagicFunction(1, 2, 3, 4);

    expect(result).toBe(10);
  });

  test('should treat non-numeric parameters as 0', () => {
    const result = MagicFunction('hello', 5, 'world', 3);

    expect(result).toBe(8); // 0 + 5 + 0 + 3 = 8
  });

  test('should handle undefined and null as 0', () => {
    const result = MagicFunction(undefined, 5, null, 3);

    expect(result).toBe(8); // 0 + 5 + 0 + 3 = 8
  });

  test('should handle empty parameters', () => {
    const result = MagicFunction();

    expect(result).toBe(0);
  });

  test('should handle negative numbers', () => {
    const result = MagicFunction(-5, 10, -2);

    expect(result).toBe(3); // -5 + 10 + (-2) = 3
  });

  test('should handle decimal numbers', () => {
    const result = MagicFunction(1.5, 2.7, 0.8);

    expect(result).toBe(5.0);
  });

  test('should accumulate results on subsequent calls', () => {
    const result1 = MagicFunction(2, 3); // 5

    expect(result1).toBe(5);

    const result2 = MagicFunction(1, 4); // 1 + 4 + 5 (previous) = 10

    expect(result2).toBe(10);

    const result3 = MagicFunction(2); // 2 + 10 (previous) = 12

    expect(result3).toBe(12);
  });

  test('should handle string numbers correctly', () => {
    const result = MagicFunction('5', '3', '2');

    expect(result).toBe(10);
  });

  test('should handle mixed types correctly', () => {
    const result = MagicFunction(1, '2', true, false, 'hello', 3.5);

    // 1 + 2 + 1 (true) + 0 (false) + 0 (hello) + 3.5 = 7.5
    expect(result).toBe(7.5);
  });

  test('should reset correctly', () => {
    MagicFunction(10); // result: 10
    MagicFunction.reset();
    const result = MagicFunction(5); // should be 5, not 15

    expect(result).toBe(5);
  });

  test('should getLastResult return correct value', () => {
    MagicFunction(7, 3); // result: 10
    expect(MagicFunction.getLastResult()).toBe(10);

    MagicFunction(2); // result: 12 (2 + 10)
    expect(MagicFunction.getLastResult()).toBe(12);
  });

  test('should handle Infinity and -Infinity as 0', () => {
    const result = MagicFunction(Infinity, 5, -Infinity, 3);

    expect(result).toBe(8); // 0 + 5 + 0 + 3 = 8
  });

  test('should handle NaN as 0', () => {
    const result = MagicFunction(NaN, 5, 3);

    expect(result).toBe(8); // 0 + 5 + 3 = 8
  });

  test('should handle very large numbers', () => {
    const result = MagicFunction(1e15, 1e15);

    expect(result).toBe(2e15);
  });

  test('should handle arrays and objects as 0', () => {
    const result = MagicFunction([1, 2, 3], 5, { a: 1 }, 3);

    expect(result).toBe(8); // 0 + 5 + 0 + 3 = 8
  });

  test('should handle boolean values correctly', () => {
    const result = MagicFunction(true, false, true, 2);

    // true = 1, false = 0, true = 1, 2 = 2
    expect(result).toBe(4); // 1 + 0 + 1 + 2 = 4
  });
});
