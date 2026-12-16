# Walkman WM-DD, WM-20, WM-F5, WM-100, WM-50, WM-D3 và WM-D6C

Giữ nguyên các thư mục con khi giải nén. Để dùng đủ tính năng, mở qua HTTP theo hướng dẫn bên dưới hoặc dùng bản `Walkman.html` độc lập. Khi mở trực tiếp `index.html`, một số trình duyệt hạn chế đọc dữ liệu âm thanh từ ổ đĩa, ảnh hưởng đến VU và tua ngược bài mẫu.

Bấm tên máy cạnh Front và Back để đổi mẫu. Bài hát, vị trí phát, danh sách và thiết lập được giữ khi đổi máy. WM-DD mở mặc định.

**Add music → Add files** cho phép chọn một hoặc nhiều tệp. **Add folder** lấy nhạc trong một thư mục và các thư mục con, sắp theo đường dẫn và số thứ tự. Bạn cũng có thể kéo thả đồng thời tệp và thư mục vào bất kỳ vị trí nào trên trang. Nhạc được đọc trên thiết bị của bạn.

WM-50 và WM-100 dùng băng TDK MA-X46 và âm thanh phím của WM-20. Bấm cửa sổ băng mặt trước để phát hoặc dừng. Từ trên xuống, các phím cạnh máy là Play, Stop, FF và REW.

WM-F5 dùng [hai mặt máy và các phím](wm-f5/) riêng, dùng chung các tệp âm thanh Play, Stop và tua của WM-DD. Phím OFF dừng tại vị trí đang phát. Bấm cửa sổ mặt sau để phát hoặc dừng. Nút FM là chi tiết mô phỏng ngoại hình.

WM-50 và WM-100 dùng chung hiệu ứng phím cạnh máy trong `edge-keys.css`.

Mỗi lần đổi mẫu máy, giao diện trở về Front. Trên WM-D6C, bấm phần nắp bao quanh cửa sổ để mở hoặc đóng. Bấm cửa sổ để phát hoặc dừng. Bấm STOP khi máy đã dừng để mở nắp mà không phát tiếng STOP. Cụm phím nằm ngay bên dưới máy. Vạch HEADPHONE VOLUME cố định ở số 8. Gạt công tắc dưới dãy đèn sang PEAK để đo mức nhạc, OFF để tắt đèn hoặc BATT để mô phỏng pin đầy khi máy chạy.

WM-D3 và WM-D6C dùng âm thanh phím WM-DD. Gạt PAUSE sang trái để tạm dừng, sang phải để tiếp tục, không phát tiếng phím. Nút cạnh chữ số cuối của TAPE COUNTER (bên phải trên D3, phía dưới trên D6C) đặt lại mốc 000 mà không tua nhạc. Bộ đếm mô phỏng số vòng cuộn thu theo vị trí bài hát. Năm đèn PEAK LEVEL lấy tín hiệu từ kênh lớn hơn trong hai kênh, dùng độ nhạy VU chung. REC, Dolby NR và chọn loại băng là chi tiết trang trí. Xem [cơ chế WM-D3](wm-d3/mechanism.js).

## Giao diện từng máy

| Tệp | WM-DD | WM-20 | WM-F5 | WM-100 | WM-50 | WM-D3 | WM-D6C |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Đồ họa hai mặt và biểu tượng | [wm-dd/view.js](wm-dd/view.js) | [wm-20/view.js](wm-20/view.js) | [wm-f5/view.js](wm-f5/view.js) | [wm-100/view.js](wm-100/view.js) | [wm-50/view.js](wm-50/view.js) | [wm-d3/view.js](wm-d3/view.js) | [wm-d6c/view.js](wm-d6c/view.js) |
| Bố cục, vị trí và hiệu ứng phím | [wm-dd/styles.css](wm-dd/styles.css) | [wm-20/styles.css](wm-20/styles.css) | [wm-f5/styles.css](wm-f5/styles.css) | [wm-100/styles.css](wm-100/styles.css) | [wm-50/styles.css](wm-50/styles.css) | [wm-d3/styles.css](wm-d3/styles.css) | [wm-d6c/styles.css](wm-d6c/styles.css) |
| Bản ghi âm phím | [Play](wm-dd/play.wav) · [Stop](wm-dd/stop.wav) · [Tua](wm-dd/wind.wav) | [Play và tua](wm-20/play.wav) · [Stop](wm-20/stop.wav) | Dùng chung với WM-DD | Dùng chung với WM-20 | Dùng chung với WM-20 | Dùng chung với WM-DD | Dùng chung với WM-DD |
| Ảnh thân máy | [Mặt trước](wm-dd/front.png) · [Mặt sau](wm-dd/back.png) | [Mặt trước](wm-20/front.png) · [Mặt sau](wm-20/back.png) | [Mặt trước](wm-f5/front.png) · [Mặt sau](wm-f5/back.png) | [Mặt trước](wm-100/front.png) · [Mặt sau](wm-100/back.png) | [Mặt trước](wm-50/front.png) · [Mặt sau](wm-50/back.png) | [Mặt trước](wm-d3/front.png) · [Mặt sau](wm-d3/back.png) | [Mặt trước](wm-d6c/front.png) · [Mặt sau](wm-d6c/back.png) |

Âm lượng nhạc cố định ở 100%. Các file WAV đã được xử lý sẵn ở mức FX 100% của thanh điều chỉnh cũ (hệ số 100/70, giới hạn mềm ở đỉnh).

WM-20 có thêm `keys.png` và `back-keys.png` cho bốn phím ở hai góc nhìn. WM-DD có âm tua riêng. WM-20 dùng tiếng Play cho cả hai phím tua.

## Đồng hồ và màn hình trong thư mục vu

- `analog.js` và `meter.png` chứa kim SVG và ảnh nền đồng hồ.
- `vfd.js` chứa thang dB, 50 ô sáng và các biểu tượng SVG.
- `controls.js` chứa nút VU, bộ chọn Analog/VFD và thanh độ nhạy.
- `styles.css` định dạng đồng hồ và màn hình VFD.
- `meters.js` phân tích tín hiệu âm thanh, điều khiển kim, ô sáng và mức đỉnh.

## Phần dùng chung ở thư mục chính

- `index.html` bố trí trang và nạp các tệp theo thứ tự. Các tệp giao diện điền HTML và SVG vào các thẻ `template` trước khi khởi tạo trình phát.
- `styles.css` và `theme.js` định dạng trang, bố cục di động và chế độ sáng tối.
- [liquid-glass.css](liquid-glass.css) định dạng thanh công cụ, màu kính, viền, độ phồng và thời gian chuyển động. Bộ chọn Front/Back, sáng/tối và Analog/VFD cùng dùng lớp `.glass-picker`.
- [liquid-glass.js](liquid-glass.js) xử lý thao tác bấm, kéo, độ đàn hồi, phản sáng và hiệu ứng mở bảng VU. Tệp này cần được nạp trước `controls.js`.
- `player.js` xử lý phát nhạc, tua, âm lượng, hiệu ứng phím và danh sách phát.
- `controls.js` đổi mẫu, đổi mặt và kết nối các thanh điều chỉnh.
- `metadata.js` đọc tên bài, ca sĩ và album.
- `demo.js` nạp [Complicated Heart](music/complicated-heart.m4a) từ thư mục `music/`. Trình phát đọc thẻ của bài mẫu và bài người nghe chọn bằng cùng một bộ đọc. Bản mở qua `file://` có sẵn thông tin dự phòng cho bài mẫu.
- Khi thêm nhạc, danh sách bỏ bài mẫu. Nếu thiếu tên bài, trình phát dùng tên tệp. Dòng ca sĩ và album chỉ xuất hiện khi có dữ liệu tương ứng.

Để thử qua HTTP, chạy `python3 -m http.server 8000 --bind 127.0.0.1` tại thư mục chứa `index.html` rồi mở [trang thử](http://127.0.0.1:8000/).

## Sắp xếp danh sách phát

Khi có ít nhất hai bài, kéo tay nắm sáu chấm lên hoặc xuống để đổi thứ tự. Có thể dùng Tab chọn tay nắm rồi nhấn ↑, ↓, Home hoặc End. Nhấn Escape để hủy thao tác kéo. `playlist.js` xử lý đổi thứ tự trong phiên nghe hiện tại.

## Băng TDK MA-X46 dùng chung

Cả bảy máy dùng [tape.svg](cassette/tape.svg) và [reel.svg](cassette/reel.svg). Sau khi sửa hình, chạy `node cassette/build.cjs` để tạo lại `cassette/artwork.js` cho cả web và file mở trực tiếp. Giữ tệp này trong bản phát hành.

[cassette.js](cassette/cassette.js) cập nhật góc quay và lượng băng theo vị trí phát bằng công thức của WM-DD. Cả bảy máy dùng chung đường quay tính trước qua Web Animations. WM-20 và WM-50 tách lớp cuộn khỏi kính. Khi trình duyệt không hỗ trợ hiệu ứng này, trình phát cập nhật góc trực tiếp. [cassette.css](cassette/cassette.css) định dạng băng. Từng máy giữ cửa sổ riêng trong `view.js`. Cấu hình `models` trong `controls.js` chọn mặt có băng, kích thước cuộn và hướng quay.
