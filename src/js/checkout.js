import { loadHeaderFooter, getLocalStorage } from "./utils.mjs";
import CheckoutProcess from "./CheckoutProcess.mjs";

const item = getLocalStorage("so-cart");
const checkout = new CheckoutProcess(item);
checkout.itemSubtotal();
// checkout.orderTotal();
loadHeaderFooter();
