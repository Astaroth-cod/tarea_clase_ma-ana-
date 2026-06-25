import { useState } from 'react';

function Datos({ onCalcular }) {
  const [nombre, setNombre] = useState('');
  const [valor, setValor] = useState('');
  const [cantidad, setCantidad] = useState('');

  const manejarEnvio = (e) => {
    e.preventDefault();
    // Enviamos los datos al componente padre convirtiendo los números
    onCalcular({
      nombre,
      valor: parseFloat(valor),
      cantidad: parseInt(cantidad, 10)
    });
  };

  return (
    <div className="componente-caja">
      <h3>Componente datos:</h3>
      <form onSubmit={manejarEnvio}>
        <div>
          <label>Nombre Producto: </label>
          <input 
            type="text" 
            value={nombre} 
            onChange={(e) => setNombre(e.target.value)} 
            required 
          />
        </div>
        <div>
          <label>Valor: </label>
          <input 
            type="number" 
            value={valor} 
            onChange={(e) => setValor(e.target.value)} 
            required 
            min="0"
          />
        </div>
        <div>
          <label>Cantidad: </label>
          <input 
            type="number" 
            value={cantidad} 
            onChange={(e) => setCantidad(e.target.value)} 
            required 
            min="1"
          />
        </div>
        <button type="submit">RESULTADO</button>
      </form>
    </div>
  );
}

export default Datos;