import { useState } from "react"
import { flowers } from "../data/flowers"

const VISIBLE_CARDS = 4
const CARD_WIDTH = 280 // must match CSS

function FlowerSlider() {
  const [index, setIndex] = useState(0)

  const next = () => {
    if (index < flowers.length - VISIBLE_CARDS) {
      setIndex(index + 1)
    }
  }

  const prev = () => {
    if (index > 0) {
      setIndex(index - 1)
    }
  }

  return (
    <span className="slider-wrapper">
      <button className="nav-btn" onClick={prev}>◀</button>

      <div className="slider-window">
        <div
          className="slider-track"
          style={{ transform: `translateX(-${index * CARD_WIDTH}px)` }}
        >
          {flowers.map((flower, i) => (
            <div className="card" key={i}>
              <img src={flower.img} alt={flower.name} />
              <h3>{flower.name}</h3>
              <p>₹{flower.price}</p>
              <button className="cart-btn">Add to Cart</button>
            </div>
          ))}
        </div>
      </div>

      <button className="nav-btn" onClick={next}>▶</button>
    </span>
  )
}

export default FlowerSlider
