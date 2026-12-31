"use client";

import { useState, type FormEvent } from "react";

import { useSearchParams } from "next/navigation";

interface SearchFieldProps {
  /** The 10-digit WhatsApp number, or null while the shop block has a placeholder. */
  whatsappNumber: string | null;
  shopName: string;
}

/**
 * The search field: whatever is typed goes to the shop as a WhatsApp
 * message. If the number is not pasted into the shop block yet, the
 * field says so instead of pretending.
 */
export function SearchField({ whatsappNumber, shopName }: SearchFieldProps) {
  const [query, setQuery] = useState(useSearchParams().get("q") ?? "");
  const [note, setNote] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const medicine = query.trim();
    if (medicine.length === 0) {
      setNote("Type a medicine name first.");
      return;
    }
    if (!whatsappNumber) {
      setNote(
        `Unsent enquiry — Hello ${shopName}, do you have ${medicine} in stock?`,
      );
      return;
    }
    if (
      !window.confirm(
        "Open WhatsApp? Your medicine enquiry will be shared with WhatsApp. Review it before sending.",
      )
    )
      return;
    const text = encodeURIComponent(
      `Hello ${shopName}, do you have ${medicine} in stock?`,
    );
    window.location.assign(`https://wa.me/91${whatsappNumber}?text=${text}`);
  }

  return (
    <form className="search" onSubmit={handleSubmit}>
      <label className="label" htmlFor="medicine-query">
        Medicine or category
      </label>
      <div className="search-row">
        <input
          id="medicine-query"
          type="text"
          maxLength={120}
          autoComplete="off"
          value={query}
          placeholder="Type a medicine name"
          onChange={(event) => {
            setQuery(event.target.value);
            setNote(null);
          }}
          aria-describedby={note ? "search-note" : undefined}
        />
        <button type="submit" className="btn">
          {whatsappNumber ? "Check on WhatsApp" : "Prepare enquiry"}
        </button>
      </div>
      {note && (
        <p id="search-note" className="search-note" role="status">
          {note}
        </p>
      )}
    </form>
  );
}
