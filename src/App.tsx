import React from 'react';
import Greeting from './components/Greeting';
import Counter from './components/Counter';

const App: React.FC = () => {
  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Mon application React avec TypeScript</h1>
      <Greeting name="Ahmed" />
      <Counter />
    </div>
  );
};

export default App;

