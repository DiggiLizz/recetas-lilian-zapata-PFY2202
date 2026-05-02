import React from 'react'; // instrumental basico para la cirugia
import ListaRecetas from './data/ListaRecetas.jsx'; // injerto del nuevo organo vital
import './App.css'; // aseo y estetica del paciente

function App() {
  return (
    <div className="App">
      {/* ingreso del paciente a la sala de examen*/}
      <main>
        <ListaRecetas /> 
      </main>
    </div>
  );
}

export default App; // alta medica del componente raiz