export const PURCHASE_PRODUCTS = [
  { model: "Spark 3", size: '32"', spec: "Full HD", price: 1399, tag: "Kleine Innenflächen", desc: "Für Theken, Menüboards und kurze Betrachtungsabstände." },
  { model: "Spark 4", size: '43"', spec: "4K UHD", price: 1599, tag: "Mittlere Innenflächen", desc: "Für Gastronomie, Retail und Empfangsbereiche." },
  { model: "Spark 5", size: '50"', spec: "4K UHD", price: 1699, tag: "Grosse Innenflächen", desc: "Für grössere Räume und Besucherinformation mit mehr Abstand." },
  { model: "Spark Q+", size: '33"', spec: "1920 × 1920", price: 1799, tag: "Quadratisches Format", desc: "Für quadratische Inhalte und besondere Raumkonzepte." },
];
export const formatCHF = (value: number) => `CHF ${new Intl.NumberFormat("de-CH").format(value)}`;
export const purchaseInquiry = (model: string) => `/kontakt/?modell=${encodeURIComponent(model)}#kontaktformular`;
