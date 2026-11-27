import { useState } from 'react'
import "./style.scss";

function SelectMenuPlugins() {
  const donneeSelecteur = ['ananas', 'pomme', 'fraise', 'poire'];

  const [ouvert, setOuvert] = useState(false);
  
  return (
    <>
      <section id="SelectMenuPlugins">
        <button className="SelectMenuPlugins__selecteur" id="selecteur" onClick={() => setOuvert(!ouvert)}>
          Sélectionner
        </button>

        {ouvert && (
          <ul className="SelectMenuPlugins__selecteurUl">
            {donneeSelecteur.map((donnees, index) => (
              <li key={index} className="SelectMenuPlugins__selecteurLi">| {donnees}</li>
            ))}
          </ul>
        )}
      </section>
    </>
  )
}

export default SelectMenuPlugins