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
// get the value of a parameter from the URL query string
export function getParam(param) {
  const queryString = window.location.search;
  const urlParams = new URLSearchParams(queryString);
  const product = urlParams.get(param);
  return product;
}

// remove any alert messages currently on the page
export function removeAllAlerts() {
  document.querySelectorAll(".alert").forEach((alert) => alert.remove());
}

// display a dismissible alert message at the top of <main>.
// scroll defaults to true so mobile users always see the message.
export function alertMessage(message, scroll = true) {
  removeAllAlerts();

  const alert = document.createElement("div");
  alert.classList.add("alert");

  const text = document.createElement("p");
  text.textContent = message;
  alert.appendChild(text);

  const closeBtn = document.createElement("button");
  closeBtn.classList.add("alert__close");
  closeBtn.textContent = "X";
  closeBtn.addEventListener("click", () => alert.remove());
  alert.appendChild(closeBtn);

  const main = document.querySelector("main");
  main.prepend(alert);

  if (scroll) {
    window.scrollTo(0, 0);
  }
}

// render a list of items into a parent element using a template function
export function renderListWithTemplate(
  templateFn,
  parentElement,
  list,
  position = "afterbegin",
  clear = false,
) {
  // if clear is true, empty the parent element first
  if (clear) {
    parentElement.innerHTML = "";
  }
  // transform each item into an HTML string using the template function
  const htmlStrings = list.map(templateFn);
  // insert all the HTML at the given position
  parentElement.insertAdjacentHTML(position, htmlStrings.join(""));
}
