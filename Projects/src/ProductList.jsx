import React, { useState } from "react";

const productsData = [
  { id: 1, name: "Mobile", price: 15000 },
  { id: 2, name: "Fridge", price: 10000 },
  { id: 3, name: "AC", price: 30000 }
];

function ProductDashboard() {
  const [cart, setCart] = useState([]);

  const toggleCart = (product) => {
    const exists = cart.some(item => item.id === product.id);

    if (exists) {
      setCart(cart.filter(item => item.id !== product.id));
    } else {
      setCart([...cart, product]);
    }
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{
      maxWidth: "700px",
      margin: "40px auto",
      padding: "20px",
      backgroundColor: "#fff",
      borderRadius: "10px",
      boxShadow: "0 6px 15px rgba(0,0,0,0.1)"
    }}>
      <h2 style={{ textAlign: "center" }}>🛒 Product Dashboard</h2>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ backgroundColor: "#333", color: "#fff" }}>
            <th style={{ padding: "10px" }}>Product</th>
            <th style={{ padding: "10px" }}>Price (₹)</th>
            <th style={{ padding: "10px" }}>Action</th>
          </tr>
        </thead>

        <tbody>
          {productsData.map(product => {
            const isInCart = cart.some(item => item.id === product.id);

            return (
              <tr key={product.id} style={{ borderBottom: "1px solid #ddd" }}>
                <td style={{ padding: "10px" ,color: "#080808",}}>{product.name}</td>
                <td style={{ padding: "10px",color: "#080808", }}>{product.price}</td>
                <td style={{ padding: "10px",color: "#080808", }}>
                  <button
                    onClick={() => toggleCart(product)}
                    style={{
                      padding: "8px 14px",
                      border: "none",
                      borderRadius: "5px",
                      cursor: "pointer",
                      color: "#faf7f7",
                      backgroundColor: isInCart ? "#e74c3c" : "#2ecc71"
                    }}
                  >
                    {isInCart ? "Remove from Cart" : "Add to Cart"}
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <h3 style={{
        marginTop: "20px",
        textAlign: "right",
        backgroundColor: "#554848",
        padding: "10px",
        borderRadius: "6px"
      }}>
        Total: ₹{total}
      </h3>
    </div>
  );
}

export default ProductDashboard;
