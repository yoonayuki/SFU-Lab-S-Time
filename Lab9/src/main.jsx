import React from "react";
import { createRoot } from "react-dom/client";
import { Provider, useSelector, useDispatch } from "react-redux";
import { AppView } from "./components.jsx";
import { store, productActions, postActions } from "./store.js";
function App() {
  const products = useSelector((s) => s.products),
    posts = useSelector((s) => s.posts),
    dispatch = useDispatch();
  return (
    <AppView
      number={9}
      products={products}
      posts={posts}
      saveProduct={(p) => dispatch(productActions.save(p))}
      removeProduct={(id) => dispatch(productActions.remove(id))}
      addPost={(p) => dispatch(postActions.add(p))}
      removePost={(id) => dispatch(postActions.remove(id))}
    />
  );
}
createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <App />
  </Provider>,
);
