import { useState } from "react";

const DICH_VU = [
  {
    id: "tu-van-dau-tu",
    ten: "Tư vấn đầu tư",
    moTa: "Đồng hành từ pháp lý ban đầu đến khảo sát và kết nối chuỗi cung ứng.",
    muc: [
      "Thành lập công ty, nhà máy, văn phòng",
      "Kết nối doanh nghiệp",
      "OEM / ODM",
      "Nghiên cứu thị trường",
    ],
  },
  {
    id: "ma",
    ten: "Mua bán & sáp nhập (M&A)",
    moTa: "Hỗ trợ định giá sơ bộ, tìm kiếm và thương lượng cơ hội chuyển nhượng.",
    muc: ["Doanh nghiệp cần bán", "Nhu cầu mua lại"],
  },
  {
    id: "quan-ly-du-an",
    ten: "Quản lý dự án",
    moTa: "Giám sát tiến độ, nhà thầu và chi phí xuyên suốt vòng đời triển khai.",
    muc: ["Quản lý dự án"],
  },
  {
    id: "bat-dong-san",
    ten: "Bất động sản",
    moTa: "Nguồn quỹ đất và mặt bằng phù hợp sản xuất, logistics lẫn thương mại.",
    muc: [
      "Đất khu công nghiệp",
      "Nhà xưởng cho thuê",
      "Văn phòng cho thuê",
      "Mặt bằng thương mại",
    ],
  },
  {
    id: "thiet-ke-ban-ve",
    ten: "Thiết kế bản vẽ",
    moTa: "Hồ sơ kỹ thuật bám sát tiêu chuẩn vận hành và an toàn công trình.",
    muc: [
      "Điện mặt trời",
      "Cơ điện (M&E)",
      "Thép / kim loại",
      "Cầu đường",
      "Cột viễn thông",
    ],
  },
];

const css = `
:root {
  --brand: #0b5d4b;
  --brand-dark: #0b3d91;
  --text: #1f2933;
  --muted: #52606d;
  --border: #e4e7eb;
  --bg-soft: #f7faf9;
}
*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  color: var(--text);
  line-height: 1.6;
  background: #fff;
}
.nav {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 24px;
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--border);
}
.brand { font-weight: 800; letter-spacing: 0.04em; color: var(--brand); text-decoration: none; font-size: 1.125rem; }
.nav-links { display: flex; gap: 20px; align-items: center; }
.nav-links a { color: var(--text); text-decoration: none; font-weight: 500; }
.nav-links a:hover { color: var(--brand); }
.nav-cta {
  padding: 8px 14px;
  border-radius: 8px;
  background: var(--brand);
  color: #fff !important;
}
.hero {
  padding: 96px 24px;
  text-align: center;
  color: #fff;
  background: linear-gradient(135deg, var(--brand), var(--brand-dark));
}
.hero h1 { margin: 0 auto 14px; max-width: 780px; font-size: clamp(2rem, 4vw, 3rem); line-height: 1.2; }
.hero p { margin: 0 auto 28px; max-width: 620px; opacity: 0.92; font-size: 1.08rem; }
.hero-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; }
.btn-primary, .btn-secondary {
  display: inline-block;
  padding: 12px 22px;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
}
.btn-primary { background: #fff; color: var(--brand-dark); }
.btn-secondary { border: 1px solid rgba(255,255,255,0.55); color: #fff; }
section {
  max-width: 1040px;
  margin: 0 auto;
  padding: 64px 24px;
  scroll-margin-top: 76px;
}
h2 { margin: 0 0 12px; font-size: 1.75rem; color: var(--text); }
.lead { color: var(--muted); margin: 0 0 28px; max-width: 720px; }
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(270px, 1fr));
  gap: 18px;
}
.card {
  border: 1px solid var(--border);
  border-top: 4px solid var(--brand);
  border-radius: 12px;
  padding: 20px;
  background: #fff;
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}
.card:hover { transform: translateY(-3px); box-shadow: 0 10px 24px rgba(15, 23, 42, 0.08); }
.card h3 { margin: 0 0 6px; font-size: 1.15rem; }
.card-desc { margin: 0 0 12px; font-size: 0.92rem; color: var(--muted); }
.card ul { margin: 0; padding-left: 18px; }
.card li { margin-bottom: 6px; }
.contact-box {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
  background: var(--bg-soft);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 28px;
}
.form-grid { display: grid; gap: 12px; }
input, select, textarea {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #cbd2d9;
  border-radius: 8px;
  font: inherit;
  background: #fff;
}
button[type="submit"] {
  padding: 12px 18px;
  border: 0;
  border-radius: 8px;
  background: var(--brand);
  color: #fff;
  font-weight: 600;
  cursor: pointer;
}
.status-ok { color: var(--brand); font-weight: 600; margin: 4px 0 0; }
footer {
  padding: 28px 24px;
  text-align: center;
  background: #12202f;
  color: #cbd2d9;
  font-size: 0.92rem;
}
@media (max-width: 680px) {
  .nav-links { gap: 12px; font-size: 0.92rem; }
  .hero { padding: 72px 20px; }
}
`;

export default function App() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(data).toString(),
    })
      .then(() => {
        setSubmitted(true);
        form.reset();
      })
      .catch(() => setSubmitted(false));
  }

  return (
    <>
      <style>{css}</style>

      <nav className="nav" aria-label="Điều hướng chính">
        <a className="brand" href="#">ECOBUY</a>
        <div className="nav-links">
          <a href="#gioi-thieu">Giới thiệu</a>
          <a href="#dich-vu">Dịch vụ</a>
          <a href="#lien-he" className="nav-cta">Liên hệ</a>
        </div>
      </nav>

      <header className="hero">
        <h1>Đồng hành cùng nhà đầu tư tại Việt Nam</h1>
        <p>Tư vấn đầu tư, M&amp;A, bất động sản công nghiệp và quản lý dự án.</p>
        <div className="hero-actions">
          <a href="#lien-he" className="btn-primary">Liên hệ tư vấn</a>
          <a href="#dich-vu" className="btn-secondary">Khám phá dịch vụ</a>
        </div>
      </header>

      <main>
        <section id="gioi-thieu">
          <h2>Về chúng tôi</h2>
          <p className="lead">
            ECOBUY Business and Service Co., Ltd. hỗ trợ doanh nghiệp đầu tư, tìm đối tác và triển khai dự án tại Việt Nam.
          </p>
        </section>

        <section id="dich-vu">
          <h2>Dịch vụ</h2>
          <p className="lead">Giải pháp trọn gói theo từng giai đoạn đầu tư và mở rộng vận hành.</p>
          <div className="grid">
            {DICH_VU.map((d) => (
              <article className="card" key={d.id}>
                <h3>{d.ten}</h3>
                <p className="card-desc">{d.moTa}</p>
                <ul>
                  {d.muc.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="lien-he">
          <h2>Liên hệ</h2>
          <div className="contact-box">
            <div>
              <h3>Thông tin trực tiếp</h3>
              <p><strong>Địa chỉ:</strong> Regus Office, tầng 2, tòa UDIC N04, Hoàng Đạo Thúy, Cầu Giấy, Hà Nội</p>
              <p><strong>Điện thoại:</strong> <a href="tel:0986682030">098 668 2030</a></p>
              <p><strong>Email:</strong> <a href="mailto:info@ecobuy.com.vn">info@ecobuy.com.vn</a></p>
            </div>

            <form
              name="lien-he-ecobuy"
              method="POST"
              data-netlify="true"
              onSubmit={handleSubmit}
              className="form-grid"
            >
              <input type="hidden" name="form-name" value="lien-he-ecobuy" />
              <input type="text" name="hoTen" placeholder="Họ và tên / Doanh nghiệp" required />
              <input type="email" name="email" placeholder="Email liên hệ" required />
              <select name="dichVu" defaultValue="">
                <option value="" disabled>Chọn nhóm dịch vụ quan tâm</option>
                {DICH_VU.map((d) => (
                  <option key={d.id} value={d.ten}>{d.ten}</option>
                ))}
              </select>
              <textarea name="noiDung" rows={3} placeholder="Nhu cầu hoặc quy mô dự án..." required />
              <button type="submit">Gửi yêu cầu tư vấn</button>
              {submitted && <p className="status-ok">Đã gửi yêu cầu. Đội ngũ ECOBUY sẽ phản hồi sớm.</p>}
            </form>
          </div>
        </section>
      </main>

      <footer>
        © {new Date().getFullYear()} ECOBUY Business and Service Co., Ltd.
      </footer>
    </>
  );
}
