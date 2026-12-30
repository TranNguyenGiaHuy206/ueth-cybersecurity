<?php

namespace Database\Seeders;

use App\Models\ResourceItem;
use Illuminate\Database\Seeder;

class ChinNghiaCaseStudySeeder extends Seeder
{
    public function run(): void
    {
        $contentVi = <<<'MD'
Một nhà xe có hơn **70 đầu xe và 13 văn phòng**, vừa chạy tuyến cố định, vừa chở hàng, vừa cho thuê xe. Làm sao để mỗi bộ phận đều biết xe đang ở đâu và việc gì cần xử lý, mà không phải gọi cho tài xế đang lái? Dưới đây là giải pháp **UTEH** thiết kế cho **Nhà xe Chín Nghĩa**.

## Thông tin nhanh
| Hạng mục | Chi tiết |
| --- | --- |
| **Khách hàng** | Công ty TNHH Chín Nghĩa, Quảng Ngãi |
| **Lĩnh vực** | Vận tải hành khách, vận chuyển hàng hóa, cho thuê xe |
| **Quy mô** | Hơn 70 đầu xe, 13 văn phòng (theo website Chín Nghĩa) |
| **Giải pháp** | Hệ thống quản lý đội xe UTEH trên phần mềm NeoTech |
| **Gói đề xuất** | Vận hành, có thể nâng lên Toàn diện |
| **Thời gian triển khai dự kiến** | 8–10 tuần |

## Một đội xe, nhiều loại hình vận tải
Từ Quảng Ngãi, xe của Chín Nghĩa đi **TP.HCM, Hà Nội, Tây Nguyên, miền Tây** và nhiều tỉnh khác. Bên cạnh tuyến cố định, công ty còn vận chuyển hàng hóa và cho thuê xe hợp đồng, xe du lịch, xe tự lái.

Với mô hình như vậy, mỗi bộ phận nhìn đội xe từ một góc khác nhau và cần câu trả lời riêng:

| Bộ phận | Câu hỏi thường gặp | Hệ thống trả lời bằng |
| --- | --- | --- |
| **Điều hành** | Xe đang ở đoạn nào, có trễ không? | Vị trí trực tiếp, lịch sử hành trình, điểm dừng |
| **An toàn** | Chuyến nào có chạy quá tốc độ, phanh gấp? | Cảnh báo tốc độ, đánh giá lái xe an toàn |
| **Kỹ thuật** | Xe nào sắp đến hạn bảo dưỡng, đăng kiểm? | Nhắc bảo dưỡng, báo lỗi động cơ, hồ sơ xe |
| **Kho và hàng hóa** | Xe hàng đến đâu, thùng có mở giữa đường? | Vị trí xe tải, báo mở cửa thùng |
| **Cho thuê xe** | Xe tự lái có ra khỏi khu vực thỏa thuận? | Cảnh báo ra vào khu vực, báo rút thiết bị |
| **Ban lãnh đạo** | Xe nào tốn chi phí, chạy kém hiệu quả? | Báo cáo theo xe, chuyến và chi nhánh (gói Toàn diện) |

## Giải pháp: mọi xe gửi dữ liệu về một nơi
Thiết bị trên xe tự ghi vị trí, tốc độ và điểm dừng rồi gửi về phần mềm **NeoTech** qua mạng 4G. Tài xế không phải thao tác. Người quản lý xem bản đồ, nhận cảnh báo và xuất báo cáo Excel trên máy tính, hoặc theo dõi xe bằng ứng dụng điện thoại.

![Sơ đồ chung của giải pháp. Xe khách của Chín Nghĩa dùng bộ giám sát đấu dây như xe tải.](/images/resources/chin-nghia-diagram.jpg)

## Chọn thiết bị theo loại xe
Mỗi xe chỉ cần một bộ thiết bị, chọn theo cách xe được sử dụng:
- **Xe khách và xe hợp đồng:** bộ giám sát đấu dây, ghi hành trình, thói quen lái và dữ liệu động cơ. Thiết bị được lắp mẫu trên từng dòng xe trước khi lắp hàng loạt.
- **Xe tải chở hàng:** bộ giám sát đấu dây, có thêm báo mở cửa thùng và có thể gắn cảm biến nhiệt độ.
- **Xe du lịch và xe tự lái:** bộ cắm nhanh, lắp trong vài phút và báo khi bị rút.
- **Tài sản không có nguồn điện:** bộ không dây gắn bằng nam châm, pin tới 5 năm nếu báo vị trí một lần mỗi ngày.

> **Lưu ý khảo sát:** Dữ liệu động cơ đọc được nhiều hay ít tùy đời xe. Cảm biến nhiên liệu và thẻ tài xế là hạng mục tùy chọn, chỉ lắp sau khi khảo sát thực tế.

## Bắt đầu từ gói Vận hành
UTEH đề xuất Chín Nghĩa khởi đầu với **gói Vận hành**. Ngoài định vị và cảnh báo, gói này có những phần gắn trực tiếp với xe khách đường dài:
- **Đánh giá lái xe an toàn** qua các lần phanh gấp, tăng tốc gấp, va chạm.
- **Nhắc bảo dưỡng** và báo lỗi động cơ.
- **Hồ sơ xe, tài xế**, hạn đăng kiểm và bảo hiểm.
- **Quản lý nhiên liệu** khi có gắn cảm biến.

Khi dữ liệu đã ổn định, công ty có thể nâng lên **gói Toàn diện** để xem chi phí theo từng xe, từng chuyến và điều hành theo chi nhánh.

## Ba tình huống hệ thống được thiết kế để xử lý
- **Xe tuyến Quảng Ngãi – TP.HCM bị trễ:** Điều hành xem vị trí thực tế trên bản đồ và báo cho văn phòng nơi đến. Nhân viên trả lời khách theo vị trí thật, không phải gọi cho tài xế đang lái.
- **Khách phản ánh xe dừng sai điểm:** Quản lý mở lại hành trình của chuyến, kiểm tra nơi dừng và thời gian dừng, rồi trả lời khách dựa trên dữ liệu.
- **Xe tự lái ra khỏi khu vực thỏa thuận:** Hệ thống báo cho bộ phận cho thuê xe để liên hệ khách. Nếu thiết bị cắm nhanh bị rút, hệ thống cũng gửi cảnh báo.

## Lộ trình triển khai 8–10 tuần
Thời gian dự kiến tính từ ngày nhận tạm ứng. Các bước có thể chạy song song:
- **1. Khảo sát (tuần 1–2):** thống nhất quy trình, kiểm kê xe, lắp mẫu trên từng dòng xe nếu có sẵn thiết bị.
- **2. Khởi tạo (tuần 2–6):** nhập thiết bị, cấp tài khoản, đặt ngưỡng cảnh báo và làm mẫu báo cáo riêng.
- **3. Lắp đặt (tuần 6–8):** lắp theo đợt tại bãi hoặc xưởng, kiểm tra tín hiệu từng xe.
- **4. Đào tạo và chạy thử (tuần 8–10):** 2 buổi đào tạo, 2 tuần UTEH đồng hành chạy thử trước khi nghiệm thu.

Lịch lắp đặt nên đi theo thời gian xe nằm bãi và tránh cao điểm Tết, lễ, để không ảnh hưởng chuyến chạy.

## Chạy song song với thiết bị bắt buộc
Hệ thống này phục vụ quản lý nội bộ, không thay thế thiết bị giám sát hành trình và camera mà xe kinh doanh vận tải phải lắp theo quy định. Hệ thống cũng không thay phần mềm bán vé. Nhà xe vẫn duy trì các hệ thống đó, còn dữ liệu từ UTEH dùng cho điều hành, an toàn và bảo dưỡng hằng ngày.

## Doanh nghiệp của bạn cũng đang quản lý nhiều loại xe?
UTEH có thể khảo sát đội xe, đề xuất thiết bị cho từng loại xe và trình diễn phần mềm trước khi bạn quyết định.

> **Liên hệ tư vấn:** Hotline **0768880199** | **giang.nguyen@uteh.com.vn** · **Công ty UTEH**, 103A Nguyễn Đình Chiểu, Nghĩa Lộ, Quảng Ngãi.
MD;

        $contentEn = <<<'MD'
A transport company operating **70+ vehicles and 13 offices** runs fixed passenger routes, freight delivery, and vehicle rentals simultaneously. How can every department see where each vehicle is and what needs attention—without calling drivers on the road? Below is the solution **UTEH** designed for **Chin Nghia Transport**.

## Quick Overview
| Item | Details |
| --- | --- |
| **Client** | Chin Nghia Co., Ltd., Quang Ngai |
| **Sector** | Passenger transport, freight logistics, vehicle rental |
| **Scale** | 70+ vehicles, 13 offices (per Chin Nghia website) |
| **Solution** | UTEH fleet management system on NeoTech software |
| **Recommended Tier** | Operations (upgradeable to Comprehensive) |
| **Estimated Rollout** | 8–10 weeks |

## One Fleet, Multiple Transport Models
From Quang Ngai, Chin Nghia vehicles serve **Ho Chi Minh City, Hanoi, Central Highlands, Mekong Delta**, and beyond—combining scheduled coaches, cargo trucks, charter buses, tour vans, and self-drive rentals.

| Department | Common Question | System Answer |
| --- | --- | --- |
| **Dispatch** | Where is the bus, is it delayed? | Live GPS location, route history, stops |
| **Safety** | Which trips sped or braked harshly? | Speed alerts, safe-driving scorecards |
| **Maintenance** | Which vehicles are due for service or inspection? | Service reminders, engine fault codes, vehicle records |
| **Warehouse & Cargo** | Where is the truck, did doors open mid-route? | Truck location, door-open sensor alerts |
| **Rental Desk** | Did a self-drive car leave the agreed zone? | Geofence alerts, device-unplug notifications |
| **Leadership** | Which vehicles cost more or underperform? | Cost per vehicle, trip & branch reports (Comprehensive tier) |

## Solution: Every Vehicle Reports to One Platform
In-vehicle devices automatically log location, speed, and stops, transmitting via 4G to **NeoTech** with zero driver interaction. Managers monitor live maps, receive alerts, and export Excel reports on desktop or mobile apps.

![Solution data flow diagram from in-vehicle devices to NeoTech software.](/images/resources/chin-nghia-diagram.jpg)

## Matching Hardware to Vehicle Types
- **Coaches & contract buses:** Hardwired tracker logging routes, driving habits, and engine data (piloted per vehicle model before fleet rollout).
- **Cargo trucks:** Hardwired tracker plus door-open alerts and optional temperature sensors.
- **Tour & self-drive cars:** Plug-and-play OBD tracker installed in minutes with unplug alerts.
- **Unpowered assets:** Wireless magnetic tracker with up to 5-year battery life (1 report/day).

## Starting with the Operations Tier
- **Safe-driving evaluation** via harsh braking, acceleration, and impact detection.
- **Maintenance reminders** and engine fault alerts.
- **Vehicle & driver records**, inspection and insurance expirations.
- **Fuel monitoring** when optional sensors are installed.

## Three Real-World Scenarios
- **Delayed Quang Ngai – HCMC bus:** Dispatch checks live map position and informs the destination office—answering passengers accurately without calling the driver.
- **Wrong-stop complaint:** Managers replay trip history, verify exact stop coordinates and duration, and respond with factual data.
- **Self-drive car exits geofence:** Rental desk receives instant zone-exit or unplug alerts to contact the renter immediately.

## 8–10 Week Implementation Roadmap
- **1. Survey (Weeks 1–2):** Align workflows, inventory fleet, pilot install per vehicle model.
- **2. Setup (Weeks 2–6):** Provision devices, accounts, alert thresholds, and custom report templates.
- **3. Installation (Weeks 6–8):** Batch install at depots/workshops with signal verification per vehicle.
- **4. Training & Pilot (Weeks 8–10):** 2 training sessions plus 2 weeks of guided trial before sign-off.

## Running Alongside Mandatory Systems
This platform supports internal fleet operations and runs alongside legally required tachograph/camera units and existing ticketing software.

> **Contact for consultation:** Hotline **0768880199** | **giang.nguyen@uteh.com.vn** · **UTEH**, 103A Nguyen Dinh Chieu, Nghia Lo, Quang Ngai.
MD;

        ResourceItem::updateOrCreate(
            ['cover_image' => '/images/resources/solution-chin-nghia-fleet.jpg'],
            [
                'category' => 'case_study',
                'title_vi' => 'Nhà xe Chín Nghĩa: lời giải quản lý xe khách, xe hàng và xe cho thuê trên một phần mềm',
                'title_en' => 'Chin Nghia Transport: Managing Coaches, Cargo Trucks, and Rentals on One Platform',
                'content_vi' => $contentVi,
                'content_en' => $contentEn,
                'cover_image' => '/images/resources/solution-chin-nghia-fleet.jpg',
                'file_url' => '/dang-ky-tu-van',
                'is_featured' => true,
                'published_at' => '2026-12-30',
            ]
        );
    }
}
