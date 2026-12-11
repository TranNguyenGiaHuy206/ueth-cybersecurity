# Ghi chú Schema Database (`uteh_portal`)

- **Database:** `uteh_portal`
- **Charset / Collation:** `utf8mb4` / `utf8mb4_unicode_ci`

## Danh sách 6 bảng

1. **`poc_requests`**: Lưu đơn đăng ký tư vấn & PoC từ form `#demo`.
   - `sector`: `ENUM('police', 'health', 'cyber')`
   - `consent_accepted`: `TINYINT(1)` (`1` = đã đồng ý xử lý dữ liệu cá nhân)
   - `status`: `ENUM('new', 'contacted', 'poc_scheduled')` (mặc định `'new'`)

2. **`partners`**: Danh sách logo khách hàng & đối tác hiển thị ở khối Logo Strip (8 bản ghi).
   - `type`: `ENUM('customer', 'partner')`
   - `is_active`: `TINYINT(1)` (`1` = hiển thị)

3. **`resources`**: Tài liệu nổi bật dưới Hero (`is_featured = 1`, 3 thẻ) và bài viết khối Tài nguyên (`is_featured = 0`, 4 thẻ).
   - `category`: `ENUM('report', 'whitepaper', 'handbook', 'blog', 'webinar', 'case_study', 'advisory')`

4. **`testimonials`**: Phản hồi khách hàng (3 trích dẫn).
   - `consent_approved`: `TINYINT(1)` (`1` = được phép hiển thị công khai)

5. **`use_cases`**: 8 ca ứng dụng thực tế ở khối `#dich-vu`.
   - `slug`: duy nhất (`UNIQUE`)

6. **`site_settings`**: Bảng key-value cấu hình thay thế placeholder giao diện.
   - Các `key` bắt buộc: `announcement_text`, `client_count_badge`, `office_address`, `hotline`, `contact_email`, `intro_video_url`.
