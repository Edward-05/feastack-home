/* =========================================================
   DANH SÁCH ĐỐI TÁC FEASTACK
   Thêm đối tác mới: chép 1 khối { ... } và sửa thông tin.
   Trang chủ (index.html) và trang quản lý (quan-ly.html) đều đọc file này.
   ========================================================= */
window.FEASTACK_PARTNERS = [
  {
    id: "tuctactea-godau",
    name: "Túc Tắc Tea",
    location: "61 Gò Dầu, Tân Phú, TP. HCM",
    color: "#2f7d4f",
    logo: "",                 // ví dụ: "logos/tuctactea.png" (để trống sẽ hiện chữ viết tắt)
    status: "Đang sử dụng",
    apps: [
      {
        name: "Quản lý kho",
        icon: "📦",
        url: "https://khohangtuctactea.feastack.com",
        repo: "Edward-05/tuctactea-khohang",
        hosting: "GitHub Pages + Supabase",
        note: "Phiếu nhập, kiểm kê, hư hỏng, hủy đơn POS; chủ/quản lý duyệt."
      },
      {
        name: "Chấm công",
        icon: "🕒",
        url: "",               // TODO: địa chỉ xem từ xa (Cloudflare Tunnel), ví dụ https://chamcongtuctactea.feastack.com
        repo: "Edward-05/cham-cong-tuc-tac",
        hosting: "Máy Mac tại quán (Node.js), xem từ xa qua Cloudflare Tunnel",
        note: "Nhân viên chỉ chấm được bằng Wi‑Fi quán. Chủ xem từ xa qua cổng 3100."
      }
    ]
  }
];
