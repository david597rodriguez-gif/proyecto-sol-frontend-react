// Componente ProductCard
// Representa una tarjeta individual de un producto
// Recibe la información del producto por medio de props

function ProductCard({ producto }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "15px", width: "200px" }}>
      <h3>{producto.nombre}</h3>
      <p>{producto.descripcion}</p>
      <strong>${producto.precio}</strong>
    </div>
  );
}

// Exportación del componente
export default ProductCard;
