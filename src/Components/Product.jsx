function Product({ product, onIncrement, onDecrement, deleteItem }) {
  return (
    <div className="card shadow-sm m-3" style={{ width: "18rem" }}>
      {/* Card Header */}
      <div className="card-header d-flex justify-content-between align-items-center">
        <span className="fw-semibold">ID: {product.id}</span>
        <i
          onClick={() => deleteItem(product.id)}
          className="fa-solid fa-trash text-danger"
          style={{ cursor: "pointer" }}
          title="Remove product"
        ></i>
      </div>

      {/* Card Body */}
      <div className="card-body text-center">
        <img
          src={`https://placehold.co/140x140?text=${encodeURIComponent(
            product.Name
          )}`}
          alt={product.Name}
          className="img-fluid rounded mb-3"
        />

        <h5 className="card-title">{product.Name}</h5>

        <p className="fw-bold text-success fs-5">₹ {product.Price}</p>

        {/* Quantity Control */}
        <div className="btn-group mb-3">
          <button
            className="btn btn-outline-secondary"
            disabled={product.Quantity === 0}
            onClick={() => onDecrement(product.id)}
          >
            −
          </button>

          <button className="btn btn-light" disabled>
            {product.Quantity}
          </button>

          <button
            className="btn btn-outline-secondary"
            onClick={() => onIncrement(product.id)}
          >
            +
          </button>
        </div>

        {/* Action Button */}
        <div>
          <button className="btn btn-primary w-100">Add to Cart</button>
        </div>
      </div>
    </div>
  );
}

export default Product;
