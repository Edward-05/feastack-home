/* Quick contact: floating WhatsApp button + QR panel (shared by all pages). */
(() => {
  const WA = "https://wa.me/message/KO5NTN7IET5LN1";
  const onHome = !!document.getElementById("lien-he");
  const T = {
    en: {btn:"Quick contact", t:"Talk to Feastack", dm:"Chat with Feastack directly on WhatsApp.", d:"Scan with your phone camera or tap the button to chat with us on WhatsApp.", wa:"Chat on WhatsApp", f:"Send a request instead", close:"Close"},
    vi: {btn:"Liên hệ nhanh", t:"Nói chuyện với Feastack", dm:"Nhắn tin trực tiếp với Feastack qua WhatsApp.", d:"Quét mã bằng camera điện thoại hoặc bấm nút để nhắn tin với Feastack qua WhatsApp.", wa:"Nhắn qua WhatsApp", f:"Hoặc gửi yêu cầu tư vấn", close:"Đóng"}
  };
  const icon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.03c-.24.68-1.42 1.32-1.96 1.36-.5.05-.97.23-3.27-.68-2.76-1.09-4.51-3.92-4.65-4.1-.13-.18-1.1-1.47-1.1-2.8s.7-1.99.95-2.26c.24-.27.53-.34.71-.34l.51.01c.16.01.38-.06.6.46.24.55.79 1.89.86 2.03.07.14.11.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.29-.12.56.16.27.71 1.17 1.52 1.9 1.05.93 1.93 1.22 2.2 1.36.27.14.43.11.59-.07.16-.18.68-.79.86-1.06.18-.27.36-.23.6-.14.25.09 1.57.74 1.84.88.27.14.45.2.52.32.07.11.07.66-.17 1.34z"/></svg>';
  const root = document.createElement("div");
  root.className = "qc";
  root.innerHTML = `
    <div class="qc-panel" id="qc-panel" role="dialog" aria-modal="false" aria-labelledby="qc-t" hidden>
      <button class="qc-x" type="button" data-k="close" aria-label="Close">×</button>
      <div class="qc-hd"><img src="logos/feastack.svg" alt="" width="34" height="34"><b id="qc-t" data-k="t"></b></div>
      <p data-k="d"></p>
      <img class="qc-qr" src="assets/whatsapp-qr.svg" alt="WhatsApp QR code" width="200" height="200">
      <a class="qc-wa" href="${WA}" target="_blank" rel="noopener">${icon}<span data-k="wa"></span></a>
      <a class="qc-f" href="${onHome ? "#lien-he" : "index.html#lien-he"}"><span data-k="f"></span> →</a>
    </div>
    <button class="qc-btn" type="button" aria-expanded="false" aria-controls="qc-panel">${icon}<span data-k="btn"></span></button>`;
  document.body.appendChild(root);
  const panel = root.querySelector(".qc-panel"), btn = root.querySelector(".qc-btn");
  const small = matchMedia("(max-width:760px)");
  small.addEventListener && small.addEventListener("change", () => render());
  const render = () => {
    const L = T[(document.documentElement.lang || "en").slice(0,2)] || T.en;
    root.querySelectorAll("[data-k]").forEach(el => { if (el.classList.contains("qc-x")) el.setAttribute("aria-label", L.close); else el.textContent = (el.dataset.k === "d" && small.matches) ? L.dm : L[el.dataset.k]; });
  };
  const set = open => { panel.hidden = !open; btn.setAttribute("aria-expanded", open); root.classList.toggle("open", open); };
  btn.addEventListener("click", () => set(panel.hidden));
  root.querySelector(".qc-x").addEventListener("click", () => set(false));
  root.querySelector(".qc-f").addEventListener("click", () => set(false));
  document.addEventListener("keydown", e => { if (e.key === "Escape") set(false); });
  document.addEventListener("click", e => { if (!root.contains(e.target)) set(false); });
  new MutationObserver(render).observe(document.documentElement, {attributes:true, attributeFilter:["lang"]});
  render();
})();
