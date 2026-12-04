"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  checkout,
  initialStore,
  parseStore,
  salesCsv,
  validProduct,
  type Store,
  type Product,
  type Sale,
} from "@/lib/demos/kopi-rute";
import "./pos.css";
const KEY = "kopi-rute-demo-v1";
const money = (n: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);
const fresh = () => structuredClone(initialStore);
export function KopiRutePOS() {
  const [store, setStore] = useState<Store>(fresh);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  const [tab, setTab] = useState("Register");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [payment, setPayment] = useState<Sale["payment"]>("cash");
  const [receipt, setReceipt] = useState<Sale | null>(null);
  const [editing, setEditing] = useState<Product | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  // Hydrate browser-only persistence after SSR; never read storage during server rendering.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = localStorage.getItem(KEY);
        if (saved) setStore(parseStore(saved));
      } catch (e) {
        setError(e instanceof Error ? e.message : "Storage is unavailable.");
      }
      setReady(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);
  function save(next: Store) {
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
      setStore(next);
      setError("");
      return true;
    } catch {
      setError("Browser storage is full or blocked. The change was not saved.");
      return false;
    }
  }
  function add(p: Product) {
    setReceipt(null);
    setCart((c) => ({ ...c, [p.id]: Math.min((c[p.id] ?? 0) + 1, p.stock) }));
  }
  const lines = store.products.filter((p) => cart[p.id] > 0);
  const total = lines.reduce((s, p) => s + p.price * cart[p.id], 0);
  const revenue = store.sales.reduce((s, t) => s + t.total, 0);
  function complete() {
    try {
      const next = checkout(
        store,
        cart,
        payment,
        crypto.randomUUID(),
        new Date().toISOString(),
      );
      if (save(next)) {
        setReceipt(next.sales[0]);
        setCart({});
      }
    } catch (e) {
      setError((e as Error).message);
    }
  }
  function exportSales() {
    const url = URL.createObjectURL(
      new Blob([salesCsv(store.sales)], { type: "text/csv;charset=utf-8" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "kopi-rute-demo-sales.csv";
    a.click();
    URL.revokeObjectURL(url);
  }
  function editProduct(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!editing) return;
    const data = new FormData(e.currentTarget);
    const p = {
      ...editing,
      name: String(data.get("name")).trim(),
      category: String(data.get("category")),
      price: Number(data.get("price")),
      stock: Number(data.get("stock")),
    };
    if (!validProduct(p))
      return setError(
        "Enter a product name, positive whole-rupiah price, and non-negative whole stock.",
      );
    const exists = store.products.some((x) => x.id === p.id);
    if (!exists && store.products.length >= 100)
      return setError("This demo supports up to 100 products.");
    if (
      save({
        ...store,
        products: exists
          ? store.products.map((x) => (x.id === p.id ? p : x))
          : [...store.products, p],
      })
    ) {
      setEditing(null);
      setCart({});
    }
  }
  return (
    <div className="kopi-app">
      <div className="kopi-notice">
        Historical brand · New browser POS demonstration · Sample menu and
        prices · No real payments or customer data
      </div>
      <header className="kopi-header">
        <Link href="/work/kopi-rute" className="kopi-logo">
          kopi rute<span>OPERATIONS STUDIO</span>
        </Link>
        <Link href="/">Back to portfolio ↗</Link>
      </header>
      <div className="kopi-layout">
        <aside className="kopi-sidebar">
          <span className="kopi-label">WORKSPACE</span>
          <nav aria-label="POS workspace">
            {["Register", "Inventory", "Reports"].map((t) => (
              <button
                key={t}
                aria-current={tab === t ? "page" : undefined}
                onClick={() => {
                  setTab(t);
                  setEditing(null);
                }}
              >
                {t}
                <span>↗</span>
              </button>
            ))}
          </nav>
          <p>Made for the daily rhythm of a small coffee shop.</p>
          <small>
            Changes stay in this browser. There is no shared database or live
            store behind this demo.
          </small>
          <button className="kopi-reset" onClick={() => setConfirmReset(true)}>
            Reset sample data
          </button>
        </aside>
        <main className="kopi-main">
          <div className="kopi-title">
            <div>
              <span className="kopi-label">
                KOPI RUTE / {tab.toUpperCase()}
              </span>
              <h1>
                {tab === "Register"
                  ? "A good day starts here."
                  : tab === "Inventory"
                    ? "Everything in its place."
                    : "Know your daily rhythm."}
              </h1>
            </div>
            <span className="kopi-status">● Local demo</span>
          </div>
          {error && (
            <p role="alert" className="kopi-error">
              {error}
            </p>
          )}
          {!ready ? (
            <p>Loading your workspace…</p>
          ) : (
            <>
              {tab === "Register" && (
                <div className="kopi-register">
                  <section>
                    <label className="kopi-search">
                      Search menu
                      <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Coffee, matcha, something sweet…"
                      />
                    </label>
                    <div className="kopi-products">
                      {store.products
                        .filter((p) =>
                          p.name.toLowerCase().includes(search.toLowerCase()),
                        )
                        .map((p, i) => (
                          <button
                            className="kopi-product"
                            key={p.id}
                            onClick={() => add(p)}
                            disabled={p.stock === 0 || cart[p.id] >= p.stock}
                          >
                            <div className={"kopi-cup tone-" + (i % 4)}>
                              <span aria-hidden="true">
                                {p.category === "Bakery" ? "◒" : "◡"}
                              </span>
                              <small>{p.category}</small>
                            </div>
                            <div className="kopi-product-meta">
                              <strong>{p.name}</strong>
                              <span>{money(p.price)}</span>
                              <small>{p.stock} available · Add +</small>
                            </div>
                          </button>
                        ))}
                    </div>
                  </section>
                  <section className="kopi-order" aria-label="Current order">
                    <span className="kopi-label">CURRENT ORDER</span>
                    <h2>For the next coffee break.</h2>
                    {!lines.length && (
                      <p className="kopi-empty">
                        Choose something from the menu to start an order.
                      </p>
                    )}
                    {lines.map((p) => (
                      <div className="kopi-line" key={p.id}>
                        <div>
                          <strong>{p.name}</strong>
                          <small>{money(p.price)}</small>
                        </div>
                        <label>
                          <span className="sr-only">Quantity for {p.name}</span>
                          <input
                            aria-label={"Quantity for " + p.name}
                            type="number"
                            min="0"
                            max={p.stock}
                            value={cart[p.id]}
                            onChange={(e) =>
                              setCart((c) => ({
                                ...c,
                                [p.id]: Math.max(
                                  0,
                                  Math.min(
                                    p.stock,
                                    Math.floor(Number(e.target.value)),
                                  ),
                                ),
                              }))
                            }
                          />
                        </label>
                        <button
                          aria-label={"Remove " + p.name}
                          onClick={() => setCart((c) => ({ ...c, [p.id]: 0 }))}
                        >
                          ×
                        </button>
                      </div>
                    ))}
                    <div className="kopi-total">
                      <span>Total</span>
                      <strong>{money(total)}</strong>
                    </div>
                    <label>
                      Payment method
                      <select
                        value={payment}
                        onChange={(e) =>
                          setPayment(e.target.value as Sale["payment"])
                        }
                      >
                        <option value="cash">Cash — simulated</option>
                        <option value="card">Card — simulated</option>
                      </select>
                    </label>
                    <button
                      className="kopi-primary"
                      disabled={!lines.length}
                      onClick={complete}
                    >
                      Complete demo sale ↗
                    </button>
                    <small>
                      Stock and receipt are saved together in this browser.
                    </small>
                    {receipt && (
                      <div className="kopi-receipt" role="status">
                        <strong>Sale recorded</strong>
                        <p>
                          {money(receipt.total)} ·{" "}
                          {receipt.items.reduce((s, i) => s + i.quantity, 0)}{" "}
                          items
                        </p>
                        <small>
                          Receipt {receipt.id.slice(0, 8)} · Demo only
                        </small>
                      </div>
                    )}
                  </section>
                </div>
              )}
              {tab === "Inventory" && (
                <section>
                  <div className="kopi-toolbar">
                    <p>
                      {store.products.length} products ·{" "}
                      {store.products.filter((p) => p.stock < 10).length}{" "}
                      low-stock items
                    </p>
                    <button
                      className="kopi-primary"
                      onClick={() =>
                        setEditing({
                          id: crypto.randomUUID(),
                          name: "",
                          category: "Coffee",
                          price: 20000,
                          stock: 0,
                        })
                      }
                    >
                      Add product +
                    </button>
                  </div>
                  {editing && (
                    <form className="kopi-form" onSubmit={editProduct}>
                      <h2>{editing.name ? "Edit product" : "New product"}</h2>
                      <label>
                        Name
                        <input
                          name="name"
                          defaultValue={editing.name}
                          required
                          maxLength={80}
                        />
                      </label>
                      <label>
                        Category
                        <select name="category" defaultValue={editing.category}>
                          {["Coffee", "Non-coffee", "Bakery"].map((c) => (
                            <option key={c}>{c}</option>
                          ))}
                        </select>
                      </label>
                      <label>
                        Price (IDR)
                        <input
                          name="price"
                          type="number"
                          min="1"
                          max="10000000"
                          step="1"
                          defaultValue={editing.price}
                          required
                        />
                      </label>
                      <label>
                        Stock
                        <input
                          name="stock"
                          type="number"
                          min="0"
                          max="100000"
                          step="1"
                          defaultValue={editing.stock}
                          required
                        />
                      </label>
                      <button className="kopi-primary">Save product</button>
                      <button type="button" onClick={() => setEditing(null)}>
                        Cancel
                      </button>
                    </form>
                  )}
                  <div className="kopi-table-wrap">
                    <table>
                      <thead>
                        <tr>
                          <th>Product</th>
                          <th>Category</th>
                          <th>Price</th>
                          <th>Stock</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {store.products.map((p) => (
                          <tr key={p.id}>
                            <th>{p.name}</th>
                            <td>{p.category}</td>
                            <td>{money(p.price)}</td>
                            <td>
                              {p.stock}
                              {p.stock < 10 ? " · Low" : ""}
                            </td>
                            <td>
                              <button
                                aria-label={"Edit " + p.name}
                                onClick={() => setEditing(p)}
                              >
                                Edit ↗
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}
              {tab === "Reports" && (
                <section>
                  <div className="kopi-stats">
                    <article>
                      <span>Demo revenue</span>
                      <strong>{money(revenue)}</strong>
                    </article>
                    <article>
                      <span>Receipts</span>
                      <strong>{store.sales.length}</strong>
                    </article>
                    <article>
                      <span>Average order</span>
                      <strong>
                        {money(
                          store.sales.length
                            ? Math.round(revenue / store.sales.length)
                            : 0,
                        )}
                      </strong>
                    </article>
                  </div>
                  <div className="kopi-toolbar">
                    <h2>Sales ledger</h2>
                    <button
                      onClick={exportSales}
                      disabled={!store.sales.length}
                    >
                      Export CSV ↓
                    </button>
                  </div>
                  {!store.sales.length ? (
                    <p className="kopi-empty">
                      Complete your first demo sale to see a receipt here.
                    </p>
                  ) : (
                    <div className="kopi-table-wrap">
                      <table>
                        <thead>
                          <tr>
                            <th>Receipt</th>
                            <th>Items</th>
                            <th>Payment</th>
                            <th>Total</th>
                          </tr>
                        </thead>
                        <tbody>
                          {store.sales.map((s) => (
                            <tr key={s.id}>
                              <th>
                                {s.id.slice(0, 8)}
                                <small>
                                  {new Date(s.createdAt).toLocaleString()}
                                </small>
                              </th>
                              <td>
                                {s.items
                                  .map((i) => `${i.quantity} × ${i.name}`)
                                  .join(", ")}
                              </td>
                              <td>{s.payment}</td>
                              <td>{money(s.total)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              )}
            </>
          )}
          {confirmReset && (
            <section
              className="kopi-form"
              role="alertdialog"
              aria-label="Reset demo"
            >
              <h2>Reset this browser demo?</h2>
              <p>
                This removes only sample products and receipts saved by this
                demo.
              </p>
              <button
                className="kopi-primary"
                onClick={() => {
                  if (save(fresh())) {
                    setCart({});
                    setReceipt(null);
                    setConfirmReset(false);
                  }
                }}
              >
                Confirm reset
              </button>
              <button onClick={() => setConfirmReset(false)}>
                Keep my demo
              </button>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
