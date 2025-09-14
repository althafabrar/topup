document.addEventListener("DOMContentLoaded", function () {
    const priceButtons = document.querySelectorAll(".price-btn");
    const paymentButtons = document.querySelectorAll(".payment-btn");
    const checkoutBtn = document.querySelector(".checkout-btn");
  
    let selectedItem = null;
    let selectedPrice = null;
    let selectedPayment = null;
  
    // === Pilih harga/nominal ===
    priceButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        // reset semua tombol harga
        priceButtons.forEach((b) => (b.style.background = "#333"));
        btn.style.background = "#555";
  
        selectedItem = btn.getAttribute("data-item");
        selectedPrice = btn.getAttribute("data-price");
      });
    });
  
    // === Pilih metode pembayaran ===
    paymentButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        // reset semua tombol pembayaran
        paymentButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
  
        selectedPayment = btn.dataset.method;
      });
    });
  
    // === Checkout ===
    if (checkoutBtn) {
      checkoutBtn.addEventListener("click", () => {
        const playerId = document.getElementById("playerId").value.trim();
  
        if (!playerId) {
          alert("❌ Harap isi ID Player terlebih dahulu!");
          return;
        }
        if (!selectedItem) {
          alert("❌ Harap pilih nominal/top up terlebih dahulu!");
          return;
        }
        if (!selectedPayment) {
          alert("❌ Harap pilih metode pembayaran terlebih dahulu!");
          return;
        }
  
        alert(`✅ Pesanan berhasil dicatat!
  
  Game: ${document.title.replace("Top Up ", "")}
  ID Player: ${playerId}
  Paket: ${selectedItem}
  Harga: Rp ${selectedPrice}
  Pembayaran: ${selectedPayment}
  
  Silakan lanjutkan pembayaran.`);
      });
    }
  });
  