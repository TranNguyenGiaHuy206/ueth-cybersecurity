<?php

namespace Database\Seeders;

use App\Models\Partner;
use App\Models\PocRequest;
use App\Models\ResourceItem;
use App\Models\SiteSetting;
use App\Models\Testimonial;
use App\Models\UseCase;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $partners = [
            ['name' => 'Công an Tỉnh Đồng Nai', 'type' => 'customer', 'logo_url' => null, 'sort_order' => 1, 'is_active' => true],
            ['name' => 'Bệnh viện Đa khoa Trung ương', 'type' => 'customer', 'logo_url' => null, 'sort_order' => 2, 'is_active' => true],
            ['name' => 'Sở Y tế TP. Hồ Chí Minh', 'type' => 'customer', 'logo_url' => null, 'sort_order' => 3, 'is_active' => true],
            ['name' => 'Tổng Công ty Điện lực Miền Nam', 'type' => 'customer', 'logo_url' => null, 'sort_order' => 4, 'is_active' => true],
            ['name' => 'Viettel Cyber Security', 'type' => 'partner', 'logo_url' => null, 'sort_order' => 5, 'is_active' => true],
            ['name' => 'VNPT IT', 'type' => 'partner', 'logo_url' => null, 'sort_order' => 6, 'is_active' => true],
            ['name' => 'FPT Smart Cloud', 'type' => 'partner', 'logo_url' => null, 'sort_order' => 7, 'is_active' => true],
            ['name' => 'Palo Alto Networks', 'type' => 'partner', 'logo_url' => null, 'sort_order' => 8, 'is_active' => true],
        ];

        foreach ($partners as $partner) {
            Partner::create($partner);
        }

        $resources = [
            [
                'category' => 'report',
                'title_vi' => 'Toàn cảnh an ninh mạng khối y tế Việt Nam 2026',
                'title_en' => 'Vietnam Healthcare Cybersecurity Landscape 2026',
                'cover_image' => '/images/resources/report-healthcare-cyber.svg',
                'file_url' => '#tai-nguyen',
                'is_featured' => true,
                'published_at' => '2026-03-15',
            ],
            [
                'category' => 'whitepaper',
                'title_vi' => 'Lộ trình chuyển đổi số cho lực lượng Công an cấp tỉnh',
                'title_en' => 'Digital Transformation Roadmap for Provincial Police',
                'cover_image' => '/images/resources/whitepaper-police-digital.svg',
                'file_url' => '#tai-nguyen',
                'is_featured' => true,
                'published_at' => '2026-04-02',
            ],
            [
                'category' => 'handbook',
                'title_vi' => 'Hướng dẫn xây dựng hồ sơ an toàn thông tin theo cấp độ',
                'title_en' => 'Guide to Building Tiered Information Security Profiles',
                'cover_image' => '/images/resources/handbook-security-tiers.svg',
                'file_url' => '#tai-nguyen',
                'is_featured' => true,
                'published_at' => '2026-04-20',
            ],
            [
                'category' => 'blog',
                'title_vi' => 'Xu hướng chuyển đổi số và liên thông bệnh án điện tử (EMR) tại bệnh viện tuyến tỉnh',
                'title_en' => 'Digital Transformation and EMR Interoperability Trends in Provincial Hospitals',
                'cover_image' => '/images/resources/blog-emr-hospital.svg',
                'file_url' => '#tai-nguyen',
                'is_featured' => false,
                'published_at' => '2026-05-10',
            ],
            [
                'category' => 'webinar',
                'title_vi' => 'Webinar: Phòng thủ chủ động và giám sát SOC 24/7 cho cơ quan nhà nước',
                'title_en' => 'Webinar: Proactive Defense & 24/7 SOC Monitoring for Government Agencies',
                'cover_image' => '/images/resources/webinar-soc-247.svg',
                'file_url' => '#tai-nguyen',
                'is_featured' => false,
                'published_at' => '2026-05-18',
            ],
            [
                'category' => 'case_study',
                'title_vi' => 'Triển khai trung tâm giám sát hạ tầng tập trung cho hệ thống 12 bệnh viện',
                'title_en' => 'Deploying Centralized Infrastructure Monitoring for 12 Hospitals',
                'cover_image' => '/images/resources/casestudy-hospital-nms.svg',
                'file_url' => '#tai-nguyen',
                'is_featured' => false,
                'published_at' => '2026-06-01',
            ],
            [
                'category' => 'advisory',
                'title_vi' => 'Cảnh báo lỗ hổng nghiêm trọng trên thiết bị tường lửa biên và cách vá khẩn cấp',
                'title_en' => 'Critical Vulnerability Advisory on Edge Firewalls and Urgent Patching',
                'cover_image' => '/images/resources/advisory-firewall-patch.svg',
                'file_url' => '#tai-nguyen',
                'is_featured' => false,
                'published_at' => '2026-06-12',
            ],
        ];

        foreach ($resources as $resource) {
            ResourceItem::create($resource);
        }

        $testimonials = [
            [
                'quote_vi' => 'Nền tảng chỉ huy tập trung giúp chúng tôi rút ngắn 60% thời gian tổng hợp báo cáo liên thông và đảm bảo kiểm soát truy cập chặt chẽ theo từng cấp.',
                'quote_en' => 'The centralized command platform helped us reduce inter-agency reporting time by 60% with strict role-based access control.',
                'author_name' => 'Thượng tá Nguyễn Văn Minh',
                'author_role' => 'Phó Giám đốc Trung tâm Dữ liệu, Khối Công an',
                'consent_approved' => true,
                'sort_order' => 1,
            ],
            [
                'quote_vi' => 'Hệ thống giám sát hạ tầng NMS kết hợp bảo vệ dữ liệu bệnh án điện tử giúp bệnh viện vận hành ổn định 24/7, phát hiện sớm sự cố trước khi ảnh hưởng tới khám chữa bệnh.',
                'quote_en' => 'Integrating NMS infrastructure monitoring with EMR data protection keeps our hospital running 24/7 and detects anomalies before they impact patient care.',
                'author_name' => 'BS. CKII Trần Thị Lan Anh',
                'author_role' => 'Trưởng phòng CNTT, Bệnh viện Đa khoa Khu vực',
                'consent_approved' => true,
                'sort_order' => 2,
            ],
            [
                'quote_vi' => 'Giải pháp EDR/XDR và dịch vụ SOC 24/7 của UTEH giúp đội ngũ IT doanh nghiệp ngăn chặn kịp thời các chiến dịch ransomware và đáp ứng đầy đủ tiêu chuẩn kiểm toán ATTT.',
                'quote_en' => 'UTEH EDR/XDR and 24/7 SOC services enabled our IT team to stop ransomware campaigns early and pass all security compliance audits.',
                'author_name' => 'Ông Lê Hoàng Nam',
                'author_role' => 'CISO, Tập đoàn Hạ tầng Năng lượng',
                'consent_approved' => true,
                'sort_order' => 3,
            ],
        ];

        foreach ($testimonials as $testimonial) {
            Testimonial::create($testimonial);
        }

        $useCases = [
            ['tag' => 'Công an', 'title_vi' => 'Số hóa hồ sơ nghiệp vụ', 'description_vi' => 'Quản lý hồ sơ tập trung, phân quyền và lưu vết truy cập.', 'slug' => 'so-hoa-ho-so-nghiep-vu', 'sort_order' => 1],
            ['tag' => 'Công an', 'title_vi' => 'Trung tâm chỉ huy thông minh', 'description_vi' => 'Tích hợp camera AI, bản đồ số và cảnh báo thời gian thực.', 'slug' => 'trung-tam-chi-huy-thong-minh', 'sort_order' => 2],
            ['tag' => 'Y tế', 'title_vi' => 'Bệnh án điện tử', 'description_vi' => 'Triển khai EMR liên thông HIS, LIS, PACS.', 'slug' => 'benh-an-dien-tu', 'sort_order' => 3],
            ['tag' => 'Y tế', 'title_vi' => 'Giám sát hạ tầng bệnh viện', 'description_vi' => 'Theo dõi hàng nghìn thiết bị trên một màn hình duy nhất.', 'slug' => 'giam-sat-ha-tang-benh-vien', 'sort_order' => 4],
            ['tag' => 'An ninh mạng', 'title_vi' => 'Chống ransomware', 'description_vi' => 'EDR/XDR phát hiện và cô lập mối đe dọa tự động.', 'slug' => 'chong-ransomware', 'sort_order' => 5],
            ['tag' => 'An ninh mạng', 'title_vi' => 'Chống thất thoát dữ liệu', 'description_vi' => 'DLP kiểm soát dữ liệu nhạy cảm trên mọi kênh.', 'slug' => 'chong-that-thoat-du-lieu', 'sort_order' => 6],
            ['tag' => 'An ninh mạng', 'title_vi' => 'Giám sát SOC 24/7', 'description_vi' => 'Phát hiện, phân tích và ứng cứu sự cố liên tục.', 'slug' => 'giam-sat-soc-24-7', 'sort_order' => 7],
            ['tag' => 'Tuân thủ', 'title_vi' => 'Hồ sơ an toàn thông tin theo cấp độ', 'description_vi' => 'Tư vấn, đánh giá và hoàn thiện hồ sơ trình phê duyệt.', 'slug' => 'ho-so-an-toan-thong-tin-theo-cap-do', 'sort_order' => 8],
        ];

        foreach ($useCases as $useCase) {
            UseCase::create($useCase);
        }

        $settings = [
            ['key' => 'announcement_text', 'value' => 'Mới: Báo cáo Toàn cảnh An ninh mạng Khối Y tế & Cơ quan Nhà nước 2026 đã phát hành'],
            ['key' => 'client_count_badge', 'value' => '120+ cơ quan, bệnh viện và doanh nghiệp đang tin dùng giải pháp của chúng tôi.'],
            ['key' => 'office_address', 'value' => 'Tầng 12, Tòa nhà UTEH Tech Center, Quận Cầu Giấy, Hà Nội'],
            ['key' => 'hotline', 'value' => '1900 636 888'],
            ['key' => 'contact_email', 'value' => 'lienhe@uteh.vn'],
            ['key' => 'intro_video_url', 'value' => 'builtin'],
        ];

        foreach ($settings as $setting) {
            SiteSetting::updateOrCreate(['key' => $setting['key']], ['value' => $setting['value']]);
        }

        User::updateOrCreate(
            ['email' => 'admin@uteh.vn'],
            [
                'name' => 'UTEH Admin',
                'role' => 'admin',
                'organization' => 'UTEH Digital Secure',
                'password' => Hash::make('Admin@123'),
            ]
        );

        $customer = User::updateOrCreate(
            ['email' => 'khachhang@uteh.vn'],
            [
                'name' => 'BS. Nguyễn Minh Tuấn',
                'role' => 'customer',
                'organization' => 'Bệnh viện Đa khoa Tỉnh',
                'password' => Hash::make('Customer@123'),
            ]
        );

        $samplePocs = [
            [
                'user_id' => $customer->id,
                'full_name' => 'BS. Nguyễn Minh Tuấn',
                'organization' => 'Bệnh viện Đa khoa Tỉnh Đồng Nai',
                'email' => 'khachhang@uteh.vn',
                'sector' => 'health',
                'consent_accepted' => true,
                'status' => 'poc_scheduled',
            ],
            [
                'user_id' => $customer->id,
                'full_name' => 'BS. Nguyễn Minh Tuấn',
                'organization' => 'Bệnh viện Đa khoa Tỉnh Đồng Nai',
                'email' => 'khachhang@uteh.vn',
                'sector' => 'cyber',
                'consent_accepted' => true,
                'status' => 'contacted',
            ],
            [
                'user_id' => null,
                'full_name' => 'Thượng tá Phạm Quốc Hùng',
                'organization' => 'Phòng Tham mưu - Công an TP. Cần Thơ',
                'email' => 'hung.pq@congan.gov.vn',
                'sector' => 'police',
                'consent_accepted' => true,
                'status' => 'new',
            ],
            [
                'user_id' => null,
                'full_name' => 'ThS. Lê Thị Hồng Nhung',
                'organization' => 'Bệnh viện Sản Nhi Quảng Ninh',
                'email' => 'nhung.lth@bvsannhiqn.vn',
                'sector' => 'health',
                'consent_accepted' => true,
                'status' => 'new',
            ],
            [
                'user_id' => null,
                'full_name' => 'Ông Vũ Thành Đạt',
                'organization' => 'Tổng Công ty Điện lực Miền Trung',
                'email' => 'dat.vt@cpc.vn',
                'sector' => 'cyber',
                'consent_accepted' => true,
                'status' => 'contacted',
            ],
            [
                'user_id' => null,
                'full_name' => 'Đại úy Đỗ Hoàng Long',
                'organization' => 'Trung tâm Thông tin Chỉ huy - Công an Tỉnh Bình Dương',
                'email' => 'long.dh@conganbd.gov.vn',
                'sector' => 'police',
                'consent_accepted' => true,
                'status' => 'poc_scheduled',
            ],
        ];

        foreach ($samplePocs as $poc) {
            PocRequest::create($poc);
        }
    }
}
