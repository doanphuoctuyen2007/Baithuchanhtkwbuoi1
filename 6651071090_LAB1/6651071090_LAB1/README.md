# Tuyên bán banhmi's — Website bán bánh mì Việt Nam

Bài thực hành Thiết kế Web LAB1 · MSSV 6651071090 · Bài làm cá nhân.

## Chạy website

Giải nén toàn bộ thư mục. Mở thư mục `6651071090_LAB1` bằng VS Code, nhấn chuột phải vào `index.html` và chọn **Open with Live Server** nếu đã cài tiện ích. Cũng có thể mở trực tiếp `index.html` bằng Edge hoặc Chrome. Dùng cùng trình duyệt và địa chỉ trong suốt quá trình đặt món.

## Thử đặt một đơn

1. Vào **Thực đơn**, chọn **Truyền thống** rồi nhập `dac biet`.
2. Mở **Đặc biệt Sài Gòn** (32.000 ₫), chọn **Thêm nhân** (+8.000 ₫) và thêm vào giỏ.
3. Đổi số lượng thành 2. Tổng tiền là **80.000 ₫**. Nút **Xóa** bỏ một dòng món khỏi giỏ.
4. Chọn **Tiến hành thanh toán**, nhập họ tên, số điện thoại và địa chỉ mẫu. Xác nhận để xem mã đơn mô phỏng.
5. Mở **Chuyện bếp** để đọc bài viết và theo liên kết đến món. Trang **Liên hệ** cho phép lưu một lời nhắn thử.

## Mã nguồn và video

Tám trang HTML dùng chung `Styles/store.css` và `Scripts/store.js`. Danh sách 12 món, giá và ba bài viết nằm trong `Scripts/data.js`. Thư mục `Images` chứa 12 ảnh món do chủ dự án lựa chọn. Giá là dữ liệu minh họa. Thư mục `Videos` chứa video demo MP4. Thư mục `Sounds` dành cho tài nguyên âm thanh nếu bổ sung.

Website chạy phía trình duyệt. Giỏ hàng và lời nhắn gần nhất dùng localStorage. Đặt món là mô phỏng thanh toán khi nhận hàng.

## Nộp bài

Đưa mã nguồn và `Videos/Demo.mp4` lên cùng repository GitHub. Sao chép URL thật của repository vào một tệp `.txt` để nộp trên LMS theo đề LAB1.

## Ngôn ngữ và đăng nhập
Chọn Vietnamese hoặc English ở đầu trang. Giao diện ghi nhớ ngôn ngữ trên trình duyệt. Tài khoản minh họa là demo@example.com với mật khẩu Banhmi123. Sau khi đăng nhập, chọn Tài khoản để đăng xuất. Phiên dùng thử lưu trong tab hiện tại; chức năng này phục vụ bài LAB, không có máy chủ xác thực.
Khách mới chọn Đăng nhập → Tạo tài khoản mới để đăng ký bằng email. Dùng lại cùng trình duyệt và địa chỉ Live Server để đăng nhập tài khoản đã tạo.
