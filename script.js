let grandTotal = 0;

function addItem() {

    let productName =
        document.getElementById("productName").value;

    let price =
        parseFloat(document.getElementById("price").value);

    let quantity =
        parseInt(document.getElementById("quantity").value);

    let total = price * quantity;

    grandTotal += total;

    let table =
        document.getElementById("cartBody");

    let row = table.insertRow();

    row.insertCell(0).innerHTML = productName;
    row.insertCell(1).innerHTML = price;
    row.insertCell(2).innerHTML = quantity;
    row.insertCell(3).innerHTML = total;

    document.getElementById("grandTotal").innerHTML =
        grandTotal;

    document.getElementById("productName").value = "";
    document.getElementById("price").value = "";
    document.getElementById("quantity").value = "";
}