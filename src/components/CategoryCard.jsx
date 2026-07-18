function CategoryCard({emoji, title}){

  return (

    <div className="category-card">

      <h1>{emoji}</h1>

      <h3>{title}</h3>

    </div>

  );

}

export default CategoryCard;