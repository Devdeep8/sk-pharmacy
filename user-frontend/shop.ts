// ── SHOP-DATA-START ─────────────────────
// Three things to change and it is ready:
// phone, address, timings. The rest is
// right or a default to confirm.
//
// WHICH BRANCH? Two SK Pharmacies are on
// the list and neither has replied, so the
// phone and address stay as placeholders.
// Paste one of these:
//
//   Varanasi
//   "SK Pharmacy"
//   Panchkoshi Rd, Keshav Vihar Colony,
//   Pandeypur, Paharia, Varanasi 221002
//   7784875577, 5.0 from 6 Google reviews
//
//   Gorakhpur
//   "S.K. Pharmacy and Teleconsultation"
//   BRD Medical College, near The Regal
//   Grand Marriage Hall, Kanchanpur,
//   Gorakhpur 273013
//   9120168580, 5.0 from 7 reviews
//
// Neither listing publishes opening hours.
// Gorakhpur branch: also set kind to
// "Pharmacy & teleconsultation" and
// uncomment the specialities block below.
export const shop = {
    name: "SK Pharmacy",
    kind: "Pharmacy",
    // paste from the branch above
    address: "Your shop address",
    // the colonies they deliver to
    area: "your locality",
    // ask them; not on either listing
    hours: "your timings",
    // 10 digits, no +91 and no spaces
    phone: "your number",
    // leave empty to reuse the phone
    whatsapp: "",
    stock: [
        // Default for a UP chemist.
        // Confirm with the shop and trim.
        "Tablets & capsules",
        "Syrups",
        "Baby care",
        "Health devices",
    ],
    specialities: [] as {
        name: string;
        detail: string;
    }[],
    // Gorakhpur only: uncomment this and
    // delete the empty array above.
    // specialities: [
    //   { name: "General physician",
    //     detail: "Same-day advice" },
    //   { name: "Cardiologist",
    //     detail: "By appointment" },
    //   { name: "Gynaecologist",
    //     detail: "By appointment" },
    //   { name: "Orthopaedic surgeon",
    //     detail: "By appointment" },
    // ],
    palette: {
        accent: "#104926",
        surface: "#ffffff",
        ink: "#172820",
        hairline: "#C9D6CE",
        warm: "#A8783F",
    },
};
// ── SHOP-DATA-END ───────────────────────
