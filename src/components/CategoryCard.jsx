import {Link} from 'react-router-dom'

function CategoryCard({name}) {
  return (
    <Link to={`/category/${name}`}>
      <div className="category-card">
        <h2>{name}</h2>
      </div>
    </Link>
  );
}

export default CategoryCard;