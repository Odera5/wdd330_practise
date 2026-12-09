export default class CheckoutProcess {
  constructor(items) {
    this.items = items;
  }

  itemSubtotal() {
    const subtotal = this.items.reduce((subtotal, item) => {
      return subtotal + item?.FinalPrice;
    }, 0);
    document.querySelector(".subtotal").textContent = `$${subtotal.toFixed(2)}`;
    this.orderTotal(subtotal);
  }

  orderTotal(subtotal) {
    let shippingEstimate = 10 + (this.items.length - 1) * 2;
    document.querySelector(".shipping").textContent = `$${shippingEstimate}`;
    const orderTotal = subtotal + shippingEstimate + (6 / 100) * subtotal;
    document.querySelector(".total").textContent = `$${orderTotal.toFixed(2)}`;
  }
}
