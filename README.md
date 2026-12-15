# Feastack.com

Trang chủ công ty Feastack (nhà phát triển & phân phối phần mềm quản lý) và trang quản lý đối tác.

- `index.html`: trang chủ công khai, giới thiệu Feastack và lưới đối tác. Mỗi ô có nút mở ứng dụng của đối tác (chấm công, quản lý kho).
- `quan-ly.html`: bảng quản lý nội bộ, mỗi ứng dụng có địa chỉ, nơi chạy và liên kết tới repo GitHub.
- `partners.js`: danh sách đối tác, sửa file này để thêm/bớt đối tác.
- `logos/`: logo Feastack và logo đối tác.

## Triển khai bằng GitHub Pages
1. Settings → Pages → Deploy from a branch → `main` / `(root)`.
2. File `CNAME` đã đặt `feastack.com`.
3. Ở nơi quản lý DNS của feastack.com, thêm 4 bản ghi A cho `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 và CNAME `www` → `edward-05.github.io`.
   Không đụng tới bản ghi `khohangtuctactea` đang chạy.

## Đối tác hiện có
| Đối tác | Ứng dụng | Địa chỉ | Repo |
|---|---|---|---|
| Túc Tắc Tea Gò Dầu | Quản lý kho | https://khohangtuctactea.feastack.com | Edward-05/tuctactea-khohang |
| Túc Tắc Tea Gò Dầu | Chấm công | https://chamcongtuctactea.feastack.com | Edward-05/cham-cong-tuc-tac |
