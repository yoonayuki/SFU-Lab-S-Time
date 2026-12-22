import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { AppView, seedProducts, seedPosts } from "./components.jsx";
function App() {
  const [products, setProducts] = useState(seedProducts),
    [posts, setPosts] = useState(seedPosts);
  return (
    <AppView
      number={8}
      products={products}
      posts={posts}
      saveProduct={(p) =>
        setProducts((list) =>
          list.some((x) => x.id === p.id) ? list.map((x) => (x.id === p.id ? p : x)) : [...list, p],
        )
      }
      removeProduct={(id) => setProducts((list) => list.filter((p) => p.id !== id))}
      addPost={(p) => setPosts((list) => [p, ...list])}
      removePost={(id) => setPosts((list) => list.filter((p) => p.id !== id))}
    />
  );
}
createRoot(document.getElementById("root")).render(<App />);
