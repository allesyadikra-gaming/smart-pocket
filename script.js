// ambil wallet ID dari URL
const params = new URLSearchParams(window.location.search);
const walletId = params.get("id");

// tampilkan ID di index
if (document.getElementById("walletIdText")) {
  document.getElementById("walletIdText").innerText =
    "Wallet ID: " + walletId;
}

// pindah halaman sambil bawa ID
function goFound() {
  window.location.href = "found.html?id=" + walletId;
}

function goRegister() {
  window.location.href = "register.html?id=" + walletId;
}

// submit found wallet (simulasi)
function submitFound(event) {
  event.preventDefault();
  alert("Report sent to wallet owner!");
}

// register wallet (simulasi)
function registerWallet(event) {
  event.preventDefault();
  alert("Wallet registered successfully!");
}
