-- UTEH Digital Secure - Database Schema & Sample Data
-- Compatible with MySQL 8.0+ / MariaDB 10.4+ (XAMPP / Laragon / phpMyAdmin)

CREATE DATABASE IF NOT EXISTS `uteh_portal`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `uteh_portal`;

-- 1. Bảng poc_requests (Đơn đăng ký tư vấn & PoC từ form #demo)
DROP TABLE IF EXISTS `poc_requests`;
CREATE TABLE `poc_requests` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `full_name` VARCHAR(150) NOT NULL,
  `organization` VARCHAR(200) NOT NULL,
  `email` VARCHAR(150) NOT NULL,
  `sector` ENUM('police', 'health', 'cyber') NOT NULL,
  `consent_accepted` TINYINT(1) NOT NULL DEFAULT 0,
  `status` ENUM('new', 'contacted', 'poc_scheduled') NOT NULL DEFAULT 'new',
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_poc_requests_sector` (`sector`),
  KEY `idx_poc_requests_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Bảng partners (8 logo khách hàng & đối tác)
DROP TABLE IF EXISTS `partners`;
CREATE TABLE `partners` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(150) NOT NULL,
  `type` ENUM('customer', 'partner') NOT NULL,
  `logo_url` VARCHAR(255) NULL,
  `sort_order` INT NOT NULL DEFAULT 0,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (`id`),
  KEY `idx_partners_active_sort` (`is_active`, `sort_order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Bảng resources (3 tài liệu nổi bật + 4 bài viết khối Tài nguyên)
DROP TABLE IF EXISTS `resources`;
CREATE TABLE `resources` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `category` ENUM('report', 'whitepaper', 'handbook', 'blog', 'webinar', 'case_study', 'advisory') NOT NULL,
  `title_vi` VARCHAR(255) NOT NULL,
  `title_en` VARCHAR(255) NULL,
  `content_vi` TEXT NULL,
  `content_en` TEXT NULL,
  `cover_image` VARCHAR(255) NULL,
  `file_url` VARCHAR(255) NULL,
  `is_featured` TINYINT(1) NOT NULL DEFAULT 0,
  `published_at` DATE NULL,
  PRIMARY KEY (`id`),
  KEY `idx_resources_featured` (`is_featured`),
  KEY `idx_resources_category` (`category`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Bảng testimonials (3 trích dẫn phản hồi khách hàng)
DROP TABLE IF EXISTS `testimonials`;
CREATE TABLE `testimonials` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `quote_vi` TEXT NOT NULL,
  `quote_en` TEXT NULL,
  `author_name` VARCHAR(150) NOT NULL,
  `author_role` VARCHAR(200) NOT NULL,
  `consent_approved` TINYINT(1) NOT NULL DEFAULT 0,
  `sort_order` INT NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`),
  KEY `idx_testimonials_approved_sort` (`consent_approved`, `sort_order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Bảng use_cases (8 ca ứng dụng thực tế ở khối #dich-vu)
DROP TABLE IF EXISTS `use_cases`;
CREATE TABLE `use_cases` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `tag` VARCHAR(80) NOT NULL,
  `title_vi` VARCHAR(200) NOT NULL,
  `description_vi` TEXT NOT NULL,
  `slug` VARCHAR(200) NOT NULL,
  `sort_order` INT NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_use_cases_slug` (`slug`),
  KEY `idx_use_cases_sort` (`sort_order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. Bảng site_settings (Chuỗi cấu hình thay thế placeholder)
DROP TABLE IF EXISTS `site_settings`;
CREATE TABLE `site_settings` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `key` VARCHAR(100) NOT NULL,
  `value` TEXT NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_site_settings_key` (`key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- DỮ LIỆU MẪU
-- ============================================================================

-- 8 partners (4 customer, 4 partner)
INSERT INTO `partners` (`name`, `type`, `logo_url`, `sort_order`, `is_active`) VALUES
('Công an Tỉnh Đồng Nai', 'customer', NULL, 1, 1),
('Bệnh viện Đa khoa Trung ương', 'customer', NULL, 2, 1),
('Sở Y tế TP. Hồ Chí Minh', 'customer', NULL, 3, 1),
('Tổng Công ty Điện lực Miền Nam', 'customer', NULL, 4, 1),
('Viettel Cyber Security', 'partner', NULL, 5, 1),
('VNPT IT', 'partner', NULL, 6, 1),
('FPT Smart Cloud', 'partner', NULL, 7, 1),
('Palo Alto Networks', 'partner', NULL, 8, 1);

-- 7 resources (3 featured + 4 posts)
INSERT INTO `resources` (`category`, `title_vi`, `title_en`, `cover_image`, `file_url`, `is_featured`, `published_at`) VALUES
('report', 'Toàn cảnh an ninh mạng khối y tế Việt Nam 2026', 'Vietnam Healthcare Cybersecurity Landscape 2026', '/images/resources/report-healthcare-cyber.svg', '#tai-nguyen', 1, '2026-03-15'),
('whitepaper', 'Lộ trình chuyển đổi số cho lực lượng Công an cấp tỉnh', 'Digital Transformation Roadmap for Provincial Police', '/images/resources/whitepaper-police-digital.svg', '#tai-nguyen', 1, '2026-04-02'),
('handbook', 'Hướng dẫn xây dựng hồ sơ an toàn thông tin theo cấp độ', 'Guide to Building Tiered Information Security Profiles', '/images/resources/handbook-security-tiers.svg', '#tai-nguyen', 1, '2026-04-20'),
('blog', 'Xu hướng chuyển đổi số và liên thông bệnh án điện tử (EMR) tại bệnh viện tuyến tỉnh', 'Digital Transformation and EMR Interoperability Trends in Provincial Hospitals', '/images/real/sector-health-hospital.jpg', '#tai-nguyen', 0, '2026-05-10'),
('webinar', 'Webinar: Phòng thủ chủ động và giám sát SOC 24/7 cho cơ quan nhà nước', 'Webinar: Proactive Defense & 24/7 SOC Monitoring for Government Agencies', '/images/real/sector-cyber-soc.jpg', '#tai-nguyen', 0, '2026-05-18'),
('case_study', 'Triển khai trung tâm giám sát hạ tầng tập trung cho hệ thống 12 bệnh viện', 'Deploying Centralized Infrastructure Monitoring for 12 Hospitals', '/images/resources/casestudy-hospital-nms.svg', '#tai-nguyen', 0, '2026-06-01'),
('advisory', 'Cảnh báo lỗ hổng nghiêm trọng trên thiết bị tường lửa biên và cách vá khẩn cấp', 'Critical Vulnerability Advisory on Edge Firewalls and Urgent Patching', '/images/resources/advisory-firewall-patch.svg', '#tai-nguyen', 0, '2026-06-12');

-- 3 testimonials
INSERT INTO `testimonials` (`quote_vi`, `quote_en`, `author_name`, `author_role`, `consent_approved`, `sort_order`) VALUES
('Nền tảng chỉ huy tập trung giúp chúng tôi rút ngắn 60% thời gian tổng hợp báo cáo liên thông và đảm bảo kiểm soát truy cập chặt chẽ theo từng cấp.', 'The centralized command platform helped us reduce inter-agency reporting time by 60% with strict role-based access control.', 'Thượng tá Nguyễn Văn Minh', 'Phó Giám đốc Trung tâm Dữ liệu, Khối Công an', 1, 1),
('Hệ thống giám sát hạ tầng NMS kết hợp bảo vệ dữ liệu bệnh án điện tử giúp bệnh viện vận hành ổn định 24/7, phát hiện sớm sự cố trước khi ảnh hưởng tới khám chữa bệnh.', 'Integrating NMS infrastructure monitoring with EMR data protection keeps our hospital running 24/7 and detects anomalies before they impact patient care.', 'BS. CKII Trần Thị Lan Anh', 'Trưởng phòng CNTT, Bệnh viện Đa khoa Khu vực', 1, 2),
('Giải pháp EDR/XDR và dịch vụ SOC 24/7 của UTEH giúp đội ngũ IT doanh nghiệp ngăn chặn kịp thời các chiến dịch ransomware và đáp ứng đầy đủ tiêu chuẩn kiểm toán ATTT.', 'UTEH EDR/XDR and 24/7 SOC services enabled our IT team to stop ransomware campaigns early and pass all security compliance audits.', 'Ông Lê Hoàng Nam', 'CISO, Tập đoàn Hạ tầng Năng lượng', 1, 3);

-- 8 use_cases
INSERT INTO `use_cases` (`tag`, `title_vi`, `description_vi`, `slug`, `sort_order`) VALUES
('Công an', 'Số hóa hồ sơ nghiệp vụ', 'Quản lý hồ sơ tập trung, phân quyền và lưu vết truy cập.', 'so-hoa-ho-so-nghiep-vu', 1),
('Công an', 'Trung tâm chỉ huy thông minh', 'Tích hợp camera AI, bản đồ số và cảnh báo thời gian thực.', 'trung-tam-chi-huy-thong-minh', 2),
('Y tế', 'Bệnh án điện tử', 'Triển khai EMR liên thông HIS, LIS, PACS.', 'benh-an-dien-tu', 3),
('Y tế', 'Giám sát hạ tầng bệnh viện', 'Theo dõi hàng nghìn thiết bị trên một màn hình duy nhất.', 'giam-sat-ha-tang-benh-vien', 4),
('An ninh mạng', 'Chống ransomware', 'EDR/XDR phát hiện và cô lập mối đe dọa tự động.', 'chong-ransomware', 5),
('An ninh mạng', 'Chống thất thoát dữ liệu', 'DLP kiểm soát dữ liệu nhạy cảm trên mọi kênh.', 'chong-that-thoat-du-lieu', 6),
('An ninh mạng', 'Giám sát SOC 24/7', 'Phát hiện, phân tích và ứng cứu sự cố liên tục.', 'giam-sat-soc-24-7', 7),
('Tuân thủ', 'Hồ sơ an toàn thông tin theo cấp độ', 'Tư vấn, đánh giá và hoàn thiện hồ sơ trình phê duyệt.', 'ho-so-an-toan-thong-tin-theo-cap-do', 8);

-- 6 site_settings
INSERT INTO `site_settings` (`key`, `value`) VALUES
('announcement_text', 'Mới: Báo cáo Toàn cảnh An ninh mạng Khối Y tế & Cơ quan Nhà nước 2026 đã phát hành'),
('client_count_badge', '120+ cơ quan, bệnh viện và doanh nghiệp đang tin dùng giải pháp của chúng tôi.'),
('office_address', 'Tầng 12, Tòa nhà UTEH Tech Center, Quận Cầu Giấy, Hà Nội'),
('hotline', '1900 636 888'),
('contact_email', 'lienhe@uteh.vn'),
('intro_video_url', 'builtin');

-- 6 sample poc_requests (đủ 3 lĩnh vực & 3 trạng thái)
INSERT INTO `poc_requests` (`full_name`, `organization`, `email`, `sector`, `consent_accepted`, `status`) VALUES
('BS. Nguyễn Minh Tuấn', 'Bệnh viện Đa khoa Tỉnh Đồng Nai', 'khachhang@uteh.vn', 'health', 1, 'poc_scheduled'),
('BS. Nguyễn Minh Tuấn', 'Bệnh viện Đa khoa Tỉnh Đồng Nai', 'khachhang@uteh.vn', 'cyber', 1, 'contacted'),
('Thượng tá Phạm Quốc Hùng', 'Phòng Tham mưu - Công an TP. Cần Thơ', 'hung.pq@congan.gov.vn', 'police', 1, 'new'),
('ThS. Lê Thị Hồng Nhung', 'Bệnh viện Sản Nhi Quảng Ninh', 'nhung.lth@bvsannhiqn.vn', 'health', 1, 'new'),
('Ông Vũ Thành Đạt', 'Tổng Công ty Điện lực Miền Trung', 'dat.vt@cpc.vn', 'cyber', 1, 'contacted'),
('Đại úy Đỗ Hoàng Long', 'Trung tâm Thông tin Chỉ huy - Công an Tỉnh Bình Dương', 'long.dh@conganbd.gov.vn', 'police', 1, 'poc_scheduled');
