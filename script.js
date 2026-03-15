// const itemBox = document.getElementsByClassName("item_box");
const itemBox = document.querySelectorAll(".item_box");
const cartContainer = document.getElementById("cart_content");
document.addEventListener("click", document.getElementById("checkout"));

// const itemButtons = document.querySelectorAll(".add_item")

for (let i = 0; i < itemBox.length; i++) {
    itemBox[i].querySelector(".add_item").addEventListener("click", addToCart);
}

function setCartData(cartObject) {
    localStorage.setItem("cart", JSON.stringify(cartObject));
}

function getCartData() {
    return JSON.parse(localStorage.getItem("cart"));
}

function addToCart(event) {
    let button = event.target;
    let cartData = getCartData() || {};
    let itemID = button.getAttribute("data-id");
    console.log(itemID);
    const parentBox = button.parentNode;
    const itemTitle = parentBox.querySelector(".item_title").innerHTML;
    const itemPrice = parentBox.querySelector(".item_price").innerHTML;
    // console.log(`${itemTitle} ${itemPrice}`);
    if (cartData.hasOwnProperty(itemID)) {
        cartData[itemID][2]++;
    }
    else {
        cartData[itemID] = [itemTitle, itemPrice, 1];
    }
    setCartData(cartData);
}

function renderCart() {
    const cartData = getCartData();

}

function clearCart() {
    localStorage.removeItem("cart");
    cartContainer.innerHTML = "Cart cleared"
}

function removeItem(element) {
    
}