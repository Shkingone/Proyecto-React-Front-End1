import CategoryCard from '../components/CategoryCard'

function Home() {
  const categories = ["electronica", "vehiculos", "servicios"];

  return (
    <div>
      <h1> Bienvenido a Nuestra Tienda</h1>

      <div className="categories-container">
        {categories.map((category) => (
          <CategoryCard 
          key={category} 
          name={category} 
          />
        ))}
      </div>
    </div>
  );
}

export default Home;