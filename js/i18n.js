/**
 * Full-site VI <-> EN i18n dictionary & controller for index.html and cv.html.
 * Persists selected language in localStorage ("pnn_portfolio_lang_v1").
 */
(function () {
    const STORAGE_KEY = "pnn_portfolio_lang_v1";

    const translations = {
        vi: {
            "meta.title": "Phạm Ngọc Nhân — Portfolio",
            "meta.cvTitle": "CV — Phạm Ngọc Nhân (A4 Printable)",

            // Navigation
            "nav.home": "Home",
            "nav.portfolio": "Portfolio",
            "nav.projects": "Projects",
            "nav.about": "About",
            "nav.life": "Life",
            "nav.skills": "Skills",
            "nav.portal": "Portal",
            "nav.resume": "Resume",
            "nav.blog": "Blog",
            "nav.contact": "CONTACT",
            "nav.contactShort": "Contact",
            "nav.cv": "CV",

            // Hero
            "hero.subtext": "Ứng dụng web hiện đại, đồ họa 3D tương tác &amp; giải pháp phần mềm tối ưu được xây dựng bởi <strong>Phạm Ngọc Nhân</strong> — khơi nguồn sáng tạo, tối ưu thuật toán và bứt phá hiệu năng.",
            "hero.ctaWork": "XEM DỰ ÁN (VIEW WORK)",
            "hero.ctaStory": "CÂU CHUYỆN CỦA TÔI",
            "hero.captionRole": "Software Engineering @ LHU • CSE @ VGU",

            // Tech Strip
            "strip.title": "POWERED BY TECH STACK",

            // Section 03: Portfolio
            "sec1.tag": "03 / Selected Works",
            "sec1.title": "Dự án tiêu biểu (Portfolio Case Studies)",
            "p1.title": "ÉTHÉRÉ Atelier — 3D Digital Museum",
            "p1.b1": "<strong>• Vấn đề:</strong> Tái hiện trải nghiệm tham quan bảo tàng nghệ thuật xúc giác (từ phù điêu đá Assyria, sơn dầu Van Gogh đến thảm dệt) trực tiếp trên trình duyệt với ánh sáng chân thực.",
            "p1.b2": "<strong>• Quy trình &amp; Giải pháp:</strong> Xây dựng engine triển lãm 3D bằng <strong>Three.js (26-Ribbon Unwoven Loom)</strong>, hiệu ứng chiếu sáng xiên <strong>3D Raking Light</strong>, kết hợp GSAP ScrollTrigger/Flip &amp; Lenis.",
            "p1.b3": "<strong>• Kết quả:</strong> 4 không gian triển lãm gồm 50 kiệt tác, hỗ trợ chuyển đổi Sáng/Tối, đa ngôn ngữ (VI/FR/EN) và chạy mượt bằng Native ES Modules.",
            "p2.title": "Aetheria AI | Tech Launchpad",
            "p2.b1": "<strong>• Vấn đề:</strong> Xây dựng landing page giới thiệu nền tảng AI tác tử tự hành với trải nghiệm tương tác trực quan, tốc độ cao và chuẩn nhận diện công nghệ hiện đại.",
            "p2.b2": "<strong>• Quy trình &amp; Giải pháp:</strong> Thiết kế bố cục bằng CSS Grid &amp; Flexbox, Dark Mode hiệu ứng Neon đổi màu liên tục, tính năng kéo thả lắp ráp stack AI và hiệu ứng cuộn AOS.",
            "p2.b3": "<strong>• Kết quả:</strong> Giao diện tương thích đa thiết bị với bảng so sánh 3 gói dịch vụ, biểu tượng SVG đồng nhất và hiệu năng mượt mà.",
            "p3.title": "MedCare CRM — Healthcare SaaS",
            "p3.b1": "<strong>• Vấn đề:</strong> Quản lý hồ sơ bệnh nhân, lịch tái khám, kho dược và hóa đơn tại phòng khám đa chuyên khoa thường rời rạc trên giấy tờ hoặc bảng tính.",
            "p3.b2": "<strong>• Quy trình &amp; Giải pháp:</strong> Xây dựng ứng dụng CRM 3 phân vùng (Landing Page, Auth 3 vai trò, Dashboard 8 phân hệ) bằng HTML5 Validation, CSS3 Transition thuần, LocalStorage và thuật toán phân hạng Đồng – Bạc – Vàng.",
            "p3.b3": "<strong>• Kết quả:</strong> Chạy trực tiếp trên trình duyệt với 50 hồ sơ bệnh nhân mẫu, biểu đồ Chart.js doanh thu/CLV, xuất CSV và in phiếu thu.",
            "proj.liveDemo": "Trải nghiệm Live Demo <i class=\"fas fa-external-link-alt\"></i>",
            "proj.github": "Xem trên GitHub <i class=\"fas fa-arrow-right\"></i>",

            // Section 01: About, Timeline & PRESTO
            "sec2.tag": "01 / My Story &amp; Background",
            "sec2.title": "Giới thiệu, Học vấn &amp; Kinh nghiệm",
            "about.storyTitle": "About Me — Quan niệm Kỹ thuật Phần mềm",
            "about.storyBody": "Xin chào! Mình là <strong>Phạm Ngọc Nhân</strong>. Mình theo đuổi con đường Kỹ thuật Phần mềm với quan niệm: mỗi dòng code không chỉ để máy tính chạy được, mà còn phải giải quyết trọn vẹn bài toán thực tế của người dùng với giao diện trực quan, mượt mà và giàu cảm xúc nhất.",
            "edu.headTitle": "Education Timeline",
            "edu.headSub": "Nền tảng học thuật &amp; chứng chỉ",
            "edu.1.badge": "Hiện tại",
            "edu.1.date": "10/08/2026 – Hiện tại",
            "edu.1.title": "Đại học Lạc Hồng (LHU)",
            "edu.1.sub": "Công nghệ Thông tin / Kỹ thuật Phần mềm • Biên Hòa, Đồng Nai",
            "edu.1.desc": "Sinh viên ngành Công nghệ Thông tin / Kỹ thuật Phần mềm — tập trung phát triển sản phẩm Web thực chiến &amp; kiến trúc phần mềm.",
            "edu.1.chip1": "Kỹ thuật Phần mềm",
            "edu.1.chip2": "Web Thực chiến",
            "edu.1.chip3": "Kiến trúc PM",
            "edu.2.badge": "VGU • CSE",
            "edu.2.date": "Từ 13/10/2024",
            "edu.2.title": "Đại học Việt Đức (VGU)",
            "edu.2.sub": "Ngành Khoa học máy tính (CSE) • Bình Dương",
            "edu.2.desc": "Từng theo học ngành <strong>CSE</strong> (Khoa học máy tính) — rèn luyện tư duy nền tảng, đọc hiểu giáo trình chuẩn quốc tế.",
            "edu.2.chip2": "Thuật toán nền tảng",
            "edu.2.chip3": "Giáo trình Quốc tế",
            "edu.3.badge": "Chứng chỉ",
            "edu.3.title": "IELTS 5.5 (B2) &amp; Đào tạo chuyên môn",
            "edu.3.sub": "IELTS Academic • Cisco Networking • T-SQL • CTDL & GT",
            "edu.3.desc": "<strong>IELTS Academic 5.5 (CEFR B2)</strong>, Mạng máy tính Cisco Networking Academy, Cấu trúc dữ liệu &amp; Giải thuật, Lập trình CSDL SQL Server.",
            "edu.ieltsBtn": "<i class=\"fas fa-certificate\"></i> Xem chứng chỉ IELTS (B2)",
            "edu.ieltsModalTitle": "Chứng chỉ IELTS Academic — Phạm Ngọc Nhân (Đã ẩn thông tin bảo mật)",
            "exp.headTitle": "Experience Timeline",
            "exp.headSub": "Dự án, quy trình nhóm &amp; sự kiện",
            "exp.1.badge": "Live Products",
            "exp.1.date": "3 Sản phẩm Live",
            "exp.1.title": "Frontend &amp; Interactive Web Dev",
            "exp.1.sub": "Thiết kế & Triển khai trên GitHub Pages",
            "exp.1.desc": "Xây dựng &amp; triển khai live 3 sản phẩm trên GitHub Pages (<em>ÉTHÉRÉ Atelier 3D</em>, <em>Aetheria AI</em>, <em>MedCare CRM</em>) bằng Three.js, CSS Architecture &amp; JS ES6+.",
            "exp.1.cta": "<i class=\"fas fa-arrow-down\"></i> Xem 3 dự án live",
            "exp.2.badge": "Git Workflow",
            "exp.2.date": "Team Collaboration",
            "exp.2.title": "Quản lý Dự án Nhóm Web Design",
            "exp.2.sub": "Điều phối mã nguồn & Kiểm soát phiên bản",
            "exp.2.desc": "Thiết lập quy trình làm việc nhóm trên GitHub, phân nhánh (branch), duyệt Pull Request và hợp nhất code chuẩn chỉnh.",
            "exp.3.badge": "Campus Club",
            "exp.3.date": "VGU • Từ 10/2024",
            "exp.3.title": "PRESTO — VGU PR & Event Team",
            "exp.3.desc": "Trực tiếp tham gia lên ý tưởng sự kiện, tìm nguồn vật tư hậu cần, kết nối nhà tài trợ/đầu tư và thuê MC cho các chương trình lớn tại VGU.",
            "exp.3.chip3": "Tài trợ & Booking MC",
            "exp.3.cta": "<i class=\"fas fa-arrow-down\"></i> Xem PRESTO Spotlight",

            "presto.pill": "Campus Club • VGU PR &amp; Event Team",
            "presto.title": "PRESTO — Nơi biến ý tưởng sự kiện thành hiện thực",
            "presto.sub": "Môi trường năng động tại Đại học Việt Đức (VGU), nơi mọi thành viên cùng nhau brainstorm, tự tay chuẩn bị từng khâu hậu cần và vận hành những sự kiện hàng trăm người tham gia.",
            "presto.p1.title": "<i class=\"fas fa-lightbulb\"></i> Lên ý tưởng &amp; Kịch bản (Ideation &amp; Program)",
            "presto.p1.desc": "Cùng team lên concept chủ đề, xây dựng timeline chi tiết và điều phối nội dung cho các sự kiện quy mô lớn như <em>VGU Running Day 2024</em> và đêm gala <em>ÉCLAT</em>.",
            "presto.p2.title": "<i class=\"fas fa-boxes-stacked\"></i> Tìm vật tư &amp; Hậu cần (Logistics)",
            "presto.p2.desc": "Trực tiếp bắt tay khảo sát, tìm kiếm và chuẩn bị vật tư, thiết bị sân khấu, backdrop và đảm bảo vận hành trơn tru tại hiện trường.",
            "presto.p3.title": "<i class=\"fas fa-handshake\"></i> Kêu gọi đầu tư &amp; Booking MC (External)",
            "presto.p3.desc": "Tham gia kết nối các nhà tài trợ/đối tác đầu tư (Kim Cương, Bạch Kim, Vàng...) đồng thời tìm kiếm, làm việc và thuê MC dẫn dắt chuyên nghiệp cho sự kiện.",
            "presto.cap1": "VGU Running Day 2024",
            "presto.cap2": "ÉCLAT Gala &amp; Sponsors",
            "presto.cap3": "VGU Event Hall",
            "presto.cap4": "4 Ban chuyên môn PRESTO",

            // Section 06: Life Beyond Code
            "sec3.tag": "06 / Life Beyond Code",
            "sec3.title": "Ngoài lề giảng đường — Những chuyến đi &amp; Phiêu lưu",
            "adv.pill": "Mountains • Sea • Forest • Caves",
            "adv.title": "Lên núi, xuống biển, xuyên rừng hay vào hang động — Ở đâu cũng là trải nghiệm",
            "adv.desc": "Bên cạnh những giờ làm việc với bàn phím và dòng code, mình luôn sẵn sàng xách ba lô khám phá thiên nhiên qua cả bốn địa hình: từ <strong>lên núi</strong> đón gió đại ngàn, <strong>xuyên rừng</strong> qua những tán cây hoang sơ, <strong>xuống biển</strong> lặn ngắm san hô và sao biển, cho đến <strong>thám hiểm hang động</strong> kỳ vĩ cùng trang bị bảo hộ và đồng đội. Mỗi hành trình đều rèn cho mình sự bền bỉ, tinh thần thích nghi và nguồn cảm hứng mới mẻ khi quay lại phát triển sản phẩm.",
            "adv.tag1": "<i class=\"fas fa-mountain\" style=\"color:var(--neon-green);\"></i> Lên núi &amp; Xuyên rừng",
            "adv.tag2": "<i class=\"fas fa-water\" style=\"color:var(--bright-yellow);\"></i> Lặn biển",
            "adv.tag3": "<i class=\"fas fa-compass\" style=\"color:var(--neon-green);\"></i> Thám hiểm Hang động",
            "adv.tag4": "<i class=\"fas fa-suitcase-rolling\" style=\"color:var(--bright-yellow);\"></i> Xách ba lô &amp; Khám phá",
            "adv.cap1": "Thám hiểm hang động",
            "adv.cap2": "Xuống biển lặn ngắm",
            "adv.cap3": "Xuyên rừng &amp; Vách núi",
            "adv.cap4": "Hang động cùng đồng đội",
            "adv.cap5": "Lên đường khám phá",
            "adv.cap6": "Lên núi đón nắng",
            "adv.cap7": "Hoàng hôn bên hồ",
            "adv.cap8": "Cuối tuần thư giãn",

            "hob.pill": "Sports • Esports • Good Vibes",
            "hob.title": "Thể thao, Esports &amp; Những cuộc vui cùng hội bạn",
            "hob.desc": "Ngoài giờ học, mình cân bằng cuộc sống bằng những bộ môn rèn luyện phản xạ, tư duy chiến thuật và tinh thần đồng đội: chơi <strong>Liên Minh Huyền Thoại</strong>, <strong>Valorant</strong>, ra sân đá <strong>Futsal VGU</strong> &amp; <strong>LHP League</strong>, chơi <strong>Bida</strong>, nền tảng tập luyện <strong>Taekwondo</strong> từ nhỏ cho đến những kèo <strong>đánh bài giải trí</strong> vui vẻ cùng bạn bè dịp lễ Tết.",
            "hob.tag1": "<i class=\"fas fa-gamepad\" style=\"color:var(--bright-yellow);\"></i> Liên Minh Huyền Thoại",
            "hob.tag2": "<i class=\"fas fa-crosshairs\" style=\"color:var(--neon-green);\"></i> Valorant",
            "hob.tag3": "<i class=\"fas fa-futbol\" style=\"color:var(--bright-yellow);\"></i> Futsal VGU &amp; LHP League",
            "hob.tag4": "<i class=\"fas fa-circle-dot\" style=\"color:var(--neon-green);\"></i> Bida &amp; Taekwondo",
            "hob.cap1": "Liên Minh Huyền Thoại",
            "hob.cap2": "Futsal VGU",
            "hob.cap3": "LHP League",
            "hob.cap4": "Taekwondo",
            "hob.cap5": "Valorant",
            "hob.cap6": "Bida",
            "hob.cap7": "Bida",
            "hob.cap8": "Đánh bài giải trí",

            // Section 02: Skills
            "sec4.tag": "02 / Capabilities",
            "sec4.title": "Kỹ năng &amp; Công cụ (Skills)",
            "sk.hardTitle": "<i class=\"fas fa-code\" style=\"color:var(--neon-green);\"></i> Hard Skills (Chuyên môn)",
            "sk.toolsTitle": "<i class=\"fas fa-wrench\" style=\"color:var(--bright-yellow);\"></i> Công cụ sử dụng (Tools)",
            "sk.softTitle": "<i class=\"fas fa-users\" style=\"color:var(--neon-green);\"></i> Soft Skills (Kỹ năng mềm)",
            "sk.soft1": "Lên ý tưởng &amp; Tổ chức sự kiện (PRESTO)",
            "sk.soft2": "Đàm phán tài trợ &amp; Thuê nhân sự",
            "sk.soft3": "Làm việc nhóm (Git Workflow)",
            "sk.soft4": "Tư duy giải quyết vấn đề",
            "sk.soft5": "Tự nghiên cứu tài liệu tiếng Anh (IELTS B2)",
            "sk.soft6": "Thuyết trình &amp; Bảo vệ đồ án",

            // Section 05: Portal Matrix
            "sec4b.tag": "05 / Portfolio Matrix",
            "sec4b.title": "Tổng hợp điểm nhấn PORTFOLIO",
            "portal.sublead": "Chọn từng ký tự bên dưới để lọc nhanh mảng dự án, kỹ năng hoặc hoạt động thực tế của Phạm Ngọc Nhân.",

            // Section 04: Resume, IELTS, Strengths & Tech Notes
            "sec5.tag": "04 / Credentials &amp; Sharing",
            "sec5.title": "Hồ sơ CV, Chứng chỉ &amp; Góc chia sẻ",
            "res.title": "Hồ sơ năng lực (Resume / CV) — Phạm Ngọc Nhân",
            "res.sub": "Xem chi tiết quá trình học tập tại VGU (CSE) &amp; LHU, hoạt động CLB PRESTO và các dự án mã nguồn mở.",
            "res.cvBtn": "<i class=\"fas fa-file-alt\"></i> XEM CV (A4 / PDF)",
            "res.ghBtn": "<i class=\"fab fa-github\"></i> GITHUB",
            "ielts.title": "<i class=\"fas fa-language\" style=\"color:var(--bright-yellow);\"></i> Chứng chỉ IELTS Academic (CEFR B2)",
            "ielts.desc": "Overall Band Score <strong>5.5</strong> (Listening 6.5) — Đáp ứng tốt khả năng đọc hiểu tài liệu kỹ thuật &amp; giao tiếp học thuật.",
            "ielts.zoom": "<i class=\"fas fa-search-plus\"></i> Phóng to chứng chỉ",
            "ielts.masked": "Đã ẩn thông tin riêng tư",
            "ielts.thumbTitle": "Nhấn để phóng to chứng chỉ IELTS",
            "str.title": "<i class=\"fas fa-bolt\" style=\"color:var(--bright-yellow);\"></i> Điểm nổi bật &amp; Giá trị cốt lõi",
            "str.1": "<strong>Sản phẩm chạy thực tế (Live Deploy):</strong> Cả 3 dự án trên GitHub đều được triển khai live để nhà tuyển dụng trải nghiệm trực tiếp thay vì chỉ đọc mô tả.",
            "str.2": "<strong>Tư duy kỹ thuật &amp; Thẩm mỹ:</strong> Kết hợp nền tảng <strong>CSE (VGU)</strong> + <strong>Kỹ thuật Phần mềm (LHU)</strong> với khả năng thiết kế giao diện 3D WebGL, SaaS Dashboard và hệ thống CSS Architecture bài bản.",
            "str.3": "<strong>Thực chiến làm việc nhóm:</strong> Thành thạo quy trình GitHub team workflow, đọc tài liệu tiếng Anh (<strong>IELTS 5.5 — B2</strong>) và vận hành sự kiện thực tế tại <strong>PRESTO</strong>.",
            "notes.title": "<i class=\"fas fa-pen-nib\" style=\"color:var(--neon-green);\"></i> Bài viết chuyên môn (Tech Notes)",
            "notes.1.title": "01. Phân hạng bệnh nhân &amp; CSS3 Transition thuần trong MedCare CRM",
            "notes.2.title": "02. Kỹ thuật Unwoven 3D &amp; Raking Light bằng Three.js trong ÉTHÉRÉ Atelier",
            "notes.3.title": "03. Tối ưu SVG Sprite &amp; Kéo-thả Stack AI không cần framework trong Tech Launchpad",
            "notes.readMore": "Nhấn để đọc chi tiết <i class=\"fas fa-arrow-right\"></i>",

            // Section 07: Contact & Guestbook
            "sec6.tag": "07 / Get In Touch",
            "sec6.title": "Liên hệ hợp tác (Contact)",
            "ct.infoTitle": "Thông tin kết nối trực tiếp",
            "ct.infoSub": "Nhà tuyển dụng, giảng viên hoặc bạn bè có thể liên hệ trực tiếp với mình qua các kênh dưới đây:",
            "ct.nameRow": "<i class=\"fas fa-user\" style=\"color:var(--bright-yellow); width:24px;\"></i> <strong>Họ và tên:</strong> Phạm Ngọc Nhân",
            "ct.eduRow": "<i class=\"fas fa-university\" style=\"color:var(--bright-yellow); width:24px;\"></i> <strong>Học tập:</strong> Khoa CNTT — Đại học Lạc Hồng (LHU) | Từng học CSE — VGU",
            "ct.ghRow": "<i class=\"fab fa-github\" style=\"color:var(--bright-yellow); width:24px;\"></i> <strong>GitHub:</strong> <a href=\"https://github.com/newbieincodde\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color:var(--neon-green);\">github.com/newbieincodde</a>",
            "ct.locRow": "<i class=\"fas fa-map-marker-alt\" style=\"color:var(--bright-yellow); width:24px;\"></i> <strong>Địa chỉ:</strong> Biên Hòa, Đồng Nai, Việt Nam",
            "ct.phName": "Họ và tên của bạn *",
            "ct.phEmail": "Địa chỉ Email liên hệ *",
            "ct.phMsg": "Nội dung trao đổi hoặc cơ hội hợp tác dự án... *",
            "ct.submitBtn": "GỬI TIN NHẮN NGAY (SEND MESSAGE)",

            "gb.tag": "Interactive Guestbook",
            "gb.title": "Lưu bút ghé thăm (Guestbook Wall)",
            "gb.modeLocal": "<i class=\"fas fa-database\"></i> Lưu cục bộ trên trình duyệt (Static Ready)",
            "gb.modeCloud": "<i class=\"fas fa-cloud\"></i> Đã kết nối Supabase Realtime",
            "gb.phAuthor": "Tên hoặc biệt danh của bạn *",
            "gb.roleVisitor": "Khách ghé thăm",
            "gb.roleRecruiter": "Nhà tuyển dụng",
            "gb.roleDev": "Developer",
            "gb.roleFriend": "Bạn học VGU / LHU",
            "gb.phText": "Để lại đôi dòng nhận xét về portfolio hoặc lời nhắn cho Nhân... *",
            "gb.submitBtn": "<i class=\"fas fa-paper-plane\"></i> ĐĂNG LƯU BÚT",
            "gb.empty": "<i class=\"fas fa-feather-alt\"></i>Chưa có lời nhắn nào được lưu trên trình duyệt này — hãy là người đầu tiên để lại dấu ấn!",
            "gb.deleteTitle": "Xóa lời nhắn này",

            // Footer & Modals
            "footer.copy": "© 2026 Phạm Ngọc Nhân. All Rights Reserved.",
            "footer.top": "Back to Top ↑",
            "modal.imgDefault": "<i class=\"fas fa-image\"></i> Xem ảnh",
            "modal.closeAria": "Đóng",

            // CV Page
            "cv.back": "<i class=\"fas fa-arrow-left\"></i> Quay lại Portfolio",
            "cv.print": "<i class=\"fas fa-print\"></i> In / Lưu CV dạng PDF",
            "cv.roleTag": "Software Engineering Student • Web Developer",
            "cv.tagline": "Sinh viên Kỹ thuật Phần mềm tại Đại học Lạc Hồng (LHU), từng theo học ngành Khoa học máy tính (CSE) tại Đại học Việt Đức (VGU). Đam mê phát triển ứng dụng web tương tác, đồ họa 3D trình duyệt và tối ưu trải nghiệm người dùng.",
            "cv.loc": "<i class=\"fas fa-map-marker-alt\"></i> Biên Hòa, Đồng Nai, Việt Nam",
            "cv.secProjects": "<i class=\"fas fa-laptop-code\"></i> Dự án tiêu biểu",
            "cv.p1.li1": "Xây dựng bảo tàng nghệ thuật số 3D gồm 4 không gian triển lãm với 50 tác phẩm bằng Native ES Modules.",
            "cv.p1.li2": "Triển khai hiệu ứng tách sợi 3D (<em>26-Ribbon Unwoven Loom Engine</em>) và chiếu sáng xiên <em>3D Raking Light</em>, hỗ trợ Light/Dark và đa ngôn ngữ (VI/FR/EN).",
            "cv.p2.li1": "Thiết kế landing page nền tảng AI tác tử tự hành theo phong cách Dark Neon, hỗ trợ kéo-thả lắp ráp stack AI và so sánh 3 gói dịch vụ.",
            "cv.p2.li2": "Tối ưu icon bằng SVG Sprite và bố cục responsive đa thiết bị không phụ thuộc framework nặng.",
            "cv.p3.li1": "Phát triển hệ thống CRM phòng khám gồm 3 phân vùng (Landing Page, Auth 3 vai trò, Dashboard 8 phân hệ) hoạt động với LocalStorage.",
            "cv.p3.li2": "Xây dựng Form HTML5 validation chuẩn, 3 hiệu ứng CSS3 Transition mượt mà cho khảo sát CSAT, thuật toán phân hạng bệnh nhân Đồng – Bạc – Vàng và xuất CSV.",
            "cv.secExp": "<i class=\"fas fa-briefcase\"></i> Kinh nghiệm &amp; Hoạt động ngoại khóa",
            "cv.prestoUni": "Đại học Việt Đức (VGU)",
            "cv.presto1": "<strong>Lên ý tưởng &amp; Kịch bản (Program):</strong> Tham gia brainstorm concept, xây dựng nội dung và điều phối các sự kiện quy mô lớn như <em>VGU Running Day 2024</em>, đêm gala <em>ÉCLAT</em>.",
            "cv.presto2": "<strong>Hậu cần &amp; Vật tư (Logistics):</strong> Khảo sát, tìm kiếm vật tư, chuẩn bị thiết bị sân khấu và hỗ trợ vận hành thực tế tại hiện trường.",
            "cv.presto3": "<strong>Đối ngoại, Tài trợ &amp; Nhân sự (External Relation):</strong> Tham gia kết nối các nhà tài trợ/đầu tư cũng như tìm kiếm, làm việc và thuê MC cho sự kiện.",
            "cv.gitTitle": "Quản lý Dự án Nhóm Web Design",
            "cv.gitLi": "Thiết lập kho lưu trữ GitHub cho nhóm, quản lý nhánh (branch), duyệt Pull Request và hợp nhất mã nguồn sạch.",
            "cv.secEdu": "<i class=\"fas fa-graduation-cap\"></i> Học vấn",
            "cv.eduLhuName": "Đại học Lạc Hồng (LHU)",
            "cv.eduLhuDesc": "Ngành Công nghệ Thông tin / Kỹ thuật Phần mềm (10/08/2026 – Hiện tại)",
            "cv.eduVguName": "Đại học Việt Đức (VGU)",
            "cv.eduVguDesc": "Từng theo học ngành <strong>CSE</strong> (Khoa học máy tính) • Từ 13/10/2024",
            "cv.secSkills": "<i class=\"fas fa-code\"></i> Kỹ năng chuyên môn",
            "cv.skFeLabel": "Frontend &amp; Đồ họa Web",
            "cv.skDbLabel": "Lập trình &amp; CSDL",
            "cv.skDbVal": "Python 3, Cấu trúc dữ liệu &amp; Giải thuật, SQL Server (T-SQL, Views, Triggers), VLAN &amp; Routing",
            "cv.skToolsLabel": "Công cụ",
            "cv.secCert": "<i class=\"fas fa-award\"></i> Chứng chỉ",
            "cv.certIelts": "<strong>IELTS Academic 5.5 (CEFR B2)</strong> — Listening 6.5 (08/2026)",
            "cv.certCisco": "<strong>Cisco Networking Academy</strong> — Mạng máy tính cơ bản",
            "cv.secSoft": "<i class=\"fas fa-users\"></i> Kỹ năng mềm",
            "cv.soft1": "Lên ý tưởng &amp; Tổ chức sự kiện",
            "cv.soft2": "Tìm kiếm vật tư &amp; Đàm phán đối tác/MC",
            "cv.soft3": "Làm việc nhóm qua Git Workflow",
            "cv.soft4": "Đọc hiểu tài liệu kỹ thuật tiếng Anh",
        },
        en: {
            "meta.title": "Phạm Ngọc Nhân — Portfolio",
            "meta.cvTitle": "CV — Phạm Ngọc Nhân (A4 Printable)",

            // Navigation
            "nav.home": "Home",
            "nav.portfolio": "Portfolio",
            "nav.projects": "Projects",
            "nav.about": "About",
            "nav.life": "Life",
            "nav.skills": "Skills",
            "nav.portal": "Portal",
            "nav.resume": "Resume",
            "nav.blog": "Blog",
            "nav.contact": "CONTACT",
            "nav.contactShort": "Contact",
            "nav.cv": "CV",

            // Hero
            "hero.subtext": "Modern web applications, interactive 3D graphics &amp; performance-focused software crafted by <strong>Phạm Ngọc Nhân</strong> — blending creative vision, clean algorithms, and smooth execution.",
            "hero.ctaWork": "VIEW PROJECTS",
            "hero.ctaStory": "MY STORY",
            "hero.captionRole": "Software Engineering @ LHU • CSE @ VGU",

            // Tech Strip
            "strip.title": "POWERED BY TECH STACK",

            // Section 03: Portfolio
            "sec1.tag": "03 / Selected Works",
            "sec1.title": "Featured Projects (Portfolio Case Studies)",
            "p1.title": "ÉTHÉRÉ Atelier — 3D Digital Museum",
            "p1.b1": "<strong>• Challenge:</strong> Recreate a tactile art museum experience (from Assyrian stone reliefs and Van Gogh impasto paintings to woven tapestries) directly in the browser with realistic lighting.",
            "p1.b2": "<strong>• Process &amp; Solution:</strong> Engineered a 3D exhibition engine using <strong>Three.js (26-Ribbon Unwoven Loom)</strong> and <strong>3D Raking Light</strong>, combined with GSAP ScrollTrigger/Flip &amp; Lenis.",
            "p1.b3": "<strong>• Outcome:</strong> 4 exhibition galleries with 50 masterpieces, Light/Dark switching, multilingual UI (VI/FR/EN), powered cleanly by Native ES Modules.",
            "p2.title": "Aetheria AI | Tech Launchpad",
            "p2.b1": "<strong>• Challenge:</strong> Build a high-speed, interactive product launchpad for an autonomous AI agent platform with clear modern visual hierarchy.",
            "p2.b2": "<strong>• Process &amp; Solution:</strong> Architected responsive layouts with CSS Grid &amp; Flexbox, continuous Neon Dark Mode accents, interactive drag-and-drop AI stack builder, and AOS scroll reveals.",
            "p2.b3": "<strong>• Outcome:</strong> Cross-device responsive landing page featuring a 3-tier plan comparison, unified SVG icon sprite, and smooth performance.",
            "p3.title": "MedCare CRM — Healthcare SaaS",
            "p3.b1": "<strong>• Challenge:</strong> Clinic workflows around patient records, follow-up appointments, pharmacy stock, and billing often stay fragmented on paper or spreadsheets.",
            "p3.b2": "<strong>• Process &amp; Solution:</strong> Built a 3-zone Healthcare CRM (Landing Page, 3-role Auth, 8-module Dashboard) using native HTML5 Validation, pure CSS3 Transitions, LocalStorage, and Bronze–Silver–Gold tier logic.",
            "p3.b3": "<strong>• Outcome:</strong> Runs standalone in-browser with 50 sample patient profiles, Chart.js revenue/CLV analytics, CSV export, and printable receipts.",
            "proj.liveDemo": "Open Live Demo <i class=\"fas fa-external-link-alt\"></i>",
            "proj.github": "View on GitHub <i class=\"fas fa-arrow-right\"></i>",

            // Section 01: About, Timeline & PRESTO
            "sec2.tag": "01 / My Story &amp; Background",
            "sec2.title": "About Me, Education &amp; Experience",
            "about.storyTitle": "About Me — Software Engineering Philosophy",
            "about.storyBody": "Hi there! I'm <strong>Phạm Ngọc Nhân</strong>. I approach Software Engineering with one clear principle: every line of code should not just run cleanly for the machine, but also solve real user needs through an intuitive, fluid, and memorable interface.",
            "edu.headTitle": "Education Timeline",
            "edu.headSub": "Academic background &amp; certifications",
            "edu.1.badge": "Current",
            "edu.1.date": "Aug 10, 2026 – Present",
            "edu.1.title": "Lac Hong University (LHU)",
            "edu.1.sub": "IT / Software Engineering • Bien Hoa, Dong Nai",
            "edu.1.desc": "IT / Software Engineering undergraduate focused on real-world Web development and practical software architecture.",
            "edu.1.chip1": "Software Engineering",
            "edu.1.chip2": "Full-stack Web",
            "edu.1.chip3": "Software Architecture",
            "edu.2.badge": "VGU • CSE",
            "edu.2.date": "From Oct 13, 2024",
            "edu.2.title": "Vietnamese-German University (VGU)",
            "edu.2.sub": "Computer Science (CSE) • Binh Duong",
            "edu.2.desc": "Studied <strong>CSE</strong> (Computer Science) — building strong algorithmic foundations and working fluently with international textbooks.",
            "edu.2.chip2": "Core Algorithms",
            "edu.2.chip3": "Int'l Curriculum",
            "edu.3.badge": "Certifications",
            "edu.3.title": "IELTS 5.5 (B2) &amp; Technical Training",
            "edu.3.sub": "IELTS Academic • Cisco Networking • T-SQL • DSA",
            "edu.3.desc": "<strong>IELTS Academic 5.5 (CEFR B2)</strong>, Cisco Networking Academy, Data Structures &amp; Algorithms, and SQL Server Database Programming.",
            "edu.ieltsBtn": "<i class=\"fas fa-certificate\"></i> View IELTS Certificate (B2)",
            "edu.ieltsModalTitle": "IELTS Academic Certificate — Phạm Ngọc Nhân (Sensitive details masked)",
            "exp.headTitle": "Experience Timeline",
            "exp.headSub": "Live projects, team workflow &amp; campus events",
            "exp.1.badge": "Live Products",
            "exp.1.date": "3 Live Demos",
            "exp.1.title": "Frontend &amp; Interactive Web Dev",
            "exp.1.sub": "Designed & Deployed on GitHub Pages",
            "exp.1.desc": "Designed and deployed 3 live products on GitHub Pages (<em>ÉTHÉRÉ Atelier 3D</em>, <em>Aetheria AI</em>, <em>MedCare CRM</em>) using Three.js, structured CSS &amp; JS ES6+.",
            "exp.1.cta": "<i class=\"fas fa-arrow-down\"></i> View 3 Live Projects",
            "exp.2.badge": "Git Workflow",
            "exp.2.date": "Team Collaboration",
            "exp.2.title": "Web Design Team Lead",
            "exp.2.sub": "Source Control & Code Integration",
            "exp.2.desc": "Set up team GitHub repository workflows, branching strategy, Pull Request reviews, and clean code merges.",
            "exp.3.badge": "Campus Club",
            "exp.3.date": "VGU • From 10/2024",
            "exp.3.title": "PRESTO — VGU PR & Event Team",
            "exp.3.desc": "Contributed directly to event ideation, logistics sourcing, sponsor outreach, and professional MC booking for major programs at VGU.",
            "exp.3.chip3": "Sponsorship & MCs",
            "exp.3.cta": "<i class=\"fas fa-arrow-down\"></i> View PRESTO Spotlight",

            "presto.pill": "Campus Club • VGU PR &amp; Event Team",
            "presto.title": "PRESTO — Turning Event Concepts into Reality",
            "presto.sub": "An energetic student team at Vietnamese-German University (VGU) where members brainstorm concepts together, prepare hands-on logistics, and run events for hundreds of attendees.",
            "presto.p1.title": "<i class=\"fas fa-lightbulb\"></i> Ideation &amp; Program Scripting",
            "presto.p1.desc": "Collaborated on event concepts, detailed stage timelines, and program flow for flagship events such as <em>VGU Running Day 2024</em> and the <em>ÉCLAT</em> gala.",
            "presto.p2.title": "<i class=\"fas fa-boxes-stacked\"></i> Logistics &amp; On-Site Supplies",
            "presto.p2.desc": "Handled venue scouting, equipment sourcing, stage props, backdrops, and smooth on-site operations during event day.",
            "presto.p3.title": "<i class=\"fas fa-handshake\"></i> Sponsorship &amp; MC Booking (External)",
            "presto.p3.desc": "Supported outreach to Diamond, Platinum, and Gold sponsors while coordinating recruitment and hiring of professional event MCs.",
            "presto.cap1": "VGU Running Day 2024",
            "presto.cap2": "ÉCLAT Gala &amp; Sponsors",
            "presto.cap3": "VGU Event Hall",
            "presto.cap4": "PRESTO 4 Core Teams",

            // Section 06: Life Beyond Code
            "sec3.tag": "06 / Life Beyond Code",
            "sec3.title": "Beyond the Classroom — Journeys &amp; Adventures",
            "adv.pill": "Mountains • Sea • Forest • Caves",
            "adv.title": "From mountain peaks and oceans to deep forests and caves",
            "adv.desc": "Outside hours at the keyboard, I'm always ready to pack a backpack and explore all four terrains: hiking <strong>mountains</strong> into cool highlands, trekking through wild <strong>forests</strong>, snorkeling in the <strong>sea</strong> alongside coral and starfish, and caving underground with full safety gear and teammates. Every journey builds endurance, adaptability, and fresh perspective for engineering.",
            "adv.tag1": "<i class=\"fas fa-mountain\" style=\"color:var(--neon-green);\"></i> Mountains &amp; Forest Trekking",
            "adv.tag2": "<i class=\"fas fa-water\" style=\"color:var(--bright-yellow);\"></i> Snorkeling &amp; Sea",
            "adv.tag3": "<i class=\"fas fa-compass\" style=\"color:var(--neon-green);\"></i> Cave Exploration",
            "adv.tag4": "<i class=\"fas fa-suitcase-rolling\" style=\"color:var(--bright-yellow);\"></i> Travel &amp; Discovery",
            "adv.cap1": "Cave exploration",
            "adv.cap2": "Ocean snorkeling",
            "adv.cap3": "Forest &amp; cliffs",
            "adv.cap4": "Cave trek with teammates",
            "adv.cap5": "Ready for the trip",
            "adv.cap6": "Mountain sunrise trek",
            "adv.cap7": "Lakeside sunset",
            "adv.cap8": "Weekend getaway",

            "hob.pill": "Sports • Esports • Good Vibes",
            "hob.title": "Sports, Esports &amp; Good Times with Friends",
            "hob.desc": "Off the clock, I recharge with activities that sharpen reflexes, strategy, and teamwork: playing <strong>League of Legends</strong> and <strong>Valorant</strong>, competing on the pitch in <strong>Futsal VGU</strong> &amp; <strong>LHP League</strong>, cue sports (<strong>Billiards</strong>), childhood martial arts training in <strong>Taekwondo</strong>, and festive <strong>casual card games</strong> with friends.",
            "hob.tag1": "<i class=\"fas fa-gamepad\" style=\"color:var(--bright-yellow);\"></i> League of Legends",
            "hob.tag2": "<i class=\"fas fa-crosshairs\" style=\"color:var(--neon-green);\"></i> Valorant",
            "hob.tag3": "<i class=\"fas fa-futbol\" style=\"color:var(--bright-yellow);\"></i> Futsal VGU &amp; LHP League",
            "hob.tag4": "<i class=\"fas fa-circle-dot\" style=\"color:var(--neon-green);\"></i> Billiards &amp; Taekwondo",
            "hob.cap1": "League of Legends",
            "hob.cap2": "Futsal VGU",
            "hob.cap3": "LHP League",
            "hob.cap4": "Taekwondo",
            "hob.cap5": "Valorant",
            "hob.cap6": "Billiards",
            "hob.cap7": "Billiards",
            "hob.cap8": "Casual Card Games",

            // Section 02: Skills
            "sec4.tag": "02 / Capabilities",
            "sec4.title": "Technical Skills &amp; Toolbox",
            "sk.hardTitle": "<i class=\"fas fa-code\" style=\"color:var(--neon-green);\"></i> Hard Skills (Engineering)",
            "sk.toolsTitle": "<i class=\"fas fa-wrench\" style=\"color:var(--bright-yellow);\"></i> Developer Tools",
            "sk.softTitle": "<i class=\"fas fa-users\" style=\"color:var(--neon-green);\"></i> Soft Skills",
            "sk.soft1": "Event Ideation &amp; Organization (PRESTO)",
            "sk.soft2": "Sponsor Negotiation &amp; Staffing",
            "sk.soft3": "Team Collaboration (Git Workflow)",
            "sk.soft4": "Structured Problem Solving",
            "sk.soft5": "English Technical Documentation (IELTS B2)",
            "sk.soft6": "Presentations &amp; Project Defense",

            // Section 05: Portal Matrix
            "sec4b.tag": "05 / Portfolio Matrix",
            "sec4b.title": "Interactive PORTFOLIO Matrix",
            "portal.sublead": "Pick any letter below to explore a specific highlight across my projects, skills, credentials, and activities.",

            // Section 04: Resume, IELTS, Strengths & Tech Notes
            "sec5.tag": "04 / Credentials &amp; Sharing",
            "sec5.title": "Resume, Certifications &amp; Tech Notes",
            "res.title": "Curriculum Vitae (Resume / CV) — Phạm Ngọc Nhân",
            "res.sub": "Review full details of my studies at VGU (CSE) &amp; LHU, PRESTO event leadership, and open-source projects.",
            "res.cvBtn": "<i class=\"fas fa-file-alt\"></i> VIEW CV (A4 / PDF)",
            "res.ghBtn": "<i class=\"fab fa-github\"></i> GITHUB",
            "ielts.title": "<i class=\"fas fa-language\" style=\"color:var(--bright-yellow);\"></i> IELTS Academic Certificate (CEFR B2)",
            "ielts.desc": "Overall Band Score <strong>5.5</strong> (Listening 6.5) — Strong reading comprehension for English engineering docs and academic collaboration.",
            "ielts.zoom": "<i class=\"fas fa-search-plus\"></i> Zoom Certificate",
            "ielts.masked": "Private IDs masked",
            "ielts.thumbTitle": "Click to inspect IELTS certificate",
            "str.title": "<i class=\"fas fa-bolt\" style=\"color:var(--bright-yellow);\"></i> Key Strengths &amp; Core Values",
            "str.1": "<strong>Production-Ready Live Demos:</strong> All 3 GitHub projects are deployed live so recruiters can test real interactions instead of reading static summaries.",
            "str.2": "<strong>Engineering Meets Craft:</strong> Combining <strong>CSE (VGU)</strong> + <strong>Software Engineering (LHU)</strong> foundations with 3D WebGL UI, SaaS Dashboards, and disciplined CSS architecture.",
            "str.3": "<strong>Team Execution:</strong> Experienced in GitHub PR workflows, reading English specs (<strong>IELTS 5.5 — B2</strong>), and real event coordination with <strong>PRESTO</strong>.",
            "notes.title": "<i class=\"fas fa-pen-nib\" style=\"color:var(--neon-green);\"></i> Technical Write-ups (Tech Notes)",
            "notes.1.title": "01. Patient Tiering &amp; Pure CSS3 Transitions in MedCare CRM",
            "notes.2.title": "02. Unwoven 3D &amp; Raking Light Techniques with Three.js in ÉTHÉRÉ Atelier",
            "notes.3.title": "03. SVG Sprite Optimization &amp; Framework-free Stack Builder in Tech Launchpad",
            "notes.readMore": "Read article <i class=\"fas fa-arrow-right\"></i>",

            // Section 07: Contact & Guestbook
            "sec6.tag": "07 / Get In Touch",
            "sec6.title": "Contact & Collaboration",
            "ct.infoTitle": "Direct Contact Details",
            "ct.infoSub": "Recruiters, lecturers, or peers can reach out directly via the channels below:",
            "ct.nameRow": "<i class=\"fas fa-user\" style=\"color:var(--bright-yellow); width:24px;\"></i> <strong>Full Name:</strong> Phạm Ngọc Nhân",
            "ct.eduRow": "<i class=\"fas fa-university\" style=\"color:var(--bright-yellow); width:24px;\"></i> <strong>Education:</strong> Faculty of IT — Lac Hong University (LHU) | Studied CSE — VGU",
            "ct.ghRow": "<i class=\"fab fa-github\" style=\"color:var(--bright-yellow); width:24px;\"></i> <strong>GitHub:</strong> <a href=\"https://github.com/newbieincodde\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color:var(--neon-green);\">github.com/newbieincodde</a>",
            "ct.locRow": "<i class=\"fas fa-map-marker-alt\" style=\"color:var(--bright-yellow); width:24px;\"></i> <strong>Location:</strong> Bien Hoa, Dong Nai, Vietnam",
            "ct.phName": "Your full name *",
            "ct.phEmail": "Your email address *",
            "ct.phMsg": "Message or project collaboration inquiry... *",
            "ct.submitBtn": "SEND MESSAGE NOW",

            "gb.tag": "Interactive Guestbook",
            "gb.title": "Visitor Guestbook (Guestbook Wall)",
            "gb.modeLocal": "<i class=\"fas fa-database\"></i> Saved locally in browser (Static Ready)",
            "gb.modeCloud": "<i class=\"fas fa-cloud\"></i> Connected to Supabase Realtime",
            "gb.phAuthor": "Your name or handle *",
            "gb.roleVisitor": "Visitor",
            "gb.roleRecruiter": "Recruiter",
            "gb.roleDev": "Developer",
            "gb.roleFriend": "VGU / LHU Peer",
            "gb.phText": "Leave a quick note or feedback about this portfolio... *",
            "gb.submitBtn": "<i class=\"fas fa-paper-plane\"></i> POST NOTE",
            "gb.empty": "<i class=\"fas fa-feather-alt\"></i>No guestbook notes saved in this browser yet — be the first to leave one!",
            "gb.deleteTitle": "Delete this note",

            // Footer & Modals
            "footer.copy": "© 2026 Phạm Ngọc Nhân. All Rights Reserved.",
            "footer.top": "Back to Top ↑",
            "modal.imgDefault": "<i class=\"fas fa-image\"></i> Image Preview",
            "modal.closeAria": "Close",

            // CV Page
            "cv.back": "<i class=\"fas fa-arrow-left\"></i> Back to Portfolio",
            "cv.print": "<i class=\"fas fa-print\"></i> Print / Save as PDF",
            "cv.roleTag": "Software Engineering Student • Web Developer",
            "cv.tagline": "Software Engineering student at Lac Hong University (LHU), with prior studies in Computer Science (CSE) at Vietnamese-German University (VGU). Passionate about interactive web apps, browser 3D graphics, and user-centric UI engineering.",
            "cv.loc": "<i class=\"fas fa-map-marker-alt\"></i> Bien Hoa, Dong Nai, Vietnam",
            "cv.secProjects": "<i class=\"fas fa-laptop-code\"></i> Featured Projects",
            "cv.p1.li1": "Built a 3D digital art museum spanning 4 gallery rooms and 50 artworks using Native ES Modules.",
            "cv.p1.li2": "Implemented the <em>26-Ribbon Unwoven Loom Engine</em> and dynamic <em>3D Raking Light</em>, with Light/Dark toggle and VI/FR/EN localization.",
            "cv.p2.li1": "Designed a Dark Neon autonomous AI launchpad landing page featuring interactive drag-and-drop AI stack assembly and 3-tier comparison.",
            "cv.p2.li2": "Optimized crisp vector icons via a single SVG Sprite and clean multi-device responsive grids without heavy frameworks.",
            "cv.p3.li1": "Developed a standalone clinic CRM across 3 zones (Landing Page, 3-role Auth, 8-module Dashboard) backed by LocalStorage.",
            "cv.p3.li2": "Implemented HTML5 form validation, 3 pure CSS3 Transitions for CSAT surveys, Bronze–Silver–Gold patient tiering, and CSV export.",
            "cv.secExp": "<i class=\"fas fa-briefcase\"></i> Experience &amp; Campus Activities",
            "cv.prestoUni": "Vietnamese-German University (VGU)",
            "cv.presto1": "<strong>Program &amp; Ideation:</strong> Brainstormed themes, scripted timelines, and coordinated large campus events such as <em>VGU Running Day 2024</em> and <em>ÉCLAT</em> Gala.",
            "cv.presto2": "<strong>Logistics &amp; Supplies:</strong> Conducted venue checks, sourced props/equipment, set up stage fixtures, and supported live event operations.",
            "cv.presto3": "<strong>External Relations &amp; MC Booking:</strong> Engaged external sponsors/investors and coordinated recruitment and booking of event MCs.",
            "cv.gitTitle": "Web Design Team Lead",
            "cv.gitLi": "Set up shared GitHub repositories, managed feature branches, reviewed Pull Requests, and ensured clean merges.",
            "cv.secEdu": "<i class=\"fas fa-graduation-cap\"></i> Education",
            "cv.eduLhuName": "Lac Hong University (LHU)",
            "cv.eduLhuDesc": "IT / Software Engineering (Aug 10, 2026 – Present)",
            "cv.eduVguName": "Vietnamese-German University (VGU)",
            "cv.eduVguDesc": "Studied <strong>CSE</strong> (Computer Science) • From Oct 13, 2024",
            "cv.secSkills": "<i class=\"fas fa-code\"></i> Technical Skills",
            "cv.skFeLabel": "Frontend &amp; Web Graphics",
            "cv.skDbLabel": "Programming &amp; Databases",
            "cv.skDbVal": "Python 3, Data Structures &amp; Algorithms, SQL Server (T-SQL, Views, Triggers), VLAN &amp; Routing",
            "cv.skToolsLabel": "Tools",
            "cv.secCert": "<i class=\"fas fa-award\"></i> Certifications",
            "cv.certIelts": "<strong>IELTS Academic 5.5 (CEFR B2)</strong> — Listening 6.5 (08/2026)",
            "cv.certCisco": "<strong>Cisco Networking Academy</strong> — Networking Fundamentals",
            "cv.secSoft": "<i class=\"fas fa-users\"></i> Soft Skills",
            "cv.soft1": "Event Ideation &amp; Coordination",
            "cv.soft2": "Logistics Sourcing &amp; Sponsor/MC Outreach",
            "cv.soft3": "Team Git Workflow Collaboration",
            "cv.soft4": "English Technical Documentation Fluency",
        },
    };

    function getSavedLang() {
        try {
            const val = localStorage.getItem(STORAGE_KEY);
            return val === "en" ? "en" : "vi";
        } catch {
            return "vi";
        }
    }

    function saveLang(lang) {
        try {
            localStorage.setItem(STORAGE_KEY, lang);
        } catch {
            // Ignore private mode / storage errors
        }
    }

    function updateSwitchButtons(lang) {
        document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
            btn.setAttribute("data-current-lang", lang);
            btn.setAttribute("aria-pressed", lang === "en" ? "true" : "false");
            const viSpan = btn.querySelector("[data-lang-opt='vi']");
            const enSpan = btn.querySelector("[data-lang-opt='en']");
            if (viSpan) viSpan.classList.toggle("is-selected", lang === "vi");
            if (enSpan) enSpan.classList.toggle("is-selected", lang === "en");
        });
    }

    function applyTranslations(lang) {
        const dict = translations[lang] || translations.vi;
        document.documentElement.lang = lang;

        const isCvPage = Boolean(document.querySelector(".cv-sheet"));
        document.title = isCvPage ? dict["meta.cvTitle"] : dict["meta.title"];

        document.querySelectorAll("[data-i18n]").forEach((el) => {
            const key = el.dataset.i18n;
            if (key && dict[key] !== undefined) {
                el.textContent = dict[key];
            }
        });

        document.querySelectorAll("[data-i18n-html]").forEach((el) => {
            const key = el.dataset.i18nHtml;
            if (key && dict[key] !== undefined) {
                el.innerHTML = dict[key];
            }
        });

        document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
            const key = el.dataset.i18nPlaceholder;
            if (key && dict[key] !== undefined) {
                el.setAttribute("placeholder", dict[key]);
            }
        });

        document.querySelectorAll("[data-i18n-title]").forEach((el) => {
            const key = el.dataset.i18nTitle;
            if (key && dict[key] !== undefined) {
                el.setAttribute("title", dict[key]);
            }
        });

        document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
            const key = el.dataset.i18nAria;
            if (key && dict[key] !== undefined) {
                el.setAttribute("aria-label", dict[key]);
            }
        });

        document.querySelectorAll("[data-i18n-modal-title]").forEach((el) => {
            const key = el.dataset.i18nModalTitle;
            if (key && dict[key] !== undefined) {
                el.setAttribute("data-modal-title", dict[key]);
            }
        });

        updateSwitchButtons(lang);
    }

    let currentLang = getSavedLang();

    function setLang(nextLang) {
        currentLang = nextLang === "en" ? "en" : "vi";
        saveLang(currentLang);
        applyTranslations(currentLang);
        window.dispatchEvent(new CustomEvent("portfolio:langchange", { detail: { lang: currentLang } }));
    }

    window.PORTFOLIO_I18N = {
        getLang: () => currentLang,
        setLang,
        t: (key) => {
            const dict = translations[currentLang] || translations.vi;
            return dict[key] !== undefined ? dict[key] : key;
        },
        init: () => {
            document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
                btn.addEventListener("click", () => {
                    setLang(currentLang === "vi" ? "en" : "vi");
                });
            });
            applyTranslations(currentLang);
        },
    };

    document.addEventListener("DOMContentLoaded", () => {
        window.PORTFOLIO_I18N.init();
    });
})();
