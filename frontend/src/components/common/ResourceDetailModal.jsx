import { useEffect } from 'react';

const categoryHighlights = {
  report: {
    vi: [
      'Phân tích thực trạng mối đe dọa an ninh mạng tại bệnh viện và cơ quan công lập.',
      'Thống kê nhóm lỗ hổng phổ biến nhất trên hạ tầng HIS/EMR và hệ thống mạng biên.',
      'Khuyến nghị lộ trình phòng thủ nhiều lớp và đáp ứng tuân thủ ATTT theo cấp độ.',
    ],
    en: [
      'Threat landscape analysis across hospitals and public-sector agencies.',
      'Statistics on top vulnerabilities affecting HIS/EMR and perimeter infrastructure.',
      'Actionable multi-layered defense roadmap for tiered security compliance.',
    ],
  },
  whitepaper: {
    vi: [
      'Kiến trúc tham chiếu chuyển đổi số an toàn cho lực lượng Công an cấp tỉnh.',
      'Giải pháp liên thông dữ liệu nghiệp vụ, phân quyền chặt chẽ và lưu vết truy cập.',
      'Mô hình triển khai trung tâm chỉ huy thông minh tích hợp camera AI và bản đồ số.',
    ],
    en: [
      'Reference architecture for secure digital transformation in provincial public safety.',
      'Interoperable case data sharing with strict RBAC and full audit trails.',
      'Smart command center blueprint integrating AI cameras and GIS maps.',
    ],
  },
  handbook: {
    vi: [
      'Quy trình 5 bước xây dựng và thẩm định hồ sơ đề xuất cấp độ an toàn hệ thống thông tin.',
      'Danh mục kiểm tra (checklist) phương án kỹ thuật và phương án quản lý theo từng cấp độ.',
      'Mẫu biểu và hướng dẫn đánh giá định kỳ phục vụ kiểm toán ATTT.',
    ],
    en: [
      '5-step methodology to prepare and submit tiered information security profiles.',
      'Technical and governance control checklists mapped to each security tier.',
      'Templates and periodic assessment guides for compliance audits.',
    ],
  },
  blog: {
    vi: [
      'Các thách thức thực tế khi liên thông dữ liệu HIS, LIS, PACS và bệnh án điện tử (EMR).',
      'Kinh nghiệm triển khai không gián đoạn hoạt động khám chữa bệnh 24/7.',
      'Chiến lược bảo vệ dữ liệu bệnh nhân và sao lưu phục hồi sau sự cố.',
    ],
    en: [
      'Practical challenges when connecting HIS, LIS, PACS, and Electronic Medical Records (EMR).',
      'Zero-downtime deployment patterns for 24/7 clinical operations.',
      'Patient data protection and rapid disaster recovery strategies.',
    ],
  },
  webinar: {
    vi: [
      'Demo trực tiếp quy trình phát hiện và ứng cứu sự cố ransomware trong trung tâm SOC 24/7.',
      'Chia sẻ kinh nghiệm vận hành SIEM/SOAR tối ưu nhân lực an ninh mạng nội bộ.',
      'Phiên hỏi đáp cùng chuyên gia kiến trúc bảo mật UTEH.',
    ],
    en: [
      'Live walkthrough of ransomware detection and response in a 24/7 SOC.',
      'Best practices for operating SIEM/SOAR with lean internal security teams.',
      'Q&A session with UTEH principal security architects.',
    ],
  },
  case_study: {
    vi: [
      'Bối cảnh triển khai giám sát tập trung (NMS) cho hơn 5.800 thiết bị tại 12 bệnh viện.',
      'Kết quả đạt độ sẵn sàng 99,99% và giảm 70% thời gian phát hiện sự cố hạ tầng.',
      'Bài học tích hợp cảnh báo sớm kết nối trực tiếp đội ngũ vận hành 24/7.',
    ],
    en: [
      'Centralized NMS deployment monitoring 5,800+ devices across 12 hospitals.',
      'Achieved 99.99% uptime and 70% faster infrastructure incident detection.',
      'Lessons learned integrating proactive alerts with 24/7 IT operations.',
    ],
  },
  advisory: {
    vi: [
      'Phân tích mức độ ảnh hưởng của lỗ hổng thực thi mã từ xa trên thiết bị tường lửa biên.',
      'Hướng dẫn kiểm tra phiên bản firmware bị ảnh hưởng và các dấu hiệu bị khai thác (IoC).',
      'Các bước cập nhật bản vá khẩn cấp và biện pháp giảm thiểu rủi ro tạm thời.',
    ],
    en: [
      'Impact analysis of critical remote code execution flaws on edge firewall appliances.',
      'Checklist to verify affected firmware versions and Indicators of Compromise (IoC).',
      'Urgent patching steps and temporary mitigation controls.',
    ],
  },
};

function renderInlineBold(text) {
  const parts = String(text).split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-bold text-uteh-dark">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

function RichArticleContent({ content }) {
  const lines = String(content).split('\n');
  const blocks = [];
  let listBuffer = [];
  let tableBuffer = [];

  const flushList = () => {
    if (listBuffer.length > 0) {
      blocks.push({ type: 'list', items: listBuffer });
      listBuffer = [];
    }
  };

  const flushTable = () => {
    if (tableBuffer.length > 0) {
      const rows = tableBuffer
        .map((line) =>
          line
            .replace(/^\||\|$/g, '')
            .split('|')
            .map((cell) => cell.trim())
        )
        .filter(
          (cells) =>
            !cells.every((c) => c.replaceAll('-', '').replaceAll(':', '').trim() === '')
        );
      if (rows.length > 0) {
        blocks.push({ type: 'table', header: rows[0], rows: rows.slice(1) });
      }
      tableBuffer = [];
    }
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) {
      flushList();
      flushTable();
      continue;
    }
    if (line.startsWith('|') && line.endsWith('|')) {
      flushList();
      tableBuffer.push(line);
    } else if (line.startsWith('## ')) {
      flushList();
      flushTable();
      blocks.push({ type: 'h2', text: line.slice(3).trim() });
    } else if (line.startsWith('### ')) {
      flushList();
      flushTable();
      blocks.push({ type: 'h3', text: line.slice(4).trim() });
    } else if (line.startsWith('> ')) {
      flushList();
      flushTable();
      blocks.push({ type: 'callout', text: line.slice(2).trim() });
    } else if (line.startsWith('- ')) {
      flushTable();
      listBuffer.push(line.slice(2).trim());
    } else {
      flushList();
      flushTable();
      blocks.push({ type: 'p', text: line });
    }
  }
  flushList();
  flushTable();

  return (
    <div className="space-y-4 text-[14.5px] leading-relaxed text-zinc-700">
      {blocks.map((block, idx) => {
        if (block.type === 'h2') {
          return (
            <h5
              key={idx}
              className="flex items-center gap-2.5 border-b border-uteh-border/70 pb-1.5 pt-4 text-[17px] font-extrabold text-uteh-dark first:pt-0"
            >
              <span className="h-5 w-1.5 shrink-0 rounded-full bg-uteh-red" />
              <span>{block.text}</span>
            </h5>
          );
        }
        if (block.type === 'h3') {
          return (
            <h6
              key={idx}
              className="pt-2 text-[15px] font-bold text-uteh-dark"
            >
              {renderInlineBold(block.text)}
            </h6>
          );
        }
        if (block.type === 'callout') {
          return (
            <div
              key={idx}
              className="rounded-xl border-l-4 border-uteh-red bg-red-50/75 px-4 py-3.5 text-[13.5px] font-medium leading-relaxed text-uteh-dark"
            >
              {renderInlineBold(block.text)}
            </div>
          );
        }
        if (block.type === 'table') {
          return (
            <div key={idx} className="my-2 overflow-x-auto rounded-xl border border-uteh-border">
              <table className="w-full border-collapse text-left text-[13px]">
                <thead className="bg-uteh-dark text-white">
                  <tr>
                    {block.header.map((cell, ci) => (
                      <th key={ci} className="px-3.5 py-2.5 font-bold">
                        {renderInlineBold(cell)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-uteh-border bg-white">
                  {block.rows.map((row, ri) => (
                    <tr key={ri} className={ri % 2 === 1 ? 'bg-zinc-50/70' : 'bg-white'}>
                      {row.map((cell, ci) => (
                        <td key={ci} className="px-3.5 py-2.5 align-top leading-snug text-zinc-700">
                          {renderInlineBold(cell)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        if (block.type === 'list') {
          return (
            <ul key={idx} className="space-y-2 pl-1">
              {block.items.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-uteh-red" />
                  <span>{renderInlineBold(item)}</span>
                </li>
              ))}
            </ul>
          );
        }
        return <p key={idx}>{renderInlineBold(block.text)}</p>;
      })}
    </div>
  );
}

export default function ResourceDetailModal({ resource, onClose, onRequestDemo, lang, t }) {
  useEffect(() => {
    if (!resource) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [resource, onClose]);

  if (!resource) return null;

  const isEn = lang === 'en';
  const title = isEn && resource.title_en ? resource.title_en : resource.title_vi;
  const customContent = isEn
    ? resource.content_en || resource.content_vi
    : resource.content_vi;
  const catLabel = t.resources.categories[resource.category] || resource.category;
  const highlights =
    (categoryHighlights[resource.category] || categoryHighlights.report)[isEn ? 'en' : 'vi'];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 py-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-uteh-border bg-white text-uteh-dark shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-uteh-border bg-uteh-dark px-6 py-5 text-white">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-uteh-red px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-white">
                {catLabel}
              </span>
              {resource.published_at && (
                <span className="text-xs text-zinc-400">
                  {isEn ? 'Published:' : 'Ngày phát hành:'} {resource.published_at}
                </span>
              )}
            </div>
            <h3 className="mt-2 text-xl font-extrabold leading-snug">{title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isEn ? 'Close' : 'Đóng'}
            title={isEn ? 'Close' : 'Đóng'}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#3F3F46] text-zinc-300 transition hover:bg-uteh-darkSurface hover:text-white"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="overflow-y-auto p-6">
          {resource.cover_image && (
            <div className="mb-5 overflow-hidden rounded-xl border border-uteh-border">
              <img
                src={resource.cover_image}
                alt={title}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          )}

          <div className="mb-5">
            <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-uteh-red">
              {isEn ? 'Article / Document Content' : 'Nội dung bài viết / tài liệu'}
            </h4>
            {customContent && customContent.trim() ? (
              <RichArticleContent content={customContent} />
            ) : (
              <ul className="space-y-2.5 text-sm leading-relaxed text-zinc-700">
                {highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-uteh-red" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-xl border border-uteh-border bg-uteh-lightGray p-4 text-xs leading-relaxed text-uteh-muted">
            {isEn
              ? 'Need the full PDF report or a tailored briefing for your organization? Register for a consultation and our team will deliver the complete package.'
              : 'Cần bản PDF đầy đủ hoặc buổi trình bày riêng theo hiện trạng đơn vị? Hãy đăng ký tư vấn để đội ngũ chuyên gia UTEH gửi trọn bộ tài liệu.'}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestDemo();
              }}
              className="rounded-full bg-uteh-red px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#b8141a]"
            >
              {isEn ? 'Request full document & consultation →' : 'Nhận tài liệu đầy đủ & tư vấn →'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
