const dichVu = [
  { ten: "Tư vấn đầu tư", muc: ["Thành lập công ty, nhà máy, văn phòng", "Kết nối doanh nghiệp", "OEM / ODM", "Nghiên cứu thị trường"] },
  { ten: "Mua bán & sáp nhập (M&A)", muc: ["Doanh nghiệp cần bán", "Nhu cầu mua lại"] },
  { ten: "Quản lý dự án", muc: ["Quản lý dự án"] },
  { ten: "Bất động sản", muc: ["Đất khu công nghiệp", "Nhà xưởng cho thuê", "Văn phòng cho thuê", "Mặt bằng thương mại"] },
  { ten: "Thiết kế bản vẽ", muc: ["Điện mặt trời", "Cơ điện (M&E)", "Thép / kim loại", "Cầu đường", "Cột viễn thông"] },
];

const css = `
html { scroll-behavior: smooth; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1f2933; line-height: 1.6; }
nav { position: sticky; top: 0; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; padding: 16px 24px; background: #fff; box-shadow: 0 1px 6px #0002; }
nav a { margin-right: 16px; color: #0b5d4b; text-decoration: none; }
header { padding: 96px 24px; text-align: center; color: #fff; background: linear-gradient(135deg, #0b5d4b, #0b3d91); }
header a { display: inline-block; padding: 10px 24px; border-radius: 8px; background: #fff; color: #0b3d91; text-decoration: none; }
section { max-width: 1000px; margin: 0 auto; padding: 48px 24px; scroll-margin-top: 70px; }
.luoi { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px; }
.the { border: 1px solid #ddd; border-top: 4px solid #0b5d4b; border-radius: 10px; padding: 0 20px; }
footer { padding: 24px; text-align: center; background: #12202f; color: #fff; }
`;

export default function App() {
  return (
    <>
      <style>{css}</style>

      <nav>
        <b>ECOBUY</b>
        <div>
          <a href="#gioi-thieu">Giới  thiệu</a>
          <a href="#dich-vu">Dịch vụ</a>
          <a href="#lien-he">Liên hệ</a>
        </div>
      </nav>

      <header>
        <h1>Đồng hành cùng nhà đầu tư tại Việt Nam</h1>
        <p>Tư vấn đầu tư, M&A, bất động sản công nghiệp và quản lý dự án.</p>
        <a href="#lien-he">Liên hệ tư vấn</a>
      </header>

      <section id="gioi-thieu">
        <h2>Về chúng tôi</h2>
        <p>ECOBUY Business and Service Co., Ltd. hỗ trợ doanh nghiệp đầu tư, tìm đối tác và triển khai dự án tại Việt Nam.</p>
      </section>

      <section id="dich-vu">
        <h2>Dịch vụ</h2>
        <div className="luoi">
          {dichVu.map((d) => (
            <div className="the" key={d.ten}>
              <h3>{d.ten}</h3>
              <ul>{d.muc.map((m) => <li key={m}>{m}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section id="lien-he">
        <h2>Liên hệ</h2>
        <p>Địa chỉ: Regus Office, tầng 2, tòa UDIC N04, Hoàng Đạo Thúy, Cầu Giấy, Hà Nội</p>
        <p>Điện thoại: <a href="tel:0986682030">098 668 2030</a></p>
        <p>Email: <a href="mailto:info@ecobuy.com.vn">info@ecobuy.com.vn</a></p>
      </section>

      <footer>© ECOBUY Business and Service Co., Ltd.</footer>
    </>
  );
}