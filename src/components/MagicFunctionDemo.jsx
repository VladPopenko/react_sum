import React, { useState } from 'react';
import MagicFunction from './MagicFunction';

const MagicFunctionDemo = () => {
  const [inputValues, setInputValues] = useState(['']);
  const [results, setResults] = useState([]);
  const [currentResult, setCurrentResult] = useState(null);

  const addInput = () => {
    setInputValues([...inputValues, '']);
  };

  const removeInput = index => {
    if (inputValues.length > 1) {
      const newInputs = inputValues.filter((_, i) => i !== index);

      setInputValues(newInputs);
    }
  };

  const updateInput = (index, value) => {
    const newInputs = [...inputValues];

    newInputs[index] = value;
    setInputValues(newInputs);
  };

  const callMagicFunction = () => {
    // Перетворюємо рядки в потрібний формат для передачі в функцію
    const args = inputValues.map(val => {
      // Якщо рядок порожній, передаємо undefined
      if (val.trim() === '') return undefined;
      // Якщо це число, повертаємо число
      if (!isNaN(val) && val.trim() !== '') return parseFloat(val);

      // Інакше повертаємо рядок як є
      return val;
    });

    const result = MagicFunction(...args);

    setCurrentResult(result);

    // Додаємо до історії результатів
    setResults(prev => [
      ...prev,
      {
        inputs: [...inputValues],
        result,
        lastResult:
          MagicFunction.getLastResult() -
          result +
          MagicFunction.getLastResult(),
      },
    ]);
  };

  const resetFunction = () => {
    MagicFunction.reset();
    setResults([]);
    setCurrentResult(null);
  };

  const clearInputs = () => {
    setInputValues(['']);
  };

  return (
    <div className="container mt-4">
      <div className="card">
        <div className="card-header">
          <h2 className="title is-4">MagicFunction Демонстрація</h2>
        </div>
        <div className="card-content">
          <div className="content">
            <h3 className="subtitle is-5">Як працює функція:</h3>
            <ul>
              <li>Приймає будь-яку кількість параметрів</li>
              <li>Повертає суму всіх заданих параметрів</li>
              <li>Не-числові параметри вважаються рівними 0</li>
              <li>Кожен наступний виклик додає до суми попередній результат</li>
            </ul>
          </div>

          <div className="field">
            <label className="label">Параметри функції:</label>
            {inputValues.map((value, index) => (
              <div key={index} className="field has-addons mb-2">
                <div className="control is-expanded">
                  <input
                    className="input"
                    type="text"
                    placeholder={`Параметр ${index + 1} (число, рядок, або порожнє)`}
                    value={value}
                    onChange={e => updateInput(index, e.target.value)}
                    data-cy={`input-${index}`}
                  />
                </div>
                <div className="control">
                  <button
                    className="button is-danger"
                    onClick={() => removeInput(index)}
                    disabled={inputValues.length === 1}
                  >
                    <i className="fas fa-minus" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="field is-grouped">
            <div className="control">
              <button
                className="button is-info"
                onClick={addInput}
                data-cy="add-param-button"
              >
                <i className="fas fa-plus" /> Додати параметр
              </button>
            </div>
            <div className="control">
              <button
                className="button is-primary"
                onClick={callMagicFunction}
                data-cy="call-function-button"
              >
                <i className="fas fa-magic" /> Викликати MagicFunction
              </button>
            </div>
            <div className="control">
              <button
                className="button is-warning"
                onClick={clearInputs}
                data-cy="clear-inputs-button"
              >
                <i className="fas fa-eraser" /> Очистити поля
              </button>
            </div>
            <div className="control">
              <button
                className="button is-danger"
                onClick={resetFunction}
                data-cy="reset-button"
              >
                <i className="fas fa-redo" /> Скинути функцію
              </button>
            </div>
          </div>

          {currentResult !== null && (
            <div className="notification is-success" data-cy="current-result">
              <strong>Поточний результат: {currentResult}</strong>
              <br />
              <small>
                Збережене значення для наступного виклику:{' '}
                {MagicFunction.getLastResult()}
              </small>
            </div>
          )}

          {results.length > 0 && (
            <div className="mt-4">
              <h4 className="subtitle is-6">Історія викликів:</h4>
              <div className="table-container">
                <table
                  className="table is-fullwidth is-striped"
                  data-cy="history-table"
                >
                  <thead>
                    <tr>
                      <th>№</th>
                      <th>Параметри</th>
                      <th>Результат</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.map((entry, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>
                          {entry.inputs.map((input, i) => (
                            <span key={i} className="tag is-light mr-1">
                              {input === '' ? 'порожнє' : input}
                            </span>
                          ))}
                        </td>
                        <td className="has-text-weight-bold">{entry.result}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MagicFunctionDemo;
