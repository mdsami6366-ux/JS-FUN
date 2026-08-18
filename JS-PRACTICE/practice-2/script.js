let items = 0;

const summary = document.querySelector(".summary");

const bag = document.querySelector("#bag");
bag.addEventListener("click", () => {
    alert("your item is added to bag !");
    items++;
   updateSummary();
});

const wishlist = document.querySelector(".wishlist");
wishlist.addEventListener("click", () => {
    alert("your item has been mooved to wishlist!");
});

const sale = document.querySelector("#sale");
sale.addEventListener("click", () => {
    alert("1+1 items are added to bag");
    items += 2;
   updateSummary();
});

function updateSummary() {
    summary.innerHTML = `YOUR BAG HAS ${items} ITEMS`;
}

updateSummary();