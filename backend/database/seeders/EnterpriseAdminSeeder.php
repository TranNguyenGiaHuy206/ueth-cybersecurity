<?php

namespace Database\Seeders;

use App\Http\Controllers\Api\Admin\AdminFooterController;
use App\Http\Controllers\Api\Admin\AdminRoleController;
use App\Models\Faq;
use App\Models\Role;
use App\Models\SiteSetting;
use Illuminate\Database\Seeder;

class EnterpriseAdminSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Seed default RBAC roles with full CRUD matrix
        $editorMatrix = AdminRoleController::fullMatrix(false);
        foreach (['overview', 'resources', 'use_cases', 'partners', 'testimonials', 'faqs', 'layout', 'footer'] as $mod) {
            $editorMatrix[$mod] = ['view' => true, 'create' => true, 'update' => true, 'delete' => $mod !== 'overview'];
        }
        $editorMatrix['overview'] = ['view' => true, 'create' => false, 'update' => false, 'delete' => false];

        $supportMatrix = AdminRoleController::fullMatrix(false);
        $supportMatrix['overview'] = ['view' => true, 'create' => false, 'update' => false, 'delete' => false];
        $supportMatrix['poc_requests'] = ['view' => true, 'create' => true, 'update' => true, 'delete' => true];
        $supportMatrix['contact_messages'] = ['view' => true, 'create' => true, 'update' => true, 'delete' => true];

        Role::updateOrCreate(
            ['slug' => 'admin'],
            [
                'name' => 'Super Admin',
                'description' => 'Toàn quyền quản trị toàn bộ hệ thống UTEH (được bảo vệ).',
                'permissions' => AdminRoleController::fullMatrix(true),
                'is_system' => true,
            ]
        );
        Role::updateOrCreate(
            ['slug' => 'editor'],
            [
                'name' => 'Biên tập viên nội dung',
                'description' => 'Quản lý bài viết, đối tác, FAQ, bố cục trang chủ và menu Footer.',
                'permissions' => $editorMatrix,
                'is_system' => true,
            ]
        );
        Role::updateOrCreate(
            ['slug' => 'support'],
            [
                'name' => 'Chăm sóc khách hàng',
                'description' => 'Tiếp nhận, xử lý và phản hồi đơn tư vấn PoC & tin nhắn liên hệ.',
                'permissions' => $supportMatrix,
                'is_system' => true,
            ]
        );

        // 2. Seed default footer links if not set
        SiteSetting::firstOrCreate(
            ['key' => 'footer_config'],
            ['value' => json_encode(AdminFooterController::DEFAULT_FOOTER, JSON_UNESCAPED_UNICODE)]
        );

        // 3. Seed 6 realistic FAQs if table is empty
        if (Faq::count() === 0) {
            $faqs = [
                [
                    'category' => 'Triển khai',
                    'question_vi' => 'Thời gian triển khai thử nghiệm (PoC) giải pháp UTEH mất bao lâu?',
                    'answer_vi' => 'Thông thường UTEH khảo sát hiện trạng trong 1–2 tuần và triển khai thử nghiệm PoC trực tiếp trên hạ tầng khách hàng từ 2–4 tuần tùy quy mô (ví dụ hệ thống đội xe, tổng đài AI hoặc DLP/SOC).',
                    'question_en' => 'How long does a UTEH PoC pilot take?',
                    'answer_en' => 'Typically UTEH completes assessment within 1–2 weeks and runs a hands-on PoC pilot in your environment for 2–4 weeks depending on scope.',
                    'sort_order' => 1,
                ],
                [
                    'category' => 'Bảo mật',
                    'question_vi' => 'Dữ liệu khách hàng có được lưu trữ an toàn tại Việt Nam không?',
                    'answer_vi' => 'Có. Các giải pháp của UTEH hỗ trợ triển khai on-premise 100% trong mạng nội bộ hoặc đặt tại Data Center đạt chuẩn Tier III tại Việt Nam, ký NDA trước khi khảo sát và tuân thủ Luật Bảo vệ dữ liệu cá nhân / Nghị định 356/2025/NĐ-CP.',
                    'question_en' => 'Is customer data hosted securely inside Vietnam?',
                    'answer_en' => 'Yes. UTEH supports 100% on-premise deployments or Tier III data centers in Vietnam with signed NDAs and full compliance with Vietnam Personal Data Protection regulations.',
                    'sort_order' => 2,
                ],
                [
                    'category' => 'Doanh nghiệp',
                    'question_vi' => 'Hệ thống quản lý đội xe NeoTech có thay thế thiết bị giám sát hành trình bắt buộc không?',
                    'answer_vi' => 'Không. Hệ thống phục vụ điều hành nội bộ, an toàn và bảo dưỡng hằng ngày; chạy song song với thiết bị giám sát hành trình, camera bắt buộc và phần mềm bán vé hiện có.',
                    'question_en' => 'Does NeoTech fleet tracking replace legally mandated tachographs?',
                    'answer_en' => 'No. It runs alongside mandated tachographs, cameras, and ticketing software to power daily dispatch, safety, and maintenance.',
                    'sort_order' => 3,
                ],
                [
                    'category' => 'Doanh nghiệp',
                    'question_vi' => 'Tổng đài trợ lý ảo AI có tự bịa câu trả lời khi không biết không?',
                    'answer_vi' => 'Không. Khi không tìm thấy thông tin phù hợp trong dữ liệu đã duyệt của doanh nghiệp, trợ lý ảo sẽ tự động chuyển máy sang tổng đài viên thay vì suy đoán.',
                    'question_en' => 'Does the AI voice assistant guess answers when unsure?',
                    'answer_en' => 'No. When no verified answer exists in your approved knowledge base, it immediately transfers the call to a human agent.',
                    'sort_order' => 4,
                ],
                [
                    'category' => 'Hỗ trợ',
                    'question_vi' => 'Sau khi gửi đơn đăng ký tư vấn, bao lâu UTEH sẽ liên hệ lại?',
                    'answer_vi' => 'Hệ thống gửi email xác nhận tự động kèm mã tham chiếu (#POC-XXXX) ngay lập tức. Chuyên gia UTEH sẽ liên hệ trao đổi và chốt lịch khảo sát trong vòng 2 giờ làm việc.',
                    'question_en' => 'How quickly does UTEH respond after a consultation request?',
                    'answer_en' => 'An automated confirmation email with reference ID (#POC-XXXX) arrives immediately, and our specialists contact you within 2 business hours.',
                    'sort_order' => 5,
                ],
                [
                    'category' => 'Tuân thủ',
                    'question_vi' => 'UTEH có hỗ trợ xây dựng hồ sơ an toàn thông tin theo cấp độ 1–5 không?',
                    'answer_vi' => 'Có. Đội ngũ chuyên gia UTEH đồng hành từ khâu khảo sát phân loại cấp độ, đánh giá an ninh (pentest), hoàn thiện hồ sơ trình phê duyệt cho đến giám sát SOC 24/7.',
                    'question_en' => 'Does UTEH assist with Tier 1–5 information security compliance profiles?',
                    'answer_en' => 'Yes. Our specialists cover classification assessment, penetration testing, approval dossiers, and ongoing 24/7 SOC monitoring.',
                    'sort_order' => 6,
                ],
            ];
            foreach ($faqs as $f) {
                Faq::create($f);
            }
        }
    }
}
