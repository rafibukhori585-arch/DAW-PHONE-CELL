function hitungTotal() {
    let qty = document.getElementById("qty").value;
    let price = document.getElementById("price").value;

    if (qty === "" || price === "") {
        alert("Isi semua kolom!");
        return;
    }

    let total = qty * price;

    document.getElementById("result").innerHTML =
        "Total: Rp " + total.toLocaleString("id-ID");
}
