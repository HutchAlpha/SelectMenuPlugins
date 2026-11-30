// src/SelectMenuPlugins.jsx
import { useState } from 'react';
import './style.scss';

function SelectMenuPlugins({ 
  className = '',
  options = ['ananas', 'pomme', 'fraise', 'poire'], 
  placeholder = 'Sélectionner',
  onChange 
}) {
  const [ouvert, setOuvert] = useState(false);
  const [selection, setSelection] = useState(null);

  const handleSelect = (valeur) => {
    setSelection(valeur);
    setOuvert(false);
    if (onChange) {
      onChange(valeur);
    }
  };

  return (
    <section className={`SelectMenuPlugins ${className}`}>
      <button 
        type="button"
        className="SelectMenuPlugins__selecteur" 
        onClick={() => setOuvert(!ouvert)}
      >
        {selection || placeholder}
      </button>

      {ouvert && (
        <ul className="SelectMenuPlugins__selecteurUl">
          {options.map((donnee, index) => (
            <li 
              key={index} 
              className="SelectMenuPlugins__selecteurLi"
              onClick={() => handleSelect(donnee)}
            >
              | {donnee}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default SelectMenuPlugins;
