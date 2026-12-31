// ── SHOP-DATA-START ─────────────────────
export const shop = {
    name: "SK Pharmacy",
    kind: "Pharmacy",
    address: "12 Example Lane, Lucknow, Uttar Pradesh",
    // the colonies they deliver to
    area: "Example Lane",
    hours: "Mon–Sat, 9 am–8 pm",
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
