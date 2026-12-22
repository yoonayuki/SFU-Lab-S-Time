import React, { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Link,
  useNavigate,
  useParams,
  Navigate,
} from "react-router-dom";
import "./style.css";
const blank = { name: "", price: "", quantity: "" };
const money = (n) =>
  new Intl.NumberFormat("ru-RU", { style: "currency", currency: "RUB" }).format(n);
export const seedProducts = [
  { id: "p1", name: "Хлеб", price: 65, quantity: 2 },
  { id: "p2", name: "Молоко", price: 90, quantity: 1 },
];
export const seedPosts = [
  {
    id: "post-1",
    title: "Первая публикация",
    body: "Изучаем компоненты и состояние React.",
    date: "2026-12-22T00:00:00.000Z",
  },
];
export function Calculator({ products, save, remove }) {
  const [data, setData] = useState(blank),
    [edit, setEdit] = useState(null),
    [error, setError] = useState("");
  function start(p) {
    setEdit(p.id);
    setData({ name: p.name, price: String(p.price), quantity: String(p.quantity) });
    setError("");
  }
  function reset() {
    setData(blank);
    setEdit(null);
    setError("");
  }
  function submit(e) {
    e.preventDefault();
    if (
      !data.name.trim() ||
      data.price === "" ||
      !Number.isFinite(+data.price) ||
      +data.price <= 0 ||
      !Number.isInteger(+data.quantity) ||
      +data.quantity <= 0
    ) {
      setError("Введите название, положительную цену и целое количество.");
      return;
    }
    save({
      id: edit || crypto.randomUUID(),
      name: data.name.trim(),
      price: Math.round(+data.price * 100) / 100,
      quantity: +data.quantity,
    });
    reset();
  }
  return (
    <>
      <h2>Калькулятор продуктов</h2>
      <form className="panel" onSubmit={submit} noValidate>
        <div className="grid">
          {Object.entries({
            name: "Название",
            price: "Цена за единицу, ₽",
            quantity: "Количество",
          }).map(([k, label]) => (
            <label key={k}>
              {label}
              <input
                type={k === "name" ? "text" : "number"}
                step={k === "price" ? ".01" : "1"}
                min={k === "price" ? ".01" : "1"}
                value={data[k]}
                onChange={(e) => setData({ ...data, [k]: e.target.value })}
                required
              />
            </label>
          ))}
        </div>
        <p className="error" aria-live="polite">
          {error}
        </p>
        <div className="row">
          <button>{edit ? "Сохранить" : "Добавить"}</button>
          {edit && (
            <button type="button" className="secondary" onClick={reset}>
              Отмена
            </button>
          )}
        </div>
      </form>
      <div className="panel tablewrap">
        <table>
          <thead>
            <tr>
              <th>Название</th>
              <th>Цена</th>
              <th>Количество</th>
              <th>Стоимость</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} onDoubleClick={() => start(p)}>
                <td>{p.name}</td>
                <td>{money(p.price)}</td>
                <td>{p.quantity}</td>
                <td>{money(p.price * p.quantity)}</td>
                <td>
                  <div className="row">
                    <button className="secondary" onClick={() => start(p)}>
                      Изменить
                    </button>
                    <button
                      className="danger"
                      onClick={() => {
                        remove(p.id);
                        if (edit === p.id) reset();
                      }}
                    >
                      Удалить
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <h2 style={{ marginTop: 16 }}>
          Итого:{" "}
          {money(products.reduce((s, p) => s + Math.round(p.price * 100) * p.quantity, 0) / 100)}
        </h2>
      </div>
    </>
  );
}
export function PostForm({ add, onDone }) {
  const [title, setTitle] = useState(""),
    [body, setBody] = useState(""),
    [error, setError] = useState("");
  return (
    <form
      className="panel"
      onSubmit={(e) => {
        e.preventDefault();
        if (!title.trim() || !body.trim()) {
          setError("Заполните название и текст.");
          return;
        }
        add({
          id: crypto.randomUUID(),
          title: title.trim(),
          body: body.trim(),
          date: new Date().toISOString(),
        });
        setTitle("");
        setBody("");
        setError("");
        onDone?.();
      }}
    >
      <h2>Добавить публикацию</h2>
      <label>
        Название
        <input value={title} onChange={(e) => setTitle(e.target.value)} required />
      </label>
      <label>
        Текст
        <textarea value={body} onChange={(e) => setBody(e.target.value)} rows="5" required />
      </label>
      <p className="error">{error}</p>
      <button>Опубликовать</button>
    </form>
  );
}
export function PostList({ posts, remove, detail = false }) {
  return (
    <section>
      <h2>Публикации</h2>
      {posts.map((p) => (
        <article className="panel" key={p.id}>
          <h2>{detail ? <Link to={"/posts/" + p.id}>{p.title}</Link> : p.title}</h2>
          <p className="muted">{new Date(p.date).toLocaleString("ru-RU")}</p>
          <p style={{ whiteSpace: "pre-wrap" }}>{p.body}</p>
          <button className="danger" onClick={() => remove(p.id)}>
            Удалить
          </button>
        </article>
      ))}
      {!posts.length && <p>Публикаций пока нет.</p>}
    </section>
  );
}
function NewPost({ add }) {
  const navigate = useNavigate();
  return <PostForm add={add} onDone={() => navigate("/posts")} />;
}
function PostDetail({ posts, remove }) {
  const { id } = useParams(),
    navigate = useNavigate(),
    p = posts.find((p) => p.id === id);
  return p ? (
    <article className="panel">
      <Link to="/posts">← Назад к списку</Link>
      <h2>{p.title}</h2>
      <p className="muted">{new Date(p.date).toLocaleString("ru-RU")}</p>
      <p style={{ whiteSpace: "pre-wrap" }}>{p.body}</p>
      <button
        className="danger"
        onClick={() => {
          remove(id);
          navigate("/posts");
        }}
      >
        Удалить
      </button>
    </article>
  ) : (
    <p>
      Публикация не найдена. <Link to="/posts">Вернуться</Link>
    </p>
  );
}
export function AppView({
  number,
  products,
  posts,
  saveProduct,
  removeProduct,
  addPost,
  removePost,
}) {
  return (
    <BrowserRouter>
      <main>
        <h1>
          ЛР №{number} — {number === 9 ? "Redux" : "React"}
        </h1>
        <nav>
          <NavLink to="/calculator">1. Калькулятор</NavLink>
          <NavLink to="/single">2. Посты на одной странице</NavLink>
          <NavLink to="/posts">3. Список постов</NavLink>
          <NavLink to="/new">Добавить пост</NavLink>
        </nav>
        <Routes>
          <Route
            path="/calculator"
            element={<Calculator products={products} save={saveProduct} remove={removeProduct} />}
          />
          <Route
            path="/single"
            element={
              <>
                <PostForm add={addPost} />
                <PostList posts={posts} remove={removePost} />
              </>
            }
          />
          <Route
            path="/posts"
            element={
              <>
                <Link className="btn" to="/new">
                  Новая публикация
                </Link>
                <PostList posts={posts} remove={removePost} detail />
              </>
            }
          />
          <Route path="/new" element={<NewPost add={addPost} />} />
          <Route path="/posts/:id" element={<PostDetail posts={posts} remove={removePost} />} />
          <Route path="*" element={<Navigate to="/calculator" replace />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
