import { useState } from "react";

const MEDIA = {
  logo: "/images/logo-ecobuy.jpg",
  heroTeam: "/images/team-booth.jpg",
  heroWorkshop: "/images/hero-workshop.jpg",
  aboutMou: "/images/mou-signing.jpg",
  serviceIc: "/images/meeting-online.jpg",
  serviceMa: "/images/mou-signing.jpg",
  servicePm: "/images/site-inspection.jpg",
  careersSite: "/images/building-renovation.jpg",
};

const HISTORY = [
  { year: "2017", text: "Thành lập ECOBUY tại Việt Nam." },
  { year: "2018", text: "Mở chi nhánh tại TP. Hồ Chí Minh." },
  { year: "2019", text: "Giám sát dự án kiểm định cho Tuyến Metro số 3 (Nhổn – Ga Hà Nội)." },
  { year: "2020", text: "Trở thành thành viên của EuroCham và VCCI." },
  { year: "2021", text: "Hợp tác với JETRO khảo sát dữ liệu 300 Khu công nghiệp tại Việt Nam." },
  { year: "2022", text: "Khai trương văn phòng làm việc chung (Co-working Office)." },
  { year: "2024", text: "Trở thành thành viên Trung tâm Xúc tiến Đầu tư, Thương mại & Du lịch Thanh Hóa (ITPPA)." },
  { year: "2025", text: "Trở thành thành viên của BeluxCham (Phòng Thương mại Bỉ – Luxembourg tại Việt Nam)." },
];

const SERVICES = [
  {
    id: "ic",
    title: "Tư vấn đầu tư (Investment Consulting)",
    badge: "> 100 dự án hoàn thành",
    image: MEDIA.serviceIc,
    caption: "Kết nối đối tác, khảo sát thị trường & hỗ trợ FDI",
    items: [
      "Hỗ trợ thành lập công ty, nhà máy, văn phòng",
      "Tổ chức & đón tiếp các đoàn khảo sát đầu tư (Investment Tours)",
      "Nghiên cứu & phân tích thị trường",
      "Kết nối doanh nghiệp (Business Matching)",
      "Hỗ trợ thiết lập đối tác OEM / ODM",
      "Tìm kiếm nhà phân phối",
    ],
  },
  {
    id: "ma",
    title: "Mua bán & sáp nhập (M&A)",
    badge: "> 20 thương vụ hoàn thành",
    image: MEDIA.serviceMa,
    caption: "Thẩm định, đàm phán & ký kết thỏa thuận hợp tác",
    items: [
      "Tư vấn các dự án mua bán công ty, nhà xưởng, đất và kho bãi",
      "Tìm kiếm, đánh giá và xác minh ứng viên M&A tiềm năng",
      "Soạn thảo, rà soát hợp đồng M&A và hỗ trợ đàm phán",
      "Sắp xếp, tham gia đàm phán và dịch vụ hậu mãi sau giao dịch",
    ],
  },
  {
    id: "pm",
    title: "Quản lý dự án (Project Management)",
    badge: "> 50 dự án hoàn thành",
    image: MEDIA.servicePm,
    caption: "Giám sát công trường, cải tạo & bàn giao thiết bị",
    items: [
      "Xây dựng, lắp đặt hoặc cải tạo nhà xưởng, văn phòng và kho bãi",
      "Hồ sơ FS/EIA – ĐTM: lập, nộp và bảo đảm phê duyệt cho dự án",
      "Giám sát công trường kèm báo cáo ngày, tuần và tháng",
      "Sửa chữa lỗi bảo hành, kiểm soát hồ sơ bàn giao, đào tạo và vận hành thiết bị",
    ],
  },
];

const PROJECTS = {
  ic: {
    label: "Tư vấn đầu tư",
    stat: "100+ dự án đã thực hiện",
    banner: MEDIA.heroWorkshop,
    bannerNote: "Hỗ trợ khảo sát đầu tư, kết nối đối tác Nhật Bản, EU, Hàn Quốc và khu vực.",
    columns: ["STT", "Khách hàng / Tổ chức", "Quốc gia", "Lĩnh vực"],
    rows: [
      ["1", "Hamatra", "Nhật Bản", "Viện dưỡng lão (Nursing Home)"],
      ["2", "CapitaLand", "Singapore", "Nhà xưởng cho thuê"],
      ["3", "Aco&H", "Nhật Bản", "Sản xuất nhựa"],
      ["4", "JL Elevator", "Hàn Quốc", "Sửa chữa thang máy"],
      ["5", "K&A", "Nhật Bản", "Thương mại"],
      ["6", "FSTV", "Nhật Bản", "Robot & Tự động hóa (FA)"],
      ["7", "An Consulting", "Việt Nam", "Tư vấn hàng hải"],
      ["8", "Dhoot Transmission", "Ấn Độ", "Hệ thống dây điện ô tô (Wiring harness)"],
      ["9", "ALS Global", "Thái Lan", "Phòng thí nghiệm kiểm định"],
      ["10", "F.I.S", "Thái Lan", "Cơ khí"],
      ["11", "Aska Food", "Nhật Bản", "Chế biến thủy hải sản"],
      ["12", "Nagominomori", "Nhật Bản", "Trang trại trứng hữu cơ"],
      ["13", "O!Save", "Philippines", "Cửa hàng tiện lợi"],
      ["14", "Magionet", "Nhật Bản", "Trường dạy lái xe"],
      ["15", "JETRO", "Nhật Bản", "Khảo sát 300 KCN & nhà xưởng cho thuê"],
      ["16", "LS Vina", "Hàn Quốc", "Kiểm định cáp cao thế dự án điện mặt trời"],
      ["17", "Acefic", "Việt Nam", "Quản lý khu công nghiệp"],
      ["18", "Trung Nguyên & Eikodo", "Nhật Bản & Việt Nam", "Gia công kẹo cà phê (OEM)"],
    ],
  },
  ma: {
    label: "Mua bán & Sáp nhập (M&A)",
    stat: "20+ thương vụ đã chốt",
    banner: MEDIA.serviceMa,
    bannerNote: "Đồng hành từ sàng lọc mục tiêu, rà soát hợp đồng đến lễ ký kết.",
    columns: ["STT", "Bên mua", "Bên bán", "Lĩnh vực"],
    rows: [
      ["1", "Yamada Shokai", "Viet Nhat E&C", "Xây dựng & Cơ điện (M&E)"],
      ["2", "Thái Lan", "Việt Nam", "Phòng thí nghiệm kiểm định (TIC Lab)"],
      ["3", "Nhật Bản", "Việt Nam", "Công ty PCCC"],
      ["4", "Đức", "Việt Nam", "Nhà máy bu-lông & đai ốc"],
      ["5", "EU", "Việt Nam", "F&B (Kem)"],
      ["6", "Ấn Độ", "Việt Nam", "Hệ thống dây điện (Wiring Harness)"],
      ["7", "Bỉ", "Việt Nam", "Cơ khí nông nghiệp"],
      ["8", "Nhật Bản", "Việt Nam", "F&B (Bánh mì)"],
      ["9", "Nhật Bản", "Việt Nam", "Giặt là y tế"],
      ["10", "Nhật Bản", "Việt Nam", "Logistics & Kho bãi"],
      ["11", "Bỉ", "Việt Nam", "Gỗ tròn"],
      ["12", "Thái Lan", "Hàn Quốc", "Nhà máy trang sức"],
      ["13", "Singapore", "Việt Nam", "Nhà máy điện tử EMS/SMT"],
      ["14", "Nhật Bản", "Việt Nam", "Công ty cung ứng MRO"],
    ],
  },
  pm: {
    label: "Quản lý dự án",
    stat: "50+ dự án đã hoàn thành",
    banner: MEDIA.servicePm,
    bannerNote: "Kiểm định, cải tạo nhà xưởng, văn phòng và lắp đặt dây chuyền sản xuất.",
    columns: ["STT", "Khách hàng / Dự án", "Quốc gia", "Hạng mục"],
    rows: [
      ["1", "Metro Line 3 (Nhổn – Ga Hà Nội)", "Pháp", "Kiểm định rò rỉ khí tại 8 ga trên cao"],
      ["2", "Đại sứ quán Nhật Bản tại Hà Nội", "Nhật Bản", "Cải tạo tổng thể nội thất"],
      ["3", "Kosaka Factory", "Nhật Bản", "Lắp đặt dây chuyền sản xuất"],
      ["4", "Olympus Medical", "Nhật Bản", "Cải tạo văn phòng"],
      ["5", "Artpresto", "Nhật Bản", "Lắp đặt dây chuyền sản xuất"],
      ["6", "Nippon Zoki", "Nhật Bản", "Cải tạo nhà ăn (canteen)"],
      ["7", "Varroc Lighting (Factory 1)", "Ấn Độ / Ý", "Cải tạo nhà xưởng 1 & lắp dây chuyền"],
      ["8", "Daise Veho", "Nhật Bản", "Cải tạo văn phòng"],
      ["9", "VSM Japan", "Nhật Bản", "Cải tạo nhà xưởng 1 & 2"],
      ["10", "Mikado Ramen", "Nhật Bản", "Cải tạo nhà hàng"],
      ["11", "Varroc Lighting (Factory 2)", "Ấn Độ / Ý", "Di dời, cải tạo nhà xưởng 2 & lắp dây chuyền"],
    ],
  },
};

const CONTACTS = [
  { role: "Thông tin chung", email: "info@ecobuy.com.vn", phone: "(+84) 98 668 2030" },
  { role: "Tư vấn đầu tư", email: "linhtran@ecobuy.com.vn", phone: "(+84) 987 546 905" },
  { role: "Mua bán & sáp nhập (M&A)", email: "toannguyen@ecobuy.com.vn", phone: "(+84) 975 424 236" },
  { role: "Quản lý dự án", email: "hiepnguyen@ecobuy.com.vn", phone: "(+84) 936 430 383" },
  { role: "Quản lý khu vực Thanh Hóa", email: "tamnguyen@ecobuy.com.vn", phone: "(+84) 359 304 741" },
];

const CAREERS = [
  {
    title: "Chuyên viên Tư vấn Đầu tư (FDI / Nhật – EU)",
    type: "Toàn thời gian • Hà Nội / TP.HCM",
    desc: "Phối hợp khảo sát khu công nghiệp, làm việc với nhà đầu tư nước ngoài và hỗ trợ kết nối doanh nghiệp.",
  },
  {
    title: "Kỹ sư Quản lý Dự án (Xây dựng / M&E)",
    type: "Toàn thời gian • Miền Bắc",
    desc: "Giám sát tiến độ cải tạo nhà xưởng, văn phòng và lắp đặt dây chuyền sản xuất, lập báo cáo định kỳ.",
  },
  {
    title: "Thực tập sinh Phân tích M&A / Nghiên cứu thị trường",
    type: "Thực tập • Hà Nội",
    desc: "Hỗ trợ tổng hợp dữ liệu doanh nghiệp, lập báo cáo khảo sát thị trường và tài liệu thuyết trình.",
  },
];

const css = `
:root {
  --eco-green: #4caf26;
  --eco-dark: #153c2e;
  --eco-blue: #1e4b99;
  --text: #1f2933;
  --muted: #52606d;
  --border: #e4e7eb;
  --bg-soft: #f5f9f6;
}
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; color: var(--text); line-height: 1.6; background: #fff; }
.app-shell { min-height: 100vh; display: flex; flex-direction: column; }
main { flex: 1; }

.topbar {
  position: sticky; top: 0; z-index: 50;
  display: flex; align-items: center; justify-content: space-between; gap: 16px;
  padding: 10px 28px; background: #fff; box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
}
.logo { display: flex; align-items: center; gap: 10px; border: 0; background: none; padding: 0; cursor: pointer; text-align: left; }
.logo-img { height: 40px; width: auto; object-fit: contain; display: block; }
.logo-fallback { font-size: 1.45rem; font-weight: 900; color: var(--eco-dark); }
.logo-fallback span { color: var(--eco-green); }

.nav-menu { display: flex; flex-wrap: wrap; align-items: center; gap: 18px; }
.nav-btn {
  border: 0; background: none; padding: 6px 4px; cursor: pointer;
  color: var(--eco-blue); font-size: 0.88rem; font-weight: 700; text-transform: uppercase;
  border-bottom: 3px solid transparent;
}
.nav-btn.active { color: var(--eco-green); border-bottom-color: var(--eco-green); }

.nav-actions { display: flex; align-items: center; gap: 12px; }
.lang-switch { display: flex; gap: 4px; }
.lang-btn { padding: 4px 8px; border: 1px solid var(--border); border-radius: 4px; background: #fff; font-size: 0.78rem; font-weight: 700; cursor: pointer; }
.lang-btn.active { background: var(--eco-dark); color: #fff; border-color: var(--eco-dark); }
.btn-profile {
  display: inline-flex; align-items: center; gap: 8px; padding: 9px 16px; border-radius: 8px;
  text-decoration: none; background: linear-gradient(135deg, #1d4ed8, #1e3a8a); color: #fff;
  font-size: 0.8rem; font-weight: 700; line-height: 1.2;
}

@keyframes fadeSlide { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
.slide-view { animation: fadeSlide 0.25s ease; }

.hero {
  position: relative; overflow: hidden; padding: 80px 24px; text-align: center; color: #fff;
  background: linear-gradient(125deg, rgba(13, 59, 46, 0.9), rgba(30, 75, 153, 0.86)), var(--hero-img) center top/cover no-repeat;
}
.hero-tag { display: inline-block; padding: 6px 14px; border-radius: 999px; background: rgba(255,255,255,0.16); font-size: 0.85rem; font-weight: 600; margin-bottom: 16px; }
.hero h1 { margin: 0 auto 14px; max-width: 820px; font-size: clamp(2rem, 4vw, 3rem); line-height: 1.2; }
.hero p { margin: 0 auto 28px; max-width: 680px; opacity: 0.95; font-size: 1.06rem; }
.hero-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 14px; max-width: 860px; margin: 32px auto 0; }
.stat-box { background: rgba(255,255,255,0.14); border: 1px solid rgba(255,255,255,0.24); border-radius: 10px; padding: 16px; }
.stat-box strong { display: block; font-size: 1.55rem; color: #a7f3d0; }

section { max-width: 1120px; margin: 0 auto; padding: 52px 24px; }
h2 { margin: 0 0 8px; font-size: 1.85rem; color: var(--eco-dark); }
.section-sub { margin: 0 0 24px; color: var(--muted); max-width: 740px; }

.about-banner {
  display: grid; grid-template-columns: 1.15fr 1fr; gap: 24px; align-items: center;
  background: var(--bg-soft); border: 1px solid var(--border); border-radius: 14px; padding: 20px; margin-bottom: 24px;
}
.media-frame { position: relative; border-radius: 10px; overflow: hidden; background: #e6eef5; height: 230px; }
.media-frame img { width: 100%; height: 100%; object-fit: cover; object-position: center 20%; display: block; }
.media-fallback {
  display: none; position: absolute; inset: 0; padding: 20px; text-align: center;
  color: var(--eco-dark); font-size: 0.9rem; font-weight: 600;
}
.media-frame.is-broken .media-fallback { display: flex; flex-direction: column; justify-content: center; align-items: center; height: 230px; }

.grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; }
.grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 20px; }

.card { background: #fff; border: 1px solid var(--border); border-top: 4px solid var(--eco-green); border-radius: 12px; padding: 20px; overflow: hidden; }
.card-img { margin: -20px -20px 16px; height: 180px; background: #e6eef5; overflow: hidden; }
.card-img .media-frame { height: 100%; border-radius: 0; }
.card h3 { margin: 0 0 8px; color: var(--eco-dark); }
.badge { display: inline-block; padding: 3px 10px; border-radius: 999px; background: #e8f5e9; color: #1b5e20; font-size: 0.78rem; font-weight: 700; margin-bottom: 10px; }

.bar-wrap { display: flex; height: 22px; border-radius: 999px; overflow: hidden; margin: 12px 0; }
.bar-eu { width: 50%; background: #38bdf8; }
.bar-jp { width: 30%; background: #f87171; }
.bar-other { width: 20%; background: #bbf7d0; }
.legend { display: flex; flex-wrap: wrap; gap: 14px; font-size: 0.88rem; }

.timeline { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px; margin-top: 16px; }
.tl-item { background: #fff; border: 1px solid var(--border); border-left: 4px solid var(--eco-blue); border-radius: 8px; padding: 14px; }
.tl-item strong { color: var(--eco-blue); }

.project-banner {
  display: grid; grid-template-columns: 300px 1fr; gap: 20px; align-items: center;
  background: var(--bg-soft); border: 1px solid var(--border); border-radius: 12px; padding: 16px; margin-bottom: 18px;
}
.tabs { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 18px; }
.tab-btn { padding: 10px 18px; border: 1px solid var(--border); border-radius: 8px; background: #fff; font-weight: 700; cursor: pointer; }
.tab-btn.active { background: var(--eco-dark); color: #fff; border-color: var(--eco-dark); }
.table-wrap { overflow-x: auto; border: 1px solid var(--border); border-radius: 10px; background: #fff; }
table { width: 100%; border-collapse: collapse; min-width: 600px; }
th, td { padding: 12px 14px; text-align: left; border-bottom: 1px solid var(--border); font-size: 0.94rem; }
th { background: #f0f4f8; color: var(--eco-dark); font-weight: 700; }

footer { padding: 24px; text-align: center; background: #12202f; color: #cbd2d9; font-size: 0.92rem; }

@media (max-width: 900px) {
  .topbar { flex-wrap: wrap; padding: 12px 16px; }
  .nav-menu { order: 3; width: 100%; justify-content: center; gap: 12px; }
  .about-banner, .project-banner { grid-template-columns: 1fr; }
}
`;

function SmartImage({ src, alt, className = "" }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`media-frame ${failed ? "is-broken" : ""} ${className}`}>
      {!failed && <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />}
      <div className="media-fallback">
        <span>{alt}</span>
        <small style={{ opacity: 0.75, marginTop: 4 }}>Chưa có file tại {src}</small>
      </div>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState("vi");
  const [activePage, setActivePage] = useState("home");
  const [activeTab, setActiveTab] = useState("ic");
  const [logoBroken, setLogoBroken] = useState(false);
  const currentProject = PROJECTS[activeTab];

  const navItems = [
    { id: "home", vi: "Trang chủ", en: "Home" },
    { id: "services", vi: "Dịch vụ", en: "Services" },
    { id: "projects", vi: "Dự án", en: "Projects" },
    { id: "careers", vi: "Tuyển dụng", en: "Careers" },
    { id: "contact", vi: "Liên hệ", en: "Contact" },
  ];

  const goToPage = (pageId) => {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="app-shell">
      <style>{css}</style>

      <header className="topbar">
        <button type="button" className="logo" onClick={() => goToPage("home")}>
          {!logoBroken ? (
            <img
              src={MEDIA.logo}
              alt="EcoBuy - Action first, Money later!"
              className="logo-img"
              onError={() => setLogoBroken(true)}
            />
          ) : (
            <span className="logo-fallback"><span>Eco</span>Buy</span>
          )}
        </button>

        <nav className="nav-menu" aria-label="Điều hướng chính">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-btn ${activePage === item.id ? "active" : ""}`}
              onClick={() => goToPage(item.id)}
            >
              {lang === "vi" ? item.vi : item.en}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <div className="lang-switch">
            <button type="button" className={`lang-btn ${lang === "vi" ? "active" : ""}`} onClick={() => setLang("vi")}>VI</button>
            <button type="button" className={`lang-btn ${lang === "en" ? "active" : ""}`} onClick={() => setLang("en")}>EN</button>
          </div>
          <a href="/Ecobuy-Company-Profile.pdf" target="_blank" rel="noopener noreferrer" className="btn-profile">
            <span>⬇</span>
            <span>{lang === "vi" ? "Tải về" : "Download"}<br />{lang === "vi" ? "HỒ SƠ NĂNG LỰC" : "COMPANY PROFILE"}</span>
          </a>
        </div>
      </header>

      <main key={activePage} className="slide-view">
        {activePage === "home" && (
          <>
            <div className="hero" style={{ "--hero-img": `url(${MEDIA.heroTeam})` }}>
              <span className="hero-tag">Thành lập từ 2017 • Action first, Money later!</span>
              <h1>Đồng hành cùng nhà đầu tư FDI tại Việt Nam</h1>
              <p>
                ECOBUY cung cấp 3 nhóm dịch vụ cốt lõi gồm Tư vấn đầu tư, Mua bán &amp; Sáp nhập (M&amp;A) và Quản lý dự án,
                tập trung hỗ trợ doanh nghiệp trong lĩnh vực công nghiệp và sản xuất.
              </p>
              <div className="hero-stats">
                <div className="stat-box"><strong>1 Giờ</strong>Phản hồi yêu cầu</div>
                <div className="stat-box"><strong>2 Ngày</strong>Gửi đề xuất (Proposal)</div>
                <div className="stat-box"><strong>3 W/M/Y</strong>Giải quyết yêu cầu</div>
                <div className="stat-box"><strong>170+</strong>Dự án &amp; thương vụ</div>
              </div>
            </div>

            <section>
              <h2>Về ECOBUY</h2>
              <div className="about-banner">
                <SmartImage src={MEDIA.aboutMou} alt="Lễ ký kết & đồng hành cùng đối tác ECOBUY" />
                <div>
                  <h3 style={{ marginTop: 0, color: "var(--eco-dark)" }}>Gần một thập kỷ đồng hành FDI</h3>
                  <p style={{ margin: 0, color: "var(--muted)" }}>
                    Từ năm 2017, ECOBUY hỗ trợ các doanh nghiệp Nhật Bản, EU và khu vực khảo sát khu công nghiệp,
                    thực hiện M&amp;A và quản lý triển khai hạ tầng sản xuất tại Việt Nam.
                  </p>
                </div>
              </div>

              <div className="grid-2">
                <div className="card">
                  <h3>Sứ mệnh (Mission)</h3>
                  <p>Cung cấp giải pháp toàn diện về Tư vấn đầu tư, M&amp;A và Quản lý dự án, kết nối nhà đầu tư với các doanh nghiệp tiềm năng.</p>
                </div>
                <div className="card">
                  <h3>Tầm nhìn (Vision)</h3>
                  <p>Trở thành đơn vị Tư vấn đầu tư và M&amp;A hàng đầu tại Việt Nam, đối tác chiến lược tin cậy của nhà đầu tư quốc tế.</p>
                </div>
              </div>

              <div className="card" style={{ marginTop: 20 }}>
                <h3>Cơ cấu khách hàng FDI của ECOBUY</h3>
                <div className="bar-wrap">
                  <div className="bar-eu" title="EU: 50%" />
                  <div className="bar-jp" title="Nhật Bản: 30%" />
                  <div className="bar-other" title="Khác: 20%" />
                </div>
                <div className="legend">
                  <span><strong>● EU:</strong> 50%</span>
                  <span><strong>● Nhật Bản:</strong> 30%</span>
                  <span><strong>● Khác:</strong> 20%</span>
                </div>
              </div>

              <h3 style={{ marginTop: 32, marginBottom: 4, color: "var(--eco-dark)" }}>Lịch sử hình thành &amp; phát triển (2017 – 2025)</h3>
              <div className="timeline">
                {HISTORY.map((h) => (
                  <div className="tl-item" key={h.year}>
                    <strong>{h.year}</strong>
                    <p style={{ margin: "4px 0 0", fontSize: "0.9rem" }}>{h.text}</p>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {activePage === "services" && (
          <section>
            <h2>Lĩnh vực &amp; Dịch vụ</h2>
            <p className="section-sub">Ba trụ cột dịch vụ đồng hành từ khảo sát thị trường đến vận hành dự án.</p>
            <div className="grid-3">
              {SERVICES.map((s) => (
                <article className="card" key={s.id}>
                  <div className="card-img">
                    <SmartImage src={s.image} alt={s.caption} />
                  </div>
                  <span className="badge">{s.badge}</span>
                  <h3>{s.title}</h3>
                  <ul style={{ paddingLeft: 18, margin: "8px 0 0" }}>
                    {s.items.map((item) => <li key={item} style={{ marginBottom: 6 }}>{item}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </section>
        )}

        {activePage === "projects" && (
          <section>
            <h2>Dự án tiêu biểu</h2>
            <p className="section-sub">Danh mục khách hàng và dự án từ Hồ sơ năng lực ECOBUY 2025.</p>

            <div className="tabs">
              {Object.entries(PROJECTS).map(([key, val]) => (
                <button
                  key={key}
                  type="button"
                  className={`tab-btn ${activeTab === key ? "active" : ""}`}
                  onClick={() => setActiveTab(key)}
                >
                  {val.label}
                </button>
              ))}
            </div>

            <div className="project-banner">
              <SmartImage src={currentProject.banner} alt={currentProject.label} />
              <div>
                <span className="badge">{currentProject.stat}</span>
                <h3 style={{ margin: "4px 0 6px", color: "var(--eco-dark)" }}>{currentProject.label}</h3>
                <p style={{ margin: 0, color: "var(--muted)" }}>{currentProject.bannerNote}</p>
              </div>
            </div>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    {currentProject.columns.map((col) => (
                      <th key={col}>{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {currentProject.rows.map((row) => (
                    <tr key={`${activeTab}-${row[0]}`}>
                      {row.map((cell, idx) => (
                        <td key={`${activeTab}-${row[0]}-${currentProject.columns[idx]}`}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {activePage === "careers" && (
          <section>
            <h2>Thông tin tuyển dụng</h2>
            <div className="about-banner">
              <SmartImage src={MEDIA.careersSite} alt="Giám sát & thi công dự án thực tế cùng ECOBUY" />
              <div>
                <h3 style={{ marginTop: 0, color: "var(--eco-dark)" }}>Môi trường làm việc quốc tế</h3>
                <p style={{ margin: 0, color: "var(--muted)" }}>
                  Cơ hội làm việc trực tiếp cùng đối tác Nhật Bản, EU, Hàn Quốc và tham gia các dự án công nghiệp trọng điểm.
                </p>
              </div>
            </div>
            <div className="grid-3">
              {CAREERS.map((job) => (
                <div className="card" key={job.title}>
                  <span className="badge">{job.type}</span>
                  <h3>{job.title}</h3>
                  <p style={{ margin: "8px 0 12px", fontSize: "0.94rem" }}>{job.desc}</p>
                  <a href="mailto:info@ecobuy.com.vn" style={{ color: "var(--eco-blue)", fontWeight: 700, textDecoration: "none" }}>
                    Gửi CV ứng tuyển →
                  </a>
                </div>
              ))}
            </div>
          </section>
        )}

        {activePage === "contact" && (
          <section>
            <h2>Liên hệ</h2>
            <p className="section-sub">Kết nối trực tiếp với bộ phận phụ trách tại ECOBUY (ecobuy.com.vn).</p>
            <div className="grid-3">
              {CONTACTS.map((c) => (
                <div className="card" key={c.email}>
                  <h3 style={{ fontSize: "1.05rem" }}>{c.role}</h3>
                  <p style={{ margin: "6px 0" }}><strong>Emai l:</strong> <a href={`mailto:${c.email}`}>{c.email}</a></p>
                  <p style={{ margin: "6px 0" }}><strong>Điện thoại:</strong> <a href={`tel:${c.phone.replace(/[^\d+]/g, "")}`}>{c.phone}</a></p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer>
        © {new Date().getFullYear()} ECOBUY Business and Service Co., Ltd. • Action first, Money later!
      </footer>
    </div>
  );
}
