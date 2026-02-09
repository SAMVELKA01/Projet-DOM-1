// Sélection du total
const totalPrice = document.querySelector(".total");

// Fonction pour recalculer le total
function updateTotal() {
  let total = 0;

  const items = document.querySelectorAll(".card-body");

  items.forEach((item) => {
    const price = item.querySelector(".unit-price").innerText;
    const quantity = item.querySelector(".quantity").innerText;

    total += price * quantity;
  });

  totalPrice.innerText = total + " $";
}

// Boutons +
document.querySelectorAll(".fa-plus-circle").forEach((btn) => {
  btn.addEventListener("click", function () {
    const quantity = this.parentElement.querySelector(".quantity");
    quantity.innerText = Number(quantity.innerText) + 1;
    updateTotal();
  });
});

// Boutons -
document.querySelectorAll(".fa-minus-circle").forEach((btn) => {
  btn.addEventListener("click", function () {
    const quantity = this.parentElement.querySelector(".quantity");
    if (Number(quantity.innerText) > 1) {
      quantity.innerText = Number(quantity.innerText) - 1;
      updateTotal();
    }
  });
});

// Boutons supprimer
document.querySelectorAll(".fa-trash-alt").forEach((btn) => {
  btn.addEventListener("click", function () {
    const card = this.closest(".card-body");
    card.remove();
    updateTotal();
  });
});

// Boutons like ❤️
document.querySelectorAll(".fa-heart").forEach((btn) => {
  btn.addEventListener("click", function () {
    this.classList.toggle("liked");
  });
});

// Calcul initial
updateTotal();
