# UTEH – Nền tảng Chuyển đổi số & An ninh mạng

Tài liệu kỹ thuật và hướng dẫn triển khai toàn diện dự án **UTEH Digital Secure** theo mô hình **Full-stack Monorepo** (do **1 cá nhân** trực tiếp thiết kế và xây dựng trọn bộ cả 3 tầng):
- **Tầng Cơ sở dữ liệu (Database):** MySQL (`uteh_portal`) & phpMyAdmin
- **Tầng Máy chủ (Backend):** PHP Laravel 12 (RESTful API, xác thực Bearer Token & phân quyền RBAC)
- **Tầng Giao diện (Frontend):** React.js + Vite + Tailwind CSS v3.4

---

## 1. Cấu trúc thư mục dự án (Monorepo)

Toàn bộ mã nguồn được tổ chức gọn gàng thành 3 thư mục độc lập trong `uteh-digital-secure/`:

```text
uteh-digital-secure/
├── database/                                  # Cơ sở dữ liệu MySQL
│   ├── uteh_portal.sql                        # File SQL cấu trúc + dữ liệu mẫu import vào phpMyAdmin
│   └── schema-notes.md                        # Ghi chú các bảng, cột và enum
│
├── backend/                                   # Backend: PHP Laravel 12 (RESTful API)
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/Api/
│   │   │   │   ├── LandingDataController.php  # GET /api/landing
│   │   │   │   ├── PocRequestController.php   # POST /api/poc-requests
│   │   │   │   ├── ResourceController.php     # GET /api/resources
│   │   │   │   ├── SearchController.php       # GET /api/search
│   │   │   │   ├── CustomerAuthController.php # Đăng ký/Đăng nhập/Đăng xuất & đơn PoC của khách
│   │   │   │   └── Admin/                     # Bộ Controller Quản trị (RBAC Admin)
│   │   │   │       ├── AdminAuthController.php
│   │   │   │       ├── AdminDashboardController.php
│   │   │   │       ├── AdminPocRequestController.php
│   │   │   │       ├── AdminResourceController.php
│   │   │   │       ├── AdminPartnerController.php
│   │   │   │       ├── AdminSettingController.php
│   │   │   │       └── AdminUploadController.php
│   │   │   ├── Middleware/
│   │   │   │   ├── TokenAuth.php              # Xác thực Bearer Token chung
│   │   │   │   └── AdminTokenAuth.php         # Bảo vệ quyền Admin (chặn 403 với customer)
│   │   │   └── Requests/
│   │   │       └── StorePocRequest.php        # Validate biểu mẫu PoC (#demo)
│   │   └── Models/                            # Partner, PocRequest, ResourceItem, SiteSetting, Testimonial, UseCase, User
│   ├── config/cors.php
│   ├── database/migrations/
│   ├── database/seeders/DatabaseSeeder.php
│   ├── public/uploads/resources/              # Ảnh bìa tải lên từ Trang Quản trị
│   ├── routes/api.php
│   ├── tests/Feature/                         # ApiEndpointsTest, AdminApiTest, CustomerAuthTest
│   └── .env
│
└── frontend/                                  # Frontend: React.js + Vite + Tailwind CSS
    ├── index.html                             # Font Be Vietnam Pro, favicon.svg & meta SEO/Open Graph
    ├── tailwind.config.js                     # Bảng màu chuẩn UTEH
    ├── public/
    │   ├── favicon.svg                        # Logo lục giác UTEH
    │   └── images/resources/                  # 7 ảnh minh họa SVG đúng chủ đề
    ├── .env                                   # VITE_API_BASE_URL=http://localhost:8000/api
    └── src/
        ├── i18n/                              # Đa ngôn ngữ VI | EN đầy đủ 100% (vi.js, en.js)
        ├── services/                          # apiClient.js, landingService.js, authService.js, adminService.js
        ├── hooks/                             # useLandingData.js, useLanguage.js
        ├── data/                              # sectorTabsData.js
        ├── admin/                             # AdminLogin.jsx, AdminApp.jsx (/admin)
        └── components/
            ├── common/                        # UtehLogo, SearchModal, DemoTourModal, ResourceDetailModal,
            │                                  # UseCaseDetailModal, VideoModal, IncidentResponseModal,
            │                                  # CustomerAuthModal, CustomerPortalModal, BackToTopButton
            ├── layout/                        # AnnouncementBar (kèm Ứng cứu 24/7), HeaderNav (Mega-Menu 2 cột), Footer
            └── sections/                      # 11 khối nội dung trang chủ & Form PoC (#demo)
```

---

## 2. Hệ thống API (RESTful)

### 2.1. API Công khai (Public)
| Method | Endpoint | Chức năng |
| :--- | :--- | :--- |
| `GET` | `/api/landing` | Trả JSON tổng hợp cho trang chủ: `settings`, `partners` (8), `featured_resources` (3), `testimonials` (3), `use_cases` (8), `posts` (4) |
| `GET` | `/api/resources?category=...` | Lọc danh sách Tài nguyên theo danh mục (`report`, `whitepaper`, `handbook`, `blog`, `webinar`, `case_study`, `advisory`) |
| `GET` | `/api/search?q=...` | Tìm kiếm theo từ khóa trên `resources` và `use_cases` |
| `POST` | `/api/poc-requests` | Nhận form `#demo` (`full_name`, `organization`, `email`, `sector`, `consent_accepted`) → HTTP `201` hoặc `422` |

### 2.2. API Tài khoản Khách hàng & Xác thực
| Method | Endpoint | Chức năng |
| :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Đăng ký tài khoản khách hàng (`role = customer`), trả Bearer Token |
| `POST` | `/api/auth/login` | Đăng nhập (hỗ trợ cả `customer` và `admin`) |
| `GET` | `/api/auth/me` | Lấy thông tin tài khoản đang đăng nhập |
| `POST` | `/api/auth/logout` | Thu hồi token và đăng xuất |
| `GET` | `/api/customer/poc-requests` | Xem danh sách & trạng thái các đơn PoC của khách hàng đang đăng nhập |

### 2.3. API Quản trị (Admin – yêu cầu `role = admin`)
| Method | Endpoint | Chức năng |
| :--- | :--- | :--- |
| `POST` | `/api/admin/login` | Đăng nhập riêng cho Admin (tài khoản `customer` bị chặn HTTP `403`) |
| `GET` | `/api/admin/stats` | Thống kê KPI tổng quan & phân bổ đơn PoC theo 3 lĩnh vực |
| `GET / PATCH / DELETE` | `/api/admin/poc-requests` | Lọc, tìm kiếm, đổi trạng thái (`new` → `contacted` → `poc_scheduled`) và xóa đơn PoC |
| `GET / POST / PUT / DELETE` | `/api/admin/resources` | CRUD Tài nguyên & Tin tức |
| `GET / POST / PUT / DELETE` | `/api/admin/partners` | CRUD Khách hàng & Đối tác |
| `GET / PUT` | `/api/admin/settings` | Cập nhật cấu hình trang chủ (thông báo, hotline, địa chỉ, email, link video) |
| `POST` | `/api/admin/upload-image` | Tải ảnh bìa trực tiếp từ máy tính (`JPG/PNG/WEBP/GIF/SVG`, tối đa 5MB) |

---

## 3. Thiết kế Cơ sở dữ liệu (`uteh_portal`)

Database sử dụng `utf8mb4_unicode_ci` gồm **6 bảng nghiệp vụ** và bảng **`users`** có phân quyền:

1. **`poc_requests`:** `id`, `user_id` (nullable FK), `full_name`, `organization`, `email`, `sector` (`police` | `health` | `cyber`), `consent_accepted`, `status` (`new` | `contacted` | `poc_scheduled`), `created_at`, `updated_at`.
2. **`partners`:** `id`, `name`, `type` (`customer` | `partner`), `logo_url`, `sort_order`, `is_active`.
3. **`resources`:** `id`, `category` (`report` | `whitepaper` | `handbook` | `blog` | `webinar` | `case_study` | `advisory`), `title_vi`, `title_en`, `cover_image`, `file_url`, `is_featured`, `published_at`.
4. **`testimonials`:** `id`, `quote_vi`, `quote_en`, `author_name`, `author_role`, `consent_approved`, `sort_order`.
5. **`use_cases`:** `id`, `tag`, `title_vi`, `description_vi`, `slug` (unique), `sort_order`.
6. **`site_settings`:** `id`, `key` (unique: `announcement_text`, `client_count_badge`, `office_address`, `hotline`, `contact_email`, `intro_video_url`), `value`.
7. **`users`:** Bổ sung `role` (`admin` | `customer`), `organization`, `api_token` (lưu dạng SHA-256).

---

## 4. Tính năng nổi bật trên Giao diện

### 4.1. Trang chủ người dùng (`/`)
- **Thanh tiện ích trên cùng + Ứng cứu sự cố 24/7:** Hiển thị thông báo mới nhất và nút **Bị tấn công? Ứng cứu 24/7** mở hộp thoại hotline khẩn cấp & quy trình phản ứng 3 bước.
- **Header 1 hàng chuẩn doanh nghiệp:** Logo SVG UTEH, **Mega-Menu 2 cột** kèm thẻ báo cáo tiêu điểm, nút Tìm kiếm (`SearchModal`), dropdown chuyển ngôn ngữ **`VI | EN`** (dịch đầy đủ 100% giao diện & dữ liệu), menu tài khoản Khách hàng/Admin và nút CTA.
- **Hero nền tối & Dải chỉ số năng lực:** Tiêu đề sắc nét, khung phát video tổng quan nền tảng (mở `VideoModal` nhúng trực tiếp) và dải 4 chỉ số (`120+`, `99.99%`, `< 3 phút`, `24/7/365`).
- **Giải pháp theo 3 lĩnh vực (`#linh-vuc`):** Tab *Công an số* tích hợp **bản đồ GIS thực tế OpenStreetMap** (chuyển nhanh Hà Nội / TP. HCM / Đồng Nai); tab *Y tế số* hiển thị bảng giám sát NMS; tab *An ninh mạng* hiển thị console SOC/SIEM 24/7.
- **Sơ đồ Kiến trúc tổng thể tương tác (`#giai-phap`):** 4 tầng kiến trúc bấm chọn từng thành phần để xem chi tiết vai trò ở bảng phân tích bên phải.
- **Tài nguyên, Ca ứng dụng & Demo PoC:** 7 ảnh minh họa SVG đúng chủ đề, bộ lọc danh mục & lĩnh vực, hộp thoại xem chi tiết, hộp thoại `DemoTourModal`, biểu mẫu PoC có kiểm tra hợp lệ từ Laravel, và nút cuộn lên đầu trang (`BackToTopButton`).

### 4.2. Trang Quản trị (`/admin`)
- Đăng nhập bảo mật bằng tài khoản Admin (hoặc đăng nhập thẳng từ nút **Đăng nhập** ở Header sẽ tự chuyển vào `/admin`).
- **5 phân hệ quản trị:** Tổng quan KPI & biểu đồ phân bổ lĩnh vực, Quản lý đơn PoC, Quản lý Tài nguyên (hỗ trợ **tải ảnh trực tiếp từ máy tính** và chọn nhanh 7 ảnh mẫu), Quản lý Đối tác, và Cấu hình trang chủ.

---

## 5. Hướng dẫn cài đặt & khởi chạy cục bộ

### Bước 1: Khởi động MySQL (XAMPP / Laragon)
1. Bật **Apache** và **MySQL** (`127.0.0.1:3306`, user `root`, mật khẩu trống).
2. Tạo database `uteh_portal` (Collation `utf8mb4_unicode_ci`) trên `http://localhost/phpmyadmin` (hoặc import trực tiếp `database/uteh_portal.sql`).

### Bước 2: Chạy Backend Laravel (cổng `8000`)
```powershell
cd "d:\thuc tap\uteh-digital-secure\backend"
php artisan migrate --seed
php artisan serve
```
Kiểm tra bộ test tự động (10 test / 71 assertions):
```powershell
php artisan test
```

### Bước 3: Chạy Frontend React + Vite (cổng `5173`)
```powershell
cd "d:\thuc tap\uteh-digital-secure\frontend"
npm install
npm run dev
```

### Bước 4: Truy cập & Tài khoản mẫu
- **Trang chủ:** `http://localhost:5173/`
- **Trang Quản trị:** `http://localhost:5173/admin`
- **Tài khoản Admin mẫu:** `admin@uteh.vn` / `Admin@123`
- **Tài khoản Khách hàng mẫu:** `khachhang@uteh.vn` / `Customer@123`
