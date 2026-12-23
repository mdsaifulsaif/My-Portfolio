"use client";

import { useState } from "react";
import { Chips } from "./Chips";

const variants = [
  { weight: "250 g", price: "$12", stock: 22 },
  { weight: "500 g", price: "$22", stock: 14 },
  { weight: "1 kg", price: "$40", stock: 3 },
];

export function StoreDemo() {
  const [selected, setSelected] = useState(1);
  const [cart, setCart] = useState(() => variants.map(() => 0));
  const variant = variants[selected];
  const left = variant.stock - cart[selected];
  const items = cart.reduce((sum, n) => sum + n, 0);

  const add = () => setCart((c) => c.map((n, i) => (i === selected ? n + 1 : n)));

  return (
    <div className="buy2">
      <b>Coffee beans</b>
      <div className="pr">
        <strong>{variant.price}</strong>
        <span>{left ? `${left} in stock` : "Sold out"}</span>
      </div>
      <Chips
        label="Weight"
        options={variants.map((v) => v.weight)}
        selected={selected}
        onSelect={setSelected}
      />
      <button className="btn" disabled={!left} onClick={add}>
        {left ? (items ? `Add to cart (${items})` : "Add to cart") : "Sold out"}
      </button>
    </div>
  );
}
