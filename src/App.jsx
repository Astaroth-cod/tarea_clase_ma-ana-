import { useState } from 'react';
import Datos from './datos';
import Resultado from './resultados';
import './App.css';

function App() {
  
  const [datosCompra, setDatosCompra] = useState(null);

 
  const procesarResultado = (datos) => {
    setDatosCompra(datos);
  };

  return (
    <div className="app-container">
      <h2>OBJETIVO DE LA CLASE</h2>
      <div className="componentes-wrapper">
        {/* Pasamos la función como prop al componente de entrada */}
        <Datos onCalcular={procesarResultado} />
        
        {/* Solo renderizamos el resultado si hay datos */}
        {datosCompra && <Resultado datos={datosCompra} />}
      </div>
    </div>
  );
}

export default App;