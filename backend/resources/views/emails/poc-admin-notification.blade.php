<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>Đơn tư vấn &amp; PoC mới</title>
</head>
<body style="margin:0;padding:0;background:#f4f4f5;font-family:Arial,Helvetica,sans-serif;color:#18181b;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f4f4f5;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e4e4e7;">
          <tr>
            <td style="background:#d71920;padding:22px 28px;color:#ffffff;">
              <div style="font-size:12px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;">Thông báo nội bộ · UTEH Admin</div>
              <div style="font-size:20px;font-weight:800;margin-top:6px;">Đơn tư vấn &amp; PoC mới #{{ $referenceCode }}</div>
            </td>
          </tr>
          <tr>
            <td style="padding:28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-size:14px;border-collapse:collapse;">
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #e4e4e7;color:#52525b;">Họ và tên</td>
                  <td style="padding:10px 0;border-bottom:1px solid #e4e4e7;text-align:right;font-weight:700;">{{ $pocRequest->full_name }}</td>
                </tr>
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #e4e4e7;color:#52525b;">Đơn vị</td>
                  <td style="padding:10px 0;border-bottom:1px solid #e4e4e7;text-align:right;font-weight:700;">{{ $pocRequest->organization }}</td>
                </tr>
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #e4e4e7;color:#52525b;">Email</td>
                  <td style="padding:10px 0;border-bottom:1px solid #e4e4e7;text-align:right;"><a href="mailto:{{ $pocRequest->email }}" style="color:#d71920;font-weight:700;">{{ $pocRequest->email }}</a></td>
                </tr>
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #e4e4e7;color:#52525b;">Lĩnh vực</td>
                  <td style="padding:10px 0;border-bottom:1px solid #e4e4e7;text-align:right;font-weight:700;">{{ $sectorLabel }}</td>
                </tr>
                <tr>
                  <td style="padding:10px 0;color:#52525b;">Thời gian gửi</td>
                  <td style="padding:10px 0;text-align:right;">{{ $pocRequest->created_at?->format('H:i d/m/Y') }}</td>
                </tr>
              </table>

              <p style="margin:22px 0 0;font-size:13px;color:#52525b;">
                Vui lòng vào trang <strong>Quản trị (/admin) → Đơn tư vấn &amp; PoC</strong> để tiếp nhận, phản hồi khách hàng và cập nhật trạng thái xử lý.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>

