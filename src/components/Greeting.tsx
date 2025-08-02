import React from 'react';

// Interface pour les props du composant
interface GreetingProps {
  name: string;
}

// Composant fonctionnel avec typage TypeScript
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;
