import React from 'react';
import './App.scss';
import { Sum } from './components/Sum/Sum';
import { MagicFunctionDemo } from './components/MagicFunctionDemo/MagicFunctionDemo';

export const App = () => (
  <>
    <div style={{ marginBottom: '30px' }}>
      <h2>🎩 MagicFunction - Інтерактивна демонстрація</h2>
      <MagicFunctionDemo />
    </div>
    
    <div style={{ borderTop: '2px solid #eee', paddingTop: '20px' }}>
      <h2>➕ Оригінальні компоненти Sum</h2>
      <Sum a={2} b={3} />
      <Sum a={-5} b={5} />
      <Sum a={10} b={0} />
      <Sum a={0} b={5} />
      <Sum a={0} b={0} />
    </div>
  </>
);
