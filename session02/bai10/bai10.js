function getOrderSummary(products = []) {
  // Dùng map để tính details cho từng sản phẩm
  const details = products.map(({ name, price, discount = 0, quantity, bulkDiscount = {} }) => {
    const { minQuantity = 0, extraDiscount = 0 } = bulkDiscount;

    // Tính tổng discount (discount thường + discount thêm nếu đủ số lượng)
    const totalDiscount = discount + (quantity >= minQuantity ? extraDiscount : 0);

    // Giá sau giảm (làm tròn xuống integer)
    const finalPrice = Math.round(price * (1 - totalDiscount));

    // Subtotal = finalPrice * quantity
    const subtotal = finalPrice * quantity;

    return { name, finalPrice, quantity, subtotal };
  });

  // Tính tổng tiền trước giảm giá
  const totalBeforeDiscount = products.reduce(
    (sum, { price, quantity }) => sum + price * quantity,
    0
  );

  // Tính tổng tiền sau giảm giá
  const totalAfterDiscount = details.reduce((sum, { subtotal }) => sum + subtotal, 0);

  return {
    totalBeforeDiscount,
    totalAfterDiscount,
    details
  };
}
const products = [
  { name: "A", price: 100, discount: 0.1, quantity: 2 },
  { name: "B", price: 200, discount: 0.2, quantity: 1, bulkDiscount: { minQuantity: 2, extraDiscount: 0.05 } },
  { name: "C", price: 300, discount: 0, quantity: 3, bulkDiscount: { minQuantity: 3, extraDiscount: 0.1 } }
];

console.log(getOrderSummary(products));
