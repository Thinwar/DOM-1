// Get all product cards
const products = document.querySelectorAll(".card");

// Function to calculate and update total price
function updateTotal() {
  let total = 0;

  products.forEach((product) => {
    const unitPrice = parseFloat(
      product.querySelector(".unit-price").textContent,
    );
    const quantity = parseInt(product.querySelector(".quantity").textContent);
    total += unitPrice * quantity;
  });

  document.querySelector(".total").textContent = total + " $";
}

// Add event listeners to each product
products.forEach((product) => {
  const plusBtn = product.querySelector(".fa-plus-circle");
  const minusBtn = product.querySelector(".fa-minus-circle");
  const trashBtn = product.querySelector(".fa-trash-alt");
  const heartBtn = product.querySelector(".fa-heart");
  const quantitySpan = product.querySelector(".quantity");

  // Plus button - increase quantity
  plusBtn.addEventListener("click", () => {
    let quantity = parseInt(quantitySpan.textContent);
    quantity++;
    quantitySpan.textContent = quantity;
    updateTotal();
  });

  // Minus button - decrease quantity
  minusBtn.addEventListener("click", () => {
    let quantity = parseInt(quantitySpan.textContent);
    if (quantity > 0) {
      quantity--;
      quantitySpan.textContent = quantity;
      updateTotal();
    }
  });

  // Trash button - delete item from cart
  trashBtn.addEventListener("click", () => {
    product.closest(".card-body").remove();
    updateTotal();
  });

  // Heart button - toggle like status
  heartBtn.addEventListener("click", () => {
    heartBtn.style.color = heartBtn.style.color === "red" ? "black" : "red";
  });
});
