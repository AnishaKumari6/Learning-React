import { useState } from "react";
import Header from "./components/Header";
import FlowerSlider from "./components/FlowerSlider";
import { flowers } from "./data/flowers";

function App() {
  const [cart, setCart] = useState({});

  const addToCart = (id) => {
    setCart((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  const removeFromCart = (id) => {
    setCart((prev) => {
      const copy = { ...prev };
      if (copy[id] > 1) copy[id]--;
      else delete copy[id];
      return copy;
    });
  };

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);

  return (
    <>
      <Header cartCount={cartCount} />
      <FlowerSlider
        flowers={flowers}
        cart={cart}
        addToCart={addToCart}
        removeFromCart={removeFromCart}
      />
    </>
  );
}

export default App;
