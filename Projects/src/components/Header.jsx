function Header({ cartCount }) {
  return (
    <header className="header">
      <div className="logo">
        🌸 <span>Flower Bouquet Shop</span>
      </div>

      <nav className="nav">
        <span>Home</span>
        <span>About</span>
        <span>Cart ({cartCount})</span>
      </nav>
    </header>
  )
}

export default Header
