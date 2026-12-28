# Tra hạn hủy gia hạn, S'Life Gym

App tra cứu phiếu hủy thanh toán tự động có kịp hạn không. Ngày tạo: 28/12/2026.

Địa chỉ app: https://slife123.github.io/TraHuyGiaHan/

## Thêm ngày công ty nghỉ

1. Mở [ngay-nghi.csv](ngay-nghi.csv), bấm biểu tượng bút chì.
2. Thêm một dòng, ví dụ (ngày minh họa): `15/06/2027,15/06/2027,Nghỉ nội bộ,LE_CLUB_NGHI`
3. Bấm **Commit changes**. App và trang slifegym nhúng app tự cập nhật sau vài phút.

Ngày viết dạng ngày/tháng/năm. Tên có dấu phẩy thì đặt trong ngoặc kép.

| Loại | Không tính là ngày làm việc | Club không nhận phiếu |
|---|---|---|
| `LE` | Có | Không |
| `CLUB_NGHI` | Không | Có |
| `LE_CLUB_NGHI` | Có | Có |
| `LICH_CHINH_THUC` | Khoảng thời gian đã có lịch chính thức. Ngoài khoảng này app ghi "tạm tính". Chỉ có một dòng, kéo dài khi có lịch năm mới. | |

Nếu gõ sai, tab **Actions** báo đỏ kèm số dòng lỗi và trang web giữ nguyên lịch cũ.

## Cài đặt một lần

1. **Settings > Pages > Source**: chọn **GitHub Actions**. Sau đó vào **Actions > Đăng web > Run workflow**.
2. Dán nội dung [nhung-slifegym.html](nhung-slifegym.html) vào trang cần hiện app trên slifegym.com.vn (khối HTML tùy chỉnh).

Đoạn ghi chú về Tết và Quốc khánh 2027 ở cuối trang nằm trong `index.html`, cần sửa riêng nếu lịch đó đổi.
