import { getLocalStorage } from "./utils.mjs";
import ExternalServices from "./ExternalServices.mjs";

const services = new ExternalServices();

function formDataToJson(formElement) {
  const formData = new FormData(formElement);
  const convertedJson = {};
  formData.forEach((value, key) => {
    convertedJson[key] = value;
  });
  return convertedJson;
}

function packagedItem(items) {
  const simplifiedItems = items.map((item) => {
    return {
      id: item?.Id,
      price: item?.FinalPrice,
      name: item?.Name,
      quantity: 1,
    };
  });
  return simplifiedItems;
}
export default class CheckoutProcess {
  constructor(key) {
    this.key = key;
    this.subtotal = 0;
    this.tax = 0;
    this.shippingEstimate = 0;
    this.list = [];
    this.orderTotal = 0;
  }

  init() {
    this.list = getLocalStorage(this.key);
    this.itemSubtotal();
  }
  itemSubtotal() {
    this.subtotal = this.list.reduce((subtotal, item) => {
      return subtotal + item?.FinalPrice;
    }, 0);

    document.querySelector(".subtotal").textContent =
      `$${this.subtotal.toFixed(2)}`;
    this.getOrderTotal(this.subtotal);
  }

  getOrderTotal(subtotal) {
    this.shippingEstimate = 10 + (this.list.length - 1) * 2;
    this.tax = (6 / 100) * subtotal;
    document.querySelector(".tax").textContent = "$" + this.tax.toFixed(2);
    document.querySelector(".shipping").textContent =
      `$${this.shippingEstimate}`;
    const orderTotal = subtotal + this.shippingEstimate + this.tax;
    document.querySelector(".total").textContent = `$${orderTotal.toFixed(2)}`;
  }

  async checkout() {
    const formElement = document.forms.formElement;
    const order = formDataToJson(formElement);
    order.orderDate = new Date().toISOString();
    order.orderTotal = this.orderTotal;
    order.tax = this.tax;
    order.shipping = this.shippingEstimate;
    order.items = packagedItem(this.list);

    try {
      const response = await services.checkout(order);

      if (response) {
        document.querySelector(".success").textContent =
          response.message + " successfully.";
        document.querySelector(".success").classList.add("show");
        setTimeout(() => {
          document.querySelector(".success").textContent = "";
          document.querySelector(".success").classList.remove("show");
        }, 3000);
      }
      console.log(response.message);
    } catch (err) {
      console.log(err);
    }
  }
}
