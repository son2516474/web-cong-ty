import { useEffect, useMemo, useRef, useState } from "react";

const MEDIA = {
  logo: "/images/logo-hiep-ec.png",
  heroBuilding: "/images/hero-building.jpg",
  roofInspection: "/images/roof-inspection.jpg",
  aboutDuctHex: "/images/about-duct-hex.jpg",
  aboutFactoryWalk: "/images/about-factory-walk.jpg",
  serviceMaintenance: "/images/service-maintenance.jpg",
  serviceMeHvac: "/images/service-me-hvac.jpg",
  serviceVsmSurvey: "/images/service-vsm-survey.jpg",
  serviceDesignPlant: "/images/service-design-plant.jpg",
  projectBestFour: "/images/project-best-four.jpg",
  projectIboxVina: "/images/project-ibox-vina.jpg",
  projectMinghui: "/images/project-minghui.jpg",
  designMinghuiLeft: "/images/design-minghui-left.jpg",
  designMinghuiRight: "/images/design-minghui-right.jpg",
  designOneDream3d: "/images/design-onedream-3d.jpg",
  designOneDreamCad: "/images/design-onedream-cad.jpg",
  designBinhXuyen: "/images/design-binh-xuyen-1500.png",
  contactSite: "/images/contact-site-inspection.jpg",
  profilePdf: "/Hiep-EC-Company-Profile-2026.pdf",
};

const LANGS = [
  { code: "vi", label: "Tiếng Việt", flag: "🇻🇳" },
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "ja", label: "日本語", flag: "🇯🇵" },
  { code: "it", label: "Italiano", flag: "🇮🇹" },
];

const I18N = {
  vi: {
    home: "Trang chủ",
    about: "Giới thiệu",
    services: "Lĩnh vực hoạt động",
    capacity: "Năng lực công ty",
    projects: "Dự án",
    news: "Tin tức",
    careers: "Tuyển dụng",
    contact: "Liên hệ",
    downloadTop: "Tải về",
    downloadSub: "HỒ SƠ NĂNG LỰC",
    slogan: "Build right! • Hồ sơ năng lực 2026",
    focusTitle: "Lĩnh vực hoạt động trọng tâm",
    allServices: "Xem tất cả lĩnh vực",
    detailService: "Chi tiết lĩnh vực",
    featuredProjects: "Dự án tiêu biểu",
    viewTable: "Xem bảng 8 dự án",
    prev: "← Trước",
    next: "Tiếp →",
    scopeLabel: "Hạng mục",
    locationLabel: "Địa điểm",
    sameGroup: "Xem danh sách cùng nhóm",
    allFilter: "Tất cả (8)",
    renoFilter: "Kiểm định & Cải tạo (5)",
    designFilter: "Thiết kế (3)",
    ctaTitle: "Liên hệ với chúng tôi!",
    ctaBtn: "Yêu cầu tư vấn",
    aboutTitle: "Hiep E&C Construction Joint Stock Company",
    aboutBody:
      "Thành lập năm 2024, tập trung vào bảo trì nhà xưởng, cải tạo M&E & điều hòa, cải tạo – fit-out nhà xưởng và thiết kế xây dựng.",
    valuesTitle: "Định hướng triển khai",
    valuesBody:
      "Thi công đúng kỹ thuật, hạn chế gián đoạn vận hành, kiểm soát bản vẽ & bàn giao. Địa chỉ trụ sở, mã số thuế và chứng chỉ năng lực chờ cập nhật từ hồ sơ pháp lý.",
    pendingTitle: "Hạng mục hồ sơ cần bổ sung",
    newsBody:
      "Chưa có bài viết trong hồ sơ PDF 2026. Có thể bổ sung bản tin nghiệm thu và bàn giao tại đây.",
    careersBody: "Chưa có vị trí mở trong tài liệu đính kèm. Gửi CV về",
    contactPerson: "Người phụ trách",
    phoneLabel: "Điện thoại",
    emailLabel: "Email",
    quoteTitle: "Yêu cầu báo giá / Khảo sát",
    quoteBody:
      "Gửi quy mô mặt bằng, hạng mục (bảo trì, M&E, fit-out, thiết kế) và thời gian dự kiến.",
    quoteBtn: "Gửi email báo giá",
    footerIntro: "Giới thiệu",
    footerAddress: "Địa chỉ liên hệ",
    addressPending: "Chờ cập nhật địa chỉ văn phòng chính thức",
    colNo: "STT",
    colClient: "Khách hàng / Dự án",
    colNation: "Quốc gia",
    colScope: "Hạng mục",
    colLocation: "Địa điểm",
  },
  en: {
    home: "Home",
    about: "About Us",
    services: "Our Services",
    capacity: "Capabilities",
    projects: "Projects",
    news: "News",
    careers: "Careers",
    contact: "Contact",
    downloadTop: "Download",
    downloadSub: "COMPANY PROFILE",
    slogan: "Build right! • Company Profile 2026",
    focusTitle: "Our Services",
    allServices: "All services",
    detailService: "Service details",
    featuredProjects: "Typical Projects",
    viewTable: "View 8-project table",
    prev: "← Prev",
    next: "Next →",
    scopeLabel: "Scope",
    locationLabel: "Location",
    sameGroup: "View category list",
    allFilter: "All (8)",
    renoFilter: "Inspection & Renovation (5)",
    designFilter: "Design (3)",
    ctaTitle: "Contact us!",
    ctaBtn: "Request consultation",
    aboutTitle: "Hiep E&C Construction Joint Stock Company",
    aboutBody:
      "Established in 2024, focusing on factory maintenance, M&E & AC retrofitting, factory renovation & fit-out, and construction design.",
    valuesTitle: "Execution Approach",
    valuesBody:
      "Right-first-time engineering, minimal downtime, and disciplined drawing/handover control. Registered address, tax ID, and certificates are pending official profile updates.",
    pendingTitle: "Pending Profile Documentation",
    newsBody:
      "No news articles are included in the 2026 PDF profile yet. Project milestones can be added here.",
    careersBody: "No open roles are listed in the attached profile. Send your CV to",
    contactPerson: "Contact Person",
    phoneLabel: "Phone",
    emailLabel: "Email",
    quoteTitle: "Quotation / Site Survey",
    quoteBody:
      "Share floor area, scope (maintenance, M&E, fit-out, design), and target schedule.",
    quoteBtn: "Email for quote",
    footerIntro: "About",
    footerAddress: "Contact Address",
    addressPending: "Official office address pending update",
    colNo: "No.",
    colClient: "Client / Project",
    colNation: "Nation",
    colScope: "Scope",
    colLocation: "Location",
  },
  ja: {
    home: "ホーム",
    about: "会社概要",
    services: "事業内容",
    capacity: "会社能力",
    projects: "実績・案件",
    news: "ニュース",
    careers: "採用情報",
    contact: "お問い合わせ",
    downloadTop: "ダウンロード",
    downloadSub: "会社案内 2026",
    slogan: "Build right! • Company Profile 2026",
    focusTitle: "主要事業分野",
    allServices: "すべての分野を見る",
    detailService: "詳細を見る",
    featuredProjects: "代表的な実績",
    viewTable: "8件の一覧表を見る",
    prev: "← 前へ",
    next: "次へ →",
    scopeLabel: "業務内容",
    locationLabel: "所在地",
    sameGroup: "同カテゴリー一覧へ",
    allFilter: "すべて (8)",
    renoFilter: "点検・改修 (5)",
    designFilter: "設計 (3)",
    ctaTitle: "お気軽にお問い合わせください",
    ctaBtn: "相談を依頼する",
    aboutTitle: "Hiep E&C Construction Joint Stock Company",
    aboutBody:
      "2024年設立。工場メンテナンス、M&E・空調改修、工場改装・内装フィットアウト、建築設計を手掛けています。",
    valuesTitle: "施工・対応方針",
    valuesBody:
      "確かな技術施工、稼働停止の最小化、図面・引き渡し管理を重視。所在地・税番・認証情報は公式資料の反映待ちです。",
    pendingTitle: "追加予定の資料項目",
    newsBody: "2026年PDF資料にはニュース記事がありません。完了報告などを今後掲載できます。",
    careersBody: "現在掲載中の募集要項はありません。履歴書は以下へお送りください：",
    contactPerson: "担当者",
    phoneLabel: "電話",
    emailLabel: "メール",
    quoteTitle: "見積・現地調査のご依頼",
    quoteBody: "面積、対象範囲（保守・M&E・内装・設計）、ご希望時期をお知らせください。",
    quoteBtn: "メールで見積依頼",
    footerIntro: "会社案内",
    footerAddress: "連絡先",
    addressPending: "正式な事務所住所は更新待ちです",
    colNo: "No.",
    colClient: "顧客・案件",
    colNation: "国名",
    colScope: "業務内容",
    colLocation: "所在地",
  },
  it: {
    home: "Home",
    about: "Chi siamo",
    services: "Attività",
    capacity: "Competenze",
    projects: "Progetti",
    news: "Notizie",
    careers: "Lavora con noi",
    contact: "Contatti",
    downloadTop: "Scarica",
    downloadSub: "PROFILO AZIENDALE",
    slogan: "Build right! • Company Profile 2026",
    focusTitle: "Aree di attività principali",
    allServices: "Tutte le attività",
    detailService: "Dettagli attività",
    featuredProjects: "Progetti principali",
    viewTable: "Vedi tabella (8)",
    prev: "← Prec",
    next: "Succ →",
    scopeLabel: "Ambito",
    locationLabel: "Località",
    sameGroup: "Vedi categoria",
    allFilter: "Tutti (8)",
    renoFilter: "Ispezione e Ristrutturazione (5)",
    designFilter: "Progettazione (3)",
    ctaTitle: "Contattaci!",
    ctaBtn: "Richiedi consulenza",
    aboutTitle: "Hiep E&C Construction Joint Stock Company",
    aboutBody:
      "Fondata nel 2024, attiva in manutenzione stabilimenti, retrofit M&E e HVAC, ristrutturazione/fit-out industriale e progettazione.",
    valuesTitle: "Approccio operativo",
    valuesBody:
      "Esecuzione a regola d'arte, fermo impianto ridotto al minimo e controllo disegni/consegna. Sede legale, P.IVA e certificazioni in attesa di aggiornamento.",
    pendingTitle: "Documentazione da integrare",
    newsBody:
      "Nessuna news presente nel PDF 2026. Gli aggiornamenti di cantiere potranno essere inseriti qui.",
    careersBody: "Nessuna posizione aperta nel profilo allegato. Invia il CV a",
    contactPerson: "Referente",
    phoneLabel: "Telefono",
    emailLabel: "Email",
    quoteTitle: "Preventivo / Sopralluogo",
    quoteBody:
      "Indica superficie, ambito (manutenzione, M&E, fit-out, progettazione) e tempistiche.",
    quoteBtn: "Invia email preventivo",
    footerIntro: "Azienda",
    footerAddress: "Sede e contatti",
    addressPending: "Indirizzo ufficiale in aggiornamento",
    colNo: "N.",
    colClient: "Cliente / Progetto",
    colNation: "Paese",
    colScope: "Ambito",
    colLocation: "Località",
  },
};

const SERVICES = [
  {
    id: "fitout",
    banner: MEDIA.serviceVsmSurvey,
    i18n: {
      vi: {
        title: "Cải tạo & Fit-out nhà xưởng",
        enTitle: "Factory Renovation & Fit-out",
        summary:
          "Fit-out nhà xưởng trọn gói gồm phân chia khu sản xuất, lắp panel phòng sạch, cải tạo văn phòng/phụ trợ, mở rộng dock & mái che, sàn epoxy/polyurethane — không gián đoạn vận hành và bàn giao nhanh.",
        subs: [
          "Khảo sát nhà xưởng hiện hữu",
          "Bố trí mặt bằng văn phòng 3D",
          "Bản vẽ triển khai nội thất",
          "Bàn giao & giám sát thi công",
        ],
      },
      en: {
        title: "Factory Renovation & Fit-out",
        enTitle: "Turnkey Fit-out",
        summary:
          "Turnkey factory fit-out covers workshop partitioning, cleanroom panels, office and utility upgrades, loading dock and canopy extensions, and epoxy/polyurethane flooring—executed with zero plant downtime and fast-track handover.",
        subs: [
          "Existing plant assessment",
          "3D office layout planning",
          "Interior execution drawings",
          "Site supervision & handover",
        ],
      },
      ja: {
        title: "工場改装・フィットアウト",
        enTitle: "Factory Renovation & Fit-out",
        summary:
          "区画仕切り、クリーンパネル、事務室・付帯設備改修、ドック・庇増設、エポキシ/ポリウレタン床施工まで一括対応。稼働停止ゼロと短納期引き渡しを実現します。",
        subs: [
          "既存工場の現況調査",
          "オフィス3Dレイアウト",
          "内装施工図面",
          "施工監理・引き渡し",
        ],
      },
      it: {
        title: "Ristrutturazione e Fit-out",
        enTitle: "Factory Renovation & Fit-out",
        summary:
          "Fit-out chiavi in mano con compartimentazioni, pannelli cleanroom, upgrade uffici e servizi, estensioni banchine/pensiline e pavimentazioni epossidiche/PU senza fermo impianto e con consegna rapida.",
        subs: [
          "Analisi stabilimento esistente",
          "Layout uffici in 3D",
          "Disegni esecutivi interni",
          "Direzione lavori e consegna",
        ],
      },
    },
    subImages: [
      MEDIA.serviceVsmSurvey,
      MEDIA.designOneDream3d,
      MEDIA.designOneDreamCad,
      MEDIA.contactSite,
    ],
  },
  {
    id: "design",
    banner: MEDIA.projectBestFour,
    i18n: {
      vi: {
        title: "Thiết kế xây dựng",
        enTitle: "Factory Design",
        summary:
          "Thiết kế kỹ thuật nhà máy gồm quy hoạch tổng mặt bằng 1/500, chi tiết kiến trúc – kết cấu đầy đủ, shop drawing, rà soát xung đột (clash-detection), tuân thủ kỹ thuật chuẩn xác và tối ưu phê duyệt pháp lý.",
        subs: [
          "Quy hoạch tổng thể 1/500",
          "Phối cảnh nhà máy Best Four",
          "Phối cảnh Minghui (góc 1)",
          "Phối cảnh Minghui (góc 2)",
        ],
      },
      en: {
        title: "Factory Design",
        enTitle: "Engineering & Approvals",
        summary:
          "Factory engineering design encompasses 1/500 master planning, full-scale architectural and structural detailing, shop drawing, and clash-detection coordination, precise technical compliance and streamlined authority approvals.",
        subs: [
          "1/500 master planning",
          "Best Four plant render",
          "Minghui render (view 1)",
          "Minghui render (view 2)",
        ],
      },
      ja: {
        title: "建築・工場設計",
        enTitle: "Factory Design",
        summary:
          "1/500マスタープラン、意匠・構造詳細設計、施工図（Shop Drawing）、干渉チェック（Clash Detection）を網羅し、正確な技術適合と許認可手続きの円滑化を支援します。",
        subs: [
          "1/500全体計画図",
          "Best Four工場パース",
          "Minghuiパース（視点1）",
          "Minghuiパース（視点2）",
        ],
      },
      it: {
        title: "Progettazione edile",
        enTitle: "Factory Design",
        summary:
          "Progettazione industriale con masterplan 1/500, dettagli architettonici e strutturali completi, shop drawing e clash-detection, conformità tecnica precisa e iter autorizzativo snello.",
        subs: [
          "Masterplan in scala 1/500",
          "Render stabilimento Best Four",
          "Render Minghui (vista 1)",
          "Render Minghui (vista 2)",
        ],
      },
    },
    subImages: [
      MEDIA.designBinhXuyen,
      MEDIA.projectBestFour,
      MEDIA.designMinghuiLeft,
      MEDIA.designMinghuiRight,
    ],
  },
  {
    id: "maintenance",
    banner: MEDIA.roofInspection,
    i18n: {
      vi: {
        title: "Bảo trì nhà xưởng",
        enTitle: "Factory Maintenance",
        summary:
          "Bảo trì nhà xưởng toàn diện gồm kiểm tra kết cấu, sửa mái chống dột, bảo trì MEP & PCCC, phục hồi sàn bê tông và sơn phủ phòng ngừa — không gián đoạn quy trình và phản hồi kỹ thuật nhanh.",
        subs: [
          "Kiểm tra kết cấu & mái nhà xưởng",
          "Khảo sát hiện trường & xưởng",
          "Bảo trì cơ điện (MEP) & PCCC",
          "Phục hồi hạ tầng công nghiệp",
        ],
      },
      en: {
        title: "Factory Maintenance",
        enTitle: "Preventive & Rapid Care",
        summary:
          "Comprehensive factory maintenance covers structural inspections, roofing and leak repairs, MEP and fire protection servicing, concrete floor restoration, and preventive recoating, executed with zero workflow disruption and rapid technical response.",
        subs: [
          "Structural & roof inspection",
          "On-site plant walkthrough",
          "MEP & fire protection care",
          "Industrial floor restoration",
        ],
      },
      ja: {
        title: "工場メンテナンス",
        enTitle: "Factory Maintenance",
        summary:
          "構造点検、屋根補修・漏水対策、MEP・消防保守、床補修、予防塗装を包括対応。業務フローを止めず迅速な技術レスポンスを提供します。",
        subs: [
          "構造・屋根点検",
          "現場調査・巡回",
          "MEP・消防設備保守",
          "床面補修・インフラ整備",
        ],
      },
      it: {
        title: "Manutenzione stabilimenti",
        enTitle: "Factory Maintenance",
        summary:
          "Manutenzione completa con verifiche strutturali, riparazione coperture e infiltrazioni, assistenza MEP e antincendio, ripristino pavimenti e rivestimenti preventivi senza interruzioni di flusso.",
        subs: [
          "Ispezione strutture e coperture",
          "Sopralluogo tecnico in sito",
          "Manutenzione MEP e antincendio",
          "Ripristino pavimentazioni",
        ],
      },
    },
    subImages: [
      MEDIA.roofInspection,
      MEDIA.aboutFactoryWalk,
      MEDIA.serviceMeHvac,
      MEDIA.serviceDesignPlant,
    ],
  },
  {
    id: "me",
    banner: MEDIA.serviceMeHvac,
    i18n: {
      vi: {
        title: "Cải tạo M&E & Điều hòa",
        enTitle: "M&E, AC Retrofitting",
        summary:
          "Giải pháp M&E toàn diện gồm nâng cấp HVAC và phòng sạch, gia công ống gió, phân phối điện, chiếu sáng nhà máy, cấp thoát nước và PCCC — kết hợp bảo trì định kỳ và tối ưu năng lượng vận hành.",
        subs: [
          "Thi công ống gió & thông gió",
          "Hệ thống trần & điều hòa",
          "Khảo sát cải tạo cơ điện",
          "Kiểm tra nghiệm thu hiện trường",
        ],
      },
      en: {
        title: "M&E, AC Retrofitting",
        enTitle: "HVAC & Energy Optimization",
        summary:
          "Comprehensive M&E solutions cover HVAC and cleanroom upgrades, air duct fabrication, power distribution, plant lighting, plumbing, and firefighting systems, paired with periodic maintenance and operational energy optimization.",
        subs: [
          "Ductwork & ventilation",
          "Ceiling & AC systems",
          "M&E retrofit survey",
          "Site commissioning check",
        ],
      },
      ja: {
        title: "M&E・空調改修",
        enTitle: "M&E, AC Retrofitting",
        summary:
          "HVAC・クリーンルーム改修、ダクト製作、受配電、工場照明、給排水・消防設備を統合提供。定期保守と運用エネルギー最適化を両立します。",
        subs: [
          "ダクト・換気施工",
          "天井・空調システム",
          "設備改修の現地調査",
          "竣工・試運転確認",
        ],
      },
      it: {
        title: "Retrofit M&E e HVAC",
        enTitle: "M&E, AC Retrofitting",
        summary:
          "Soluzioni M&E complete con upgrade HVAC e camere bianche, canalizzazioni, distribuzione elettrica, illuminazione, idrico-sanitario e antincendio, con manutenzione periodica e ottimizzazione energetica.",
        subs: [
          "Canalizzazioni e ventilazione",
          "Sistemi a soffitto e HVAC",
          "Rilievo retrofit impiantistico",
          "Collaudo in cantiere",
        ],
      },
    },
    subImages: [
      MEDIA.aboutDuctHex,
      MEDIA.serviceMeHvac,
      MEDIA.serviceVsmSurvey,
      MEDIA.contactSite,
    ],
  },
];

const PROJECTS = [
  {
    no: 1,
    client: "Metro Line 3",
    nation: { vi: "Pháp", en: "France", ja: "フランス", it: "Francia" },
    scope: {
      vi: "Kiểm định rò rỉ khí tuyến Metro Hà Nội",
      en: "Hanoi Metro line air leak testing",
      ja: "ハノイ都市鉄道 気密漏洩検査",
      it: "Test tenuta aria linea Metro Hanoi",
    },
    location: "Nhổn – Ga Hà Nội",
    group: "renovation",
    image: MEDIA.contactSite,
  },
  {
    no: 2,
    client: "Jayashree Tubestech",
    nation: { vi: "Ấn Độ", en: "India", ja: "インド", it: "India" },
    scope: {
      vi: "Cải tạo nhà xưởng (Factory Renovation)",
      en: "Factory Renovation",
      ja: "工場改修",
      it: "Ristrutturazione stabilimento",
    },
    location: "Frasers Yên Mỹ, Hưng Yên",
    group: "renovation",
    image: MEDIA.serviceVsmSurvey,
  },
  {
    no: 3,
    client: "ONE DREAM Co-working Office",
    nation: { vi: "Việt Nam", en: "Vietnam", ja: "ベトナム", it: "Vietnam" },
    scope: {
      vi: "Cải tạo văn phòng (Office Renovation)",
      en: "Office Renovation",
      ja: "オフィス改修",
      it: "Ristrutturazione uffici",
    },
    location: "Tòa nhà V Tower, Hà Nội",
    group: "renovation",
    image: MEDIA.designOneDream3d,
  },
  {
    no: 4,
    client: "Felcon Construction Company",
    nation: { vi: "Việt Nam", en: "Vietnam", ja: "ベトナム", it: "Vietnam" },
    scope: {
      vi: "Cải tạo hệ thống điều hòa không khí",
      en: "Air conditioning system renovation",
      ja: "空調設備改修",
      it: "Retrofit impianto HVAC",
    },
    location: "Tòa nhà IPH, Hà Nội",
    group: "renovation",
    image: MEDIA.serviceMeHvac,
  },
  {
    no: 5,
    client: "EEC Vietnam",
    nation: { vi: "Việt Nam", en: "Vietnam", ja: "ベトナム", it: "Vietnam" },
    scope: {
      vi: "Cải tạo hệ thống điều hòa không khí",
      en: "Air conditioning system renovation",
      ja: "空調設備改修",
      it: "Retrofit impianto HVAC",
    },
    location: "Rox Center, Hà Nội",
    group: "renovation",
    image: MEDIA.aboutDuctHex,
  },
  {
    no: 6,
    client: "Best Four Factory",
    nation: { vi: "Việt Nam", en: "Vietnam", ja: "ベトナム", it: "Vietnam" },
    scope: { vi: "Thiết kế", en: "Design", ja: "設計", it: "Progettazione" },
    location: "KCN Châu Sơn, Ninh Bình",
    group: "design",
    image: MEDIA.projectBestFour,
  },
  {
    no: 7,
    client: "Ibox Vina Company",
    nation: { vi: "Việt Nam", en: "Vietnam", ja: "ベトナム", it: "Vietnam" },
    scope: { vi: "Thiết kế", en: "Design", ja: "設計", it: "Progettazione" },
    location: "KCN Thuận Thành, Bắc Ninh",
    group: "design",
    image: MEDIA.projectIboxVina,
  },
  {
    no: 8,
    client: "Minghui Technology",
    nation: { vi: "Việt Nam", en: "Vietnam", ja: "ベトナム", it: "Vietnam" },
    scope: { vi: "Thiết kế", en: "Design", ja: "設計", it: "Progettazione" },
    location: "KCN Yên Bình, Thái Nguyên",
    group: "design",
    image: MEDIA.designMinghuiLeft,
  },
];

const css = `
:root {
  --hec-green: #2f8f29;
  --hec-green-bright: #4caf26;
  --hec-forest: #0b5d4c;
  --hec-dark: #0f2922;
  --hec-text: #1f2933;
  --hec-muted: #52606d;
  --hec-border: #d6e4dc;
  --hec-soft: #f2f8f4;
}
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; color: var(--hec-text); background: #fff; line-height: 1.6; }
.hec-shell { min-height: 100vh; display: flex; flex-direction: column; }
main { flex: 1; }

.hec-header { position: sticky; top: 0; z-index: 60; background: #fff; border-bottom: 1px solid var(--hec-border); box-shadow: 0 2px 10px rgba(11, 93, 76, 0.08); }
.hec-header-inner { max-width: 1320px; margin: 0 auto; padding: 8px 18px; display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.hec-brand { display: flex; align-items: center; gap: 8px; border: 0; background: none; padding: 0; cursor: pointer; flex-shrink: 0; }
.hec-brand img { height: 38px; width: auto; object-fit: contain; display: block; }

.hec-nav { display: flex; align-items: center; gap: 2px; flex-wrap: nowrap; }
.hec-nav-item { position: relative; flex-shrink: 0; }
.hec-nav-btn { border: 0; background: none; padding: 10px 8px; font-size: 0.84rem; font-weight: 700; color: var(--hec-dark); text-transform: uppercase; cursor: pointer; border-bottom: 3px solid transparent; white-space: nowrap; transition: color 0.18s ease, border-color 0.18s ease; }
.hec-nav-btn.active, .hec-nav-btn:hover { color: var(--hec-green); border-bottom-color: var(--hec-green-bright); }

.hec-dropdown {
  position: absolute; top: 100%; left: 0; min-width: 245px;
  background: #fff; border: 1px solid var(--hec-border); border-top: 3px solid var(--hec-forest);
  box-shadow: 0 12px 26px rgba(15, 41, 34, 0.14); z-index: 80;
  opacity: 0; transform: translateY(6px); pointer-events: none; visibility: hidden;
  transition: opacity 0.16s ease, transform 0.16s ease, visibility 0.16s ease;
}
.hec-dropdown.open { opacity: 1; transform: translateY(0); pointer-events: auto; visibility: visible; }
.hec-dropdown button { display: block; width: 100%; text-align: left; border: 0; border-bottom: 1px solid #edf4ef; background: none; padding: 10px 14px; font-size: 0.84rem; color: var(--hec-dark); cursor: pointer; }
.hec-dropdown button:last-child { border-bottom: 0; }
.hec-dropdown button:hover { background: var(--hec-soft); color: var(--hec-green); }

.hec-right { display: flex; align-items: center; gap: 10px; flex-shrink: 0; }

/* 1 cờ duy nhất, hover xổ ra 4 cờ (không chữ) */
.hec-lang-wrap { position: relative; }
.hec-lang-trigger {
  display: inline-flex; align-items: center; gap: 4px;
  border: 1px solid var(--hec-border); background: #fff; border-radius: 7px;
  padding: 5px 8px; font-size: 1.15rem; line-height: 1; cursor: pointer;
  transition: border-color 0.16s ease, background 0.16s ease;
}
.hec-lang-trigger:hover { border-color: var(--hec-green); background: var(--hec-soft); }
.hec-lang-caret { font-size: 0.65rem; color: var(--hec-muted); }
.hec-lang-menu {
  position: absolute; top: calc(100% + 4px); right: 0;
  display: flex; flex-direction: column; gap: 4px; padding: 6px;
  background: #fff; border: 1px solid var(--hec-border); border-top: 3px solid var(--hec-forest);
  border-radius: 8px; box-shadow: 0 12px 24px rgba(15, 41, 34, 0.16); z-index: 90;
  opacity: 0; transform: translateY(6px); pointer-events: none; visibility: hidden;
  transition: opacity 0.16s ease, transform 0.16s ease, visibility 0.16s ease;
}
.hec-lang-menu.open { opacity: 1; transform: translateY(0); pointer-events: auto; visibility: visible; }
.hec-lang-option {
  border: 1px solid transparent; background: none; border-radius: 6px;
  padding: 6px 10px; font-size: 1.25rem; line-height: 1; cursor: pointer;
  transition: background 0.15s ease, transform 0.15s ease;
}
.hec-lang-option:hover { background: var(--hec-soft); transform: scale(1.06); }
.hec-lang-option.active { background: var(--hec-soft); border-color: var(--hec-green); }

.hec-pdf-btn { display: inline-flex; flex-direction: column; justify-content: center; padding: 6px 14px; border-radius: 7px; background: linear-gradient(135deg, var(--hec-forest), var(--hec-green)); color: #fff; text-decoration: none; line-height: 1.15; white-space: nowrap; }
.hec-pdf-btn span:first-child { font-size: 0.72rem; opacity: 0.92; }
.hec-pdf-btn span:last-child { font-size: 0.82rem; font-weight: 800; letter-spacing: 0.3px; }
.hec-burger { display: none; border: 1px solid var(--hec-border); background: #fff; border-radius: 6px; padding: 7px 11px; font-weight: 700; cursor: pointer; }

.hec-banner { position: relative; color: #fff; padding: 54px 20px; background: linear-gradient(90deg, rgba(11, 93, 76, 0.94) 36%, rgba(47, 143, 41, 0.74) 100%), var(--banner-img) center/cover no-repeat; }
.hec-banner-inner { max-width: 1200px; margin: 0 auto; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 16px; }
.hec-banner h1 { margin: 0 0 8px; font-size: clamp(1.85rem, 3.4vw, 2.55rem); }
.hec-slogan { font-size: 0.95rem; font-weight: 800; color: #d9f99d; text-transform: uppercase; }
.hec-breadcrumb { display: flex; flex-wrap: wrap; gap: 6px; font-size: 0.9rem; color: #dcfce7; }
.hec-breadcrumb button { border: 0; background: none; color: #fff; text-decoration: underline; cursor: pointer; padding: 0; font-size: inherit; }

/* Phông xanh lục đặc trưng của HIEP E&C cho phần Lĩnh vực hoạt động */
.hec-services-stage { background: linear-gradient(180deg, #0b5d4c 0%, #094f41 100%); color: #fff; padding: 48px 20px; }
.hec-services-inner { max-width: 1120px; margin: 0 auto; }
.hec-services-stage .hec-section-head h2 { color: #fff; }
.hec-services-stage .hec-tabs { border-bottom-color: rgba(255, 255, 255, 0.24); }
.hec-services-stage .hec-tab { background: rgba(255, 255, 255, 0.12); color: #ecfdf5; border-color: rgba(255, 255, 255, 0.28); }
.hec-services-stage .hec-tab.active { background: var(--hec-green-bright); color: #0b2419; border-color: var(--hec-green-bright); }
.hec-service-tile { background: transparent; border: 0; padding: 0; color: #fff; display: flex; flex-direction: column; gap: 12px; }
.hec-service-tile img { border-radius: 14px; }
.hec-service-tile h3 { margin: 0; font-size: 1.25rem; color: #fff; }
.hec-service-tile p { margin: 0; font-size: 0.93rem; color: rgba(236, 253, 245, 0.9); line-height: 1.5; }

.hec-container { max-width: 1120px; margin: 0 auto; padding: 44px 20px; }
.hec-section-head { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 12px; margin: 0 0 22px; }
.hec-section-head h2 { margin: 0; color: var(--hec-forest); }

.hec-grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 28px; }
.hec-card { border: 1px solid var(--hec-border); border-radius: 10px; overflow: hidden; background: #fff; display: flex; flex-direction: column; }
.hec-card-body { padding: 18px; flex: 1; display: flex; flex-direction: column; justify-content: space-between; }
.hec-card h3 { margin: 0 0 8px; font-size: 1.08rem; color: var(--hec-forest); }

.hec-slider { border: 1px solid var(--hec-border); border-radius: 12px; overflow: hidden; background: var(--hec-soft); }
.hec-slide-grid { display: grid; grid-template-columns: 1.15fr 1fr; align-items: stretch; }
.hec-slide-content { padding: 26px; display: flex; flex-direction: column; justify-content: space-between; gap: 14px; }
.hec-slider-controls { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 20px; background: #fff; border-top: 1px solid var(--hec-border); flex-wrap: wrap; }
.hec-dots { display: flex; gap: 6px; flex-wrap: wrap; }
.hec-dot { width: 10px; height: 10px; border-radius: 999px; border: 0; background: #cbd5e1; cursor: pointer; padding: 0; }
.hec-dot.active { width: 24px; background: var(--hec-green); }

.hec-tabs { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 24px; border-bottom: 2px solid var(--hec-border); padding-bottom: 12px; }
.hec-tab { border: 1px solid var(--hec-border); background: #fff; color: var(--hec-dark); padding: 9px 15px; border-radius: 6px; font-weight: 700; font-size: 0.9rem; cursor: pointer; }
.hec-tab.active { background: var(--hec-green); color: #fff; border-color: var(--hec-green); }

.hec-media { position: relative; background: #e6f0ea; overflow: hidden; border-radius: 14px; }
.hec-media img { width: 100%; height: 100%; object-fit: cover; display: block; }
.hec-media-note { display: none; position: absolute; inset: 0; padding: 14px; text-align: center; font-size: 0.82rem; color: var(--hec-dark); }
.hec-media.broken .hec-media-note { display: flex; flex-direction: column; justify-content: center; align-items: center; }

.hec-table-wrap { overflow-x: auto; border: 1px solid var(--hec-border); border-radius: 10px; }
table { width: 100%; border-collapse: collapse; min-width: 660px; }
th, td { padding: 12px 14px; border-bottom: 1px solid var(--hec-border); text-align: left; font-size: 0.92rem; }
th { background: var(--hec-soft); color: var(--hec-forest); font-weight: 700; }

.hec-cta-strip { background: var(--hec-forest); color: #fff; padding: 32px 20px; }
.hec-cta-inner { max-width: 1120px; margin: 0 auto; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 18px; }
.hec-btn-accent { display: inline-block; padding: 10px 18px; border-radius: 6px; background: var(--hec-green-bright); color: #0b2419; text-decoration: none; font-weight: 800; border: 0; cursor: pointer; }

.hec-footer { background: var(--hec-dark); color: #cbd5e1; padding: 38px 20px 22px; font-size: 0.88rem; }
.hec-footer-grid { max-width: 1120px; margin: 0 auto; display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 24px; }
.hec-footer h4 { margin: 0 0 10px; color: #fff; font-size: 0.96rem; }
.hec-footer ul { list-style: none; padding: 0; margin: 0; }
.hec-footer li { margin-bottom: 6px; }
.hec-footer button { border: 0; background: none; color: #cbd5e1; padding: 0; cursor: pointer; text-align: left; font-size: inherit; }
.hec-footer button:hover { color: #bbf7d0; text-decoration: underline; }
.hec-copy { max-width: 1120px; margin: 24px auto 0; padding-top: 16px; border-top: 1px solid rgba(255, 255, 255, 0.14); text-align: center; font-size: 0.82rem; }

@media (max-width: 1120px) {
  .hec-burger { display: inline-block; }
  .hec-nav { display: none; width: 100%; flex-direction: column; align-items: stretch; padding-top: 8px; order: 4; }
  .hec-nav.open { display: flex; }
  .hec-header-inner { flex-wrap: wrap; }
  .hec-dropdown { position: static; opacity: 1; visibility: visible; transform: none; pointer-events: auto; display: none; box-shadow: none; border-top: 0; padding-left: 12px; }
  .hec-dropdown.open { display: block; }
  .hec-grid-2, .hec-slide-grid { grid-template-columns: 1fr; }
}
`;

function SafeMedia({ src, alt, height = 220 }) {
  const [broken, setBroken] = useState(false);
  return (
    <div className={`hec-media ${broken ? "broken" : ""}`} style={{ height }}>
      {!broken && <img src={src} alt={alt} loading="lazy" onError={() => setBroken(true)} />}
      <div className="hec-media-note">
        <strong>{alt}</strong>
        <span>{src}</span>
      </div>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState("vi");
  const [page, setPage] = useState("home");
  const [serviceId, setServiceId] = useState("fitout");
  const [projectFilter, setProjectFilter] = useState("all");
  const [slideIndex, setSlideIndex] = useState(0);
  const [hoveredMenu, setHoveredMenu] = useState("");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [logoBroken, setLogoBroken] = useState(false);
  const closeTimerRef = useRef(null);

  const t = I18N[lang] || I18N.vi;
  const activeLang = LANGS.find((l) => l.code === lang) || LANGS[0];

  const navTree = useMemo(
    () => [
      { id: "home", label: t.home, children: [] },
      {
        id: "about",
        label: t.about,
        children: [
          { label: t.aboutTitle, page: "about", anchor: "overview" },
          { label: t.valuesTitle, page: "about", anchor: "values" },
        ],
      },
      {
        id: "services",
        label: t.services,
        children: SERVICES.map((s) => ({
          label: s.i18n[lang].title,
          page: "services",
          serviceId: s.id,
        })),
      },
      {
        id: "capacity",
        label: t.capacity,
        children: [{ label: t.pendingTitle, page: "capacity", anchor: "pending" }],
      },
      {
        id: "projects",
        label: t.projects,
        children: [
          { label: t.allFilter, page: "projects", filter: "all" },
          { label: t.renoFilter, page: "projects", filter: "renovation" },
          { label: t.designFilter, page: "projects", filter: "design" },
        ],
      },
      { id: "news", label: t.news, children: [] },
      { id: "careers", label: t.careers, children: [] },
      { id: "contact", label: t.contact, children: [] },
    ],
    [lang, t],
  );

  useEffect(() => {
    return () => clearTimeout(closeTimerRef.current);
  }, []);

  const openMenu = (key) => {
    clearTimeout(closeTimerRef.current);
    setHoveredMenu(key);
  };

  const scheduleCloseMenu = () => {
    clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => setHoveredMenu(""), 140);
  };

  const navigate = (targetPage, options = {}) => {
    clearTimeout(closeTimerRef.current);
    setHoveredMenu("");
    setMobileNavOpen(false);
    setPage(targetPage);
    if (options.serviceId) setServiceId(options.serviceId);
    if (options.filter) setProjectFilter(options.filter);
    if (options.anchor) {
      setTimeout(() => {
        document.getElementById(options.anchor)?.scrollIntoView({ behavior: "smooth" });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const activeService = useMemo(
    () => SERVICES.find((s) => s.id === serviceId) || SERVICES[0],
    [serviceId],
  );

  const visibleProjects = useMemo(() => {
    if (projectFilter === "all") return PROJECTS;
    return PROJECTS.filter((p) => p.group === projectFilter);
  }, [projectFilter]);

  const activeSlide = PROJECTS[slideIndex] || PROJECTS[0];

  const bannerMeta = {
    home: { title: "HIEP E&C – Build right!", crumb: t.home, img: MEDIA.heroBuilding },
    about: { title: t.about, crumb: t.about, img: MEDIA.roofInspection },
    services: { title: t.services, crumb: t.services, img: activeService.banner },
    capacity: { title: t.capacity, crumb: t.capacity, img: MEDIA.designBinhXuyen },
    projects: { title: t.featuredProjects, crumb: t.projects, img: MEDIA.projectBestFour },
    news: { title: t.news, crumb: t.news, img: MEDIA.designMinghuiRight },
    careers: { title: t.careers, crumb: t.careers, img: MEDIA.designOneDream3d },
    contact: { title: t.contact, crumb: t.contact, img: MEDIA.contactSite },
  }[page];

  return (
    <div className="hec-shell">
      <style>{css}</style>

      <header className="hec-header" onMouseLeave={scheduleCloseMenu}>
        <div className="hec-header-inner">
          <button type="button" className="hec-brand" onClick={() => navigate("home")}>
            {!logoBroken && (
              <img src={MEDIA.logo} alt="HIEP E&C" onError={() => setLogoBroken(true)} />
            )}
          </button>

          <button
            type="button"
            className="hec-burger"
            onClick={() => setMobileNavOpen((v) => !v)}
          >
            Menu
          </button>

          <nav className={`hec-nav ${mobileNavOpen ? "open" : ""}`} aria-label="Main navigation">
            {navTree.map((item) => {
              const hasChildren = item.children.length > 0;
              const isOpen = hoveredMenu === item.id;
              return (
                <div
                  key={item.id}
                  className="hec-nav-item"
                  onMouseEnter={() => hasChildren && openMenu(item.id)}
                  onMouseLeave={scheduleCloseMenu}
                >
                  <button
                    type="button"
                    className={`hec-nav-btn ${page === item.id ? "active" : ""}`}
                    onClick={() => {
                      if (hasChildren && window.innerWidth <= 1120) {
                        setHoveredMenu(isOpen ? "" : item.id);
                      } else {
                        navigate(item.id);
                      }
                    }}
                  >
                    {item.label}
                    {hasChildren ? " ▾" : ""}
                  </button>
                  {hasChildren && (
                    <div className={`hec-dropdown ${isOpen ? "open" : ""}`}>
                      {item.children.map((sub) => (
                        <button
                          key={sub.label}
                          type="button"
                          onClick={() => navigate(sub.page, sub)}
                        >
                          {sub.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="hec-right">
            <div
              className="hec-lang-wrap"
              onMouseEnter={() => openMenu("lang")}
              onMouseLeave={scheduleCloseMenu}
            >
              <button
                type="button"
                className="hec-lang-trigger"
                title={activeLang.label}
                aria-label={activeLang.label}
                onClick={() => setHoveredMenu((cur) => (cur === "lang" ? "" : "lang"))}
              >
                <span>{activeLang.flag}</span>
                <span className="hec-lang-caret">▾</span>
              </button>

              <div className={`hec-lang-menu ${hoveredMenu === "lang" ? "open" : ""}`}>
                {LANGS.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    title={l.label}
                    aria-label={l.label}
                    className={`hec-lang-option ${lang === l.code ? "active" : ""}`}
                    onClick={() => {
                      setLang(l.code);
                      clearTimeout(closeTimerRef.current);
                      setHoveredMenu("");
                    }}
                  >
                    {l.flag}
                  </button>
                ))}
              </div>
            </div>

            <a
              href={MEDIA.profilePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="hec-pdf-btn"
            >
              <span>{t.downloadTop}</span>
              <span>{t.downloadSub}</span>
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="hec-banner" style={{ "--banner-img": `url(${bannerMeta.img})` }}>
          <div className="hec-banner-inner">
            <div>
              <h1>{bannerMeta.title}</h1>
              <div className="hec-breadcrumb">
                <button type="button" onClick={() => navigate("home")}>{t.home}</button>
                {page !== "home" && (
                  <>
                    <span>&gt;</span>
                    <span>{bannerMeta.crumb}</span>
                  </>
                )}
              </div>
            </div>
            <div className="hec-slogan">{t.slogan}</div>
          </div>
        </section>

        {page === "home" && (
          <>
            <section className="hec-services-stage">
              <div className="hec-services-inner">
                <div className="hec-section-head">
                  <h2>{t.focusTitle}</h2>
                  <button type="button" className="hec-tab" onClick={() => navigate("services")}>
                    {t.allServices}
                  </button>
                </div>

                <div className="hec-grid-2">
                  {SERVICES.map((srv) => (
                    <article key={srv.id} className="hec-service-tile">
                      <SafeMedia src={srv.banner} alt={srv.i18n[lang].title} height={225} />
                      <h3>{srv.i18n[lang].title}</h3>
                      <p>{srv.i18n[lang].summary}</p>
                      <button
                        type="button"
                        className="hec-tab active"
                        style={{ alignSelf: "flex-start", marginTop: 4 }}
                        onClick={() => navigate("services", { serviceId: srv.id })}
                      >
                        {t.detailService}
                      </button>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            <div className="hec-container">
              <div className="hec-section-head">
                <h2>{t.featuredProjects}</h2>
                <button type="button" className="hec-tab" onClick={() => navigate("projects")}>
                  {t.viewTable}
                </button>
              </div>

              <div className="hec-slider">
                <div className="hec-slide-grid">
                  <SafeMedia src={activeSlide.image} alt={activeSlide.client} height={320} />
                  <div className="hec-slide-content">
                    <div>
                      <div style={{ fontSize: "0.84rem", fontWeight: 700, color: "var(--hec-green)" }}>
                        {slideIndex + 1} / {PROJECTS.length} • {activeSlide.nation[lang]}
                      </div>
                      <h3 style={{ margin: "6px 0 8px", fontSize: "1.35rem", color: "var(--hec-forest)" }}>
                        {activeSlide.client}
                      </h3>
                      <p style={{ margin: "0 0 6px" }}>
                        <strong>{t.scopeLabel}:</strong> {activeSlide.scope[lang]}
                      </p>
                      <p style={{ margin: 0, color: "var(--hec-muted)" }}>
                        <strong>{t.locationLabel}:</strong> {activeSlide.location}
                      </p>
                    </div>
                    <button
                      type="button"
                      className="hec-btn-accent"
                      style={{ alignSelf: "flex-start" }}
                      onClick={() => navigate("projects", { filter: activeSlide.group })}
                    >
                      {t.sameGroup}
                    </button>
                  </div>
                </div>

                <div className="hec-slider-controls">
                  <div style={{ display: "flex", gap: 8 }}>
                    <button
                      type="button"
                      className="hec-tab"
                      onClick={() =>
                        setSlideIndex((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length)
                      }
                    >
                      {t.prev}
                    </button>
                    <button
                      type="button"
                      className="hec-tab active"
                      onClick={() => setSlideIndex((prev) => (prev + 1) % PROJECTS.length)}
                    >
                      {t.next}
                    </button>
                  </div>

                  <div className="hec-dots">
                    {PROJECTS.map((prj, idx) => (
                      <button
                        key={prj.no}
                        type="button"
                        className={`hec-dot ${idx === slideIndex ? "active" : ""}`}
                        onClick={() => setSlideIndex(idx)}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {page === "about" && (
          <div className="hec-container">
            <div id="overview" className="hec-grid-2">
              <div className="hec-card">
                <SafeMedia src={MEDIA.roofInspection} alt={t.aboutTitle} height={240} />
                <div className="hec-card-body">
                  <h3>{t.aboutTitle}</h3>
                  <p style={{ margin: 0 }}>{t.aboutBody}</p>
                </div>
              </div>
              <div id="values" className="hec-card">
                <SafeMedia src={MEDIA.aboutFactoryWalk} alt={t.valuesTitle} height={240} />
                <div className="hec-card-body">
                  <h3>{t.valuesTitle}</h3>
                  <p style={{ margin: 0 }}>{t.valuesBody}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {page === "services" && (
          <div className="hec-services-stage">
            <div className="hec-services-inner">
              <div className="hec-tabs" role="tablist">
                {SERVICES.map((srv) => (
                  <button
                    key={srv.id}
                    type="button"
                    role="tab"
                    aria-selected={srv.id === serviceId}
                    className={`hec-tab ${srv.id === serviceId ? "active" : ""}`}
                    onClick={() => setServiceId(srv.id)}
                  >
                    {srv.i18n[lang].title}
                  </button>
                ))}
              </div>

              <div className="hec-card" style={{ marginBottom: 24 }}>
                <div className="hec-card-body">
                  <h3>
                    {activeService.i18n[lang].title} ({activeService.i18n[lang].enTitle})
                  </h3>
                  <p style={{ margin: 0 }}>{activeService.i18n[lang].summary}</p>
                </div>
              </div>

              <div className="hec-grid-2">
                {activeService.i18n[lang].subs.map((subTitle, i) => (
                  <article key={subTitle} className="hec-service-tile">
                    <SafeMedia src={activeService.subImages[i]} alt={subTitle} height={210} />
                    <h3>{subTitle}</h3>
                  </article>
                ))}
              </div>
            </div>
          </div>
        )}

        {page === "capacity" && (
          <div className="hec-container">
            <div id="pending" className="hec-grid-2">
              <div className="hec-card">
                <SafeMedia src={MEDIA.designBinhXuyen} alt="1/500" height={240} />
                <div className="hec-card-body">
                  <h3>1/500 &amp; Shop Drawing</h3>
                  <p style={{ margin: 0 }}>{SERVICES[1].i18n[lang].summary}</p>
                </div>
              </div>
              <div className="hec-card">
                <SafeMedia src={MEDIA.designOneDreamCad} alt={t.pendingTitle} height={240} />
                <div className="hec-card-body">
                  <h3>{t.pendingTitle}</h3>
                  <p style={{ margin: 0 }}>{t.valuesBody}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {page === "projects" && (
          <div className="hec-container">
            <div className="hec-tabs">
              <button
                type="button"
                className={`hec-tab ${projectFilter === "all" ? "active" : ""}`}
                onClick={() => setProjectFilter("all")}
              >
                {t.allFilter}
              </button>
              <button
                type="button"
                className={`hec-tab ${projectFilter === "renovation" ? "active" : ""}`}
                onClick={() => setProjectFilter("renovation")}
              >
                {t.renoFilter}
              </button>
              <button
                type="button"
                className={`hec-tab ${projectFilter === "design" ? "active" : ""}`}
                onClick={() => setProjectFilter("design")}
              >
                {t.designFilter}
              </button>
            </div>

            <div className="hec-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>{t.colNo}</th>
                    <th>{t.colClient}</th>
                    <th>{t.colNation}</th>
                    <th>{t.colScope}</th>
                    <th>{t.colLocation}</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleProjects.map((prj) => (
                    <tr key={prj.no}>
                      <td>{prj.no}</td>
                      <td>{prj.client}</td>
                      <td>{prj.nation[lang]}</td>
                      <td>{prj.scope[lang]}</td>
                      <td>{prj.location}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {page === "news" && (
          <div className="hec-container">
            <div className="hec-card">
              <div className="hec-card-body">
                <h3>{t.news}</h3>
                <p style={{ margin: 0, color: "var(--hec-muted)" }}>{t.newsBody}</p>
              </div>
            </div>
          </div>
        )}

        {page === "careers" && (
          <div className="hec-container">
            <div className="hec-card">
              <div className="hec-card-body">
                <h3>{t.careers}</h3>
                <p style={{ margin: 0, color: "var(--hec-muted)" }}>
                  {t.careersBody}{" "}
                  <a href="mailto:nguyenhiep.ec@gmail.com">nguyenhiep.ec@gmail.com</a>.
                </p>
              </div>
            </div>
          </div>
        )}

        {page === "contact" && (
          <div className="hec-container">
            <div className="hec-grid-2">
              <div className="hec-card">
                <SafeMedia src={MEDIA.contactSite} alt={t.contact} height={220} />
                <div className="hec-card-body">
                  <h3>{t.contact}</h3>
                  <p><strong>{t.contactPerson}:</strong> Mr. Nguyen Duc Hiep</p>
                  <p><strong>{t.phoneLabel}:</strong> <a href="tel:+84936430383">(+84) 936 430 383</a></p>
                  <p style={{ margin: 0 }}>
                    <strong>{t.emailLabel}:</strong>{" "}
                    <a href="mailto:nguyenhiep.ec@gmail.com">nguyenhiep.ec@gmail.com</a>
                  </p>
                </div>
              </div>
              <div className="hec-card">
                <div className="hec-card-body">
                  <div>
                    <h3>{t.quoteTitle}</h3>
                    <p style={{ color: "var(--hec-muted)" }}>{t.quoteBody}</p>
                  </div>
                  <a
                    href="mailto:nguyenhiep.ec@gmail.com?subject=HIEP%20E%26C%20-%20Quote%20Request"
                    className="hec-btn-accent"
                    style={{ alignSelf: "flex-start" }}
                  >
                    {t.quoteBtn}
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        <section className="hec-cta-strip">
          <div className="hec-cta-inner">
            <div>
              <h2 style={{ margin: "0 0 4px", color: "#fff" }}>{t.ctaTitle}</h2>
              <p style={{ margin: 0, color: "#dcfce7" }}>
                Mr. Nguyen Duc Hiep • (+84) 936 430 383 • nguyenhiep.ec@gmail.com
              </p>
            </div>
            <button type="button" className="hec-btn-accent" onClick={() => navigate("contact")}>
              {t.ctaBtn}
            </button>
          </div>
        </section>
      </main>

      <footer className="hec-footer">
        <div className="hec-footer-grid">
          <div>
            <h4>HIEP E&amp;C Construction Joint Stock Company</h4>
            <p style={{ margin: 0 }}>{t.slogan}</p>
          </div>
          <div>
            <h4>{t.footerIntro}</h4>
            <ul>
              <li><button type="button" onClick={() => navigate("about", { anchor: "overview" })}>{t.about}</button></li>
              <li><button type="button" onClick={() => navigate("capacity")}>{t.capacity}</button></li>
              <li><button type="button" onClick={() => navigate("projects")}>{t.projects}</button></li>
            </ul>
          </div>
          <div>
            <h4>{t.services}</h4>
            <ul>
              {SERVICES.map((srv) => (
                <li key={srv.id}>
                  <button type="button" onClick={() => navigate("services", { serviceId: srv.id })}>
                    {srv.i18n[lang].title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>{t.footerAddress}</h4>
            <ul>
              <li>{t.addressPending}</li>
              <li>{t.phoneLabel}: (+84) 936 430 383</li>
              <li>{t.emailLabel}: nguyenhiep.ec@gmail.com</li>
            </ul>
          </div>
        </div>
        <div className="hec-copy">© 2026 Hiep E&amp;C Construction Joint Stock Company.</div>
      </footer>
    </div>
  );
}
