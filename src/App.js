import './App.css';

// Mock product data
const products = [
  { id: 1, name: 'Laptop', category: 'Electronics', price: 899.99, quantity: 5 },
  { id: 2, name: 'Desk Chair', category: 'Furniture', price: 249.99, quantity: 120 },
  { id: 3, name: 'Monitor', category: 'Electronics', price: 349.99, quantity: 45 },
  { id: 4, name: 'Keyboard', category: 'Accessories', price: 79.99, quantity: 67 },
  { id: 5, name: 'Mouse', category: 'Accessories', price: 29.99, quantity: 82 }
];

function App() {
  return (
    <div className="App">
      <h1>Inventory Dashboard</h1>
      <table className="inventory-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => {
            const isLowStock = product.quantity < 10;
            return (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.name}</td>
                <td>{product.category}</td>
                <td>${product.price.toFixed(2)}</td>
                <td>{product.quantity}</td>
                <td className={isLowStock ? 'low-stock' : 'in-stock'}>
                  {isLowStock ? 'Low Stock' : 'In Stock'}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default App;
