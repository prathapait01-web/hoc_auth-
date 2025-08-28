import React, { useEffect, useState } from 'react';
import withAuth from '../components/withAuth';

function Dashboard() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    
    const fetchProducts = async () => {
      const dummyProducts = [
        { id: 1, name: 'Laptop', price: 1200, image: 'https://tse4.mm.bing.net/th/id/OIP.jtS23CrdNk0SdkIahKlOqwHaEo?rs=1&pid=ImgDetMain&o=7&rm=3' },
        { id: 2, name: 'Phone', price: 700, image: 'https://www.giztop.com/media/catalog/product/cache/97cc1143d2e20f2b0c8ea91aaa12053c/x/1/x100-blue-1.jpg' },
        { id: 3, name: 'Watch', price: 200, image: 'https://tse1.mm.bing.net/th/id/OIP.skiYNyRV797KblMUhGYplAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3' },
      ];
      setProducts(dummyProducts);
    };
    fetchProducts();
  }, []);

  return (
    <div style={styles.container}>
      <h2>Dashboard</h2>
      <div style={styles.grid}>
        {products.map((p) => (
          <div key={p.id} style={styles.card}>
            <img src={p.image} alt={p.name} style={styles.image} />
            <h3>{p.name}</h3>
            <p>${p.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '900px',
    margin: '50px auto',
    textAlign: 'center',
  },
  grid: {
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
    flexWrap: 'wrap',
    marginTop: '20px',
  },
  card: {
    padding: '15px',
    border: '1px solid #ccc',
    borderRadius: '10px',
    width: '200px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
  },
  image: {
    width: '100%',
    borderRadius: '8px',
  },
};

export default withAuth(Dashboard); // <-- Wrapped with HOC
