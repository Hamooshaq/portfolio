export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
};
export type Sale = {
  id: string;
  createdAt: string;
  items: { productId: string; name: string; price: number; quantity: number }[];
  total: number;
  payment: "cash" | "card";
};
export type Store = { version: 1; products: Product[]; sales: Sale[] };
export const initialStore: Store = {
  version: 1,
  products: [
    {
      id: "aren",
      name: "Kopi Susu Aren",
      category: "Coffee",
      price: 22000,
      stock: 24,
    },
    {
      id: "latte",
      name: "Caffè Latte",
      category: "Coffee",
      price: 26000,
      stock: 18,
    },
    {
      id: "americano",
      name: "Americano",
      category: "Coffee",
      price: 18000,
      stock: 30,
    },
    {
      id: "matcha",
      name: "Matcha Latte",
      category: "Non-coffee",
      price: 28000,
      stock: 15,
    },
    {
      id: "chocolate",
      name: "Chocolate",
      category: "Non-coffee",
      price: 25000,
      stock: 20,
    },
    {
      id: "croissant",
      name: "Butter Croissant",
      category: "Bakery",
      price: 24000,
      stock: 12,
    },
  ],
  sales: [],
};
export function validProduct(p: Product): boolean {
  return (
    typeof p.id === "string" &&
    p.id.length > 0 &&
    typeof p.name === "string" &&
    p.name.trim().length > 0 &&
    p.name.length <= 80 &&
    typeof p.category === "string" &&
    Number.isSafeInteger(p.price) &&
    p.price > 0 &&
    p.price <= 10000000 &&
    Number.isSafeInteger(p.stock) &&
    p.stock >= 0 &&
    p.stock <= 100000
  );
}
export function parseStore(raw: string): Store {
  const s = JSON.parse(raw) as Store;
  if (
    s?.version !== 1 ||
    !Array.isArray(s.products) ||
    s.products.length > 100 ||
    !s.products.every(validProduct) ||
    new Set(s.products.map((p) => p.id)).size !== s.products.length ||
    !Array.isArray(s.sales) ||
    s.sales.length > 1000
  )
    throw Error("Saved demo data is invalid. Reset the demo to recover.");
  for (const sale of s.sales) {
    if (
      typeof sale.id !== "string" ||
      typeof sale.createdAt !== "string" ||
      !Number.isFinite(Date.parse(sale.createdAt)) ||
      !["cash", "card"].includes(sale.payment) ||
      !Array.isArray(sale.items) ||
      !sale.items.length ||
      sale.items.some(
        (i) =>
          typeof i.productId !== "string" ||
          typeof i.name !== "string" ||
          !Number.isSafeInteger(i.price) ||
          i.price <= 0 ||
          !Number.isSafeInteger(i.quantity) ||
          i.quantity <= 0,
      ) ||
      !Number.isSafeInteger(sale.total) ||
      sale.total !==
        sale.items.reduce((sum, i) => sum + i.price * i.quantity, 0)
    )
      throw Error("Saved receipts are invalid. Reset the demo to recover.");
  }
  return s;
}
export function checkout(
  store: Store,
  cart: Record<string, number>,
  payment: Sale["payment"],
  id: string,
  now: string,
): Store {
  if (!["cash", "card"].includes(payment) || store.sales.length >= 1000)
    throw Error("Reset the demo before adding more receipts.");
  if (store.sales.some((s) => s.id === id))
    throw Error("This receipt already exists.");
  const items = Object.entries(cart).map(([key, quantity]) => {
    const product = store.products.find((p) => p.id === key);
    if (
      !product ||
      !Number.isSafeInteger(quantity) ||
      quantity <= 0 ||
      quantity > product.stock
    )
      throw Error("Stock changed. Review the quantities in your order.");
    return {
      productId: key,
      name: product.name,
      price: product.price,
      quantity,
    };
  });
  if (!items.length) throw Error("Add an item before completing the sale.");
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  if (!Number.isSafeInteger(total)) throw Error("Order total is too large.");
  return {
    ...store,
    products: store.products.map((p) => ({
      ...p,
      stock: p.stock - (cart[p.id] ?? 0),
    })),
    sales: [{ id, createdAt: now, items, total, payment }, ...store.sales],
  };
}
export function salesCsv(sales: Sale[]) {
  const cell = (s: string) =>
    '"' + s.replace(/^[=+@-]/, "'$&").replaceAll('"', '""') + '"';
  return (
    "Receipt,Date,Payment,Total IDR\n" +
    sales
      .map((s) =>
        [cell(s.id), cell(s.createdAt), cell(s.payment), String(s.total)].join(
          ",",
        ),
      )
      .join("\n")
  );
}
