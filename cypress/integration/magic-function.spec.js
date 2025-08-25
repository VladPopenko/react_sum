describe('MagicFunction', () => {
  beforeEach(() => {
    cy.visit('/');
    // Скидаємо функцію перед кожним тестом
    cy.get('[data-cy="reset-button"]', { timeout: 10000 }).should('be.visible').click();
  });

  it('should sum numeric parameters correctly', () => {
    // Тест 1: Сума числових параметрів
    cy.get('[data-cy="input-0"]').clear().type('5');
    cy.get('[data-cy="add-param-button"]').click();
    cy.get('[data-cy="input-1"]').clear().type('3');
    cy.get('[data-cy="add-param-button"]').click();
    cy.get('[data-cy="input-2"]').clear().type('2');
    
    cy.get('[data-cy="call-function-button"]').click();
    cy.get('[data-cy="current-result"]').should('contain', '10');
  });

  it('should treat non-numeric parameters as 0', () => {
    // Тест 2: Не-числові параметри стають 0
    cy.get('[data-cy="input-0"]').clear().type('hello');
    cy.get('[data-cy="add-param-button"]').click();
    cy.get('[data-cy="input-1"]').clear().type('5');
    cy.get('[data-cy="add-param-button"]').click();
    cy.get('[data-cy="input-2"]').clear().type('world');
    cy.get('[data-cy="add-param-button"]').click();
    cy.get('[data-cy="input-3"]').clear().type('3');
    
    cy.get('[data-cy="call-function-button"]').click();
    cy.get('[data-cy="current-result"]').should('contain', '8'); // hello=0, 5=5, world=0, 3=3
  });

  it('should handle empty parameters as 0', () => {
    // Тест 3: Порожні параметри стають 0
    cy.get('[data-cy="input-0"]').clear(); // порожній
    cy.get('[data-cy="add-param-button"]').click();
    cy.get('[data-cy="input-1"]').clear().type('7');
    cy.get('[data-cy="add-param-button"]').click();
    cy.get('[data-cy="input-2"]').clear(); // порожній
    
    cy.get('[data-cy="call-function-button"]').click();
    cy.get('[data-cy="current-result"]').should('contain', '7'); // 0 + 7 + 0 = 7
  });

  it('should accumulate results on subsequent calls', () => {
    // Тест 4: Накопичення результатів
    
    // Перший виклик: 2 + 3 = 5
    cy.get('[data-cy="input-0"]').clear().type('2');
    cy.get('[data-cy="add-param-button"]').click();
    cy.get('[data-cy="input-1"]').clear().type('3');
    cy.get('[data-cy="call-function-button"]').click();
    cy.get('[data-cy="current-result"]').should('contain', '5');
    
    // Другий виклик: 1 + 4 + 5 (попередній результат) = 10
    cy.get('[data-cy="clear-inputs-button"]').click();
    cy.get('[data-cy="input-0"]').clear().type('1');
    cy.get('[data-cy="add-param-button"]').click();
    cy.get('[data-cy="input-1"]').clear().type('4');
    cy.get('[data-cy="call-function-button"]').click();
    cy.get('[data-cy="current-result"]').should('contain', '10');
    
    // Третій виклик: 2 + 10 (попередній результат) = 12
    cy.get('[data-cy="clear-inputs-button"]').click();
    cy.get('[data-cy="input-0"]').clear().type('2');
    cy.get('[data-cy="call-function-button"]').click();
    cy.get('[data-cy="current-result"]').should('contain', '12');
  });

  it('should handle negative numbers correctly', () => {
    // Тест 5: Від'ємні числа
    cy.get('[data-cy="input-0"]').clear().type('-5');
    cy.get('[data-cy="add-param-button"]').click();
    cy.get('[data-cy="input-1"]').clear().type('10');
    cy.get('[data-cy="add-param-button"]').click();
    cy.get('[data-cy="input-2"]').clear().type('-2');
    
    cy.get('[data-cy="call-function-button"]').click();
    cy.get('[data-cy="current-result"]').should('contain', '3'); // -5 + 10 + (-2) = 3
  });

  it('should handle decimal numbers correctly', () => {
    // Тест 6: Десяткові числа
    cy.get('[data-cy="input-0"]').clear().type('1.5');
    cy.get('[data-cy="add-param-button"]').click();
    cy.get('[data-cy="input-1"]').clear().type('2.7');
    cy.get('[data-cy="add-param-button"]').click();
    cy.get('[data-cy="input-2"]').clear().type('0.8');
    
    cy.get('[data-cy="call-function-button"]').click();
    cy.get('[data-cy="current-result"]').should('contain', '5');
  });

  it('should reset function correctly', () => {
    // Тест 7: Скидання функції
    // Спочатку викликаємо функцію
    cy.get('[data-cy="input-0"]').clear().type('10');
    cy.get('[data-cy="call-function-button"]').click();
    cy.get('[data-cy="current-result"]').should('contain', '10');
    
    // Скидаємо функцію
    cy.get('[data-cy="reset-button"]').click();
    
    // Викликаємо знову - результат не повинен накопичуватися
    cy.get('[data-cy="clear-inputs-button"]').click();
    cy.get('[data-cy="input-0"]').clear().type('5');
    cy.get('[data-cy="call-function-button"]').click();
    cy.get('[data-cy="current-result"]').should('contain', '5'); // Має бути 5, а не 15
  });

  it('should work with no parameters', () => {
    // Тест 8: Виклик без параметрів
    cy.get('[data-cy="input-0"]').clear(); // порожний єдиний параметр
    cy.get('[data-cy="call-function-button"]').click();
    cy.get('[data-cy="current-result"]').should('contain', '0');
  });

  it('should display call history correctly', () => {
    // Тест 9: Перевірка історії викликів
    cy.get('[data-cy="input-0"]').clear().type('1');
    cy.get('[data-cy="add-param-button"]').click();
    cy.get('[data-cy="input-1"]').clear().type('2');
    cy.get('[data-cy="call-function-button"]').click();
    
    // Перевіряємо, що в таблиці з'явився запис
    cy.get('[data-cy="history-table"]').should('be.visible');
    cy.get('[data-cy="history-table"] tbody tr').should('have.length', 1);
    cy.get('[data-cy="history-table"] tbody tr:first-child td:last-child').should('contain', '3');
  });
});