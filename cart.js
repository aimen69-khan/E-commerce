
const minusBtn = document.querySelector(".qty-minus");
const plusBtn = document.querySelector(".qty-plus");
const qtyInput = document.querySelector(".qty-input");

const unitPrice = 250000;
                                            
const subtotalPrice = document.querySelector(".subtotal-price");
const summarySubtotal = document.getElementById("summarySubtotal");
const summaryTotal = document.getElementById("summaryTotal");

function updateCart() {

    let quantity = parseInt(qtyInput.value);

    let totalPrice = quantity * unitPrice;

    subtotalPrice.textContent = totalPrice.toLocaleString();

    summarySubtotal.textContent = `Rs. ${totalPrice.toLocaleString()}.00`;

    summaryTotal.textContent = `Rs. ${totalPrice.toLocaleString()}.00`;
}


plusBtn.addEventListener("click", () => {

    qtyInput.value = parseInt(qtyInput.value) + 1;

    updateCart();

});


minusBtn.addEventListener("click", () => {

    let quantity = parseInt(qtyInput.value);

    if (quantity > 1) {

        qtyInput.value = quantity - 1;

        updateCart();

    }

});

updateCart();



function goToCheckout(){
    location.href = './checkOut.html';
}