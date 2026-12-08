export const finalPrice = (item: { price: number; discount: number }) =>
  item.price - (item.price * item.discount) / 100;
