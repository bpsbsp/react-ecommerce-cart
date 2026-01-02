import { useState } from "react";
import Product from "./Product";

function ECommerceCart() {
  const [Products, setProducts] = useState([
    { id: 1, Name: "Iphone", Price: 200, Quantity: 0 },
    { id: 2, Name: "Samsung", Price: 150, Quantity: 0 },
    { id: 3, Name: "OnePlus", Price: 100, Quantity: 0 },
    { id: 4, Name: "Nokia", Price: 50, Quantity: 0 },
    { id: 5, Name: "Sony", Price: 80, Quantity: 0 },
    { id: 6, Name: "LG", Price: 70, Quantity: 0 },
  ]);

  const incrementQuantity = (productId) => {
    const updatedProducts = Products.map((product) => {
      if (product.id === productId) {
        return { ...product, Quantity: product.Quantity + 1 };
      }
      return product;
    });
    setProducts(updatedProducts);
  };

  const decrementQuantity = (productId) => {
    const updatedProducts = Products.map((product) => {
      if (product.id === productId && product.Quantity > 0) {
        return { ...product, Quantity: product.Quantity - 1 };
      }
      return product;
    });
    setProducts(updatedProducts);
  };

  const removeItem = (productId) => {
    const updatedProducts = Products.filter(
      (product) => product.id !== productId
    );
    setProducts(updatedProducts);
  };

  return (
    <>
      <div className="shadow-sm p-3 mb-4 bg-body rounded mt-5 d-flex justify-content-between align-items-center">
        <h4 className="mb-0">Shopping Cart</h4>
        <span className="badge bg-primary fs-6">{Products.length}</span>
      </div>

      <div>
        {/* <Product product={cart[0]} /> */}
        <div className="d-flex flex-wrap justify-content-center">
          {Products.map((product) => (
            <Product
              key={product.id}
              product={product}
              onIncrement={incrementQuantity}
              onDecrement={decrementQuantity}
              deleteItem={removeItem}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default ECommerceCart;
