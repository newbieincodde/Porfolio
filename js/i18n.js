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
            "nav.home": "Trang chủ",
            "nav.about": "Giới thiệu",
            "nav.skills": "Kỹ năng",
            "nav.projects": "Dự án",
            "nav.resume": "Hồ sơ",
            "nav.life": "Đời sống",
            "nav.contactShort": "Liên hệ",
            "nav.cv": "CV",

            // Hero
            "hero.headline": "Phạm Ngọc Nhân",
            "hero.roleLine": "Sinh viên Kỹ thuật Phần mềm — Đại học Lạc Hồng (LHU)",
            "hero.subtext": "Mình thiết kế và lập trình các ứng dụng web tương tác, không gian triển lãm <strong>Three.js / WebGL</strong> và hệ thống SaaS chạy trực tiếp trên trình duyệt, kết hợp kỷ luật thuật toán với năng lượng từ những chuyến đi thực địa và hoạt động sự kiện tại <strong>PRESTO</strong>.",
            "hero.ctaWork": "Khám phá 3 dự án live",
            "hero.ctaStory": "Học vấn & Lộ trình",
            "strip.title": "Công nghệ cốt lõi",

            // Section 1: About, Timelines & PRESTO
            "sec2.title": "Giới thiệu, Học vấn <span class=\"amp\">&amp;</span> Kinh nghiệm",
            "about.storyBody": "Xin chào! Mình là <strong>Phạm Ngọc Nhân</strong>. Mình theo đuổi Kỹ thuật Phần mềm với nguyên tắc rõ ràng: mỗi dòng code không chỉ chạy đúng cho máy tính, mà phải giải quyết trọn vẹn nhu cầu thực tế của người dùng bằng giao diện trực quan, mượt mà và có chiều sâu.",

            "edu.headTitle": "Học vấn",
            "edu.headSub": "Nền tảng học thuật &amp; chứng chỉ quốc tế",
            "edu.1.badge": "Hiện tại",
            "edu.1.date": "10/08/2026 – Hiện tại",
            "edu.1.title": "Đại học Lạc Hồng (LHU)",
            "edu.1.sub": "Công nghệ Thông tin / Kỹ thuật Phần mềm · Biên Hòa, Đồng Nai",
            "edu.1.desc": "Sinh viên ngành Công nghệ Thông tin / Kỹ thuật Phần mềm, tập trung xây dựng ứng dụng Web thực chiến và kiến trúc phần mềm bền vững.",
            "edu.1.chip1": "Kỹ thuật Phần mềm",
            "edu.1.chip2": "Web Thực chiến",
            "edu.1.chip3": "Kiến trúc PM",
            "edu.2.badge": "VGU · CSE",
            "edu.2.date": "Từ 13/10/2024",
            "edu.2.title": "Đại học Việt Đức (VGU)",
            "edu.2.sub": "Ngành Khoa học máy tính (CSE) · Bình Dương",
            "edu.2.desc": "Từng theo học ngành <strong>CSE</strong> (Khoa học máy tính), rèn luyện tư duy thuật toán nền tảng và làm việc trực tiếp với giáo trình tiếng Anh chuẩn quốc tế.",
            "edu.2.chip2": "Thuật toán nền tảng",
            "edu.2.chip3": "Giáo trình Quốc tế",
            "edu.3.badge": "Chứng chỉ",
            "edu.3.title": "IELTS 5.5 (B2) &amp; Đào tạo chuyên môn",
            "edu.3.sub": "IELTS Academic · Cisco Networking · T-SQL · CTDL & GT",
            "edu.3.desc": "<strong>IELTS Academic 5.5 (CEFR B2)</strong>, Mạng máy tính Cisco Networking Academy, Cấu trúc dữ liệu &amp; Giải thuật, Lập trình CSDL SQL Server.",
            "edu.ieltsBtn": "Xem chứng chỉ IELTS (B2) ↗",
            "edu.ieltsModalTitle": "Chứng chỉ IELTS Academic — Phạm Ngọc Nhân (Đã ẩn thông tin bảo mật)",

            "exp.headTitle": "Kinh nghiệm & Thực tiễn",
            "exp.headSub": "Sản phẩm triển khai, quy trình nhóm &amp; sự kiện",
            "exp.1.badge": "Live Products",
            "exp.1.date": "3 Sản phẩm Live",
            "exp.1.title": "Frontend &amp; Interactive Web Dev",
            "exp.1.sub": "Thiết kế & Triển khai trên GitHub Pages",
            "exp.1.desc": "Xây dựng và triển khai live 3 sản phẩm trên GitHub Pages (<em>ÉTHÉRÉ Atelier 3D</em>, <em>Aetheria AI</em>, <em>MedCare CRM</em>) bằng Three.js, CSS Architecture và JS ES6+.",
            "exp.1.cta": "Xem 3 dự án live ↓",
            "exp.2.badge": "Git Workflow",
            "exp.2.date": "Team Collaboration",
            "exp.2.title": "Quản lý Dự án Nhóm Web Design",
            "exp.2.sub": "Điều phối mã nguồn & Kiểm soát phiên bản",
            "exp.2.desc": "Thiết lập quy trình làm việc nhóm trên GitHub, phân nhánh (branch), duyệt Pull Request và hợp nhất code sạch.",
            "exp.3.badge": "Campus Club",
            "exp.3.date": "VGU · Từ 10/2024",
            "exp.3.title": "PRESTO — VGU PR & Event Team",
            "exp.3.sub": "CLB Tổ chức Sự kiện · Log · Pro · Exter · PR",
            "exp.3.desc": "Tham gia câu lạc bộ chạy các sự kiện lớn tại VGU, phối hợp qua các ban chuyên môn như Logistics, Program, External Relation và Public Relation.",
            "exp.3.chip3": "Tài trợ & Booking MC",
            "exp.3.cta": "Xem hành trình PRESTO ↗",

            "presto.title": "PRESTO — Câu lạc bộ Tổ chức Sự kiện tại VGU",
            "presto.sub": "PRESTO là câu lạc bộ chuyên lên kế hoạch và trực tiếp chạy các sự kiện lớn cho sinh viên Đại học Việt Đức (VGU) như VGU Running Day 2024 hay đêm gala ÉCLAT, vận hành nhịp nhàng qua 4 ban chuyên môn: Program (Pro), Logistics (Log), External Relation (Exter) và Public Relation (PR).",
            "presto.p1.title": "Program (Pro)",
            "presto.p1.desc": "Xây dựng chủ đề, viết kịch bản chi tiết, lên timeline chương trình và điều phối sân khấu cho các sự kiện như <em>VGU Running Day 2024</em> và đêm gala <em>ÉCLAT</em>.",
            "presto.p2.title": "Logistics (Log)",
            "presto.p2.desc": "Phụ trách hậu cần thực tế: khảo sát địa điểm, tìm nguồn vật tư, chuẩn bị thiết bị sân khấu, backdrop và đảm bảo vận hành thông suốt tại hiện trường.",
            "presto.p3.title": "External Relation (Exter)",
            "presto.p3.desc": "Phụ trách đối ngoại, kết nối các nhà tài trợ và đối tác đồng hành, đồng thời tìm kiếm, làm việc và booking MC chuyên nghiệp cho chương trình.",
            "presto.p4.title": "Public Relation (PR)",
            "presto.p4.desc": "Xây dựng nội dung truyền thông, thiết kế ấn phẩm nhận diện sự kiện và lan tỏa thông tin đến cộng đồng sinh viên trước, trong và sau chương trình.",
            "presto.cap1": "VGU Running Day 2024",
            "presto.cap2": "ÉCLAT Gala &amp; Sponsors",
            "presto.cap3": "VGU Event Hall",
            "presto.cap4": "4 Ban chuyên môn PRESTO",

            // Section 2: Capabilities
            "sec4.title": "Năng lực kỹ thuật <span class=\"amp\">&amp;</span> Bộ công cụ",
            "sk.lead": "Tập trung vào nền tảng Web chuẩn, đồ họa 3D thời gian thực, cơ sở dữ liệu quan hệ và quy trình làm việc nhóm rõ ràng qua Git.",
            "sk.hardTitle": "Kỹ thuật & Đồ họa Web",
            "sk.toolsTitle": "Môi trường & Công cụ",
            "sk.softTitle": "Phối hợp & Vận hành",
            "sk.soft1": "Lên ý tưởng &amp; Tổ chức sự kiện (PRESTO)",
            "sk.soft2": "Đàm phán tài trợ &amp; Thuê nhân sự",
            "sk.soft3": "Làm việc nhóm (Git Workflow)",
            "sk.soft4": "Tư duy giải quyết vấn đề",
            "sk.soft5": "Đọc hiểu tài liệu tiếng Anh (IELTS B2)",
            "sk.soft6": "Thuyết trình &amp; Bảo vệ đồ án",

            // Portal Transition
            "portal.sublead": "Chọn một chữ cái tâm điểm rồi cuộn xuống để bước vào không gian trưng bày dự án",

            // Section 3: Selected Works (Daylight)
            "sec1.title": "Portfolio",
            "sec1.lead": "Các dự án web triển khai thực tế và chứng chỉ đã đạt được.",
            "p1.title": "ÉTHÉRÉ Atelier — 3D Digital Museum",
            "p1.b1": "<strong>Bài toán:</strong> Tái hiện trải nghiệm tham quan bảo tàng nghệ thuật xúc giác (từ phù điêu đá Assyria, sơn dầu Van Gogh đến thảm dệt) trực tiếp trên trình duyệt với ánh sáng chân thực.",
            "p1.b2": "<strong>Giải pháp:</strong> Xây dựng engine triển lãm 3D bằng <strong>Three.js (26-Ribbon Unwoven Loom)</strong>, hiệu ứng chiếu sáng xiên <strong>3D Raking Light</strong>, kết hợp GSAP ScrollTrigger/Flip &amp; Lenis.",
            "p1.b3": "<strong>Kết quả:</strong> 4 không gian triển lãm gồm 50 kiệt tác, chuyển đổi Sáng/Tối và đa ngôn ngữ (VI/FR/EN) mượt mà.",
            "p2.title": "Aetheria AI | Tech Launchpad",
            "p2.b1": "<strong>Bài toán:</strong> Xây dựng trang ra mắt nền tảng AI tác tử tự hành với trải nghiệm tương tác trực quan, tốc độ tải nhanh và bố cục rõ ràng.",
            "p2.b2": "<strong>Giải pháp:</strong> Kiến trúc bố cục bằng CSS Grid &amp; Flexbox, tối ưu toàn bộ biểu tượng bằng một SVG Sprite duy nhất và tích hợp khu vực kéo-thả lắp ráp stack AI.",
            "p2.b3": "<strong>Kết quả:</strong> Giao diện tương thích đa thiết bị với bảng so sánh 3 gói dịch vụ và hiệu năng ổn định không cần framework nặng.",
            "p3.title": "MedCare CRM — Healthcare SaaS",
            "p3.b1": "<strong>Bài toán:</strong> Quản lý hồ sơ bệnh nhân, lịch tái khám, kho dược và hóa đơn tại phòng khám đa chuyên khoa thường bị phân mảnh trên bảng tính rời rạc.",
            "p3.b2": "<strong>Giải pháp:</strong> Xây dựng ứng dụng CRM 3 phân vùng (Landing Page, Auth 3 vai trò, Dashboard 8 phân hệ) với HTML5 Validation, CSS3 Transition thuần, LocalStorage và phân hạng Đồng – Bạc – Vàng.",
            "p3.b3": "<strong>Kết quả:</strong> Chạy độc lập trên trình duyệt với 50 hồ sơ bệnh nhân mẫu, biểu đồ Chart.js doanh thu/CLV, xuất CSV và in phiếu thu.",
            "proj.liveDemo": "Trải nghiệm Live Demo ↗",
            "proj.github": "Mã nguồn GitHub →",

            // Section 4: Credentials & 3D Glass Folders
            "sec5.title": "Hồ sơ CV <span class=\"amp\">&amp;</span> Chứng chỉ",
            "res.sub": "Mở trực tiếp từng thư mục hồ sơ bên dưới để xem bản CV chuẩn in A4 và chứng chỉ IELTS Academic 5.5 (CEFR B2).",
            "res.cvBtn": "Xem CV chuẩn A4 / PDF ↗",

            "gf1.title": "Projects",
            "gf1.sub": "3 dự án web live trên GitHub Pages",
            "gf1.s1": "Bản CV đầy đủ (VI / EN) ↗",
            "gf1.s2": "Kỹ thuật Phần mềm · LHU ↓",
            "gf1.s3": "Khoa học máy tính (CSE) · VGU ↓",

            "gf2.title": "Certificates",
            "gf2.sub": "IELTS 5.5, LHU × ASU & OpenLearn",
            "gf2.s1": "IELTS Academic 5.5 (Listening 6.5) ↗",
            "gf2.s2": "Principles of Programming Languages ↗",
            "gf2.s3": "Machine Translation (The Open University) ↗",

            "cert.viewBtn": "Xem chứng chỉ ↗",
            "cert.2.title": "Principles of Programming Languages",
            "cert.2.desc": "Chứng chỉ hoàn thành khóa học trực tuyến 12 giờ do Đại học Lạc Hồng cấp với nội dung phát triển bởi Arizona State University (ASU).",
            "cert.2.modalTitle": "Principles of Programming Languages — LHU × Arizona State University",
            "cert.3.title": "Machine Translation in Language Learning & Teaching",
            "cert.3.desc": "Hoàn thành khóa học 12 giờ cùng đầy đủ bài kiểm tra bắt buộc (Course Code: MCHTRAN_1) về ứng dụng công cụ dịch máy (OMT) và AI trong ngôn ngữ.",
            "cert.3.modalTitle": "Machine Translation in Language Learning & Teaching — OpenLearn (The Open University)",

            "gf3.title": "Ghi chép Kỹ thuật (Tech Notes)",
            "gf3.sub": "Nhấn để đọc chi tiết từng bài",
            "gf3.s1": "Phân hạng & CSS3 MedCare CRM ↗",
            "gf3.s2": "Unwoven 3D & Raking Light ↗",
            "gf3.s3": "SVG Sprite & AI Stack Builder ↗",

            "ielts.cleanTitle": "IELTS Academic 5.5 (CEFR B2 · Listening 6.5)",
            "ielts.desc": "Overall Band Score <strong>5.5</strong> (Listening 6.5) — Đáp ứng tốt khả năng đọc hiểu tài liệu kỹ thuật &amp; giao tiếp học thuật quốc tế.",
            "ielts.zoomClean": "Phóng to chứng chỉ (đã ẩn thông tin riêng tư) ↗",
            "ielts.thumbTitle": "Nhấn để phóng to chứng chỉ IELTS",

            "notes.cleanTitle": "Đọc nhanh bài viết chuyên môn",
            "notes.1.title": "01. Phân hạng bệnh nhân &amp; CSS3 Transition thuần trong MedCare CRM",
            "notes.2.title": "02. Kỹ thuật Unwoven 3D &amp; Raking Light bằng Three.js trong ÉTHÉRÉ Atelier",
            "notes.3.title": "03. Tối ưu SVG Sprite &amp; Kéo-thả Stack AI không cần framework trong Tech Launchpad",

            // Section 5: Life Beyond Code
            "sec3.title": "Ngoài lề giảng đường — Chuyến đi <span class=\"amp\">&amp;</span> Phiêu lưu",
            "adv.desc": "Bên cạnh những giờ làm việc với bàn phím, mình luôn sẵn sàng xách ba lô khám phá thiên nhiên qua cả bốn địa hình: từ <strong>lên núi</strong> đón gió đại ngàn, <strong>xuyên rừng</strong> qua những tán cây hoang sơ, <strong>xuống biển</strong> lặn ngắm san hô và sao biển, đến <strong>thám hiểm hang động</strong> cùng đồng đội.",
            "adv.cap1": "Thám hiểm hang động",
            "adv.cap2": "Xuống biển lặn ngắm",
            "adv.cap3": "Xuyên rừng &amp; Vách núi",
            "adv.cap4": "Hang động cùng đồng đội",
            "adv.cap5": "Lên đường khám phá",
            "adv.cap6": "Lên núi đón nắng",
            "adv.cap7": "Hoàng hôn bên hồ",
            "adv.cap8": "Cuối tuần thư giãn",

            "hob.title": "Thể thao, Esports <span class=\"amp\">&amp;</span> Những cuộc vui cùng hội bạn",
            "hob.desc": "Ngoài giờ học, mình cân bằng cuộc sống bằng những bộ môn rèn luyện phản xạ, tư duy chiến thuật và tinh thần đồng đội: chơi <strong>Liên Minh Huyền Thoại</strong>, <strong>Valorant</strong>, ra sân đá <strong>Futsal VGU</strong> &amp; <strong>LHP League</strong>, chơi <strong>Bida</strong>, nền tảng tập luyện <strong>Taekwondo</strong> từ nhỏ cho đến những kèo <strong>đánh bài giải trí</strong> vui vẻ cùng bạn bè dịp lễ Tết.",
            "hob.cap1": "Liên Minh Huyền Thoại",
            "hob.cap2": "Futsal VGU",
            "hob.cap3": "LHP League",
            "hob.cap4": "Taekwondo",
            "hob.cap5": "Valorant",
            "hob.cap6": "Bida",
            "hob.cap7": "Bida",
            "hob.cap8": "Đánh bài giải trí",

            // Section 6: Contact & Guestbook
            "sec6.title": "Liên hệ",
            "ct.formTitle": "Gửi tin nhắn",
            "ct.formSub": "Có dự án, cơ hội thực tập hoặc điều gì muốn trao đổi? Gửi tin nhắn trực tiếp cho mình nhé!",
            "ct.findMeTitle": "Find Me",
            "ct.findMeSub": "Kết nối nhanh với mình qua GitHub hoặc Facebook",
            "ct.fbSub": "Phạm Ngọc Nhân · @rito.ki.9256028",
            "ct.infoTitle": "Thông tin kết nối trực tiếp",
            "ct.infoSub": "Nhà tuyển dụng, giảng viên hoặc bạn bè có thể kết nối trực tiếp với mình qua thông tin bên dưới hoặc để lại đôi dòng lưu bút.",
            "ct.labelName": "Họ và tên",
            "ct.labelEdu": "Học tập",
            "ct.valEdu": "Khoa CNTT — Đại học Lạc Hồng (LHU) · Từng học CSE — VGU",
            "ct.labelLoc": "Địa chỉ",
            "ct.valLoc": "Biên Hòa, Đồng Nai, Việt Nam",
            "ct.phName": "Họ và tên của bạn *",
            "ct.phEmail": "Địa chỉ Email liên hệ *",
            "ct.phMsg": "Nội dung trao đổi hoặc cơ hội hợp tác dự án... *",
            "ct.submitBtn": "Gửi tin nhắn",

            "gb.title": "Lưu bút ghé thăm (Guestbook Wall)",
            "gb.modeClean": "Lưu cục bộ trên trình duyệt",
            "gb.modeCloud": "Đã kết nối Supabase Realtime",
            "gb.phAuthor": "Tên hoặc biệt danh của bạn *",
            "gb.roleVisitor": "Khách ghé thăm",
            "gb.roleRecruiter": "Nhà tuyển dụng",
            "gb.roleDev": "Developer",
            "gb.roleFriend": "Bạn học VGU / LHU",
            "gb.phText": "Để lại đôi dòng nhận xét về portfolio hoặc lời nhắn cho Nhân... *",
            "gb.submitClean": "Đăng lưu bút",
            "gb.empty": "Chưa có lời nhắn nào được lưu trên trình duyệt này — hãy là người đầu tiên để lại dấu ấn!",
            "gb.deleteTitle": "Xóa lời nhắn này",

            // Footer & Modals
            "footer.copy": "© 2026 Phạm Ngọc Nhân. All Rights Reserved.",
            "footer.top": "Lên đầu trang ↑",
            "modal.imgClean": "Xem chứng chỉ",
            "modal.closeAria": "Đóng",

            // CV Page (cv.html)
            "cv.back": "<i class=\"fas fa-arrow-left\"></i> Quay lại Portfolio",
            "cv.print": "<i class=\"fas fa-print\"></i> In / Lưu CV dạng PDF",
            "cv.roleTag": "Software Engineering Student · Web Developer",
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
            "cv.eduVguDesc": "Từng theo học ngành <strong>CSE</strong> (Khoa học máy tính) · Từ 13/10/2024",
            "cv.secSkills": "<i class=\"fas fa-code\"></i> Kỹ năng chuyên môn",
            "cv.skFeLabel": "Frontend &amp; Đồ họa Web",
            "cv.skDbLabel": "Lập trình &amp; CSDL",
            "cv.skDbVal": "Python 3, Cấu trúc dữ liệu &amp; Giải thuật, SQL Server (T-SQL, Views, Triggers), VLAN&nbsp;&amp;&nbsp;Routing",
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
            "nav.about": "About",
            "nav.skills": "Skills",
            "nav.projects": "Portfolio",
            "nav.resume": "Credentials",
            "nav.life": "Life",
            "nav.contactShort": "Contact",
            "nav.cv": "CV",

            // Hero
            "hero.headline": "Phạm Ngọc Nhân",
            "hero.roleLine": "Software Engineering Student — Lac Hong University (LHU)",
            "hero.subtext": "I design and engineer interactive web applications, <strong>Three.js / WebGL</strong> exhibition spaces, and browser-native SaaS tools — pairing algorithmic discipline with real-world energy from field expeditions and campus event leadership at <strong>PRESTO</strong>.",
            "hero.ctaWork": "Explore 3 Live Projects",
            "hero.ctaStory": "Education & Journey",
            "strip.title": "Core Technologies",

            // Section 1: About, Timelines & PRESTO
            "sec2.title": "About Me, Education <span class=\"amp\">&amp;</span> Experience",
            "about.storyBody": "Hi! I'm <strong>Phạm Ngọc Nhân</strong>. I pursue Software Engineering with a clear principle: every line of code should not only run cleanly for the machine, but solve real user needs through an intuitive, fluid, and tactile interface.",

            "edu.headTitle": "Education",
            "edu.headSub": "Academic foundation &amp; international certifications",
            "edu.1.badge": "Current",
            "edu.1.date": "Aug 10, 2026 – Present",
            "edu.1.title": "Lac Hong University (LHU)",
            "edu.1.sub": "IT / Software Engineering · Bien Hoa, Dong Nai",
            "edu.1.desc": "IT / Software Engineering undergraduate focused on real-world Web engineering and sustainable software architecture.",
            "edu.1.chip1": "Software Engineering",
            "edu.1.chip2": "Practical Web",
            "edu.1.chip3": "Architecture",
            "edu.2.badge": "VGU · CSE",
            "edu.2.date": "From Oct 13, 2024",
            "edu.2.title": "Vietnamese-German University (VGU)",
            "edu.2.sub": "Computer Science (CSE) · Binh Duong",
            "edu.2.desc": "Studied <strong>CSE</strong> (Computer Science), building core algorithmic thinking and working directly with international English textbooks.",
            "edu.2.chip2": "Core Algorithms",
            "edu.2.chip3": "Int'l Curriculum",
            "edu.3.badge": "Certifications",
            "edu.3.title": "IELTS 5.5 (B2) &amp; Technical Training",
            "edu.3.sub": "IELTS Academic · Cisco Networking · T-SQL · DSA",
            "edu.3.desc": "<strong>IELTS Academic 5.5 (CEFR B2)</strong>, Cisco Networking Academy, Data Structures &amp; Algorithms, and SQL Server Database Programming.",
            "edu.ieltsBtn": "View IELTS Certificate (B2) ↗",
            "edu.ieltsModalTitle": "IELTS Academic Certificate — Phạm Ngọc Nhân (Sensitive details masked)",

            "exp.headTitle": "Experience & Practice",
            "exp.headSub": "Live deployments, team Git workflow &amp; campus events",
            "exp.1.badge": "Live Products",
            "exp.1.date": "3 Live Demos",
            "exp.1.title": "Frontend &amp; Interactive Web Dev",
            "exp.1.sub": "Designed & Deployed on GitHub Pages",
            "exp.1.desc": "Designed and deployed 3 live products on GitHub Pages (<em>ÉTHÉRÉ Atelier 3D</em>, <em>Aetheria AI</em>, <em>MedCare CRM</em>) using Three.js, CSS Architecture, and JS ES6+.",
            "exp.1.cta": "View 3 Live Projects ↓",
            "exp.2.badge": "Git Workflow",
            "exp.2.date": "Team Collaboration",
            "exp.2.title": "Web Design Team Lead",
            "exp.2.sub": "Source Control & Code Integration",
            "exp.2.desc": "Established team GitHub repository workflows, feature branching, Pull Request reviews, and clean code merges.",
            "exp.3.badge": "Campus Club",
            "exp.3.date": "VGU · From 10/2024",
            "exp.3.title": "PRESTO — VGU PR & Event Team",
            "exp.3.sub": "Event Organizing Club · Log · Pro · Exter · PR",
            "exp.3.desc": "Active member of VGU's student event-organizing club, collaborating across specialized departments including Logistics, Program, External Relation, and Public Relation.",
            "exp.3.chip3": "Sponsorship & MCs",
            "exp.3.cta": "Read PRESTO Story ↗",

            "presto.title": "PRESTO — Student Event-Organizing Club at VGU",
            "presto.sub": "PRESTO is a student club that plans and runs major campus events at Vietnamese-German University (VGU) — such as VGU Running Day 2024 and the ÉCLAT gala — structured around 4 core departments: Program (Pro), Logistics (Log), External Relation (Exter), and Public Relation (PR).",
            "presto.p1.title": "Program (Pro)",
            "presto.p1.desc": "Develops event themes, detailed scripts, stage timelines, and live program flow for flagship events like <em>VGU Running Day 2024</em> and the <em>ÉCLAT</em> gala.",
            "presto.p2.title": "Logistics (Log)",
            "presto.p2.desc": "Handles hands-on event operations: venue scouting, supply sourcing, stage equipment, backdrops, and smooth on-site execution.",
            "presto.p3.title": "External Relation (Exter)",
            "presto.p3.desc": "Leads external outreach, sponsor & partner engagement, and coordinates recruiting and booking professional MCs for events.",
            "presto.p4.title": "Public Relation (PR)",
            "presto.p4.desc": "Crafts event communications, visual media assets, and campus publicity campaigns before, during, and after each program.",
            "presto.cap1": "VGU Running Day 2024",
            "presto.cap2": "ÉCLAT Gala &amp; Sponsors",
            "presto.cap3": "VGU Event Hall",
            "presto.cap4": "PRESTO 4 Core Teams",

            // Section 2: Capabilities
            "sec4.title": "Technical Capabilities <span class=\"amp\">&amp;</span> Tooling",
            "sk.lead": "Focused on standards-based Web engineering, real-time 3D graphics, relational databases, and clean collaborative Git workflows.",
            "sk.hardTitle": "Web Engineering & 3D Graphics",
            "sk.toolsTitle": "Environment & Developer Tools",
            "sk.softTitle": "Collaboration & Operations",
            "sk.soft1": "Event Ideation &amp; Organization (PRESTO)",
            "sk.soft2": "Sponsor Negotiation &amp; Staffing",
            "sk.soft3": "Team Collaboration (Git Workflow)",
            "sk.soft4": "Structured Problem Solving",
            "sk.soft5": "English Technical Documentation (IELTS B2)",
            "sk.soft6": "Presentations &amp; Project Defense",

            // Portal Transition
            "portal.sublead": "Pick a focal letter, then scroll down to step through into the exhibition studio",

            // Section 3: Selected Works (Daylight)
            "sec1.title": "Portfolio",
            "sec1.lead": "Live deployed web applications and verified academic certificates.",
            "p1.title": "ÉTHÉRÉ Atelier — 3D Digital Museum",
            "p1.b1": "<strong>Challenge:</strong> Recreate a tactile art museum experience (from Assyrian stone reliefs and Van Gogh impasto oils to woven tapestries) directly in the browser with realistic lighting.",
            "p1.b2": "<strong>Solution:</strong> Engineered a 3D exhibition engine using <strong>Three.js (26-Ribbon Unwoven Loom)</strong> and <strong>3D Raking Light</strong>, paired with GSAP ScrollTrigger/Flip &amp; Lenis.",
            "p1.b3": "<strong>Outcome:</strong> 4 exhibition galleries with 50 masterpieces, smooth Light/Dark switching, and multilingual UI (VI/FR/EN).",
            "p2.title": "Aetheria AI | Tech Launchpad",
            "p2.b1": "<strong>Challenge:</strong> Build a fast, interactive launchpad for an autonomous AI agent platform with clear visual hierarchy.",
            "p2.b2": "<strong>Solution:</strong> Architected layouts with CSS Grid &amp; Flexbox, consolidated icons into a single SVG Sprite, and built an interactive drag-and-drop AI stack configurator.",
            "p2.b3": "<strong>Outcome:</strong> Cross-device responsive experience featuring a 3-tier plan comparison and crisp performance without heavy frameworks.",
            "p3.title": "MedCare CRM — Healthcare SaaS",
            "p3.b1": "<strong>Challenge:</strong> Multi-specialty clinic workflows around patient records, follow-ups, pharmacy stock, and billing often fragment across spreadsheets.",
            "p3.b2": "<strong>Solution:</strong> Built a 3-zone Healthcare CRM (Landing Page, 3-role Auth, 8-module Dashboard) using HTML5 Validation, pure CSS3 Transitions, LocalStorage, and Bronze–Silver–Gold tiering.",
            "p3.b3": "<strong>Outcome:</strong> Runs standalone in-browser with 50 sample patient profiles, Chart.js revenue/CLV analytics, CSV export, and printable receipts.",
            "proj.liveDemo": "Open Live Demo ↗",
            "proj.github": "GitHub Source →",

            // Section 4: Credentials & 3D Glass Folders
            "sec5.title": "CV Dossier <span class=\"amp\">&amp;</span> Certifications",
            "res.sub": "Open any interactive folder below to inspect my printable A4 CV and IELTS Academic 5.5 (CEFR B2) certificate.",
            "res.cvBtn": "Open Printable A4 CV ↗",

            "gf1.title": "Projects",
            "gf1.sub": "3 live web applications on GitHub Pages",
            "gf1.s1": "Full Printable CV (VI / EN) ↗",
            "gf1.s2": "Software Engineering · LHU ↓",
            "gf1.s3": "Computer Science (CSE) · VGU ↓",

            "gf2.title": "Certificates",
            "gf2.sub": "IELTS 5.5, LHU × ASU & OpenLearn",
            "gf2.s1": "IELTS Academic 5.5 (Listening 6.5) ↗",
            "gf2.s2": "Principles of Programming Languages ↗",
            "gf2.s3": "Machine Translation (The Open University) ↗",

            "cert.viewBtn": "Inspect Certificate ↗",
            "cert.2.title": "Principles of Programming Languages",
            "cert.2.desc": "12-hour online certificate offered by Lac Hong University with curriculum developed by Arizona State University (ASU).",
            "cert.2.modalTitle": "Principles of Programming Languages — LHU × Arizona State University",
            "cert.3.title": "Machine Translation in Language Learning & Teaching",
            "cert.3.desc": "Completed 12-hour OpenLearn course including all mandatory tests (Code: MCHTRAN_1) on online machine translation tools (OMT) & AI.",
            "cert.3.modalTitle": "Machine Translation in Language Learning & Teaching — OpenLearn (The Open University)",

            "gf3.title": "Engineering Write-ups (Tech Notes)",
            "gf3.sub": "Click to read each technical note",
            "gf3.s1": "Tiering & CSS3 in MedCare CRM ↗",
            "gf3.s2": "Unwoven 3D & Raking Light ↗",
            "gf3.s3": "SVG Sprite & AI Stack Builder ↗",

            "ielts.cleanTitle": "IELTS Academic 5.5 (CEFR B2 · Listening 6.5)",
            "ielts.desc": "Overall Band Score <strong>5.5</strong> (Listening 6.5) — Strong reading comprehension for English engineering specs &amp; academic collaboration.",
            "ielts.zoomClean": "Enlarge certificate (private IDs masked) ↗",
            "ielts.thumbTitle": "Click to inspect IELTS certificate",

            "notes.cleanTitle": "Quick-Read Technical Notes",
            "notes.1.title": "01. Patient Tiering &amp; Pure CSS3 Transitions in MedCare CRM",
            "notes.2.title": "02. Unwoven 3D &amp; Raking Light Techniques with Three.js in ÉTHÉRÉ Atelier",
            "notes.3.title": "03. SVG Sprite Optimization &amp; Framework-free Stack Builder in Tech Launchpad",

            // Section 5: Life Beyond Code
            "sec3.title": "Beyond the Classroom — Journeys <span class=\"amp\">&amp;</span> Adventures",
            "adv.desc": "Outside hours at the keyboard, I'm always ready to pack a backpack and explore all four terrains: hiking <strong>mountains</strong> into cool highlands, trekking wild <strong>forests</strong>, snorkeling in the <strong>sea</strong> alongside coral and starfish, and exploring <strong>caves</strong> with teammates.",
            "adv.cap1": "Cave exploration",
            "adv.cap2": "Ocean snorkeling",
            "adv.cap3": "Forest &amp; cliffs",
            "adv.cap4": "Cave trek with teammates",
            "adv.cap5": "Ready for the trip",
            "adv.cap6": "Mountain sunrise trek",
            "adv.cap7": "Lakeside sunset",
            "adv.cap8": "Weekend getaway",

            "hob.title": "Sports, Esports <span class=\"amp\">&amp;</span> Good Times with Friends",
            "hob.desc": "Off the clock, I recharge with activities that sharpen reflexes, strategy, and teamwork: playing <strong>League of Legends</strong> and <strong>Valorant</strong>, competing on the pitch in <strong>Futsal VGU</strong> &amp; <strong>LHP League</strong>, cue sports (<strong>Billiards</strong>), childhood training in <strong>Taekwondo</strong>, and festive <strong>casual card games</strong> with friends.",
            "hob.cap1": "League of Legends",
            "hob.cap2": "Futsal VGU",
            "hob.cap3": "LHP League",
            "hob.cap4": "Taekwondo",
            "hob.cap5": "Valorant",
            "hob.cap6": "Billiards",
            "hob.cap7": "Billiards",
            "hob.cap8": "Casual Card Games",

            // Section 6: Contact & Guestbook
            "sec6.title": "Contact Me",
            "ct.formTitle": "Send a Message",
            "ct.formSub": "Have a project, internship opportunity, or something to discuss? Drop me a message directly!",
            "ct.findMeTitle": "Find Me",
            "ct.findMeSub": "Connect directly with me on GitHub or Facebook",
            "ct.fbSub": "Phạm Ngọc Nhân · @rito.ki.9256028",
            "ct.infoTitle": "Direct Contact Details",
            "ct.infoSub": "Recruiters, lecturers, or peers can reach out directly via the channels below or leave a note on the guestbook wall.",
            "ct.labelName": "Full Name",
            "ct.labelEdu": "Education",
            "ct.valEdu": "Faculty of IT — Lac Hong University (LHU) · Studied CSE — VGU",
            "ct.labelLoc": "Location",
            "ct.valLoc": "Bien Hoa, Dong Nai, Vietnam",
            "ct.phName": "Your full name *",
            "ct.phEmail": "Your email address *",
            "ct.phMsg": "Message or project collaboration inquiry... *",
            "ct.submitBtn": "Send Message",

            "gb.title": "Visitor Guestbook (Guestbook Wall)",
            "gb.modeClean": "Saved locally in browser",
            "gb.modeCloud": "Connected to Supabase Realtime",
            "gb.phAuthor": "Your name or handle *",
            "gb.roleVisitor": "Visitor",
            "gb.roleRecruiter": "Recruiter",
            "gb.roleDev": "Developer",
            "gb.roleFriend": "VGU / LHU Peer",
            "gb.phText": "Leave a quick note or feedback about this portfolio... *",
            "gb.submitClean": "Post Note",
            "gb.empty": "No guestbook notes saved in this browser yet — be the first to leave one!",
            "gb.deleteTitle": "Delete this note",

            // Footer & Modals
            "footer.copy": "© 2026 Phạm Ngọc Nhân. All Rights Reserved.",
            "footer.top": "Back to Top ↑",
            "modal.imgClean": "Certificate Preview",
            "modal.closeAria": "Close",

            // CV Page (cv.html)
            "cv.back": "<i class=\"fas fa-arrow-left\"></i> Back to Portfolio",
            "cv.print": "<i class=\"fas fa-print\"></i> Print / Save as PDF",
            "cv.roleTag": "Software Engineering Student · Web Developer",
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
            "cv.eduVguDesc": "Studied <strong>CSE</strong> (Computer Science) · From Oct 13, 2024",
            "cv.secSkills": "<i class=\"fas fa-code\"></i> Technical Skills",
            "cv.skFeLabel": "Frontend &amp; Web Graphics",
            "cv.skDbLabel": "Programming &amp; Databases",
            "cv.skDbVal": "Python 3, Data Structures &amp; Algorithms, SQL Server (T-SQL, Views, Triggers), VLAN&nbsp;&amp;&nbsp;Routing",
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
            // Ignore storage errors in restricted modes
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
