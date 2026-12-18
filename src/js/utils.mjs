// wrapper for querySelector...returns matching element
export function qs(selector, parent = document) {
  return parent.querySelector(selector);
}
// or a more concise version if you are into that sort of thing:
// export const qs = (selector, parent = document) => parent.querySelector(selector);

// retrieve data from localstorage
export function getLocalStorage(key) {
  return JSON.parse(localStorage.getItem(key));
}
// save data to local storage
export function setLocalStorage(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}
// set a listener for both touchend and click
export function setClick(selector, callback) {
  qs(selector).addEventListener("touchend", (event) => {
    event.preventDefault();
    callback();
  });
  qs(selector).addEventListener("click", callback);
}
export function getProductId(param) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(param);
}
export function renderListWithTemplate(data, template, listElement) {
  console.log("Data from util render:", data);
  const htmlString = data.map(template).join("");
  listElement.innerHTML = htmlString;
}
export function renderWithTemplate(template, listElement) {
  listElement.innerHTML = template;
}
async function loadTemplate(path) {
  const res = await fetch(path);
  const template = await res.text();
  return template;
}
export async function loadHeaderFooter() {
  const headerTemplate = await loadTemplate("../partials/header.html");
  const headerElement = document.querySelector("#header");
  const footerTemplate = await loadTemplate("../partials/footer.html");
  const footerElement = document.querySelector("#footer");
  renderWithTemplate(headerTemplate, headerElement);
  renderWithTemplate(footerTemplate, footerElement);
}

export function alertMessage(message, scroll = true) {
  const alertMessage = document.createElement("div");
  alertMessage.className = "alert";

  const text = document.createElement("p");
  text.textContent = message;
  const close = document.createElement("button");
  close.type = "button";
  close.textContent = "X";
  close.className = "closeBtn";
  close.setAttribute("aria-label", "Dismiss message");
  close.addEventListener("click", () => alertMessage.remove());
  alertMessage.append(text, close);

  const main = document.querySelector("main");
  main.prepend(alertMessage);
  if (scroll) window.scrollTo(0, 0);
  return alertMessage;
}

export function removeAllAlerts() {
  document
    .querySelectorAll(".alert")
    .forEach((alertMessage) => alertMessage.remove());
}
