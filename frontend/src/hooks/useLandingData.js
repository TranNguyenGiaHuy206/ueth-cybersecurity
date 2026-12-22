import { useCallback, useEffect, useState } from 'react';
import { getLandingData } from '../services/landingService';

const fallbackData = {
  settings: {
    announcement_text: 'Mới: Báo cáo Toàn cảnh An ninh mạng Khối Y tế & Cơ quan Nhà nước 2026 đã phát hành',
    client_count_badge: '120+ cơ quan, bệnh viện và doanh nghiệp đang tin dùng giải pháp của chúng tôi.',
    office_address: 'Tầng 12, Tòa nhà UTEH Tech Center, Quận Cầu Giấy, Hà Nội',
    hotline: '1900 636 888',
    contact_email: 'lienhe@uteh.vn',
    intro_video_url: 'builtin',
  },
  partners: [
    { id: 1, name: 'Công an Tỉnh Đồng Nai', type: 'customer' },
    { id: 2, name: 'Bệnh viện Đa khoa Trung ương', type: 'customer' },
    { id: 3, name: 'Sở Y tế TP. Hồ Chí Minh', type: 'customer' },
    { id: 4, name: 'Tổng Công ty Điện lực Miền Nam', type: 'customer' },
    { id: 5, name: 'Viettel Cyber Security', type: 'partner' },
    { id: 6, name: 'VNPT IT', type: 'partner' },
    { id: 7, name: 'FPT Smart Cloud', type: 'partner' },
    { id: 8, name: 'Palo Alto Networks', type: 'partner' },
  ],
  featured_resources: [
    { id: 1, category: 'report', title_vi: 'Toàn cảnh an ninh mạng khối y tế Việt Nam 2026', title_en: 'Vietnam Healthcare Cybersecurity Landscape 2026', cover_image: '/images/resources/report-healthcare-cyber.svg', file_url: '#tai-nguyen' },
    { id: 2, category: 'whitepaper', title_vi: 'Lộ trình chuyển đổi số cho lực lượng Công an cấp tỉnh', title_en: 'Digital Transformation Roadmap for Provincial Police', cover_image: '/images/resources/whitepaper-police-digital.svg', file_url: '#tai-nguyen' },
    { id: 3, category: 'handbook', title_vi: 'Hướng dẫn xây dựng hồ sơ an toàn thông tin theo cấp độ', title_en: 'Guide to Building Tiered Information Security Profiles', cover_image: '/images/resources/handbook-security-tiers.svg', file_url: '#tai-nguyen' },
  ],
  testimonials: [
    {
      id: 1,
      quote_vi: 'Nền tảng chỉ huy tập trung giúp chúng tôi rút ngắn 60% thời gian tổng hợp báo cáo liên thông và đảm bảo kiểm soát truy cập chặt chẽ theo từng cấp.',
      quote_en: 'The centralized command platform helped us reduce inter-agency reporting time by 60% with strict role-based access control.',
      author_name: 'Thượng tá Nguyễn Văn Minh',
      author_role: 'Phó Giám đốc Trung tâm Dữ liệu, Khối Công an',
    },
    {
      id: 2,
      quote_vi: 'Hệ thống giám sát hạ tầng NMS kết hợp bảo vệ dữ liệu bệnh án điện tử giúp bệnh viện vận hành ổn định 24/7, phát hiện sớm sự cố trước khi ảnh hưởng tới khám chữa bệnh.',
      quote_en: 'Integrating NMS infrastructure monitoring with EMR data protection keeps our hospital running 24/7.',
      author_name: 'BS. CKII Trần Thị Lan Anh',
      author_role: 'Trưởng phòng CNTT, Bệnh viện Đa khoa Khu vực',
    },
    {
      id: 3,
      quote_vi: 'Giải pháp EDR/XDR và dịch vụ SOC 24/7 của UTEH giúp đội ngũ IT doanh nghiệp ngăn chặn kịp thời các chiến dịch ransomware và đáp ứng đầy đủ tiêu chuẩn kiểm toán ATTT.',
      quote_en: 'UTEH EDR/XDR and 24/7 SOC services enabled our IT team to stop ransomware campaigns early.',
      author_name: 'Ông Lê Hoàng Nam',
      author_role: 'CISO, Tập đoàn Hạ tầng Năng lượng',
    },
  ],
  use_cases: [
    { id: 1, tag: 'Công an', title_vi: 'Số hóa hồ sơ nghiệp vụ', description_vi: 'Quản lý hồ sơ tập trung, phân quyền và lưu vết truy cập.', slug: 'so-hoa-ho-so-nghiep-vu' },
    { id: 2, tag: 'Công an', title_vi: 'Trung tâm chỉ huy thông minh', description_vi: 'Tích hợp camera AI, bản đồ số và cảnh báo thời gian thực.', slug: 'trung-tam-chi-huy-thong-minh' },
    { id: 3, tag: 'Y tế', title_vi: 'Bệnh án điện tử', description_vi: 'Triển khai EMR liên thông HIS, LIS, PACS.', slug: 'benh-an-dien-tu' },
    { id: 4, tag: 'Y tế', title_vi: 'Giám sát hạ tầng bệnh viện', description_vi: 'Theo dõi hàng nghìn thiết bị trên một màn hình duy nhất.', slug: 'giam-sat-ha-tang-benh-vien' },
    { id: 5, tag: 'An ninh mạng', title_vi: 'Chống ransomware', description_vi: 'EDR/XDR phát hiện và cô lập mối đe dọa tự động.', slug: 'chong-ransomware' },
    { id: 6, tag: 'An ninh mạng', title_vi: 'Chống thất thoát dữ liệu', description_vi: 'DLP kiểm soát dữ liệu nhạy cảm trên mọi kênh.', slug: 'chong-that-thoat-du-lieu' },
    { id: 7, tag: 'An ninh mạng', title_vi: 'Giám sát SOC 24/7', description_vi: 'Phát hiện, phân tích và ứng cứu sự cố liên tục.', slug: 'giam-sat-soc-24-7' },
    { id: 8, tag: 'Tuân thủ', title_vi: 'Hồ sơ an toàn thông tin theo cấp độ', description_vi: 'Tư vấn, đánh giá và hoàn thiện hồ sơ trình phê duyệt.', slug: 'ho-so-an-toan-thong-tin-theo-cap-do' },
  ],
  posts: [
    { id: 4, category: 'blog', title_vi: 'Xu hướng chuyển đổi số và liên thông bệnh án điện tử (EMR) tại bệnh viện tuyến tỉnh', title_en: 'Digital Transformation and EMR Interoperability Trends in Provincial Hospitals', cover_image: '/images/resources/blog-emr-hospital.svg' },
    { id: 5, category: 'webinar', title_vi: 'Webinar: Phòng thủ chủ động và giám sát SOC 24/7 cho cơ quan nhà nước', title_en: 'Webinar: Proactive Defense & 24/7 SOC Monitoring for Government Agencies', cover_image: '/images/resources/webinar-soc-247.svg' },
    { id: 6, category: 'case_study', title_vi: 'Triển khai trung tâm giám sát hạ tầng tập trung cho hệ thống 12 bệnh viện', title_en: 'Deploying Centralized Infrastructure Monitoring for 12 Hospitals', cover_image: '/images/resources/casestudy-hospital-nms.svg' },
    { id: 7, category: 'advisory', title_vi: 'Cảnh báo lỗ hổng nghiêm trọng trên thiết bị tường lửa biên và cách vá khẩn cấp', title_en: 'Critical Vulnerability Advisory on Edge Firewalls and Urgent Patching', cover_image: '/images/resources/advisory-firewall-patch.svg' },
  ],
};

export function useLandingData(enabled = true) {
  const [data, setData] = useState(fallbackData);
  const [loading, setLoading] = useState(enabled);
  const [usingFallback, setUsingFallback] = useState(false);

  const refetch = useCallback(() => {
    let active = true;
    setLoading(true);
    getLandingData()
      .then((res) => {
        if (active && res) {
          setData(res);
          setUsingFallback(false);
        }
      })
      .catch(() => {
        if (active) {
          setUsingFallback(true);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      setLoading(false);
      return undefined;
    }
    return refetch();
  }, [enabled, refetch]);

  return { data, loading, usingFallback, refetch };
}
