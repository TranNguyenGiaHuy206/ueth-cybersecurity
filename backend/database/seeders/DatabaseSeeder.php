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
                'category' => 'whitepaper',
                'title_vi' => 'Doanh nghiệp y tế an toàn và bền vững: 3 tình huống thực tế với Netskope One',
                'title_en' => 'Secure & Resilient Healthcare Enterprise: 3 Real-World Scenarios with Netskope One',
                'content_vi' => "## Tổng quan\nChuyển đổi số y tế (EMR/EHR, phân tích dữ liệu, thiết bị đeo IoT, mHealth, AI) nâng cao chất lượng khám chữa bệnh nhưng đồng thời mở rộng bề mặt tấn công. Tài liệu do **UTEH** biên soạn trình bày cách bảo vệ quyền riêng tư người bệnh và giữ hoạt động khám chữa bệnh thông suốt trên một nền tảng SASE/SSE hợp nhất.\n\n> **Chỉ số đáng chú ý:** 91% vụ tấn công ngành y tế có động cơ tài chính · 65% vụ vi phạm làm lộ dữ liệu cá nhân · **0 cảnh báo sai** sau khi bệnh viện chuyển sang đối khớp dữ liệu chính xác (EDM) của Netskope.\n\n## 3 tình huống thực tế & giải pháp từ UTEH\n- **Tình huống 1 – Bảo vệ dữ liệu (Phim X-quang, EMR):** Ngăn hồ sơ bệnh án rời khỏi bệnh viện qua web không tin cậy, đám mây cá nhân, email, USB và ảnh chụp màn hình nhờ **SWG + CASB + Email/Endpoint DLP** kết hợp **OCR** và **EDM**.\n- **Tình huống 2 – Hợp tác an toàn (Trường – Viện – Đối tác):** Áp dụng **Zero Trust Network Access (ZTNA/NPA)** và phân tích hành vi **UEBA** để giới hạn quyền truy cập theo ngữ cảnh và tự động thu hẹp quyền khi rủi ro tăng.\n- **Tình huống 3 – Kết nối bền vững (Nhiều cơ sở):** Thay thế MPLS đắt đỏ và VPN truyền thống bằng **Netskope One SD-WAN** kết hợp mạng bảo mật riêng **NewEdge**, giúp mọi bệnh viện và bác sĩ truy cập nhanh hơn.\n\n## Câu chuyện khách hàng: Từ 70% chính xác lên 0 cảnh báo sai\nMột bệnh viện nghiên cứu quốc tế đã nâng cấp từ giải pháp DLP dựa trên từ khóa (đạt ~70% độ chính xác, gần 30% cảnh báo sai) sang **CASB inline + EDM**, giúp bảo vệ chính xác hồ sơ thật mà không làm chậm cộng tác của đội ngũ y bác sĩ.\n\n## Đáp ứng quy định pháp lý Việt Nam\n- Luật Khám bệnh, chữa bệnh **15/2023/QH15** (Điều 10 – bí mật hồ sơ bệnh án).\n- Luật Bảo vệ dữ liệu cá nhân **91/2025/QH15** & Nghị định **356/2025/NĐ-CP**.\n- Thông tư **13/2025/TT-BYT** về hồ sơ bệnh án điện tử & Quyết định **965/QĐ-BYT** (2026–2030).\n- Luật An ninh mạng **2025**.\n\n## Lộ trình đồng hành cùng UTEH\n- **Bước 1 – Đánh giá (1–2 tuần):** Khảo sát ngả thoát dữ liệu, đối tác truy cập và hạ tầng MPLS/VPN.\n- **Bước 2 – Thử nghiệm PoC (2–4 tuần):** Triển khai trên một khoa ưu tiên với chỉ mục dữ liệu mẫu (EDM).\n- **Bước 3 – Triển khai toàn đơn vị:** Tích hợp danh tính, HIS/PACS và hệ thống SIEM.\n- **Bước 4 – Vận hành bền vững:** Rà soát cảnh báo, tinh chỉnh chính sách DLP định kỳ cùng đội ngũ **UTEH**.",
                'content_en' => "## Executive Summary\nHealthcare digital transformation (EMR/EHR, analytics, IoT wearables, mHealth, AI) enhances patient care while expanding the attack surface. Prepared by **UTEH**, this guide explores how **Netskope One** protects patient privacy and keeps clinical operations running smoothly.\n\n> **Key Stats:** 91% of healthcare attacks are financially motivated · 65% expose personal data · **0 false positives** achieved after deploying Netskope Exact Data Match (EDM).\n\n## 3 Real-World Healthcare Scenarios\n- **Scenario 1 – Data Protection:** Prevent medical records and X-rays from leaking via shadow SaaS, personal cloud accounts, email, USB drives, or screenshots using **SWG, CASB, Email/Endpoint DLP**, **OCR**, and **EDM**.\n- **Scenario 2 – Secure Collaboration:** Enable hospitals, universities, and research partners to collaborate safely using **ZTNA (NPA)** and **UEBA** risk-adaptive access controls.\n- **Scenario 3 – Resilient Connectivity:** Replace costly MPLS and slow VPNs with **Netskope One SD-WAN** and **NewEdge** across multi-site hospital networks.\n\n## Customer Outcome\nA leading research hospital replaced a keyword-based DLP (~70% accuracy) with **inline CASB + EDM**, eliminating false positives while maintaining full SaaS visibility.\n\n## UTEH 4-Step Deployment Roadmap\n- **Step 1 – Assessment (1–2 weeks):** Map data egress channels, third-party access, and network topology.\n- **Step 2 – PoC (2–4 weeks):** Pilot in a priority department with hashed EDM records.\n- **Step 3 – Rollout:** Integrate identity, HIS/PACS, and SIEM across all facilities.\n- **Step 4 – Managed Operation:** Continuous policy tuning and compliance reporting with **UTEH**.",
                'cover_image' => '/images/resources/solution-healthcare-resilient.jpg',
                'file_url' => '#demo',
                'is_featured' => true,
                'published_at' => '2026-12-22',
            ],
            [
                'category' => 'case_study',
                'title_vi' => 'Giải pháp AI-DMS: Quản lý và tra cứu văn bản thông minh cho ngành Công an',
                'title_en' => 'AI-DMS Solution: Smart Document Management & Search Platform for Public Safety',
                'content_vi' => "## Tổng quan\n**UTEH** đề xuất triển khai nền tảng **AI-DMS** — hệ thống quản lý và tra cứu tài liệu thông minh ứng dụng trí tuệ nhân tạo cho mô hình 3 cấp (**Ban Giám đốc Công an tỉnh – Phòng nghiệp vụ – Công an cấp xã**), giải quyết triệt để tình trạng văn bản phân tán, nhập liệu thủ công và yêu cầu bảo vệ bí mật nhà nước nghiêm ngặt.\n\n> **Điểm cốt lõi:** Triển khai **on-premise 100% trong mạng nội bộ**, tắt hoàn toàn tra cứu Internet và ứng dụng nhắn tin công cộng; chỉ trả lời kèm số, ký hiệu văn bản nguồn trong phạm vi được phân quyền.\n\n## Tự động hóa trọn vòng đời 5 khâu văn thư\n- **Tiếp nhận & số hóa:** Scan đa nguồn, **OCR tiếng Việt** có từ điển thuật ngữ và viết tắt chuyên ngành (CAND, ANĐT, CSHS, QLHC, PCCC, CAX...).\n- **Đăng ký văn bản đến bằng AI:** Tự động trích xuất số, ký hiệu, ngày ban hành, trích yếu, hạn báo cáo và đề xuất đơn vị xử lý.\n- **Luân chuyển & nhắc hạn:** Theo dõi trạng thái thời gian thực; chuyển tiếp tự động giúp giảm khoảng **80% thời gian chờ** giữa các khâu.\n- **Ký số & ban hành:** Hỗ trợ tích hợp chữ ký số chuyên dùng do Ban Cơ yếu Chính phủ cấp, lưu vết toàn bộ phiên bản.\n- **Lưu trữ điện tử:** Tổ chức kho hồ sơ theo **Luật Lưu trữ 33/2024/QH15** và **Thông tư 55/2025/TT-BCA**.\n\n## Tra cứu thông minh bằng AI Chatbot nội bộ\n- Tìm kiếm theo trường thông tin, tìm toàn văn (cả bản scan đã OCR) và hỏi đáp tự nhiên bằng tiếng Việt.\n- Cơ chế chống suy diễn: luôn đính kèm **số, ký hiệu và liên kết bản gốc**; ghi nhật ký mọi truy vấn phục vụ kiểm tra, thanh tra.\n\n## Bảo mật & phân quyền RBAC 4 cấp\n- **Cấp 1 – Quản trị hệ thống:** Cấu hình, sao lưu, quản lý tài khoản (không mặc định xem nội dung mật).\n- **Cấp 2 – Lãnh đạo:** Phê duyệt, ký số, phân công trong phạm vi phụ trách.\n- **Cấp 3 – Văn thư:** Tiếp nhận, vào sổ, gắn độ mật/khẩn, phát hành và lập hồ sơ.\n- **Cấp 4 – Cán bộ xử lý:** Xem, xử lý và tra cứu đúng phạm vi được giao; văn bản Mật/Tối mật/Tuyệt mật có watermark tên người xem và chặn tải về.\n\n## Lộ trình triển khai 5 giai đoạn cùng UTEH\n- **GĐ 0 – Khảo sát:** Đánh giá khối lượng văn bản, hạ tầng, phần mềm hiện hữu và ma trận phân quyền.\n- **GĐ 1 – Thí điểm (PoC):** Cài đặt on-premise trên lô văn bản không mật, đo độ chính xác OCR và chatbot.\n- **GĐ 2 – Đánh giá an ninh:** Kiểm tra an ninh mạng, xác định cấp độ ATTT và tích hợp chữ ký số chuyên dùng.\n- **GĐ 3 – Triển khai cấp tỉnh:** Mở rộng cho Ban Giám đốc và các phòng nghiệp vụ.\n- **GĐ 4 – Mở rộng Công an cấp xã:** Kết nối thống nhất toàn tỉnh – phòng – xã với chính sách quyền riêng biệt.",
                'content_en' => "## Executive Summary\n**UTEH** introduces **AI-DMS**, an AI-powered document management and intelligent search platform tailored for three-tier provincial public safety agencies (**Command Board – Specialized Departments – Commune Police**).\n\n> **Security First:** Deployed **100% on-premise** inside the internal network with Internet search and public messaging disabled. Every AI Chatbot answer strictly respects RBAC permissions and cites official source document numbers.\n\n## 5-Stage Automated Document Lifecycle\n- **Digitization:** Multi-source scanning with **Vietnamese OCR** tuned for public safety terminology.\n- **AI Intake & Metadata Extraction:** Automatically parses document numbers, dates, issuers, summaries, deadlines, and suggested handling units.\n- **Automated Routing & Alerts:** Real-time workflow tracking cutting inter-step waiting times by **~80%**.\n- **Digital Signature:** Ready for integration with government-issued specialized digital signatures.\n- **Electronic Archiving:** Structured to comply with Vietnam's **2024 Law on Archives** and **Circular 55/2025/TT-BCA**.\n\n## 4-Tier RBAC & State Secret Protection\n- **Tier 1 – System Admin:** Configuration and backup without default access to classified content.\n- **Tier 2 – Leadership:** Review, approve, sign, and assign within jurisdiction.\n- **Tier 3 – Registry / Clerical:** Intake, classification (Confidential / Secret / Top Secret), and archiving.\n- **Tier 4 – Case Officers:** View and query only authorized documents, protected with dynamic user watermarks and download blocking.\n\n## 5-Phase Rollout with UTEH\n- **Phase 0 – Assessment** → **Phase 1 – On-Premise PoC** → **Phase 2 – Security Evaluation** → **Phase 3 – Provincial Rollout** → **Phase 4 – Commune Police Expansion**.",
                'cover_image' => '/images/resources/solution-ai-dms-police.jpg',
                'file_url' => '#demo',
                'is_featured' => true,
                'published_at' => '2026-12-21',
            ],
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
                'cover_image' => '/images/real/sector-health-hospital.jpg',
                'file_url' => '#tai-nguyen',
                'is_featured' => false,
                'published_at' => '2026-05-10',
            ],
            [
                'category' => 'webinar',
                'title_vi' => 'Webinar: Phòng thủ chủ động và giám sát SOC 24/7 cho cơ quan nhà nước',
                'title_en' => 'Webinar: Proactive Defense & 24/7 SOC Monitoring for Government Agencies',
                'cover_image' => '/images/real/sector-cyber-soc.jpg',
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

        $this->call(UpdateAllResourcesContentSeeder::class);
        $this->call(SolutionArticlesSeeder::class);
        $this->call(ChinNghiaCaseStudySeeder::class);
        $this->call(AiCallCenterSeeder::class);
        $this->call(EnterpriseAdminSeeder::class);
        $this->call(UseCasesContentSeeder::class);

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
