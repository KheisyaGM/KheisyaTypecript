// Interface
interface Order {
  id: number;
  customer: string;
  menu: string;
  qty: number;
  price: number;
}

// Data
const orders: Order[] = [
  { id: 1, customer: "Andi", menu: "Nasi Goreng", qty: 2, price: 20000 },
  { id: 2, customer: "Budi", menu: "Mie Ayam", qty: 1, price: 15000 },
  { id: 3, customer: "Citra", menu: "Es Teh", qty: 3, price: 5000 },
  { id: 4, customer: "Andi", menu: "Es Jeruk", qty: 1, price: 8000 },
];

// 1. Hitung total harga tiap pesanan (map)
const withTotal = orders.map(order => {
  return { ...order, total: order.qty * order.price };
});
console.log("No.1:", withTotal);

// 2. Buat array baru (pakai push + for/of)
let customerTotal: { customer: string; total: number }[] = [];
for (let order of withTotal) {
  customerTotal.push({
    customer: order.customer,
    total: order.total
  });
}
console.log("No.2:", customerTotal);

// 3. Tampilkan pesanan qty > 1 (filter)
const filteredOrders = orders.filter(order => order.qty > 1);
console.log("No.3:", filteredOrders);
