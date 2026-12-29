<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>Xác nhận yêu cầu tư vấn &amp; PoC</title>
</head>
<body style="margin:0;padding:0;background:#f4f4f5;font-family:Arial,Helvetica,sans-serif;color:#18181b;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f4f4f5;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e4e4e7;">
          <tr>
            <td style="background:#0b0b0d;padding:28px 32px;border-bottom:4px solid #d71920;">
              <div style="font-size:22px;font-weight:800;color:#ffffff;letter-spacing:-0.02em;">UTEH</div>
              <div style="font-size:11px;font-weight:600;color:#fca5a5;letter-spacing:0.12em;margin-top:4px;text-transform:uppercase;">Digital · Secure</div>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;">
              <p style="margin:0 0 12px;font-size:15px;">Xin chào <strong>{{ $pocRequest->full_name }}</strong>,</p>
              <p style="margin:0 0 20px;font-size:14px;line-height:1.65;color:#3f3f46;">
                UTEH đã tiếp nhận yêu cầu <strong>tư vấn &amp; triển khai thử nghiệm (PoC)</strong> của Quý đơn vị. Dưới đây là thông tin xác nhận:
              </p>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f4f4f5;border-radius:12px;padding:16px 20px;margin-bottom:24px;font-size:14px;">
                <tr>
                  <td style="padding:6px 0;color:#52525b;">Mã yêu cầu</td>
                  <td style="padding:6px 0;text-align:right;font-weight:700;color:#d71920;">#{{ $referenceCode }}</td>
                </tr>
                <tr>
                  <td style="padding:6px 0;color:#52525b;">Đơn vị</td>
                  <td style="padding:6px 0;text-align:right;font-weight:700;">{{ $pocRequest->organization }}</td>
                </tr>
                <tr>
                  <td style="padding:6px 0;color:#52525b;">Email công tác</td>
                  <td style="padding:6px 0;text-align:right;">{{ $pocRequest->email }}</td>
                </tr>
                <tr>
                  <td style="padding:6px 0;color:#52525b;">Lĩnh vực quan tâm</td>
                  <td style="padding:6px 0;text-align:right;font-weight:700;">{{ $sectorLabel }}</td>
                </tr>
              </table>

              <h3 style="margin:0 0 12px;font-size:15px;color:#0b0b0d;">Quy trình tư vấn 3 bước tiếp theo</h3>
              <ol style="margin:0 0 24px;padding-left:20px;font-size:14px;line-height:1.7;color:#3f3f46;">
                <li><strong>Phân công chuyên gia (trong 2 giờ làm việc):</strong> Bộ phận giải pháp UTEH tiếp nhận hồ sơ và phân công kỹ sư đúng lĩnh vực {{ $sectorLabel }}.</li>
                <li><strong>Khảo sát nhu cầu:</strong> Chuyên gia sẽ liên hệ qua email này để trao đổi hiện trạng hạ tầng và mục tiêu triển khai.</li>
                <li><strong>Trình diễn Demo &amp; triển khai PoC:</strong> Thống nhất lịch demo trực tiếp hoặc online và kịch bản thử nghiệm PoC phù hợp.</li>
              </ol>

              <p style="margin:0;font-size:13px;line-height:1.6;color:#52525b;border-top:1px solid #e4e4e7;padding-top:16px;">
                @if($hotline)
                  Nếu cần hỗ trợ khẩn cấp 24/7, vui lòng gọi Hotline <strong>{{ $hotline }}</strong> hoặc phản hồi trực tiếp email này.<br>
                @else
                  Nếu cần hỗ trợ thêm, vui lòng phản hồi trực tiếp email này.<br>
                @endif
                Trân trọng,<br>
                <strong>Đội ngũ Chuyên gia UTEH</strong>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>

