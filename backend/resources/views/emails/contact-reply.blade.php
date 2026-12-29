<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>Phản hồi từ UTEH</title>
</head>
<body style="margin:0;padding:0;background:#f4f4f5;font-family:Arial,Helvetica,sans-serif;color:#18181b;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f4f4f5;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e4e4e7;">
          <tr>
            <td style="background:#0b0b0d;padding:24px 32px;border-bottom:4px solid #d71920;">
              <div style="font-size:22px;font-weight:800;color:#ffffff;letter-spacing:-0.02em;">UTEH</div>
              <div style="font-size:11px;font-weight:600;color:#fca5a5;letter-spacing:0.12em;margin-top:4px;text-transform:uppercase;">Digital · Secure</div>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;">
              <p style="margin:0 0 14px;font-size:15px;">Xin chào <strong>{{ $contactMessage->full_name }}</strong>,</p>
              <p style="margin:0 0 18px;font-size:14px;line-height:1.7;color:#18181b;white-space:pre-line;">{{ $replyBody }}</p>

              <div style="background:#f4f4f5;border-left:4px solid #d71920;border-radius:8px;padding:14px 18px;margin:22px 0;">
                <div style="font-size:11px;font-weight:700;color:#52525b;text-transform:uppercase;margin-bottom:6px;">
                  Nội dung bạn đã gửi ({{ $subjectLabel }})
                </div>
                <div style="font-size:13px;line-height:1.6;color:#3f3f46;white-space:pre-line;">{{ $contactMessage->message }}</div>
              </div>

              <p style="margin:0;font-size:13px;line-height:1.6;color:#52525b;border-top:1px solid #e4e4e7;padding-top:16px;">
                @if($hotline)
                  Nếu cần trao đổi thêm, vui lòng phản hồi trực tiếp email này hoặc gọi Hotline <strong>{{ $hotline }}</strong>.<br>
                @else
                  Nếu cần trao đổi thêm, vui lòng phản hồi trực tiếp email này.<br>
                @endif
                Trân trọng,<br>
                <strong>Đội ngũ UTEH</strong>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
