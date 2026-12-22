<?php

namespace Database\Seeders;

use App\Models\ResourceItem;
use Illuminate\Database\Seeder;

class SolutionArticlesSeeder extends Seeder
{
    public function run(): void
    {
        $healthcareVi = <<<'MD'
## Tóm tắt điều hành
Chuyển đổi số trong y tế không phải là dự án làm một lần mà là quá trình liên tục gồm đầu tư, đổi mới và điều chỉnh không ngừng. Bệnh án điện tử (EMR/EHR), phân tích dữ liệu, thiết bị đeo IoT, ứng dụng sức khỏe di động (mHealth) và trí tuệ nhân tạo (AI) giúp nâng cao rõ rệt chất lượng, độ an toàn và hiệu quả chăm sóc. Tuy nhiên, mỗi công nghệ mới cũng đồng thời mở thêm một cửa ngõ cho tội phạm mạng, nguy cơ rò rỉ dữ liệu nhạy cảm và gián đoạn vận hành.

Tài liệu do **UTEH** biên soạn (cập nhật theo danh mục **Netskope One**) đi sâu vào **3 tình huống thực tế** mà bệnh viện và chuỗi phòng khám gặp hằng ngày, kèm câu chuyện khách hàng, đối chiếu khung pháp lý Việt Nam, bộ câu hỏi tự đánh giá và kịch bản thử nghiệm (PoC) rõ ràng.

> **Chỉ số trọng yếu:** **91%** vụ tấn công ngành y tế có động cơ tài chính · **65%** vụ vi phạm làm lộ dữ liệu cá nhân · **546** vụ vi phạm lớn (43,4 triệu hồ sơ bị lộ) · **57%** tổ chức y tế toàn cầu từng bị ransomware trong 3 năm · **0 cảnh báo sai** sau khi bệnh viện chuyển sang đối khớp dữ liệu chính xác (EDM) của Netskope.

## 1. Chuyển đổi số y tế: Cơ hội đi kèm điểm cần bảo vệ
| Công nghệ | Giá trị cho chăm sóc người bệnh | Điểm cần bảo vệ (UTEH phân tích) |
| --- | --- | --- |
| **Bệnh án điện tử (EMR/EHR)** | Bác sĩ nắm tiền sử, chẩn đoán chính xác và chăm sóc hiệu quả hơn | Truy cập theo danh tính & thiết bị, chống sao chép hàng loạt |
| **Dữ liệu & phân tích nâng cao** | Dự báo kết quả điều trị, phân bổ và tối ưu nguồn lực | Kho dữ liệu trên đám mây, kiểm soát quyền truy cập & chia sẻ ra ngoài |
| **Thiết bị y tế đeo được, IoT** | Theo dõi chỉ số sức khỏe, quản lý bệnh lý từ xa | Thiết bị khó vá lỗi, khó quan sát, bắt buộc phân vùng mạng |
| **Ứng dụng sức khỏe (mHealth)** | Người bệnh tự quản lý sức khỏe, trao đổi với cơ sở y tế | Bảo vệ API và luồng dữ liệu đi qua ứng dụng bên thứ ba |
| **AI và học máy** | Phân tích hình ảnh, nghiên cứu thuốc, hỗ trợ chẩn đoán | Ngăn đưa dữ liệu người bệnh vào công cụ AI chưa phê duyệt |
| **Thực tế ảo (VR/AR)** | Lập kế hoạch phẫu thuật, đào tạo, phục hồi chức năng | Kiểm soát thiết bị mới trong mạng và dữ liệu thật khi đào tạo |

### Năm thách thức cần giải quyết đồng thời
- **01 – Bề mặt tấn công mở rộng:** Thiết bị thông minh, IoT và thiết bị y tế tăng nhanh nhưng đội CNTT thiếu khả năng quan sát để định lượng rủi ro.
- **02 – Mối đe dọa từ bên trong:** Nhân viên y tế dễ vô tình làm lộ dữ liệu sức khỏe khi lách quy trình để xử lý nhanh ca bệnh.
- **03 – Tội phạm mạng chuyên nghiệp:** Phishing, kỹ nghệ xã hội, mã độc và ransomware nhắm thẳng vào dữ liệu và tính liên tục khám chữa bệnh.
- **04 – Áp lực tuân thủ:** Luật Khám bệnh, chữa bệnh, Luật Bảo vệ dữ liệu cá nhân, Thông tư bệnh án điện tử và Luật An ninh mạng đặt ra yêu cầu bảo mật nghiêm ngặt.
- **05 – Trải nghiệm người dùng:** MPLS và VPN cũ đắt đỏ, dồn lưu lượng về trung tâm gây nghẽn trong khi ứng dụng đã lên đám mây.

## 2. Nền tảng Netskope One do UTEH tư vấn & triển khai
**Netskope One** hợp nhất **SSE** (CASB, SWG, ZTNA, FWaaS, RBI, CSPM, SSPM) và **SD-WAN** trên một agent, một bảng điều khiển và một bộ chính sách lấy dữ liệu làm trung tâm:
- Đơn giản hóa bảo mật trên một nền tảng Security Service Edge (SSE) hội tụ thật sự.
- Hiểu sâu ngữ cảnh (**người dùng, thiết bị, ứng dụng, hoạt động, dữ liệu**) để bảo vệ dữ liệu ở mọi nơi.
- Tối ưu kết nối và hiệu năng với **Netskope One SD-WAN**.
- Đưa bảo mật đến sát người dùng thông qua mạng đám mây riêng **NewEdge** (hơn 120 trung tâm dữ liệu toàn cầu).
- Tăng hiệu quả đầu tư (ROI) nhờ hợp nhất công cụ rời rạc về một nền tảng duy nhất.

## 3. Tình huống 1: Ngăn rò rỉ phim X-quang và hồ sơ bệnh án
**Bối cảnh:** Một bác sĩ cần xử lý hồ sơ người bệnh (ví dụ phim X-quang, kết quả xét nghiệm) và dữ liệu có thể thoát ra ngoài qua nhiều ngả: đám mây cá nhân, email riêng, USB, website rủi ro hoặc ảnh chụp màn hình.

| Ngả thoát dữ liệu | Năng lực Netskope One | Thành phần |
| --- | --- | --- |
| **Website không tin cậy, rủi ro** | Bảo vệ dữ liệu trên web, chặn tải lên trang không an toàn | SWG + DLP |
| **SaaS, IaaS của tổ chức** (M365, Google Workspace, AWS, Azure…) | Phát hiện, giám sát và bảo vệ dữ liệu đang lưu qua API | CASB API |
| **Tài khoản đám mây cá nhân** | Kiểm tra thời gian thực bằng Cloud XD: phân biệt tài khoản tổ chức vs cá nhân | CASB inline |
| **Email** (M365, Gmail, hộp thư riêng) | Quét DLP qua API và inline thời gian thực, kể cả hộp thư cá nhân | Email DLP |
| **USB, thiết bị ngoại vi** | Chặn sao chép ra USB ngay cả khi máy trạm ngoại tuyến | Endpoint DLP |
| **Ảnh chụp, ảnh chụp màn hình, tệp phi cấu trúc** | Dấu vân tay tệp, đối khớp chính xác (**EDM**), nhận dạng chữ (**OCR**), phân loại AI | Netskope One DLP |

> **Góc nhìn UTEH tại Việt Nam:** Kênh dễ rò rỉ nhất tại bệnh viện Việt Nam là **ảnh chụp phim X-quang, kết quả xét nghiệm và ảnh màn hình HIS/PACS** gửi qua ứng dụng nhắn tin để hội chẩn nhanh. Nên đưa **OCR, phân loại ảnh và coaching người dùng** vào ngay giai đoạn PoC.

## 4. Tình huống 2: Hợp tác an toàn giữa trường đại học và bệnh viện liên kết
**Bối cảnh:** Khi trường đại học y, viện nghiên cứu, doanh nghiệp dược và bệnh viện cùng chia sẻ dữ liệu người bệnh (PHI), việc trao đổi thực tế thường vượt ngoài phạm vi thỏa thuận mà đội CNTT không hề biết.

- **Truy cập thích ứng theo ngữ cảnh:** Đánh giá đồng thời trạng thái thiết bị, điểm rủi ro động của ứng dụng đám mây, hành vi người dùng và vị trí địa lý.
- **Truy cập Zero Trust (ZTNA / NPA):** Cho phép đối tác truy cập đúng ứng dụng nội bộ được cấp phép, đồng thời ẩn toàn bộ hạ tầng còn lại khỏi dò quét.
- **Kiểm soát động theo rủi ro (UEBA):** Chấm điểm rủi ro liên tục và tự động thu hẹp quyền với tài liệu dùng chung khi hành vi bất thường hoặc thiết bị có dấu hiệu xâm nhập.
- **Ngăn chia sẻ quá mức trên đám mây:** Phát hiện liên kết công khai nhạy cảm và chặn tải dữ liệu mật sang tài khoản cá nhân.

## 5. Tình huống 3: Kết nối bền vững cho mạng lưới y tế nhiều cơ sở
**Bối cảnh:** Các phòng khám và bệnh viện thành viên cần truy cập ứng dụng đám mây liên tục, nhưng đường truyền MPLS cũ đắt đỏ và VPN trung tâm gây độ trễ cao.

| Trước khi triển khai | Sau khi dùng Netskope One |
| --- | --- |
| **MPLS đắt đỏ, băng thông hạn chế ở mỗi cơ sở** | Truy cập liền mạch từ mọi bệnh viện, phòng khám; tối ưu chi phí MPLS |
| **VPN dồn lưu lượng về trung tâm gây chậm** | Truy cập trực tiếp ứng dụng nội bộ qua **ZTNA**, giảm tải hạ tầng VPN |
| **Bảo mật và mạng tách rời, đánh đổi hiệu năng** | **SD-WAN** định tuyến thông minh qua Security Cloud & NewEdge, giữ hiệu năng cao |

## 6. Câu chuyện khách hàng: Từ 70% chính xác lên 0 cảnh báo sai
Một bệnh viện nghiên cứu danh tiếng quốc tế gặp tình trạng quá tải vì giải pháp DLP cũ dựa trên từ khóa HIPAA chỉ đạt khoảng **70% độ chính xác** (~30% cảnh báo sai), liên tục làm gián đoạn cộng tác của đội ngũ y bác sĩ và không kiểm soát được các kết nối giữa Office 365 với ứng dụng SaaS bên ngoài.

> **Chia sẻ của Trưởng phòng CNTT bệnh viện:** *"Chúng tôi cần đối khớp dữ liệu chính xác (EDM): lấy chỉ mục người bệnh hiện có để đối chiếu khi thực thi quy tắc. Netskope đã làm được điều đó — đúng nghĩa **không có cảnh báo sai nào**."*

**Lợi ích đạt được:** Kiểm soát tự tin dữ liệu nhạy cảm trên mọi phiên bản ứng dụng đám mây; nhìn rõ toàn bộ SaaS đang dùng trong mạng; bổ sung liền mạch cho tường lửa hiện có và tiết kiệm hàng trăm giờ xử lý cảnh báo giả.

## 7. Khung pháp lý Việt Nam áp dụng cho y tế
| Quy định | Yêu cầu liên quan | Tình huống |
| --- | --- | --- |
| **Luật Khám bệnh, chữa bệnh 15/2023/QH15** | Giữ bí mật thông tin trong hồ sơ bệnh án (Điều 10) | 1, 2 |
| **Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15 & NĐ 356/2025/NĐ-CP** | Dữ liệu sức khỏe là dữ liệu nhạy cảm; kiểm soát chia sẻ & chuyển giao | 1, 2 |
| **Thông tư 13/2025/TT-BYT** | Bảo mật, sao lưu, phục hồi, ký số hồ sơ bệnh án điện tử (hạn 31/12/2026) | 1, 3 |
| **Quyết định 965/QĐ-BYT (2026–2030)** | 100% cơ sở không dùng bệnh án giấy đến 2030, liên thông BHYT & VNeID | 3 |
| **Luật An ninh mạng 2025** | Bảo vệ hệ thống thông tin, phòng chống tấn công & ứng cứu sự cố | 1, 2, 3 |

## 8. Bộ 9 câu hỏi tự đánh giá nhanh & lộ trình PoC cùng UTEH
- **Dữ liệu:** Đơn vị đã biết bệnh án/phim chụp đi ra qua kênh nào chưa? Có phân biệt tài khoản tổ chức vs cá nhân? Có chặn USB/chụp màn hình khi ngoại tuyến không?
- **Hợp tác:** Có danh sách đầy đủ trường/viện/đối tác truy cập dữ liệu? Quyền có tự thu hẹp khi rủi ro tăng? Có phát hiện chia sẻ công khai quá mức không?
- **Kết nối:** Chi phí MPLS/VPN mỗi năm bao nhiêu? Bác sĩ truy cập HIS/PACS từ xa có phải mở cả mạng nội bộ? Có đo được độ trễ ứng dụng lâm sàng từng cơ sở không?

| Giai đoạn | Nội dung chính | Kết quả bàn giao |
| --- | --- | --- |
| **1. Đánh giá (1–2 tuần)** | Khảo sát ngả thoát dữ liệu, đối tác truy cập, hạ tầng MPLS/VPN, đối chiếu pháp lý | Chọn tình huống ưu tiên & chỉ số nền |
| **2. Thử nghiệm PoC (2–4 tuần)** | Chạy thử trên 1 khoa (ví dụ chẩn đoán hình ảnh) với chỉ mục EDM mẫu đã băm | Số liệu thực tế & bộ chính sách mẫu |
| **3. Triển khai** | Mở rộng toàn viện và các cơ sở; tích hợp danh tính, HIS/PACS, SIEM | Một nền tảng, một bộ chính sách |
| **4. Vận hành** | Rà soát cảnh báo, tinh chỉnh EDM/DLP và báo cáo định kỳ cùng **UTEH** | An toàn và vận hành bền vững |

> **Liên hệ UTEH:** Đội ngũ kỹ thuật UTEH đồng hành trọn gói từ đánh giá hiện trạng, trình diễn demo, chạy thử nghiệm (PoC) đến triển khai và vận hành **Netskope One** cho bệnh viện, phòng khám và viện nghiên cứu tại Việt Nam.
MD;

        $healthcareEn = <<<'MD'
## Executive Summary
Healthcare digital transformation is a continuous journey encompassing EMR/EHR, analytics, IoT wearables, mHealth, and AI. Prepared by **UTEH**, this comprehensive guide covers **three real-world healthcare scenarios** addressed by **Netskope One** (SSE + SD-WAN), an international hospital case study, Vietnam regulatory alignment, self-assessment questions, and a 4-step PoC roadmap.

> **Key Statistics:** **91%** of healthcare attacks are financially motivated · **65%** expose personal data · **546** major breaches (43.4M records exposed) · **57%** of global healthcare organizations hit by ransomware in 3 years · **0 false positives** achieved with Netskope Exact Data Match (EDM).

## 1. Digital Healthcare Technologies & Protection Priorities
| Technology | Care Value | Protection Focus (UTEH) |
| --- | --- | --- |
| **EMR / EHR** | Faster diagnosis and unified patient history | Identity- & device-based access, bulk copy prevention |
| **Data & Analytics** | Predictive outcomes and resource optimization | Cloud warehouse permissions & external sharing |
| **IoT & Wearables** | Remote patient monitoring | Network segmentation for hard-to-patch devices |
| **mHealth Apps** | Patient self-service & engagement | API security and third-party data flows |
| **AI & Machine Learning** | Imaging analysis & drug discovery | Prevent uploading patient data into unapproved AI |
| **VR / AR** | Surgical planning & training | Isolate new devices and protect real training data |

## 2. Three Core Healthcare Scenarios with Netskope One
### Scenario 1 – Data Protection (Stopping X-Ray & EMR Leaks)
- **Web & Shadow SaaS (SWG + DLP):** Block uploads of patient files to risky websites.
- **Managed SaaS/IaaS (CASB API):** Scan and protect data at rest across M365, Google Workspace, AWS, and Azure.
- **Personal Cloud Instances (CASB Inline + Cloud XD):** Distinguish corporate vs. personal accounts in real time.
- **Email & USB (Email DLP + Endpoint DLP):** Enforce policy online and offline across email and removable media.
- **Images & Screenshots (OCR + EDM):** Detect text inside scanned films, photos, and unstructured files.

### Scenario 2 – Secure Inter-Organization Collaboration
- Context-adaptive access controls assessing device posture, user behavior (**UEBA**), cloud app risk, and location.
- **Zero Trust Network Access (NPA/ZTNA)** granting access only to approved internal apps for universities, research partners, and vendors.

### Scenario 3 – Multi-Site Connectivity & Experience
| Legacy State | With Netskope One |
| --- | --- |
| Expensive MPLS limiting clinic bandwidth | Seamless multi-site cloud access with lower MPLS spend |
| Hairpinned VPN slowing remote clinicians | Direct app-level access via **ZTNA** |
| Siloed network & security stacks | Unified **SD-WAN** steering to Security Cloud & **NewEdge** |

## 3. Customer Case Study: From 70% Accuracy to Zero False Positives
A leading research hospital replaced a keyword-based HIPAA DLP (~70% accuracy, ~30% false positives) with **Netskope CASB inline + EDM** indexed against real patient records — eliminating false positives and unlocking full SaaS visibility.

## 4. Vietnam Regulatory Alignment
- **Law on Medical Examination & Treatment 15/2023/QH15** (Article 10 – patient confidentiality).
- **Personal Data Protection Law 91/2025/QH15 & Decree 356/2025/ND-CP**.
- **Circular 13/2025/TT-BYT** (EMR security, backup, digital signatures) & **Decision 965/QD-BYT (2026–2030)**.
- **Cybersecurity Law 2025**.

## 5. UTEH 4-Step Deployment Roadmap
| Phase | Key Activities | Deliverable |
| --- | --- | --- |
| **1. Assessment (1–2 wks)** | Audit leak channels, partner access, MPLS/VPN costs | Priority scenario & baseline metrics |
| **2. PoC (2–4 wks)** | Pilot in one department with hashed EDM sample | Proven detection metrics & policy pack |
| **3. Rollout** | Expand across all clinics; integrate IdP, HIS/PACS, SIEM | Single platform & unified policy |
| **4. Operations** | Ongoing EDM/DLP tuning & compliance reports with **UTEH** | Secure & resilient operations |
MD;

        $aidmsVi = <<<'MD'
## Tóm tắt điều hành
Công an cấp tỉnh hằng ngày tiếp nhận, ban hành và lưu trữ khối lượng rất lớn văn bản: chỉ đạo của Bộ Công an, Tỉnh ủy, UBND tỉnh; văn bản trao đổi giữa các phòng nghiệp vụ và Công an cấp xã; hồ sơ nghiệp vụ, cán bộ và hành chính. Phần lớn vẫn quản lý trên giấy hoặc rải rác ở nhiều phần mềm, thư mục, trong khi yêu cầu **bảo vệ bí mật nhà nước** cực kỳ nghiêm ngặt.

**UTEH** đề xuất triển khai nền tảng **AI-DMS** — hệ thống quản lý và tra cứu tài liệu thông minh ứng dụng trí tuệ nhân tạo cho mô hình **3 cấp (Ban Giám đốc Công an tỉnh – Phòng nghiệp vụ – Công an cấp xã)** với khả năng triển khai **on-premise 100% trong mạng nội bộ**.

> **Nguyên tắc an ninh tối thượng:** Không kết nối Internet công cộng, tắt hoàn toàn tính năng tìm kiếm toàn cầu và ứng dụng nhắn tin bên ngoài (như Zalo). Mọi câu trả lời của AI Chatbot đều bám sát kho văn bản nội bộ trong phạm vi phân quyền và **luôn dẫn số, ký hiệu văn bản gốc**.

## 1. Bối cảnh & 6 khó khăn đặc thù trong ngành Công an
| Khó khăn | Biểu hiện tại đơn vị | Hệ quả |
| --- | --- | --- |
| **Tài liệu phân tán** | Văn bản giấy ở nhiều kho; bản số nằm rải rác ở nhiều phần mềm, thư mục | Mất thời gian tìm khi đối chiếu chỉ đạo cũ, tổng hợp báo cáo |
| **Tra cứu phụ thuộc trí nhớ** | Phải nhớ đúng số, ký hiệu hoặc hỏi cán bộ văn thư | Khi luân chuyển cán bộ, "trí nhớ tổ chức" dễ mất theo |
| **OCR kém chất lượng** | Bản scan mờ, có dấu đỏ, bút phê, chữ viết tay, từ viết tắt ngành | Nhận diện sai, buộc phải gõ lại thủ công |
| **Nhập liệu thủ công** | Văn thư gõ lại số, ký hiệu, trích yếu, độ mật, độ khẩn từng văn bản | Chậm vào sổ, dễ sai sót số liệu |
| **Phân quyền thủ công** | Kiểm soát ai xem văn bản mật chủ yếu dựa vào con người | Rủi ro lộ lọt, khó truy vết người xem/tải/in |
| **Mô hình nhiều cấp** | Phải quản lý thống nhất tỉnh – phòng – xã sau sắp xếp bộ máy | Khó vừa tập trung dữ liệu vừa cô lập quyền từng đơn vị |

### Căn cứ pháp lý áp dụng
- **Luật Bảo vệ bí mật nhà nước** (15/11/2018) & **Thông tư 104/2021/TT-BCA** (sửa đổi bởi Thông tư **24/2025/TT-BCA**).
- **Thông tư 26/2019/TT-BCA** & **35/2021/TT-BCA** (VBHN 08/VBHN-BCA) về công tác văn thư trong CAND.
- **Nghị định 30/2020/NĐ-CP** về thể thức văn bản hành chính và văn bản điện tử.
- **Luật Lưu trữ 33/2024/QH15** (hiệu lực 01/07/2025) & **Thông tư 55/2025/TT-BCA** về lưu trữ điện tử trong CAND.
- **Luật Giao dịch điện tử 2023** (giá trị pháp lý văn bản điện tử và chữ ký số).

## 2. Năng lực cốt lõi & Kiến trúc 3 lớp On-Premise
**AI-DMS** không chỉ là kho lưu trữ tệp mà là hệ thống biết đọc, hiểu, trích xuất và phân loại văn bản tiếng Việt trọn vòng đời: **số hóa → nhận diện & trích xuất → luân chuyển, phê duyệt, ký số → lưu trữ → tra cứu thông minh**.

| Lớp kiến trúc | Thành phần | Chức năng chính |
| --- | --- | --- |
| **Lớp Người dùng** | Giao diện Web nội bộ, tài khoản cá nhân | Lãnh đạo, văn thư, phòng nghiệp vụ và CA cấp xã truy cập theo quyền |
| **Lớp Ứng dụng** | Scan & OCR, AI trích xuất, luồng duyệt – ký số, AI Chatbot | Tự động hóa trọn vẹn nghiệp vụ văn thư và tra cứu |
| **Lớp Dữ liệu & AI cục bộ** | Kho văn bản thường, kho văn bản mật (phân vùng riêng), mô hình LLM cục bộ, nhật ký | Lưu trữ, xử lý AI và truy vết 100% nội bộ, không gửi dữ liệu ra ngoài |

## 3. Tự động hóa 5 khâu trong quy trình văn thư Công an
| Khâu nghiệp vụ | Người dùng chính | Ứng dụng AI-DMS |
| --- | --- | --- |
| **1. Tiếp nhận & số hóa** | Cán bộ văn thư | Scan đa nguồn, **OCR tiếng Việt** với từ điển ngành (*CAND, ANĐT, CSHS, QLHC về TTXH, PCCC, CAX…*) |
| **2. Đăng ký văn bản đến** | Cán bộ văn thư | AI tự trích xuất số, ký hiệu, ngày ban hành, trích yếu, hạn báo cáo & đề xuất đơn vị chủ trì |
| **3. Luân chuyển & phê duyệt** | Lãnh đạo, phòng, CA xã | Quy trình tự động, theo dõi trạng thái thời gian thực, nhắc hạn (giảm **~80% thời gian chờ**) |
| **4. Ký số & ban hành** | Lãnh đạo, văn thư | Tích hợp chữ ký số chuyên dùng do Ban Cơ yếu Chính phủ cấp, lưu vết từng phiên bản |
| **5. Lập hồ sơ & lưu trữ** | Văn thư, lưu trữ viên | Tổ chức theo danh mục đơn vị, năm, lĩnh vực, nhiệm kỳ Đảng ủy; sẵn sàng nộp lưu điện tử |

## 4. Tra cứu văn bản thông minh bằng AI Chatbot nội bộ
| Hình thức tra cứu | Mô tả | Ví dụ truy vấn thực tế |
| --- | --- | --- |
| **Tìm theo trường** | Lọc số, ký hiệu, cơ quan, người ký, thời gian, độ khẩn, tag | *"Công văn của Bộ về PCCC ban hành quý III/2026"* |
| **Tìm toàn văn** | Quét sâu nội dung bên trong, kể cả bản scan đã OCR | *"Văn bản có cụm kiểm tra an toàn PCCC cơ sở karaoke"* |
| **Hỏi đáp trên kho** | AI tổng hợp từ nhiều văn bản, dẫn nguồn số/ký hiệu | *"Năm 2026 Công an tỉnh nhận những chỉ đạo nào về Đề án 06?"* |
| **Hỏi đáp một văn bản** | Tóm tắt ý chính, thời hạn, đơn vị được giao | *"Kế hoạch này giao Phòng nào chủ trì, hạn báo cáo ngày nào?"* |

> **Cơ chế chống trả lời sai:** Chatbot chỉ trả lời dựa trên văn bản thực có trong kho và luôn đính kèm **số, ký hiệu và liên kết mở bản gốc** để cán bộ đối chiếu; nếu không có dữ liệu phù hợp, hệ thống báo rõ "không tìm thấy" thay vì tự suy diễn.

## 5. Bảo mật bí mật nhà nước & phân quyền RBAC 4 cấp
- **Phân vùng kho mật:** Văn bản Mật, Tối mật, Tuyệt mật được tách vùng lưu trữ riêng, **chặn tải về**, chèn **watermark tên người xem** và yêu cầu duyệt khi sao/trích sao.
- **Mã hóa & nhật ký bất biến:** Mã hóa dữ liệu khi lưu và khi truyền; ghi nhật ký mọi thao tác xem, sửa, tải, in, ký và từng câu truy vấn chatbot (người dùng không thể sửa nhật ký).
- **An toàn mô hình AI:** Chạy **On-Premise LLM cục bộ**, vô hiệu hóa hoàn toàn tra cứu Internet và ứng dụng nhắn tin công cộng.

| Cấp phân quyền | Quyền hạn trên hệ thống | Đối tượng áp dụng |
| --- | --- | --- |
| **Cấp 1 – Quản trị hệ thống** | Cấu hình, tài khoản, sao lưu (không mặc định xem nội dung mật) | Cán bộ CNTT được giao |
| **Cấp 2 – Lãnh đạo** | Xem, phê duyệt, ký số, phân công trong phạm vi phụ trách | Ban Giám đốc, lãnh đạo phòng, trưởng CA cấp xã |
| **Cấp 3 – Văn thư** | Tiếp nhận, vào sổ, gắn độ mật/khẩn, phát hành, lập hồ sơ | Cán bộ văn thư, lưu trữ các cấp |
| **Cấp 4 – Cán bộ xử lý** | Xem, xử lý, tra cứu văn bản thuộc phạm vi được giao | Cán bộ, chiến sĩ phòng và CA cấp xã |

## 6. So sánh hiệu quả trước và sau khi áp dụng AI-DMS
| Tiêu chí | Cách làm truyền thống | Khi triển khai AI-DMS (UTEH) |
| --- | --- | --- |
| **Vào sổ văn bản đến** | Gõ tay từng trường thông tin | AI điền sẵn, văn thư kiểm tra & xác nhận |
| **Lưu trữ** | Kho giấy, file rải rác nhiều đơn vị | Kho điện tử tập trung, quản lý phiên bản |
| **Tra cứu** | Phụ thuộc trí nhớ, lục tìm bản giấy | Tìm theo trường, toàn văn, hỏi đáp tiếng Việt tự nhiên |
| **Theo dõi xử lý** | Hỏi lại từng đơn vị, sổ tay | Trạng thái thời gian thực, nhắc hạn tự động |
| **Phê duyệt, ký** | Trình ký giấy, phụ thuộc có mặt | Ký số trực tiếp trên hệ thống, lưu vết đầy đủ |
| **Kiểm soát tài liệu mật** | Thủ công, khó truy vết người xem | Phân quyền độ mật, watermark, nhật ký bất biến |
| **Luân chuyển cán bộ** | Mất "trí nhớ tổ chức" | Người mới tra cứu trọn bộ lịch sử trong phạm vi được giao |

## 7. Lộ trình triển khai 5 giai đoạn cùng UTEH
| Giai đoạn | Nội dung chính | Kết quả đạt được |
| --- | --- | --- |
| **GĐ 0 – Khảo sát** | Khảo sát quy trình văn thư, khối lượng tồn đọng, hạ tầng, phần mềm hiện hữu, chữ ký số | Chốt phạm vi, trường thông tin & ma trận phân quyền |
| **GĐ 1 – Thí điểm (PoC)** | Cài đặt on-premise tại Phòng Tham mưu/Văn phòng; số hóa lô văn bản không mật; nạp từ điển OCR | Đo tỉ lệ OCR chính xác, chất lượng trích xuất & chatbot |
| **GĐ 2 – Đánh giá an ninh** | Kiểm tra an ninh mạng, xác định cấp độ ATTT, tích hợp chữ ký số chuyên dùng, tách kho mật | Đủ điều kiện vận hành chính thức |
| **GĐ 3 – Triển khai cấp tỉnh** | Mở rộng cho Ban Giám đốc và các phòng nghiệp vụ; đào tạo văn thư, quản trị, người dùng | Luân chuyển, ký số, tra cứu đồng bộ |
| **GĐ 4 – Mở rộng cấp xã** | Kết nối Công an cấp xã với quyền riêng biệt; bảo trì và cập nhật từ điển/mô hình AI | Quản trị văn bản thống nhất tỉnh – phòng – xã |

> **Khảo sát & triển khai cùng UTEH:** Để chuẩn bị PoC chính xác, đơn vị chỉ cần chia sẻ khối lượng văn bản đến/đi trung bình tháng, hạ tầng máy chủ nội bộ hiện có và loại chữ ký số chuyên dùng đang sử dụng.
MD;

        $aidmsEn = <<<'MD'
## Executive Summary
Provincial public safety agencies handle massive daily volumes of directives, operational correspondence, and administrative files across **three tiers (Command Board – Specialized Departments – Commune Police)** under strict state-secret regulations. **UTEH** proposes **AI-DMS**, an AI-powered document management and intelligent search platform deployed **100% on-premise inside the internal network**.

> **Security Mandate:** Internet search and public messaging integrations are completely disabled. Every AI Chatbot answer strictly respects RBAC permissions and cites official source document numbers.

## 1. Key Challenges & Legal Framework
| Challenge | Symptom | Operational Impact |
| --- | --- | --- |
| **Fragmented Archives** | Paper files & scattered folders | Slow cross-referencing and reporting |
| **Memory-Dependent Search** | Must recall exact doc numbers | Institutional memory lost on staff rotation |
| **Manual Intake** | Re-typing metadata for every incoming file | Slow registry and error risk |
| **Manual Access Control** | Relies on human judgment | Leak risks and weak auditability |

Aligned with Vietnam's **2018 Law on State Secrets**, **Circular 104/2021/TT-BCA (amended by 24/2025)**, **Decree 30/2020/ND-CP**, **2024 Law on Archives (33/2024/QH15)**, **Circular 55/2025/TT-BCA**, and **2023 Electronic Transactions Law**.

## 2. 3-Layer On-Premise Architecture
| Layer | Components | Function |
| --- | --- | --- |
| **User Layer** | Internal Web Portal | Role-based access for leadership, registry, departments, commune police |
| **Application Layer** | Scan/OCR, AI Extraction, Workflow/e-Sign, Chatbot | Full lifecycle document automation |
| **Local Data & AI Layer** | Segregated classified vault, On-Premise LLM, immutable audit logs | Zero external data egress |

## 3. 5-Stage Automated Lifecycle
- **1. Digitization:** Vietnamese OCR tuned with public safety terminology (*CAND, ANĐT, CSHS, PCCC, CAX…*).
- **2. AI Intake:** Auto-extracts doc number, issuer, date, summary, deadline, and recommended owner.
- **3. Automated Routing:** Real-time status tracking cutting inter-step waiting times by **~80%**.
- **4. Digital Signing:** Ready for government-issued specialized digital signatures.
- **5. Compliant Archiving:** Organized by org unit, year, domain, and retention schedule.

## 4. 4-Tier RBAC Matrix
| Tier | Permissions | Target Users |
| --- | --- | --- |
| **Tier 1 – System Admin** | Configuration, backup, accounts (no default access to secrets) | Designated IT staff |
| **Tier 2 – Leadership** | Review, approve, sign, assign within scope | Command Board, heads, commune chiefs |
| **Tier 3 – Registry** | Intake, classify (Confidential/Secret/Top Secret), archive | Clerical & archive officers |
| **Tier 4 – Case Officers** | View/query assigned scope with watermarks & download block | Officers across departments & communes |

## 5. 5-Phase Rollout with UTEH
- **Phase 0 – Assessment** → **Phase 1 – On-Premise PoC** → **Phase 2 – Security Evaluation** → **Phase 3 – Provincial Rollout** → **Phase 4 – Commune Police Expansion**.
MD;

        $kioskVi = <<<'MD'
## Tóm tắt điều hành
Việt Nam đã có đủ hạ tầng định danh và thanh toán (VNeID mức 2, CCCD gắn chip, eKYC) để số hóa gần như toàn bộ giao dịch công và tài chính bán lẻ. Nhưng khoảng cách lớn nhất hiện nay nằm ở phía người dùng: thiếu thiết bị, thiếu kỹ năng số, thiếu người hỗ trợ tại chỗ và thời gian hành chính trùng giờ học/giờ làm.

**UTEH** đề xuất mô hình **AI Kiosk phi địa giới** — thiết bị tự phục vụ có định danh xác thực, kết nối trực tiếp hệ thống gốc của Nhà nước và đặt tại những nơi người dân có mặt mỗi ngày (**Trường Đại học, Khu Công nghiệp, Bưu điện, Bệnh viện, Trung tâm phục vụ hành chính công**).

> **Một điểm chạm — Ba nhu cầu:** **Hành chính công toàn trình 24/7** · **Tiện ích nội bộ đơn vị tiếp nhận** · **Onboarding khách hàng ngân hàng có định danh xác thực (VNeID · CCCD gắn chip · eKYC)** trong cùng một phiên dưới sự tài trợ của ngân hàng.

### Kỳ vọng định lượng của một AI Kiosk (giai đoạn ổn định)
- **1.200+** lượt tương tác/tháng trên mỗi điểm đặt.
- **60–90** tài khoản mở mới/tháng (tỷ lệ chuyển đổi **8–12%** sang onboarding).
- **≤ 6 phút** cho một phiên định danh và mở tài khoản hoàn chỉnh.
- **51,09%** là tỷ lệ hồ sơ trực tuyến toàn trình cả nước (bộ, ngành **66,87%**, nhưng địa phương mới chỉ **22,87%**) — khoảng trống rất lớn để AI Kiosk phát huy giá trị.

## 1. Vì sao gọi là “phi địa giới”?
| Nghĩa | Diễn giải | Căn cứ & lợi ích |
| --- | --- | --- |
| **Phi địa giới hành chính** | Thực hiện thủ tục bất kể nơi thường trú; trả kết quả điện tử hoặc chuyển về địa bàn | Chủ trương giải quyết TTHC không phụ thuộc địa giới; giảm quá tải trụ sở |
| **Phi địa giới tổ chức** | Đặt tại đơn vị không phải cơ quan nhà nước (trường, KCN, bưu điện) kết nối qua API cấp phép | Tận dụng mặt bằng & lưu lượng có sẵn, không phải xây thêm trụ sở |
| **Phi địa giới thương mại** | Cùng một thiết bị phục vụ công dân và mục tiêu kinh doanh của nhà tài trợ với consent rõ ràng | Tiếp cận khách hàng đúng ngữ cảnh thay vì quảng cáo gián đoạn |

> **Nguyên tắc bất biến của UTEH:** **Không bán dữ liệu và không chia sẻ dữ liệu hành chính công cho nhà tài trợ dưới mọi hình thức.** Luồng hành chính công và luồng ngân hàng tách biệt hoàn toàn về dữ liệu & consent, chỉ gặp nhau ở giao diện người dùng.

## 2. Kiến trúc bốn lớp & ba cấu hình thiết bị
- **Lớp 1 – Người dùng cuối:** Sinh viên, giáo viên/viên chức, công nhân KCN, công dân địa bàn và khách hàng ngân hàng với 3 chế độ giao diện (*cơ bản – tiêu chuẩn – nâng cao*).
- **Lớp 2 – Thiết bị:** Kiosk đứng thân kim loại, màn cảm ứng chống chói, đầu đọc CCCD gắn chip/NFC, camera IR+RGB chống giả mạo, máy quét A4, máy in và module **Edge AI**.
- **Lớp 3 – Nền tảng UTEH:** 7 nhóm micro-services dùng chung (*Orchestrator, IAM, Consent & Vault, eKYC/AML, Tài chính số, BI, OTA & Audit log bất biến lưu 5 năm*), mã hóa **AES-256** khi lưu và **TLS 1.3** khi truyền.
- **Lớp 4 – Kết nối hệ thống gốc:** VNeID mức 2, CSDL quốc gia về dân cư, Cổng Dịch vụ công quốc gia, HTTT giải quyết TTHC cấp tỉnh, cổng thanh toán/Kho bạc và Open API ngân hàng tài trợ.

| Hạng mục | Campus (Trường học) | Industrial (KCN) | Public (Bưu điện / BV / TTTT) |
| --- | --- | --- | --- |
| **Màn hình** | 27" dọc, cảm ứng điện dung | 32" dọc, kính cường lực | 43" dọc, độ sáng cao chống chói |
| **Định danh** | CCCD gắn chip + NFC, QR VNeID | CCCD + NFC, vân tay dự phòng | CCCD + NFC, hộ chiếu (tùy chọn) |
| **In / trả kết quả** | In A4 đen trắng, PDF ký số | In A4, tem nhãn, phiếu hẹn | In A4 màu, đóng dấu điện tử |
| **Môi trường đặt** | Trong nhà | Trong nhà / bán ngoài trời (IP54) | Sảnh công cộng, có camera |
| **Đơn giá tham chiếu** | **180 – 240 triệu đồng** | **240 – 320 triệu đồng** | **280 – 380 triệu đồng** |

## 3. Danh mục dịch vụ theo từng điểm đặt
| Điểm đặt | Hành chính công | Tiện ích nội bộ đơn vị | Tài chính số (có consent) |
| --- | --- | --- | --- |
| **Trường Đại học** | Tạm trú/tạm vắng, cư trú, chứng thực điện tử, nộp phạt | Điểm, lịch thi, học phí, đăng ký môn, KTX, in luận văn | Mở tài khoản eKYC, thẻ số, nhận học bổng, bảo hiểm SV |
| **Khu Công nghiệp** | Cư trú, lý lịch tư pháp, gia hạn giấy tờ, nộp phạt | Chấm công, phiếu lương, tăng ca, nội quy ATLĐ, phản ánh | Nhận lương, chuyển tiền, tiết kiệm, bảo hiểm tai nạn |
| **Bưu điện & Công cộng** | 25 dịch vụ công thiết yếu (Đề án 06), trả kết quả qua VNeID | Tra cứu vận đơn, tạo đơn, tính cước, in nhãn | Thu hộ điện nước, nộp phí/lệ phí, mở tài khoản |
| **Bệnh viện & TTTT** | Hồ sơ TTHC đơn giản, đo thời gian chờ thời gian thực | Đăng ký khám, thanh toán viện phí, tra cứu xét nghiệm | Bảo hiểm y tế, thanh toán không tiền mặt |

## 4. Dữ liệu, mô hình Consent hai lớp & tuân thủ pháp lý
Cập nhật đầy đủ theo **Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15**, **Nghị định 356/2025/NĐ-CP** (hiệu lực 01/01/2026), **Nghị định 310/2026/NĐ-CP**, **Nghị định 69/2024/NĐ-CP**, **Thông tư 17/2024 & 25/2025/TT-NHNN**, **Thông tư 50/2024/TT-NHNN** và **Quyết định 2345/QĐ-NHNN**.

| Lớp Consent | Nội dung hiển thị | Cơ chế kiểm chứng |
| --- | --- | --- |
| **Lớp 1 – Dịch vụ công** | Phạm vi dữ liệu thực hiện TTHC, cơ quan nhận, thời hạn lưu; cam kết không thương mại hóa | Xác nhận bằng VNeID/CCCD, ghi log mã phiên & nội dung đã hiển thị |
| **Lớp 2 – Dịch vụ tài chính** | Nêu rõ ngân hàng, sản phẩm, dữ liệu chia sẻ, quyền rút lại; có nút **“Từ chối và tiếp tục dùng dịch vụ công”** | Tích chọn chủ động (cấm ô tích mặc định & dark pattern), lưu mã băm & chữ ký điện tử |

- **Xử lý sinh trắc học tối thiểu:** Đối chiếu tại chỗ với chip căn cước/VNeID, **không lưu ảnh/video gốc trên ổ cứng thiết bị**, hủy bộ nhớ tạm tối đa trong 24 giờ.
- **SLA sự cố & quyền chủ thể dữ liệu:** Phản hồi yêu cầu trong **02 ngày làm việc**, thực hiện quyền trong **10 ngày**; cô lập thiết bị trong **04 giờ đầu** nếu có nghi ngờ sự cố.

## 5. Luồng onboarding ngân hàng 7 bước (≤ 6 phút)
| Bước | Mục tiêu thời gian | Điểm kiểm soát |
| --- | --- | --- |
| **01. Tiếp cận** | 20 giây | Giới thiệu 3 nhóm dịch vụ; không bắt đăng nhập để xem |
| **02. Consent 2 lớp** | 45 giây | Lưu vết kiểm chứng; từ chối từng phần được |
| **03. Định danh** | 60–90 giây | VNeID mức 2 hoặc CCCD gắn chip; không nhập tay |
| **04. Sinh trắc học** | 30 giây | Kiểm tra người thật; cho thử lại 3 lần có hướng dẫn |
| **05. AML / KYT** | 20–60 giây | Sàng lọc danh sách cấm; ghi lý do nếu từ chối |
| **06. Mở tài khoản** | 60 giây | Gọi Core Banking qua Open API; cấp mã hồ sơ nếu lỗi |
| **07. Kích hoạt** | 30 giây | Bàn giao đăng nhập & hướng dẫn sử dụng |

## 6. Ba gói tài trợ dành cho ngân hàng & đối tác công nghệ
| Hạng mục | Silver | Gold | Platinum |
| --- | --- | --- | --- |
| **Số điểm triển khai** | 05 điểm | 15 điểm | 30 điểm |
| **Cấu hình thiết bị** | Campus | Campus + Industrial | Campus + Industrial + Public |
| **Độc quyền onboarding** | Theo ngành | Độc quyền 24 tháng | Độc quyền 36 tháng toàn địa bàn |
| **Báo cáo & đo lường** | Báo cáo tháng | Báo cáo tháng + dashboard thời gian thực | Đầy đủ + họp đánh giá quý & phân tích sâu |
| **Cam kết thời hạn** | 12 tháng | 24 tháng | 36 tháng |
| **Ngân sách tham chiếu/năm** | **1,6 – 2,2 tỷ đồng** | **4,5 – 6,0 tỷ đồng** | **8,5 – 11,0 tỷ đồng** |

## 7. Lộ trình triển khai 12 tháng cùng UTEH
| Giai đoạn | Thời gian | Nội dung chính | Đầu ra kiểm chứng |
| --- | --- | --- | --- |
| **G0 – Chuẩn bị** | Tháng 1–2 | Chốt nhà tài trợ, lập hồ sơ đánh giá tác động BVDLCN, ký thỏa thuận 02 điểm | Hợp đồng tài trợ & thỏa thuận điểm đặt |
| **G1 – Pilot** | Tháng 3–5 | Lắp 02 kiosk (01 trường + 01 KCN/bưu điện), tích hợp Core Banking sandbox | 02 điểm vận hành, báo cáo tuần |
| **G2 – Đo lường** | Tháng 6–8 | Thu thập 90 ngày dữ liệu sự kiện (`SESSION_START`, `EKYC_COMPLETED`, `ACCOUNT_OPENED`), kiểm thử bảo mật | Báo cáo pilot 90 ngày & quyết định mở rộng |
| **G3 – Mở rộng** | Tháng 9–12 | Nhân rộng 10–15 điểm, chuẩn hóa lắp đặt 72 giờ/điểm, ký thỏa thuận khung 24 tháng | Mạng lưới hoạt động & báo cáo ESG |

> **Đề xuất bước đầu từ UTEH:** Bắt đầu với **Pilot 02 điểm trong 90 ngày** dựa trên log sự kiện kỹ thuật bất biến (không tự khai). Nếu đạt ≥ 90% KPI, hai bên ký thỏa thuận khung mở rộng lên **20–50 điểm** trong 24 tháng.
MD;

        $kioskEn = <<<'MD'
## Executive Summary
Vietnam has achieved broad identity and payment readiness (VNeID Level 2, chip-based citizen ID, eKYC), yet the remaining gap sits with end-users: limited devices, digital skills, on-site guidance, and office hours conflicting with work/study schedules.

**UTEH** introduces the **Borderless AI Kiosk** — a self-service verified-identity kiosk connecting authorized public-service APIs and placed directly where citizens already gather daily (**Universities, Industrial Parks, Post Offices, Hospitals, and Public Service Centers**).

> **One Touchpoint — Three Needs:** **24/7 End-to-End Public Services** · **Host Organization Utilities** · **Verified Bank Onboarding (VNeID · Chip ID · eKYC)** within a single sponsored session.

- **1,200+** monthly interactions per kiosk.
- **60–90** new verified accounts/month (**8–12%** conversion).
- **≤ 6 minutes** per complete identity & onboarding session.

## 1. Three Hardware Configurations
| Spec | Campus (Universities) | Industrial (Parks) | Public (Post Offices / Hospitals) |
| --- | --- | --- | --- |
| **Display** | 27" portrait touch | 32" portrait tempered | 43" high-brightness anti-glare |
| **Identity** | Chip ID + NFC, VNeID QR | Chip ID + NFC, fingerprint | Chip ID + NFC, passport (opt.) |
| **Environment** | Indoor | Indoor / IP54 semi-outdoor | Public lobby |
| **Ref. Price** | **180–240M VND** | **240–320M VND** | **280–380M VND** |

## 2. Two-Layer Consent & Regulatory Compliance
Built from day one around Vietnam's **Personal Data Protection Law 91/2025/QH15**, **Decree 356/2025/ND-CP**, **Decree 310/2026/ND-CP**, **Decree 69/2024/ND-CP**, **Circulars 17/2024, 25/2025 & 50/2024/TT-NHNN**, and **Decision 2345/QD-NHNN**.
- **Public-service data is never sold or shared with sponsors.** Administrative and banking flows are technically segregated with separate keys and vaults.
- **Zero local biometric storage:** Live IR+RGB facial matching runs in memory only and purges within 24 hours.
- **Anti-dark-pattern consent:** Users can explicitly decline financial offers while continuing to use public services freely.

## 3. Sponsorship Tiers
| Item | Silver | Gold | Platinum |
| --- | --- | --- | --- |
| **Sites** | 05 | 15 | 30 |
| **Exclusivity** | By sector | 24 months | 36 months region-wide |
| **Reporting** | Monthly | Monthly + real-time dashboard | Full + quarterly reviews |
| **Term** | 12 months | 24 months | 36 months |
| **Ref. Budget/yr** | **1.6–2.2B VND** | **4.5–6.0B VND** | **8.5–11.0B VND** |

## 4. 12-Month Rollout with UTEH
- **G0 (M1–2):** Contracts, DPIA filing, and 2 pilot sites.
- **G1 (M3–5):** Install 2 kiosks (1 university + 1 industrial park/post office) & Core Banking sandbox.
- **G2 (M6–8):** 90-day immutable event log measurement & independent penetration test.
- **G3 (M9–12):** Scale to 10–15 sites with standardized 72-hour deployment.
MD;

        $articles = [
            [
                'match' => ['cover_image' => '/images/resources/solution-ai-kiosk.jpg'],
                'data' => [
                    'category' => 'report',
                    'title_vi' => 'AI Kiosk phi địa giới: Hạ tầng tự phục vụ công – tư tích hợp VNeID & eKYC',
                    'title_en' => 'Borderless AI Kiosk: Public–Private Self-Service Infrastructure with VNeID & eKYC',
                    'content_vi' => $kioskVi,
                    'content_en' => $kioskEn,
                    'cover_image' => '/images/resources/solution-ai-kiosk.jpg',
                    'file_url' => '#demo',
                    'is_featured' => true,
                    'published_at' => '2026-12-23',
                ],
            ],
            [
                'match' => ['cover_image' => '/images/resources/solution-healthcare-resilient.jpg'],
                'data' => [
                    'category' => 'whitepaper',
                    'title_vi' => 'Doanh nghiệp y tế an toàn và bền vững: 3 tình huống thực tế với Netskope One',
                    'title_en' => 'Secure & Resilient Healthcare Enterprise: 3 Real-World Scenarios with Netskope One',
                    'content_vi' => $healthcareVi,
                    'content_en' => $healthcareEn,
                    'cover_image' => '/images/resources/solution-healthcare-resilient.jpg',
                    'file_url' => '#demo',
                    'is_featured' => true,
                    'published_at' => '2026-12-22',
                ],
            ],
            [
                'match' => ['cover_image' => '/images/resources/solution-ai-dms-police.jpg'],
                'data' => [
                    'category' => 'case_study',
                    'title_vi' => 'Giải pháp AI-DMS: Quản lý và tra cứu văn bản thông minh cho ngành Công an',
                    'title_en' => 'AI-DMS Solution: Smart Document Management & Search Platform for Public Safety',
                    'content_vi' => $aidmsVi,
                    'content_en' => $aidmsEn,
                    'cover_image' => '/images/resources/solution-ai-dms-police.jpg',
                    'file_url' => '#demo',
                    'is_featured' => true,
                    'published_at' => '2026-12-21',
                ],
            ],
        ];

        foreach ($articles as $article) {
            ResourceItem::updateOrCreate($article['match'], $article['data']);
        }
    }
}
