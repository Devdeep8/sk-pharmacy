"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import type { StockItem } from "../../disclosure";
import { Search } from "lucide-react";

export function Inventory({ items }: { items: StockItem[] }) {
  const categories = Array.from(new Set(items.map((i) => i.category)));
  const selected = useSearchParams().get("category") || "";
  const [filter, setFilter] = useState(
    categories.includes(selected) ? selected : "",
  );
  const [query, setQuery] = useState("");
  const matches = items.filter(
    (i) =>
      (!filter || i.category === filter) &&
      [i.name, i.category, i.pack]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <div className="inventory">
      <div className="filters">
        <label>
          <Search aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or strength"
            aria-label="Search stock"
            autoComplete="off"
          />
        </label>
        <select
          value={filter}
          aria-label="Product category"
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>
      <p role="status">
        {matches.length} of {items.length} items
      </p>
      {matches.length === 0 ? (
        <button
          className="btn"
          onClick={() => {
            setFilter("");
            setQuery("");
          }}
        >
          Clear filters
        </button>
      ) : (
        <StockTable items={matches} />
      )}
    </div>
  );
}

export function StockTable({ items }: { items: StockItem[] }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Item</th>
          <th>Pack</th>
          <th>Packs in stock</th>
        </tr>
      </thead>
      <tbody>
        {items.map((i) => (
          <tr key={i.name + i.pack}>
            <th scope="row">
              {i.name}
              <small>{i.category}</small>
            </th>
            <td>{i.pack}</td>
            <td>{i.quantity}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
