<?php

namespace Database\Seeders;

use App\Models\ResourceItem;
use Illuminate\Database\Seeder;

class AiCallCenterSeeder extends Seeder
{
    public function run(): void
    {
        $contentVi = <<<'MD'
Mười giờ đêm, một hành khách gọi hỏi chuyến xe sáng mai. Hotline đã hết giờ trực, và khách gọi sang nhà xe khác. Đến dịp Tết thì ngược lại: tổng đài có người trực nhưng máy bận liên tục.

**Auto Voice IP** xử lý cả hai tình huống này. Đây là nền tảng tổng đài trợ lý ảo AI do **CyberTech** phát triển, được **UTEH** tư vấn và triển khai cho doanh nghiệp vận tải hành khách. Trợ lý ảo nghe máy ngay, trò chuyện bằng tiếng Việt tự nhiên và chuyển cho nhân viên khi cuộc gọi cần con người.

## Vì sao tổng đài nhà xe dễ quá tải?
- **Cuộc gọi dồn theo mùa:** Tết, lễ, hè và cuối tuần, khách gọi liên tục để hỏi chỗ và giá vé. Máy bận vài lần là khách chuyển sang hãng khác.
- **Hotline chỉ trực theo giờ:** Khách đi đêm hoặc người đi làm muốn hỏi vé buổi tối muộn thường không gặp ai.
- **Câu hỏi lặp lại:** Giờ xuất bến, điểm đón, giá vé, hành lý và gửi hàng chiếm phần lớn thời gian của tổng đài viên.
- **Nhiều bến, nhiều điểm đón:** Khách dễ nhầm bến hoặc không rõ xe trung chuyển, dẫn đến trễ chuyến và khiếu nại.
- **Thông tin rời rạc:** Mỗi văn phòng ghi chép một kiểu, nên khó tra lại cuộc gọi khi có tranh chấp.

## Auto Voice IP khác gì tổng đài bấm phím?
Với tổng đài bấm phím, khách phải nghe hết menu rồi chọn nhánh. Với **Auto Voice IP**, khách chỉ cần nói điều mình cần:

> **Khách:** “Cho tôi đặt 3 vé Limousine đi Nha Trang sáng thứ Bảy, đón ở Bến xe Miền Đông Mới.”  
> **Trợ lý ảo:** “Dạ, em xác nhận 3 vé Limousine đi Nha Trang sáng thứ Bảy, đón tại Bến xe Miền Đông Mới. Anh/chị cho em xin họ tên ạ.”

Từ một câu nói, hệ thống nhận ra **số vé, loại xe, điểm đến, thời gian và điểm đón**.

Khi không tìm thấy thông tin phù hợp trong dữ liệu nhà xe đã nạp, trợ lý ảo được thiết kế để **chuyển máy cho tổng đài viên thay vì tự suy đoán**. Điều này rất quan trọng, vì một câu trả lời sai về giờ chạy có thể khiến khách lỡ chuyến.

## 5 trợ lý ảo cho 5 việc hằng ngày của nhà xe
### 1. Hỏi đáp và chăm sóc khách hàng
Trả lời giờ xuất bến, giá vé, điểm đón trả, quy định hành lý, chính sách đổi hủy vé và dịch vụ gửi hàng. Nhà xe chỉ cần nạp bảng giờ, bảng giá và quy định dưới dạng PDF, Word, Excel hoặc văn bản. Đây là trợ lý nên triển khai đầu tiên vì giảm tải trực tiếp cho hotline.

### 2. Nhắc lịch
Tự động gọi cho hành khách trước giờ xuất bến để nhắc giờ xe, bến đi, số ghế và xe trung chuyển. Trợ lý cũng báo khi hàng gửi đã đến, hoặc gọi hàng loạt khi chuyến xe đổi giờ, đổi bến.

### 3. Khảo sát sau chuyến đi
Hỏi khách vài câu ngắn trong chưa đầy một phút: xe có đúng giờ không, tài xế và phụ xe phục vụ thế nào, xe có sạch không. Kết quả được tổng hợp theo tuyến và theo xe. Điểm thấp có thể kích hoạt cảnh báo để quản lý gọi lại cho khách.

### 4. Tiếp nhận sự cố
Ghi nhận trường hợp quên đồ, xe trễ, khiếu nại thái độ phục vụ hoặc hàng gửi hư hỏng. Hệ thống tạo phiếu xử lý theo mức ưu tiên và báo cho đúng người phụ trách.

### 5. Tư vấn kết hợp đặt vé
Tư vấn tuyến và ghi nhận yêu cầu đặt vé, thuê xe hợp đồng trong cùng một cuộc gọi. Nếu phần mềm bán vé của nhà xe hỗ trợ kết nối, thông tin có thể được đẩy thẳng vào hệ thống. Nếu chưa, nhân viên nhận sẵn yêu cầu và chỉ cần chốt ghế.

## Kết nối Zalo với cả hành khách và quản lý
Sau cuộc gọi, hành khách nhận **tin Zalo xác nhận đặt vé, nhắc giờ xuất bến hoặc báo hàng đã đến**, nên không phải tự ghi nhớ. Quản lý nhận **cảnh báo tức thì** khi có sự cố ưu tiên cao, khiếu nại hoặc yêu cầu thuê xe mới.

## Nhà xe tự chủ kịch bản và dữ liệu
- **Tự sửa kịch bản trên web, không cần lập trình:** Thay đổi giờ chạy, giá vé Tết hay thông báo đổi bến được áp dụng ngay.
- **Chọn giọng đọc phù hợp:** Có 4 giọng tiếng Việt nam và nữ, điều chỉnh được tốc độ và nghe thử trước khi dùng.
- **Tra lại mọi cuộc gọi:** Ghi âm, nội dung hội thoại và thông tin khách được lưu tập trung, xuất Excel bằng một nút bấm.
- **Phân quyền ba cấp:** Ban giám đốc, trưởng bộ phận và nhân viên chỉ thấy phần dữ liệu thuộc trách nhiệm của mình.

## Bảo mật thông tin hành khách
Dữ liệu được lưu tại **Data Center VNG đạt tiêu chuẩn Tier III**, và thông tin cá nhân được mã hóa trước khi lưu. Doanh nghiệp có thể bật hoặc tắt ghi âm, lưu ghi âm nội bộ, hoặc chọn mô hình AI chạy trên hạ tầng riêng. **Thỏa thuận bảo mật (NDA)** được ký trước khi triển khai.

> **Tuân thủ pháp lý:** Khi ghi âm và xử lý thông tin hành khách, nhà xe cần tuân thủ **Luật Bảo vệ dữ liệu cá nhân** và **Nghị định 356/2025/NĐ-CP** (có hiệu lực từ ngày **01/01/2026**). Nhà xe nên thông báo ghi âm ngay đầu cuộc gọi và cập nhật chính sách quyền riêng tư trên website.

## Trước và sau khi có trợ lý ảo
| Tiêu chí | Tổng đài truyền thống | Với Auto Voice IP |
| --- | --- | --- |
| **Thời gian phục vụ** | Theo ca trực | **24/7, kể cả lễ Tết** |
| **Giờ cao điểm** | Máy bận, phải tăng ca hoặc thuê thời vụ | Tiếp nhận nhiều cuộc gọi cùng lúc |
| **Câu hỏi lặp lại** | Nhân viên trả lời từng cuộc | Trợ lý ảo trả lời, nhân viên lo ca khó |
| **Đổi thông tin** | Phổ biến lại cho từng người | Sửa kịch bản, áp dụng ngay |
| **Nhắc lịch** | Gọi thủ công hoặc bỏ qua | Tự động gọi và gửi Zalo |
| **Dữ liệu cuộc gọi** | Ghi chép rời rạc | Lưu tập trung, có ghi âm |

Trợ lý ảo **không thay thế tổng đài viên**. Nhân viên bớt phải trả lời câu hỏi lặp lại, và có thêm thời gian cho khách đoàn, xe hợp đồng và khiếu nại phức tạp.

## Triển khai từng bước, bắt đầu từ một tuyến
- **1. Khảo sát:** xem lại tổng đài, lượng cuộc gọi và phần mềm bán vé đang dùng, rồi chốt phạm vi.
- **2. Thí điểm:** chạy trợ lý hỏi đáp trên 1–2 tuyến chính, đo tỷ lệ cuộc gọi trợ lý tự xử lý và tinh chỉnh kịch bản.
- **3. Nhắc lịch và Zalo:** giảm khách lỡ chuyến, nhầm bến.
- **4. Sự cố và khảo sát:** có số liệu chất lượng theo từng tuyến, từng xe.
- **5. Đặt vé và mở rộng:** áp dụng cho toàn bộ mạng tuyến.

Nếu muốn dùng cho mùa Tết, nhà xe nên nạp và kiểm thử kịch bản ít nhất vài tuần trước cao điểm.

## Nghe thử trợ lý ảo với kịch bản của chính nhà xe bạn
Hãy gửi cho **UTEH** bảng giờ chạy và những câu khách hỏi nhiều nhất. Chúng tôi sẽ khảo sát tổng đài hiện tại và demo trực tiếp trên kịch bản của bạn.

> **Liên hệ UTEH:** Hotline **0768880199** · **giang.nguyen@uteh.com.vn** · Đăng ký demo tại **/dang-ky-tu-van**.
MD;

        $contentEn = <<<'MD'
At 10 PM, a passenger calls to ask about tomorrow morning's bus. The hotline is closed, so they call a competitor. During Tet holidays, the reverse happens: agents are on duty, yet lines stay busy nonstop.

**Auto Voice IP** solves both scenarios. Developed by **CyberTech** and advised/deployed by **UTEH** for passenger transport operators, this AI voice assistant answers instantly, speaks natural Vietnamese, and seamlessly transfers complex calls to human agents.

## Why Transport Hotlines Easily Overload
- **Seasonal surges:** Tet, holidays, summer, and weekends flood hotlines with fare and seat inquiries.
- **Limited operating hours:** Late-night travelers often reach nobody.
- **Repetitive questions:** Departure times, pickup points, fares, luggage, and parcel delivery consume most agent time.
- **Multiple terminals & pickups:** Confusion causes missed departures and complaints.
- **Fragmented notes:** Different offices record calls inconsistently, making dispute review difficult.

## How Auto Voice IP Differs from IVR Keypress Menus
Instead of forcing callers through long keypad menus, passengers simply speak naturally:

> **Caller:** "I want to book 3 Limousine seats to Nha Trang Saturday morning, pickup at New Mien Dong Bus Station."  
> **AI Assistant:** "Confirmed: 3 Limousine seats to Nha Trang Saturday morning from New Mien Dong Bus Station. May I have your name?"

If requested information is not found in the operator's approved knowledge base, the assistant **transfers to a live agent rather than guessing**—preventing wrong departure answers.

## 5 AI Assistants for Daily Fleet Operations
- **1. Q&A & Customer Care:** Departure schedules, fares, pickups, luggage, cancellations, and parcel services fed directly from PDF/Word/Excel/text.
- **2. Automated Trip Reminders:** Outbound calls before departure (time, station, seat, shuttle), parcel-arrival alerts, and bulk schedule-change notifications.
- **3. Post-Trip Surveys:** Quick sub-1-minute calls rating punctuality, driver service, and cleanliness—alerting managers on low scores.
- **4. Incident Intake:** Logs lost items, delays, service complaints, or damaged parcels with prioritized tickets.
- **5. Consultation & Booking Capture:** Collects seat and charter requests in one call, integrating with ticketing APIs or handing ready-to-confirm leads to staff.

## Zalo Integration for Passengers & Managers
Passengers receive **Zalo confirmations, trip reminders, and parcel alerts**. Managers receive instant escalations for high-priority incidents, complaints, or charter requests.

## Before & After Auto Voice IP
| Criteria | Traditional Hotline | With Auto Voice IP |
| --- | --- | --- |
| **Hours** | Shift-based | **24/7, including holidays** |
| **Peak load** | Busy lines, overtime | Handles concurrent calls simultaneously |
| **Repetitive Q&A** | Manual per call | Automated; agents handle complex cases |
| **Updates** | Re-briefing every agent | Edit script online, live instantly |
| **Reminders** | Manual or skipped | Automated calls + Zalo messages |
| **Call records** | Scattered notes | Centralized recordings & Excel export |

## Security & Compliance
Hosted at **VNG Data Center (Tier III)** with encrypted personal data, configurable call recording, optional private AI infrastructure, and signed **NDAs**. Built to support compliance with Vietnam's **Personal Data Protection Law** and **Decree 356/2025/ND-CP** (effective **January 1, 2026**).

## 5-Step Rollout
- **1. Survey** → **2. Pilot (1–2 core routes)** → **3. Reminders & Zalo** → **4. Incidents & Surveys** → **5. Booking & Full Expansion**.

> **Contact UTEH:** Hotline **0768880199** · **giang.nguyen@uteh.com.vn** · Book a demo at **/dang-ky-tu-van**.
MD;

        ResourceItem::updateOrCreate(
            ['cover_image' => '/images/resources/solution-ai-call-center.jpg'],
            [
                'category' => 'blog',
                'title_vi' => 'Tổng đài trợ lý ảo AI cho nhà xe: trực hotline 24/7, tự động nhắc chuyến và ghi nhận đặt vé',
                'title_en' => 'AI Voice Call Center for Bus Operators: 24/7 Hotline, Automated Reminders & Booking Capture',
                'content_vi' => $contentVi,
                'content_en' => $contentEn,
                'cover_image' => '/images/resources/solution-ai-call-center.jpg',
                'file_url' => '/dang-ky-tu-van',
                'is_featured' => false,
                'published_at' => '2026-12-30',
            ]
        );
    }
}
