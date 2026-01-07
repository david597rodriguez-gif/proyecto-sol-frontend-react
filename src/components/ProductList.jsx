// Componente ProductList
// Se encarga de mostrar la lista de productos disponibles
// Utiliza el componente ProductCard para cada producto

import ProductCard from "./ProductCard";

function ProductList() {
  // Datos simulados de productos (mock)
  // Basados en el caso de uso: Consultar productos
  const productos = [
    {
      id: 1,
      nombre: "Concentrado Premium",
      descripcion: "Alimento balanceado para perros",
      precio: 85000
    },
    {
      id: 2,
      nombre: "Vitaminas Caninas",
      descripcion: "Suplemento vitamínico para mascotas",
      precio: 42000
    },
    {
      id: 3,
      nombre: "Shampoo dermatologico",
      descripcion: "Cuidado e higiene para tu mascota",
      precio: 28000
    },
    {
      id: 3,
      nombre: "concentrado gato ",
      descripcion: "Alimento",
      precio: 29000
    },
    {
      id: 3,
      nombre: "Shampoo Antipulgas",
      descripcion: "Cuidado e higiene para tu mascota",
      precio: 28000
    },
    {
      id: 3,
      nombre: "Shampoo Antipulgas",
      descripcion: "Cuidado e higiene para tu mascota",
      precio: 28000
    }
  ];

  return (
    <section style={{ display: "flex", gap: "20px", padding: "20px" }}>
      {productos.map((producto) => (
        <ProductCard key={producto.id} producto={producto} />
      ))}
    </section>
  );
}

// Exportación del componente
export default ProductList;
