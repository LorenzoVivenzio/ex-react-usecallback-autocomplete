import { useCallback, useEffect, useState } from "react"
import "./App.css"

export default function App() {
  const [search, setSearch] = useState([])
  const [query, setQuery] = useState("")
  const [selectedProduct, setSelectedProduct] = useState(null) 


  const debounce = (callback, delay) => {
    let timer;
    return (value) => {
      clearTimeout(timer);
      timer = setTimeout(() => callback(value), delay);
    };
  };

  const fetchProducts = async (searchQuery) => {
    if (searchQuery.trim() === "") {
      setSearch([]);
      return;
    }
    try {
      const response = await fetch(`http://localhost:3333/products?search=${searchQuery}`);
      const data = await response.json();
      setSearch(data);
    } catch (error) {
      console.error(error);
    }
  };

  const debouncedFetch = useCallback(debounce((val) => fetchProducts(val), 500), []);

  useEffect(() => {
    debouncedFetch(query);
  }, [query, debouncedFetch]);



  const handleSelectProduct = async (id) => {
    try {
      const response = await fetch(`http://localhost:3333/products/${id}`);
      const data = await response.json();
      
      setSelectedProduct(data); 
      setSearch([]);           
      setQuery("");             
    } catch (error) {
      console.error("Errore nel recupero dettagli:", error);
    }
  };

  return (
    <div className="search-container">
      <input
        className="search-input"
        type="search"
        placeholder="Cerca un prodotto..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      
      {search.length > 0 && (
        <ul className="suggestions-list">
          {search.map((product) => (
            <li 
              key={product.id} 
              className="suggestion-item"
              onClick={() => handleSelectProduct(product.id)} 
            >
              {product.name}
            </li>
          ))}
        </ul>
      )}

      {selectedProduct && (
        <div className="product-card">
          <img src={selectedProduct.image} alt={selectedProduct.name} />
          <div className="product-info">
            <h2>{selectedProduct.name}</h2>
            <p className="price">{selectedProduct.price}€</p>
            <p className="description">{selectedProduct.description}</p>
          </div>
        </div>
      )}
    </div>
  )
}
