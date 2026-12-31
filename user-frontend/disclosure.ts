// Replace all sample values together before switching sample to false.
export interface StockItem {
  name: string;
  category: string;
  pack: string;
  quantity: number;
}
export const disclosure = {
  sample: true,
  publicUrl: "",
  holder: "Example Healthcare Partners",
  licences: ["SAMPLE-20-001", "SAMPLE-21-002"],
  pharmacist: {
    name: "Aarohi Example",
    registration: "SAMPLE-UP-001",
    photo: "",
  },
  stockDate: "2026-12-28",
  inventory: [] as StockItem[],
};

if (disclosure.sample)
  disclosure.inventory = [
    {
      name: "Paracetamol 500 mg",
      category: "Tablets & capsules",
      pack: "10 tablets",
      quantity: 42,
    },
    {
      name: "Vitamin C 500 mg",
      category: "Tablets & capsules",
      pack: "15 tablets",
      quantity: 16,
    },
    {
      name: "Calcium carbonate 500 mg",
      category: "Tablets & capsules",
      pack: "10 tablets",
      quantity: 12,
    },
    {
      name: "Multivitamin syrup",
      category: "Syrups",
      pack: "100 ml bottle",
      quantity: 9,
    },
    {
      name: "Lactulose solution",
      category: "Syrups",
      pack: "100 ml bottle",
      quantity: 6,
    },
    {
      name: "Baby wipes",
      category: "Baby care",
      pack: "72 wipes",
      quantity: 11,
    },
    {
      name: "Baby wash",
      category: "Baby care",
      pack: "200 ml bottle",
      quantity: 8,
    },
    {
      name: "Digital thermometer",
      category: "Health devices",
      pack: "1 device",
      quantity: 7,
    },
    {
      name: "Blood pressure monitor",
      category: "Health devices",
      pack: "1 device",
      quantity: 3,
    },
  ];
