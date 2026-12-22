import { createStore, combineReducers } from "redux";
export const productActions = {
  save: (p) => ({ type: "products/save", payload: p }),
  remove: (id) => ({ type: "products/remove", payload: id }),
};
export const postActions = {
  add: (p) => ({ type: "posts/add", payload: p }),
  remove: (id) => ({ type: "posts/remove", payload: id }),
};
export function productReducer(
  state = [
    { id: "p1", name: "Хлеб", price: 65, quantity: 2 },
    { id: "p2", name: "Молоко", price: 90, quantity: 1 },
  ],
  action,
) {
  switch (action.type) {
    case "products/save":
      return state.some((p) => p.id === action.payload.id)
        ? state.map((p) => (p.id === action.payload.id ? action.payload : p))
        : [...state, action.payload];
    case "products/remove":
      return state.filter((p) => p.id !== action.payload);
    default:
      return state;
  }
}
export function postReducer(
  state = [
    {
      id: "post-1",
      title: "Первая публикация",
      body: "Изучаем Redux и централизованное состояние.",
      date: "2026-12-22T00:00:00.000Z",
    },
  ],
  action,
) {
  switch (action.type) {
    case "posts/add":
      return [action.payload, ...state];
    case "posts/remove":
      return state.filter((p) => p.id !== action.payload);
    default:
      return state;
  }
}
export const store = createStore(combineReducers({ products: productReducer, posts: postReducer }));
