import React, { Suspense } from "react";
import "./App.css";

// Dynamically import the ProductList exposed by productsApp
const RemoteProductList = React.lazy(() => import("productsApp/ProductList"));

function App(): React.ReactElement {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🛒 E-Commerce Shell (Host - Port 3000)</h1>
      </header>

      <main className="app-main">
        <h2>Welcome to the Store</h2>
        <Suspense
          fallback={<div className="loading">Loading Remote Products...</div>}
        >
          <RemoteProductList />
        </Suspense>
      </main>
    </div>
  );
}

export default App;
