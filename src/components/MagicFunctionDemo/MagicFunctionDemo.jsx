import React, { useState } from 'react';
import MagicFunction from '../../utils/MagicFunction';

export const MagicFunctionDemo = () => {
  const [inputs, setInputs] = useState('');
  const [results, setResults] = useState([]);
  const [callCount, setCallCount] = useState(0);

  const handleInputChange = (e) => {
    setInputs(e.target.value);
  };

  const callMagicFunction = () => {
    // Розбиваємо введений рядок на параметри (по комах або пробілах)
    const params = inputs
      .split(/[,\s]+/)
      .filter(param => param.trim() !== '');
    
    // Викликаємо MagicFunction з параметрами
    const result = MagicFunction(...params);
    
    // Додаємо результат до історії
    const newResult = {
      call: callCount + 1,
      params: params.length > 0 ? params : ['(без параметрів)'],
      result: result
    };
    
    setResults(prev => [...prev, newResult]);
    setCallCount(prev => prev + 1);
    setInputs('');
  };

  const runAutomaticTests = () => {
    // Очищаємо попередні результати
    setResults([]);
    setCallCount(0);
    
    // Послідовність тестових викликів
    const testCalls = [
      [1, 2, 3],
      [4, 5],
      ['hello', 10, null, 'world', 5],
      [],
      [-10, 5],
      [true, false, undefined, 3],
      ['10', '5.5', 'not a number', 2.5]
    ];

    let count = 0;
    testCalls.forEach((params, index) => {
      setTimeout(() => {
        const result = MagicFunction(...params);
        const newResult = {
          call: count + 1,
          params: params.length > 0 ? params : ['(без параметрів)'],
          result: result
        };
        
        setResults(prev => [...prev, newResult]);
        setCallCount(prev => prev + 1);
        count++;
      }, index * 500); // Затримка між викликами для кращої візуалізації
    });
  };

  const resetFunction = () => {
    // Для скидання потрібно створити новий екземпляр функції
    // Оскільки ми використовуємо одиночний екземпляр, показуємо повідомлення
    setResults([]);
    setCallCount(0);
    alert('Примітка: Для повного скидання потрібно перезавантажити сторінку, оскільки MagicFunction зберігає стан між викликами.');
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>🎩 MagicFunction Демонстрація</h1>
      
      <div style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ddd', borderRadius: '5px' }}>
        <h3>Опис функції:</h3>
        <ul>
          <li>Приймає будь-яку кількість параметрів</li>
          <li>Повертає суму всіх заданих параметрів</li>
          <li>Нечислові параметри вважаються рівними 0</li>
          <li>Наступний виклик додає до результату попередній результат</li>
        </ul>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h3>Ручне тестування:</h3>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <input
            type="text"
            value={inputs}
            onChange={handleInputChange}
            placeholder="Введіть параметри через кому або пробіл (наприклад: 1, 2, hello, 3)"
            style={{ 
              padding: '8px', 
              width: '400px', 
              border: '1px solid #ccc', 
              borderRadius: '4px' 
            }}
          />
          <button 
            onClick={callMagicFunction}
            style={{ 
              padding: '8px 16px', 
              backgroundColor: '#007bff', 
              color: 'white', 
              border: 'none', 
              borderRadius: '4px', 
              cursor: 'pointer' 
            }}
          >
            Викликати MagicFunction
          </button>
        </div>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <button 
          onClick={runAutomaticTests}
          style={{ 
            padding: '10px 20px', 
            backgroundColor: '#28a745', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px', 
            cursor: 'pointer',
            marginRight: '10px'
          }}
        >
          🧪 Запустити автоматичні тести
        </button>
        
        <button 
          onClick={resetFunction}
          style={{ 
            padding: '10px 20px', 
            backgroundColor: '#dc3545', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px', 
            cursor: 'pointer' 
          }}
        >
          🔄 Очистити результати
        </button>
      </div>

      <div>
        <h3>Результати викликів:</h3>
        {results.length === 0 ? (
          <p style={{ color: '#666' }}>Поки що немає результатів. Викличте функцію або запустіть тести.</p>
        ) : (
          <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
            {results.map((result, index) => (
              <div 
                key={index} 
                style={{ 
                  padding: '10px', 
                  margin: '5px 0', 
                  backgroundColor: '#f8f9fa', 
                  border: '1px solid #dee2e6', 
                  borderRadius: '4px' 
                }}
              >
                <strong>Виклик #{result.call}:</strong> MagicFunction({result.params.join(', ')}) = <span style={{ color: '#007bff', fontWeight: 'bold' }}>{result.result}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MagicFunctionDemo;