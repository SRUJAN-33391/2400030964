import { useState } from 'react';
import './App.css';

function App() {
  const products = [
    {
      id: 1,
      name: 'Laptop',
      price: '₹60,000',
      shortDesc: 'Powerful laptop for students',
      fullDesc: 'This laptop comes with 16GB RAM, 512GB SSD, and Intel i7 processor.',
      image: 'https://via.placeholder.com/200'
    },
    {
      id: 2,
      name: 'Headphones',
      price: '₹2,000',
      shortDesc: 'Wireless Bluetooth headphones',
      fullDesc: 'Comfortable ear cups, long battery life, and crystal clear sound.',
      image: 'https://via.placeholder.com/200'
    }
  ];

  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div className="App">
      <h2>KL University Store</h2>
      <div className="product-list">
        {products.map((p) => (
          <div key={p.id} className="product" onClick={() => setSelectedProduct(p)}>
            <h3>{p.name}</h3>
            <p>{p.price}</p>
            <p>{p.shortDesc}</p>
          </div>
        ))}
      </div>

      {selectedProduct && (
        <div className="popup">
          <div className="popup-content">
            <button onClick={() => setSelectedProduct(null)}>X</button>
            <h2>{selectedProduct.name}</h2>
            <img src={selectedProduct.image} alt={selectedProduct.name} />
            <p>{selectedProduct.fullDesc}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
