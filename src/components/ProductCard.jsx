function ProductCard({ name, price, image, description, newRelease = false }) {

  function truncateText(text, maxLength = 500) {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength) + "...";
  }

  console.log(newRelease)

  return (
    <div
      className="card"
      style={{
        backgroundImage: `url(${image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}
    >
        {newRelease && 
        <div className="card-badge">News Jeu</div>
        }
      <div className="card-body">
        <h2>{name}</h2>
        <p>{truncateText(description)}</p>
        <p className="price">{price}€</p>
      </div>
    </div>
  );
}

export default ProductCard;
