
const customer = "Kishore";
const price = 500;
const quantity = 3;


const calculateSubtotal = (price, quantity) => {
    return price * quantity;
};


const calculateDiscount = (amount) => {
    return amount > 1000 ? amount * 0.10 : amount * 0.05;
};

const calculateGST = (amount) => {
    return amount * 0.18;
};

const calculateTotal = (subtotal, discount, gst) => {
    return subtotal - discount + gst;
};


const formatAmount = (amount) => amount.toFixed(2);


const subtotal = calculateSubtotal(price, quantity);

const discount = calculateDiscount(subtotal);

const gst = calculateGST(subtotal - discount);

const total = calculateTotal(subtotal, discount, gst);



document.getElementById("customer").textContent =
    "Customer Name: " + customer;

document.getElementById("subtotal").textContent =
    "Subtotal: Rs. " + formatAmount(subtotal);

document.getElementById("discount").textContent =
    "Discount: Rs. " + formatAmount(discount);

document.getElementById("gst").textContent =
    "GST (18%): Rs. " + formatAmount(gst);

document.getElementById("total").textContent =
    "Final Total: Rs. " + formatAmount(total);


console.log("Invoice Details");
console.log("Customer:", customer);
console.log("Subtotal:", subtotal);
console.log("Discount:", discount);
console.log("GST:", gst);
console.log("Final Total:", formatAmount(total));
