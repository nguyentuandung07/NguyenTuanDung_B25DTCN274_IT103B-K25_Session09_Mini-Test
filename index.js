let orders = [
  "Đơn hàng A",
  "Đơn hàng B",
  "Đơn hàng C",
  "Đơn hang D",
  "Đơn hang E",
];
let revenues = [1500, 2800, 1200, -500, 3200];

const orderReports = (orders) => {
  return orders.map(
    (element, index) => `${element} mang về ${revenues[index]} USD`,
  );
};

console.log(orderReports(orders));

const totalRevenue = (revenue) => {
  return revenue
    .filter((element) => element > 0)
    .reduce((acc, aur) => acc + aur);
};

console.log(totalRevenue(revenues));
