# Cần Thủ Miền Quê — Game Câu Cá 2D (Mobile & Android)

Trò chơi câu cá 2D phong cách pixel được xây dựng cho trình duyệt di động và đóng gói Android (`.apk` / `.aab`) bằng **Capacitor** + tài nguyên pixel sinh từ **Agent Sprite Forge (`codeart2d`)**.

## Tính năng chính
- **6 vùng biển liên hoàn (chèo qua mép màn hình tự chuyển map):** Hồ Làng Quê, Sông Hoàng Hôn, Vịnh Biển Đêm, Đảo San Hô, Biển Khơi Bão Tố, Vực Thẳm Đại Dương.
- **12 loài cá & thủy quái** theo 5 bậc hiếm (`Thường`, `Hiếm`, `Sử Thi`, `Huyền Thoại`, `Thần Thoại`) kèm cân nặng và kỷ lục cá nhân.
- **Thanh giật cá động:** Tự mở rộng từ `195px` đến `345px` theo độ lớn và độ khó của từng loài cá.
- **Thời tiết động:** Nắng đẹp, Gió lớn, Mưa rào, Bão tố kèm sóng lớn và sấm chớp.
- **Cửa hàng 6 danh mục:** Cần câu, Mồi câu, Thuyền & Tàu, Nón, Trang phục, Phụ kiện (hiển thị trực tiếp trên nhân vật & thuyền).
- **Tối ưu di động:** Màn hình dọc 9:16, rung phản hồi (`navigator.vibrate`), tự tạm dừng khi ẩn ứng dụng, PWA offline (`sw.js`) và trang Chính sách Quyền riêng tư (`www/privacy.html`).

## Chạy thử trên máy tính
```bash
npm run dev
# Mở http://localhost:8090
```

## Xuất APK & AAB tự động qua GitHub Actions
Kho mã nguồn đã tích hợp sẵn workflow `.github/workflows/build-android.yml`. Mỗi khi bạn đẩy code lên nhánh `main`:
1. Vào tab **Actions** trên GitHub -> chọn lần chạy **Build Android APK & AAB**.
2. Tải về 2 tệp trong mục **Artifacts**:
   - `cau-ca-2d-debug-apk`: Tệp `.apk` cài trực tiếp lên điện thoại Android để kiểm thử.
   - `cau-ca-2d-release-aab`: Tệp `.aab` dùng để tải lên **Google Play Console**.

### Ký số (Signing) bản `.aab` chuẩn Google Play
Tạo khóa upload keystore một lần trên máy (hoặc máy có JDK):
```bash
keytool -genkey -v -keystore release.keystore -alias cauca2d -keyalg RSA -keysize 2048 -validity 10000
```
Mã hóa `release.keystore` sang Base64 rồi thêm 4 Secrets trong GitHub (**Settings -> Secrets and variables -> Actions**):
- `KEYSTORE_BASE64`
- `KEYSTORE_PASSWORD`
- `KEY_ALIAS` (`cauca2d`)
- `KEY_PASSWORD`

Sau đó chạy lại workflow **Build Android APK & AAB** để nhận tệp `.aab` đã ký sẵn sàng nộp lên Google Play Console (dùng `www/privacy.html` làm URL Chính sách Quyền riêng tư).
