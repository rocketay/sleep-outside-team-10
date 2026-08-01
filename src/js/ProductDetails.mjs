import { setLocalStorage, getLocalStorage, alertMessage } from "./utils.mjs";
import { getComments, addComment as saveComment } from "./Comments.mjs";

export default class ProductDetails {
  constructor(productId, dataSource) {
    this.productId = productId;
    this.product = {};
    this.dataSource = dataSource;
  }

  async init() {
    // use the datasource to get the details for the current product.
    // findProductById will return a promise! use await or .then() to process it
    this.product = await this.dataSource.findProductById(this.productId);
    // once we have the product details we can render out the HTML
    this.renderProductDetails();
    // once the HTML is rendered, add a listener to the Add to Cart button
    // Notice the .bind(this). This callback will not work without it.
    document
      .getElementById("addToCart")
      .addEventListener("click", this.addProductToCart.bind(this));

    // I want my comments loaded and my form wired up as soon as the page is ready
    this.renderComments();
    document
      .getElementById("commentForm")
      .addEventListener("submit", this.submitComment.bind(this));
  }

  addProductToCart() {
    // get the current cart, or an empty array if it doesn't exist
    let cart = getLocalStorage("so-cart") || [];
    // add the current product to the array
    cart.push(this.product);
    // save the updated array
    setLocalStorage("so-cart", cart);
    // let the user know the item was added
    alertMessage(`${this.product.Name} was added to your cart.`, false);
  }

  renderProductDetails() {
    productDetailsTemplate(this.product);
  }

  // I only need the form values here, not the whole page reloading,
  // so I stop the default submit and save the comment myself.
  submitComment(event) {
    event.preventDefault();
    const form = event.target;
    const name = form.name.value.trim();
    const text = form.text.value.trim();
    saveComment(this.productId, name, text);
    form.reset();
    this.renderComments();
  }

  renderComments() {
    const comments = getComments(this.productId);
    const list = document.querySelector(".comment-list");
    list.innerHTML = comments.map(commentTemplate).join("");
  }
}

// I escape whatever a customer types so a comment can never inject
// its own HTML into my page.
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function commentTemplate(comment) {
  const postedOn = new Date(comment.date).toLocaleDateString();
  return `<li class="comment">
    <p class="comment__author">${escapeHtml(comment.name)}</p>
    <p class="comment__date">${postedOn}</p>
    <p class="comment__text">${escapeHtml(comment.text)}</p>
  </li>`;
}

function productDetailsTemplate(product) {
  document.querySelector("h2").textContent = product.Brand.Name;
  document.querySelector("h3").textContent = product.NameWithoutBrand;

  const productImage = document.getElementById("productImage");
  productImage.src = product.Images.PrimaryLarge;
  productImage.alt = product.NameWithoutBrand;

  document.getElementById("productPrice").textContent = product.FinalPrice;
  document.getElementById("productColor").textContent =
    product.Colors[0].ColorName;
  document.getElementById("productDesc").innerHTML =
    product.DescriptionHtmlSimple;

  document.getElementById("addToCart").dataset.id = product.Id;
}
