import CheckoutProcess from "./CheckoutProcess.mjs";

const myCheckout = new CheckoutProcess("so-cart", ".order-summary");
myCheckout.init();

document.querySelector("#checkoutSubmit").addEventListener("click", (e) => {
  e.preventDefault();

  const form = document.querySelector("#checkout-form");
  const isValid = form.checkValidity();
  form.reportValidity();

  if (!isValid) {
    return;
  }

  myCheckout.checkout(form).then((success) => {
    if (success) {
      localStorage.removeItem("so-cart");
      window.location.assign("./success.html");
    }
  });
});
