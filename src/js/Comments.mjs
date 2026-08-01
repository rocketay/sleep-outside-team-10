import { getLocalStorage, setLocalStorage } from "./utils.mjs";

const STORAGE_KEY = "so-comments";

// I'm keeping every product's comments in one localStorage object,
// keyed by product id, so I don't need a separate key per product.
function getAllComments() {
  return getLocalStorage(STORAGE_KEY) || {};
}

export function getComments(productId) {
  const allComments = getAllComments();
  return allComments[productId] || [];
}

export function addComment(productId, name, text) {
  const allComments = getAllComments();
  const productComments = allComments[productId] || [];
  productComments.push({ name, text, date: new Date().toISOString() });
  allComments[productId] = productComments;
  setLocalStorage(STORAGE_KEY, allComments);
  return productComments;
}
