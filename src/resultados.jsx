function Resultado({ datos }) {
  const { nombre, valor, cantidad } = datos;
  
  const subtotal = valor * cantidad;
  const tieneDescuento = cantidad > 3;
  
  // Cálculo del total a pagar según la regla de negocio
  const descuento = tieneDescuento ? subtotal * 0.10 : 0;
  const totalPagar = subtotal - descuento;

  return (
    <div className="componente-caja">
      <h3>Componente resultado:</h3>
      <p><strong>Producto:</strong> {nombre}</p>
      <p><strong>A PAGAR:</strong> ${totalPagar.toFixed(2)}</p>
      
      {/* Renderizado condicional para el texto y el color */}
      {tieneDescuento ? (
        <p style={{ color: 'green', fontWeight: 'bold' }}>
          "Tiene Descuento" (10% aplicado)
        </p>
      ) : (
        <p style={{ color: 'red', fontWeight: 'bold' }}>
          "No tiene descuento"
        </p>
      )}
    </div>
  );
}

export default Resultado;