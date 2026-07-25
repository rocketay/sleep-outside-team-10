import ProductData from "./ProductData.mjs";
import ProductList from "./ProductList.mjs";
import { getParam } from "./utils.mjs";

// get the category from the URL (e.g. ?category=tents)
const category = getParam("category");

// create an instance of the ProductData class
const dataSource = new ProductData();

// get the element where the product list will render
const listElement = document.querySelector(".product-list");

// create an instance of ProductList and initialize it
const myList = new ProductList(category, dataSource, listElement);
myList.init();

// update the page title to include the category
const titleElement = document.querySelector(".products h2");
if (titleElement && category) {
  // capitalize the first letter of the category
  const capitalized = category.charAt(0).toUpperCase() + category.slice(1);
  titleElement.textContent = `Top Products: ${capitalized}`;
}
