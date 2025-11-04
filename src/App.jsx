import React, { useState, useEffect } from "react";

/*function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>🛍️ Product List</h2>

      <table border="1" cellPadding="8" cellSpacing="0">
        <thead>
          <tr style={{ background: "#f0f0f0" }}>
            <th>ID</th>
            <th>Title</th>
            <th>Price ($)</th>
            <th>Category</th>
            <th>Image</th>
            <th>Rating</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          {products.length > 0 ? (
            products.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.title}</td>
                <td>{item.price}</td>
                <td>{item.category}</td>
                <td>
                  <img
                    src={item.image}
                    alt={item.title}
                    width="50"
                    height="50"
                  />
                </td>
                <td>{item.rating.rate}</td>
                <td>{item.description}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7">Loading...</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ProductList;



function App() {
  const handleOpen = () => {
    // Option 1: Same tab me open hoga
    //window.location.href = "http://20.196.25.19/AiraxSol/Dashboard/ShowScreen";

    // Option 2: (Optional) Agar nayi tab me kholna chaho:
     window.open("http://20.196.25.19/AiraxSol/Dashboard/ShowScreen", "_blank");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Welcome to My Software</h1>
      <button
        onClick={handleOpen}
        style={{
          padding: "10px 20px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Go to Login Page
      </button>
    </div>
  );
}

export default App;*/


const handle  = () =>{
  
}