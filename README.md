# Phòng lồng tiếng

[Tra cứu tác vụ trên GitHub Pages](https://subelips.github.io/video-localization-ui/)

Nhập mã tác vụ hoặc mở liên kết dạng `?job_id=phim-demo`. Nút **Mở GitHub Actions** dẫn tới workflow của repo công khai. Người có quyền ghi có thể khởi chạy workflow. Mọi người đều có thể tải video và phụ đề từ GitHub Releases.

Để hiển thị tiến độ trên Pages, chọn công khai tiến độ trong workflow hoặc dùng `--public-status` trong CLI của pipeline. Repo này lưu mã tác vụ được chia sẻ, tên công việc, trạng thái, thời điểm cập nhật và liên kết tới MP4 sau khi hoàn tất. Mã và tiến độ đã công bố có thể được xem qua lịch sử Git.

Workflow Pages dựng trang từ HTML, CSS, JavaScript, cấu hình và các bản JSON trong `data/jobs/`. Để xem local, chạy `python -m http.server 8000` tại gốc repo rồi mở `http://localhost:8000/`.

[Kho pipeline](https://github.com/subelips/video-localization)
