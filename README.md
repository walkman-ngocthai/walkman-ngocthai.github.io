# Walkman Player by NgocThai

[**Mở trình phát**](https://walkman-ngocthai.github.io/) · [Mã nguồn trên GitHub](https://github.com/walkman-ngocthai/walkman-ngocthai.github.io)

Walkman Player mô phỏng mười máy cassette Sony trên trình duyệt. Bạn có thể nghe bài mẫu, mở nhạc từ thiết bị, thao tác trên thân máy và quan sát băng TDK MA-X46, kim VU hoặc màn hình VFD.

**Cả mười máy dùng chung một trình phát nhạc.** Khi bạn chuyển từ WM-DD sang WM-50 giữa bài, trang giữ nguyên bài hát, thời gian và danh sách phát. Phần thay đổi là thân máy, vị trí phím, góc nhìn băng và bộ âm thanh cơ khí. Máy mới luôn hiện mặt trước. Nếu máy có công tắc PAUSE đang gài, công tắc vẫn có thể chặn phát.

### Các thay đổi gần đây

- **Trên điện thoại**, chạm giữa hai phím FF và REW của WM-2 sẽ giữ nguyên vị trí băng. Khi xoay ngang, menu **Add music** cuộn vào vùng nhìn thấy để bạn chọn tệp hoặc thư mục.
- **Trên WebKit**, khi giữ FF, băng vẫn tua nếu trình duyệt ngừng cập nhật thời gian phát. WM-D3 và WM-D6C giữ vị trí khi bấm PAUSE ngay sau khi chọn đoạn. Đồng hồ Analog và VFD nhận tín hiệu từ tệp WAV 8 kHz mono hoặc stereo.
- **Khi mở trực tiếp từ ổ đĩa**, bạn có thể [tạo gói âm thanh cho bài mẫu](#chay) để chỉnh riêng LEFT và RIGHT trên TPS-L2 và WM-3. Trang GitHub Pages dùng trực tiếp tệp M4A.

## Mục lục

1. [Cách sử dụng](#su-dung)
2. [Chạy trên máy cá nhân](#chay)
3. [Luồng hoạt động và thứ tự nạp](#luong)
4. [Các tệp ở thư mục gốc](#goc)
   - [Liquid Glass được tạo như thế nào?](#glass)
5. [Bài mẫu, nhập nhạc và danh sách phát](#nhac)
6. [Phát, dừng và tua](#phat)
7. [Băng cassette và chuyển động của hai cuộn](#bang)
8. [Đồng hồ VU và màn hình VFD](#vu)
9. [Từng tệp của mười mẫu máy](#may)
10. [Bộ đếm, PAUSE và đèn trên máy](#co)
11. [Chỉnh sửa và phát hành](#sua)
12. [Kiểm thử và xử lý lỗi](#thu)

<a id="su-dung"></a>
## 1. Cách sử dụng

Lần đầu mở trang, bạn sẽ thấy **WM-DD · Front**, đồng hồ **Analog**, độ nhạy **−7 dB** và bài *Complicated Heart* của Michael Learns to Rock. Nhấn PLAY để bắt đầu. Trang lấy giao diện sáng hoặc tối theo trình duyệt. Tải lại trang sẽ khởi tạo phiên mới, kể cả bài mẫu và các giá trị mặc định.

Menu chọn máy xếp 10 mẫu theo năm ra mắt, từ **TPS-L2** đến **WM-100**. Khi mở hoặc tải lại trang, dấu chọn nằm ở **WM-DD**, dòng thứ tư.

Trên **WM-2**, nhấn **FWD** có chấm xanh để phát nhạc. Vùng bấm của **FWD** và **STOP** bám theo góc nghiêng của phím. Hai nút tua **FF** và **REW** có vùng bấm tròn riêng, với một dải trống giữa hai phím. Chạm vào dải này sẽ giữ nguyên vị trí băng và mặt máy. Chọn **Back** có biểu tượng máy nằm ngang rồi bấm cửa sổ băng để phát hoặc dừng.

Trên màn hình cảm ứng, **WM-DD** chỉ làm nổi phím trong lúc chạm. Trên **WM-2**, hiệu ứng ôm theo hai đầu bo tròn của FWD và STOP, còn FF và REW có hiệu ứng hình tròn. Vùng nhận chạm vẫn rộng hơn phần được tô để bạn dễ bấm.

| Bạn muốn | Thao tác |
| --- | --- |
| Chọn máy | Bấm tên máy trên thanh công cụ rồi chọn một trong mười mẫu. Chọn lại đúng máy hiện tại chỉ đóng menu. |
| Xem mặt còn lại | Chọn **Front / Back** hoặc bấm vùng trống trên thân máy. Trên màn hình nhỏ, dùng hai biểu tượng tương ứng. |
| Phát hoặc dừng | Bấm PLAY hoặc STOP trên máy. Bấm cửa sổ băng để chuyển giữa phát và dừng. STOP giữ nguyên vị trí. Bấm PLAY lần nữa khi đang nghe không ngắt nhạc. Bấm STOP khi máy đã dừng không phát tiếng phím. |
| Mở bảng phím | Ở mặt trước TPS-L2 hoặc WM-3, nhấn mũi tên bên phải máy. Trên WM-D6C, nhấn mũi tên bên dưới máy. Nhấn lại để thu bảng mà vẫn nghe nhạc. |
| Mở nắp băng | Kéo nắp TPS-L2 hoặc WM-3 sang trái hoặc WM-D6C lên trên. Kéo ngược lại để đóng. Nhấn STOP khi băng đã dừng cũng mở được nắp. |
| Tua | Bấm nhanh FF hoặc REW để tua liên tục 10×, bấm lại cùng phím để kết thúc. Nếu giữ từ 260 ms, thả tay để kết thúc. |
| Đến một đoạn cụ thể | Kéo thanh tiến trình đến đoạn muốn nghe. Bạn có thể chọn vị trí ngay trước lần nhấn PLAY đầu tiên, kể cả trên Safari iPhone. |
| Thêm bài | Chọn **Add music → Add files** cho một hoặc nhiều tệp, **Add folder** cho cả thư mục. Có thể thả tệp và thư mục vào nền trang. |
| Quản lý bài | Mở nút danh sách cạnh VU. Bấm tên để phát, dấu × để bỏ bài khỏi phiên nghe, kéo tay nắm sáu chấm để sắp xếp. |
| Chỉnh đồng hồ | Mở **VU**, chọn **Analog** hoặc **VFD**. Bấm chấm trên thanh độ nhạy để trở về −7 dB. |
| Đổi giao diện | Bấm mặt trời hoặc mặt trăng. Các bộ chọn dạng thanh hỗ trợ kéo, lăn chuột và vuốt ngang trên trackpad. |

**Bàn phím.** Dùng Tab để đến từng nút. Space gọi hành động PLAY khi tiêu điểm ở ngoài nút và menu nhập nhạc đang đóng. Khi chọn tay nắm của bài, dùng ↑ hoặc ↓ để di chuyển một vị trí, Home hoặc End để đưa về đầu hoặc cuối. Escape hủy thao tác kéo. Trên WM-D3 và WM-D6C, khi công tắc PAUSE có tiêu điểm, dùng ← để gài và → để nhả.

**Quyền riêng tư.** Trang tải mã, ảnh, âm thanh phím và bài mẫu từ nơi lưu website. Nhạc bạn chọn được đọc tại thiết bị qua API tệp của trình duyệt. Mã nhập nhạc không gửi các bài đó lên GitHub hay máy chủ lưu trữ. Xóa bài trong danh sách không đụng đến tệp gốc. Danh sách và thứ tự bài không được lưu qua lần tải lại.

<a id="chay"></a>
## 2. Chạy trên máy cá nhân

Tải mã nguồn và giải nén, hoặc dùng Git để lấy dự án. Nếu đã có mã nguồn, mở Terminal ngay tại thư mục chứa [index.html](index.html) và chỉ chạy dòng cuối.

```sh
git clone https://github.com/walkman-ngocthai/walkman-ngocthai.github.io.git
cd walkman-ngocthai.github.io
python3 -m http.server 8000 --bind 127.0.0.1
```

Mở [http://127.0.0.1:8000/](http://127.0.0.1:8000/). Nhấn Ctrl+C trong Terminal để dừng máy chủ. Nếu cổng 8000 đang bận, đổi số cổng trong cả lệnh và địa chỉ.

- Website là tập hợp tệp tĩnh. Python 3 trong ví dụ chỉ phục vụ tệp trên máy cá nhân. Không cần cơ sở dữ liệu, tài khoản nghe nhạc hay bước cài thư viện npm.
- Giữ nguyên cấu trúc thư mục và chữ hoa, chữ thường trong đường dẫn. Chỉ sao chép mỗi HTML sẽ làm thiếu giao diện, mã điều khiển và âm thanh.
- Node.js dùng để [kết xuất lại ảnh thân máy và đồ họa băng](#sua). Kho đã có sẵn các tệp này để chạy trình phát.

### Mở trực tiếp index.html

Nếu bạn vừa tải mã nguồn và muốn mở trực tiếp bằng cách nhấp đúp vào `index.html`, hãy chạy lệnh sau một lần trong thư mục dự án với Node.js để tạo gói âm thanh cho bài mẫu.

```sh
node tools/pack-local-demo.cjs
```

Giữ tệp `music/demo.local.js` vừa tạo để hai thanh âm lượng hoạt động độc lập, VU đo tín hiệu đang phát và REW có tiếng. Khi thiếu gói này, bài mẫu vẫn phát với âm lượng chung và dữ liệu VU đã đo sẵn. Bạn có thể bỏ qua bước này nếu dùng GitHub Pages, máy chủ HTTP hoặc chỉ nghe nhạc tự thêm qua **Add music**.

<a id="luong"></a>
## 3. Luồng hoạt động và thứ tự nạp

```mermaid
flowchart TD
  A["index.html và theme.js"] --> B["Băng dùng chung và giao diện 10 máy"]
  B --> C["Cơ cấu D3, D6C và giao diện VU"]
  C --> D["metadata.js và playlist.js"]
  D --> E["player.js"]
  E --> F["vu/meters.js, liquid-glass.js và controls.js"]
  F --> G["demo.js hoặc nhạc người dùng"]
  G --> H["songs → load → audio"]
  H --> I["Thời gian và thanh tiến trình"]
  H --> J["cassette.js → kích thước và góc quay"]
  H --> K["Web Audio → kim, VFD và đèn trên máy"]
```

### Từ lúc mở trang đến khi nghe tiếng nhạc

1. Trong phần đầu HTML, `theme.js` đặt màu nền theo hệ thống trước khi giao diện chính xuất hiện. Các tệp CSS thiết lập bố cục chung, kiểu riêng từng máy, đồng hồ và thanh công cụ.
2. Cuối HTML, `cassette/artwork.js` khai báo chuỗi SVG. `cassette/cassette.js` tạo khuôn băng và các hàm dựng cuộn. Các tệp `view.js` cần những hàm này để lắp băng vào cửa sổ riêng.
3. HTML nạp giao diện WM-DD, WM-2, WM-20, WM-F5, WM-100, WM-3, WM-50, WM-D3 rồi WM-D6C. WM-2 dùng lại bộ phím của WM-DD. Tệp của WM-3 tạo thêm TPS-L2. WM-D6C dùng một số chi tiết của WM-D3 nên cần nạp WM-D3 trước. Các máy chưa chọn nằm trong phần nội dung của `<template>`.
4. `wm-d3/mechanism.js` tạo hai bộ điều khiển độc lập. Ba tệp `vu/controls.js`, `vu/analog.js`, `vu/vfd.js` dựng các phần tử mà mã đo tín hiệu sẽ tìm đến.
5. `metadata.js`, `playlist.js` và `player.js` chuẩn bị bộ đọc thẻ, danh sách, phần tử âm thanh và sự kiện phím. `vu/meters.js` liên kết đồng hồ. `liquid-glass.js` cung cấp hiệu ứng cho `controls.js`.
6. `controls.js` chọn máy đầu tiên, kết nối băng với sự kiện âm thanh, tạo menu và gắn hành động cho các nút. `demo.js` chạy cuối, gọi `installDemo()`, rồi `load(0, false)` để chuẩn bị bài mà chưa tự phát.
7. Khi nhấn PLAY, bộ phát chuẩn bị Web Audio, chạy hiệu ứng phím và cho cuộn băng chuyển động. Khi tiếng phím kết thúc, `audio.play()` bắt đầu phát nhạc. Chi tiết ngoại lệ ở [mục 6](#phat).

Các thẻ script là **script cổ điển** dùng chung phạm vi toàn trang. Một hàm có thể được khai báo trước tệp chứa biến mà nó sẽ dùng về sau, miễn là lúc gọi hàm biến đó đã được khởi tạo. Không tùy tiện thêm `async`, đổi thành module hoặc đảo thứ tự script. Lỗi đầu tiên khi khởi động có thể kéo theo nhiều lỗi thiếu biến phía sau.

<a id="goc"></a>
## 4. Các tệp ở thư mục gốc

| Tệp | Nhiệm vụ và điểm nên đọc đầu tiên |
| --- | --- |
| [README.md](README.md) | Tài liệu bạn đang đọc. GitHub hiển thị tệp này ở trang kho mã. Trình phát không cần tải nó. |
| [index.html](index.html) | Khung HTML, tiêu đề thẻ trình duyệt, thanh công cụ, vị trí chèn mẫu máy và đồng hồ, nhóm phím dùng chung, thông tin bài, thanh tiến trình, danh sách, bộ chọn tệp và thứ tự nạp tài nguyên. |
| [theme.js](theme.js) | Đọc lựa chọn sáng/tối của hệ thống lúc mở trang. Việc đổi bằng nút và theo dõi thay đổi về sau nằm trong `controls.js`. |
| [styles.css](styles.css) | Màu và kiểu chữ toàn trang, kích thước vùng máy, thông tin bài, tiến trình, danh sách và các quy tắc responsive. Đọc các khối `@media` quanh mốc 740 px khi sửa bố cục điện thoại. |
| [edge-keys.css](edge-keys.css) | Hình và trạng thái nhấn của các phím cạnh máy dùng chung cho TPS-L2, WM-3, WM-50 và WM-100. Vị trí cụ thể còn phụ thuộc CSS của từng mẫu. |
| [liquid-glass.css](liquid-glass.css) | Hình dạng, viền, lớp kính, bóng, màu chữ đang chọn, độ phồng, thanh trượt, bảng nổi và trạng thái sáng/tối của các điều khiển. |
| [liquid-glass.js](liquid-glass.js) | `setupLensPicker()` xử lý chọn và kéo. `setupLiquidMotion()` điều khiển độ đàn hồi. `setupPanel()` tính vị trí, mở/đóng và chuyển tiêu điểm. Các hàm được sử dụng qua `LiquidGlass`. |
| [controls.js](controls.js) | Điều phối giao diện. `models` ghép tên, thân, biểu tượng, âm phím, mặt có băng và hướng quay. `chooseView()` đổi mặt, `selectModel()` chọn hiệu ứng, `swapModel()` thay máy. Cũng nối nút cửa sổ băng, giao diện sáng/tối, menu và bộ chọn VU. |
| [player.js](player.js) | Trạng thái bài và âm thanh. `load()`, `play()`, `stopMusic()`, `beginWind()`, `releaseWind()` điều khiển phát. `importMusic()` nhập nhạc, `render()` dựng danh sách, `update()` và `draw()` cập nhật thời gian và tiến trình. |
| [metadata.js](metadata.js) | `readInfo()` đọc dữ liệu nhị phân của tệp. `showInfo()` chọn tên, nghệ sĩ, album để hiển thị và kiểm tra bài hiện hành trước khi áp dụng kết quả đọc bất đồng bộ. |
| [playlist.js](playlist.js) | `reorderHandle()` tạo tay nắm. `positionTrack()` tính vị trí khi kéo. `moveTrack()` cập nhật thứ tự. `finishReorder()` hoàn tất hoặc hủy. Việc phát và xóa bài nằm trong `player.js`. |
| [demo.js](demo.js) | Đưa bài mẫu vào playlist ngay khi khởi động, dùng thông tin có sẵn trong HTML và cho trình duyệt tải nhạc ngầm. |

### Khi đổi mặt hoặc đổi máy

`chooseView()` đổi lớp `rear` trên vùng chính, cập nhật `aria-pressed` của hai nút và `aria-hidden` của hai mặt. Bấm vùng trống chỉ đổi mặt khi điểm bấm nằm trong thân máy và sự kiện không xuất phát từ nút.

`swapModel()` cất hai mặt cũ vào `DocumentFragment`, đưa hai mặt mới vào vùng `.machine`, di chuyển nút `#tapeKey` đến mặt có băng và gọi `bindTape()`. Sau đó nó đổi bộ âm thanh, lớp CSS trên `body`, cơ cấu máy, biểu tượng, tên máy và chọn Front. Các phần tử đang phát nhạc và đồng hồ vẫn ở nguyên trên trang.

`selectModel()` ưu tiên View Transitions nếu trình duyệt hỗ trợ. `revealModel()` dùng Web Animations cho độ mờ, kích thước và vị trí các vùng bị dịch chuyển. Khi bật giảm chuyển động hoặc thiếu API cần thiết, trang có thể đổi máy trực tiếp.

<a id="glass"></a>
## 4.1. Liquid Glass được tạo như thế nào?

Hiệu ứng kính được dựng ngay trong trình duyệt bằng HTML, CSS, JavaScript và Web Animations. Cảm giác như giọt nước đến từ ba yếu tố phối hợp với nhau. Viền và bóng tạo chiều sâu. Một vùng cắt di động làm thay đổi màu nội dung bên trong. Mô hình lò xo làm bề mặt co giãn theo vận tốc tay. Đây là mô phỏng thị giác lấy cảm hứng từ iOS, không dùng thư viện giao diện của Apple hay tính khúc xạ quang học thật.

### Ba tệp phối hợp với nhau

| Tệp | Câu hỏi mà tệp này giải quyết |
| --- | --- |
| [liquid-glass.css](liquid-glass.css) | Ánh sáng nằm đâu, viền dày bao nhiêu, chữ màu gì, vùng chọn rộng và cao thế nào, chuyển tiếp trong bao lâu? |
| [liquid-glass.js](liquid-glass.js) | Tay vừa bấm hay kéo, đang chuyển động theo hướng nào, thả ở đâu, kính còn dao động bao lâu và menu mở từ vị trí nào? |
| [controls.js](controls.js) | Sau khi chọn nửa bên phải, ứng dụng phải hiện mặt sau, bật chế độ tối hay chuyển sang VFD? |

Ví dụ thực tế trong `controls.js` cho thấy một bộ chọn có thể điều khiển ba chức năng khác nhau.

```js
const syncViewLabels = LiquidGlass.picker($('.views'), chooseView);
LiquidGlass.picker($('#theme'), paintTheme);
LiquidGlass.picker($('.mode-picker'), digital => chooseMeter(digital ? 'vfd' : 'analog'));
```

`picker` nhận một phần tử chứa **hai nút** và hàm xử lý lựa chọn. Nó truyền `false` cho bên trái, `true` cho bên phải. Hàm xử lý cập nhật trạng thái thật, bao gồm `aria-pressed`. CSS đọc trạng thái này để biết vị trí nghỉ. Giá trị trả về của `picker` là hàm đồng bộ bản sao nhãn. Vì biểu tượng Front/Back thay đổi theo máy, `swapModel()` gọi lại `syncViewLabels()` sau khi thay SVG.

### Cách dựng một thanh kính từ dưới lên

1. **Nền và viền.** Nền bán trong suốt cho thấy màu phía dưới. Ở các bề mặt có `backdrop-filter`, trình duyệt làm mờ và tăng độ bão hòa của phần nằm sau kính. Ví dụ bảng nổi dùng `blur(24px) saturate(165%)`. Các lớp `linear-gradient` và `radial-gradient` tạo vùng sáng chéo và đốm sáng. Mặt nạ CSS giữ lại viền mảnh ở mép.
2. **Nút thật.** Hai nút gốc chứa chữ và SVG, nhận thao tác chuột, cảm ứng, bàn phím và cung cấp tên cho trình đọc màn hình.
3. **Nhãn thứ hai.** `setupLensPicker()` sao chép nội dung hai nút vào `.lens-labels`. Bản sao có `aria-hidden="true"` và `pointer-events: none` để tránh đọc hay bấm trùng. Chữ và biểu tượng trong lớp này dùng `--water-ink`, màu #007aff ở nền sáng và #69baff ở nền tối.
4. **Vùng chọn.** `.lens-labels::before` vẽ nền xám `--selection`. `clip-path: inset(... round 99px)` cắt cả nền lẫn nhãn thứ hai thành một viên thuốc. Khi vùng cắt lướt qua một chữ, chỉ phần chữ bên trong đổi sang xanh. Phần còn lại vẫn là chữ gốc.
5. **Khi nhấn.** `::after` phủ thêm lớp sáng và bóng lõm `--rim`. Độ hiện của lớp này tăng theo `--lens-stretch`. Chữ trong kính phóng tối đa 14%. Bóng ngoài tạo cảm giác kính nhấc lên. Lúc kéo, hai bóng chữ xanh và hồng rất nhỏ dịch ngược chiều để gợi ánh sáng tách màu ở mép.

**Ví dụ về vùng cắt.** Giả sử bề rộng hữu dụng sau khi trừ đệm là 200 px và tạm bỏ qua co giãn. Vị trí 0 để lộ đoạn 0–100 px, vị trí 0,5 để lộ 50–150 px và vị trí 1 để lộ 100–200 px. Hai bộ nhãn nằm thẳng hàng suốt quá trình. Nhờ vậy màu thay đổi liên tục theo mép kính dù giá trị lựa chọn cuối cùng chỉ có hai trạng thái.

### Từ lúc ấn Back đến lúc thả chuột

| Thời điểm | JavaScript và CSS phối hợp ra sao |
| --- | --- |
| Đang ở Front | `--lens-position` ở 0. Nửa trái hiện nhãn xanh trên nền xám. |
| Nhấn Back | `pointerdown` gọi hàm chọn ngay, ghi khoảng cách từ con trỏ đến tâm nút và gọi `setPointerCapture()`. Con trỏ có thể tiếp tục kéo dù ra ngoài nút. |
| Chỉ bấm nhanh | `data-glide` dùng đường cong `cubic-bezier(.26,.04,.17,1)` trong 380 ms. Hoạt ảnh `glass-glide` biến đổi `--tap-flow` trong 360 ms. Khi đổi lựa chọn, trạng thái phồng giữ tối thiểu khoảng 225 ms, so với 155 ms khi bấm lại lựa chọn hiện tại. |
| Kéo ngay khi kính còn đang trượt | Dịch ngang dưới 3 px vẫn được xem là bấm. Khi vượt ngưỡng, mã đọc vị trí đang thấy, bỏ `data-glide` và chuyển sang `data-dragging`. Nếu chênh hơn 0,12 hành trình, `--pickup` giảm từ 1 về 0 trong 125 ms để bắt kịp tay. |
| Đang kéo | `moveLens()` trừ độ lệch lúc đặt tay, chia cho hành trình hai nút rồi giới hạn kết quả trong 0–1. Vị trí đi theo tay, hình dạng chịu ảnh hưởng của vận tốc. |
| Thả | Từ 0,5 trở lên chọn bên phải. Dưới 0,5 chọn bên trái. Mã xóa vị trí tạm và chặn sự kiện click trùng do trình duyệt phát sau thao tác kéo. Click bàn phím vẫn được xử lý. |

Các khai báo `@property` cho phép trình duyệt nội suy biến CSS dạng số. Công thức rút gọn bên dưới cho thấy vì sao đang trượt vẫn có thể chuyển sang kéo mà không nhảy thẳng tới đích.

```text
vị trí hiển thị = đích + (vị trí lúc bắt đầu kéo − đích) × pickup
pickup = 1    → còn ở vị trí đang nhìn thấy
pickup = 0,5  → ở giữa hai vị trí
pickup = 0    → theo đích mới
```

### Độ sóng sánh đến từ đâu?

Trong `setupLiquidMotion()`, hàm `driveSpring()` đo quãng di chuyển ngang và khoảng thời gian giữa hai mẫu. Hàm `tanh` giới hạn tốc độ quy đổi để một cú vẩy mạnh không làm méo kính quá mức. `tick()` chạy theo `requestAnimationFrame`, dùng thời gian thật giữa hai khung hình, giới hạn ở 32 ms và chia thành các bước nhỏ. Mô hình tính gần đúng như sau.

```js
// h là thời gian một bước nhỏ, tính bằng giây
speed = Math.tanh(distance / elapsed / 0.58);
velocity += ((speed - stretch) * 420 - velocity * 15.6) * h;
stretch += velocity * h;
```

- `speed` là mục tiêu do tay tạo ra. `stretch` là độ biến dạng hiện tại. `velocity` cho phép kính tiếp tục chuyển động sau khi tay đã chậm lại.
- Hệ số **420** kéo biến dạng về mục tiêu. Hệ số **15,6** hãm dao động. Sau 32 ms không có mẫu di chuyển mới, mục tiêu suy giảm theo hàm mũ. Khi thả, mục tiêu trở về 0. Lò xo vẫn có thể vượt qua điểm cân bằng rồi mới dừng.
- `--flow` nhận độ lớn tuyệt đối, tối đa 1. `--drift` giữ hướng trái/phải và được giới hạn trong ±1,15. Khi tổng độ lớn của ba biến chuyển động dưới 0,003, mã dừng vòng lặp và gỡ hai biến CSS tạm.
- CSS dùng `--wide` và `--tall` để tăng chiều ngang và giảm bớt chiều cao khi kéo nhanh. `--lag` dịch mép kính theo hướng chuyển động. Khi giữ yên, kính còn phồng vì `data-pressed` vẫn tồn tại nhưng độ sóng giảm dần.

### Chuột, trackpad và thanh VU

`wheel` đo khoảng cách thực giữa tâm hai nút. Vuốt ngang dùng `-deltaX`. Với thao tác được nhận diện là con lăn rời, mã dùng `deltaY`. Sự kiện theo pixel được chia cho hành trình, theo dòng được chia cho 3, theo trang được quy về một bước. Mã giữ trục chính của chuỗi vuốt để hạn chế nhiễu chéo và để thao tác dọc trên trackpad tiếp tục cuộn trang. Việc phân biệt dựa trên dữ liệu sự kiện nên có thể khác giữa thiết bị.

Sau 150 ms không có sự kiện mới, `finishScroll()` chốt lựa chọn gần nhất. Khi cuộn, tâm kính theo trực tiếp vị trí tích lũy. Một nấc chuột lớn có thể được làm dịu trong 140 ms. Mẫu đầu tiên dùng khoảng thời gian ước tính 1/60 giây nếu chưa từng bấm chuột.

Thanh VU vẫn là `input[type=range]`. `LiquidGlass.slider()` thêm chuyển động cho núm. CSS vẽ rãnh bằng gradient, vẽ chấm mặc định bằng gradient tròn và tạo núm cho WebKit lẫn Firefox. `vu/meters.js` chịu trách nhiệm thay đổi dB. Đổi hình dạng núm trong CSS không làm đổi độ nhạy.

### Vì sao một nút có thể biến thành cả menu?

`LiquidGlass.panel()` dùng chung cho chọn máy, VU, Playlist và Add music. `setupPanel()` đo kích thước nút và bảng đích. `morph()` tạo bốn hoạt ảnh đồng thời cho vỏ bảng, nội dung, nút gốc và nhãn nút. Vỏ lớn dần bằng `scale(sx, sy)`. Nội dung được bù tỷ lệ theo hai trục bằng `zoom / sx` và `zoom / sy`, đồng thời giảm mờ từ 8 px về 0. Bán kính cũng được bù theo từng trục để góc bo giữ dáng.

Bảng thường mở trong 480 ms. Ở khoảng 69% hành trình, chiều cao đạt 101,6% rồi hạ về 100%, tạo nhịp nảy nhẹ. Add music dùng 360 ms và bỏ hai mốc chờ đầu. Menu mở ngang khi màn hình rộng hơn 740 px và xếp dọc trên màn hình hẹp hơn. Cả hai cách đều cuộn trang nếu cần để giữ khoảng cách 14 px với mép màn hình. Khi đóng, hoạt ảnh chạy ngược với tốc độ 1,35×. Đổi ý giữa chừng sẽ đảo chiều hoạt ảnh đang chạy.

`aria-expanded` báo trạng thái nút, `inert` ngăn bấm vào bảng đang đóng và `hidden` ẩn hẳn khi kết thúc. Bấm ngoài bảng, Escape hoặc bấm vùng trống trong bảng sẽ đóng. Nhãn VU sensitivity và số dB cũng được tính là vùng trống. Thao tác kéo bắt đầu trên một điều khiển được ghi nhớ để khi thả ra ngoài điều khiển không vô tình đóng bảng.

| Muốn chỉnh | Tìm trong mã |
| --- | --- |
| Nền, màu chữ, viền, độ trong | `--glass`, `--glass-ink`, `--selection`, `--water-ink`, `--rim` và quy tắc theme tối trong CSS. |
| Độ phồng của lựa chọn và nút tên máy | `--wide`, `--tall`, `--lens-stretch`. Nút tên máy có quy tắc riêng, tăng tỷ lệ tối đa 4,5%. |
| Tốc độ khi bấm | `[data-glide]`, `@keyframes glass-glide` trong CSS và thời gian giữ trong `tap()`, `release()` của JS. |
| Độ nảy khi kéo | `driveSpring()`, `tick()` trong JS. Thử cả kéo chậm, đảo hướng nhanh và giữ yên. |
| Điểm phản sáng | `highlight()` cập nhật `--shine` trên các nút được đăng ký. Bảng playlist không được gắn phản sáng chạy theo chuột trên toàn bảng. |
| Độ phồng núm VU | `--thumb-shape` và các quy tắc riêng cho núm thanh trượt trong CSS. |
| Chuyển động của menu | Mảng `frames` trong `morph()`. Mỗi hàng lần lượt chứa mốc thời gian, rộng, cao, độ dịch, bán kính, độ phóng nội dung, độ mờ và độ hiện. |

Khi hệ thống bật **Reduce Motion**, mã bỏ qua chuyển động lò xo và hiệu ứng mở bảng, đồng thời CSS hạn chế các chuyển tiếp. Khi kiểm tra màu hoặc thao tác, thử cả hai trạng thái này.

<a id="nhac"></a>
## 5. Bài mẫu, nhập nhạc và danh sách phát

### Bài mẫu và tệp do bạn chọn

Tên bài **Complicated Heart**, nghệ sĩ, album và số **1** trên nút playlist có sẵn trong [index.html](index.html). Khi khởi động, [demo.js](demo.js) dùng các thông tin này để tạo mục đầu tiên trong playlist. Qua HTTP, trình phát đọc trực tiếp [tệp M4A](music/complicated-heart.m4a). Bạn có thể mở playlist hoặc nhấn PLAY ngay cả khi mạng chậm.

Khi mở trực tiếp từ ổ đĩa, trình duyệt có thể chặn Web Audio đọc tệp từ đường dẫn `file://`. [Công cụ đóng gói](tools/pack-local-demo.cjs) lưu bài mẫu M4A và các tệp `stop.wav` vào `music/demo.local.js`. Gói hiện có dung lượng khoảng 9,7 MB và được bỏ qua khi dùng Git. Nếu đang dùng gói cũ hoặc vừa thay tiếng STOP, chạy lại `node tools/pack-local-demo.cjs`. Trình phát tạo một `Blob` cho bài mẫu, giống nguồn nhạc thêm bằng **Add music**. Bấm STOP hoặc thêm bài khác trong lúc chuẩn bị sẽ hủy yêu cầu phát đang chờ.

Trình duyệt tự tải nhạc ngầm theo `preload="auto"`. Tùy kết nối và chế độ tiết kiệm dữ liệu, bạn có thể phải đợi một chút để nghe tiếng sau khi nhấn PLAY. Thời lượng hiện khi trình duyệt đọc được thông tin âm thanh. Khi tua ngược có tiếng qua HTTP, trình phát mới yêu cầu toàn bộ dữ liệu để giải mã và đảo mẫu âm thanh.

Khi bạn thêm nhạc, các bước sau diễn ra trong [player.js](player.js).

1. **Nhận tệp.** Hai ô chọn tệp phục vụ chọn nhiều bài và chọn thư mục. Thả từ máy tính sử dụng `DataTransfer`. Trình duyệt có hỗ trợ đọc mục thư mục sẽ cho phép `readMusicEntry()` đi qua thư mục con và đọc nhiều đợt cho đến khi hết mục. Khi chọn thư mục, trang sắp xếp đường dẫn có xét phần số, để bài 2 đứng trước bài 10.
2. **Lọc.** `isMusicFile()` bỏ tệp rỗng, tên bắt đầu bằng `._` và danh sách M3U, M3U8, PLS, CUE. Trang nhận MIME dạng `audio/*` hoặc phần mở rộng quen thuộc như MP3, M4A, AAC, WAV, FLAC, OGG, OPUS, AIFF, ALAC, WEBA và WMA. Trình duyệt vẫn cần hỗ trợ codec bên trong.
3. **Thay bài mẫu.** Nếu không có tệp hợp lệ, menu báo lỗi và giữ bài mẫu. Khi có tệp phù hợp, `demoDownload.abort()` hủy yêu cầu tải dữ liệu tua ngược nếu có. Đổi nguồn âm thanh sẽ dừng tải bài mẫu. Nếu danh sách chỉ chứa demo, mã bỏ demo rồi thêm các bài mới. Những lần nhập tiếp theo nối vào cuối danh sách.
4. **Quét thẻ.** Tối đa ba tác vụ đọc song song. Thanh tiến trình tính theo số tệp đã xử lý chia tổng số tệp, làm tròn xuống phần trăm nguyên. Ví dụ đã xử lý 3/4 tệp sẽ hiện 75% dù tệp cuối lớn hơn ba tệp đầu cộng lại. Đây là tiến độ đọc tại máy.
5. **Mở bài.** `load()` tạo một địa chỉ tạm bằng `URL.createObjectURL()` nếu nguồn là tệp. Khi đổi bài, trang thu hồi địa chỉ `blob:` cũ, bỏ bộ đệm âm thanh đảo ngược và đặt lại góc khởi động của băng.

Trên WebKit của Apple, tệp WAV 8 kHz có thể phát mà không đưa tín hiệu đến bộ đo. Khi chọn bài, `playableWave()` nhờ trình duyệt chuyển tạm âm thanh mono hoặc stereo sang WAV 32 kHz trong bộ nhớ. Tên bài và thông tin thẻ vẫn lấy từ tệp gốc. Nếu bạn đổi bài trong lúc chuyển, kết quả cũ sẽ được bỏ qua.

### Cách đọc tên bài, ca sĩ và album

[metadata.js](metadata.js) đọc những đoạn byte cần thiết bằng `File.slice()`. Các nhánh xử lý nhận diện cấu trúc dữ liệu đầu tệp và một số thẻ cuối tệp.

| Loại dữ liệu | Nơi tìm thông tin |
| --- | --- |
| ID3 | Đọc khung văn bản ID3v2. Nếu còn thiếu trường, thử thẻ ID3v1 ở 128 byte cuối. |
| FLAC | Duyệt các khối metadata để tìm Vorbis Comment. |
| Ogg Vorbis, Opus | Ghép các đoạn gói để đọc Vorbis Comment hoặc OpusTags. |
| MP4, M4A | Duyệt các hộp `moov`, `udta`, `meta`, `ilst` và dữ liệu từng trường. |
| RIFF/WAV, FORM/AIFF | Đọc các khối phù hợp như LIST/INFO, NAME, AUTH hoặc ID3 nhúng. |

Tên bài ưu tiên thẻ tiêu đề, sau đó dùng tên tệp bỏ phần mở rộng. Ca sĩ ưu tiên `artist`, rồi `albumartist`. Dòng ca sĩ hay album trống sẽ được ẩn để phần dưới dồn lên. **Trong playlist**, mỗi dòng dùng tên tệp bỏ đuôi. Vì vậy tên trong danh sách có thể khác tiêu đề lớn của bài.

`tagCache` là một `WeakMap` gắn kết quả đọc đang chờ với từng đối tượng tệp. Nếu người nghe chuyển bài rất nhanh, `showInfo()` kiểm tra `songs[index] === file` trước khi thay chữ để kết quả đến muộn của bài cũ không ghi đè bài mới.

### Vì sao kéo đổi thứ tự không làm bài phát lại?

Giả sử danh sách là A, B, C và đang nghe B tại 01:20. Kéo C lên đầu tạo thứ tự C, A, B. `moveTrack()` nhớ đối tượng B, đổi mảng bằng `splice()`, tìm lại chỉ số của B và di chuyển dòng HTML đã có. Chỉ số B đổi từ 1 sang 2 nhưng nguồn âm thanh vẫn giữ nguyên, nên bài tiếp tục từ 01:20.

Khi xóa bài đang chọn, trang chọn bài ở cùng vị trí mới hoặc bài cuối nếu vừa xóa dòng cuối. Xóa hết sẽ gỡ nguồn âm thanh. Khi một bài kết thúc tự nhiên, trang tự phát bài kế tiếp nếu còn, nếu hết danh sách sẽ kích hoạt **Auto Stop**.

<a id="phat"></a>
## 6. Phát, dừng và tua

| Biến trong [player.js](player.js) | Vai trò |
| --- | --- |
| `songs`, `index` | Danh sách hiện tại và chỉ số tính từ 0. Giá trị −1 biểu thị chưa có bài được chọn. |
| `audio`, `url` | Phần tử phát nhạc và nguồn hiện tại. `currentTime` là vị trí tính bằng giây, `duration` là tổng thời lượng. |
| `starting` | Lần khởi động đang đợi tiếng PLAY kết thúc. Lưu đoạn âm phím, thời điểm tính góc gần nhất và hàm dọn sự kiện. |
| `wind` | Trạng thái tua gồm hướng, thời điểm bắt đầu, vị trí xuất phát, phím đang giữ và trạng thái phát trước khi tua. |
| `context`, `reverseBuffer` | Ngữ cảnh Web Audio và dữ liệu âm thanh đảo chiều dành cho bài hiện tại. |
| `keySounds` | Bộ âm phím của máy đang hiện. WM-D6C lấy `play` từ `wm3Sounds`, giữ `stop` và `wind` từ `ddSounds`. |

### PLAY và STOP

- `startWithClick()` gài phím và phát WAV. Băng quay ngay trong khoảng chờ nhờ `spinUp()`. Khi nhận `ended` của âm phím, hàm `finish()` mới gọi `play()`. Nếu WAV lỗi, bị từ chối phát hoặc không kết thúc sau 2,5 giây, mã có đường dự phòng để tiếp tục.
- STOP hủy lần khởi động đang chờ, kết thúc tua và gọi `audio.pause()`. Không đặt `currentTime` về 0. Hiệu ứng nhấn STOP giữ khoảng 180 ms để chạm nhanh trên trackpad vẫn nhìn thấy.
- Chọn bài trực tiếp trong danh sách hoặc chuyển tự động ở cuối bài đi qua `load(i, true)`. Đường này gọi `play()` trực tiếp vì người dùng không bấm phím cơ.
- Tiếng phím luôn dùng `volume = 1`. Nhạc qua Web Audio có bộ chỉnh âm lượng riêng. Âm lượng nghe thực tế còn phụ thuộc bản ghi và âm lượng thiết bị. Các WAV đã xử lý sẵn theo mức FX 100% của phiên bản có thanh điều chỉnh. Đổi độ nhạy VU không đổi âm lượng.

### Chọn vị trí trước lần phát đầu tiên

Trên Safari iPhone, bạn có thể mở trang, chờ thời lượng bài hiện ra, kéo thanh tiến trình đến **02:04** rồi nhấn PLAY. Bạn sẽ nghe tiếng phím, sau đó nghe nhạc từ đoạn vừa chọn. Nếu kéo nhiều lần trước khi phát, lần chọn cuối cùng có hiệu lực.

Một số phiên bản WebKit có thể hiển thị đúng thời gian đã chọn nhưng vẫn giải mã nhạc từ giây đầu nếu trang đặt `audio.currentTime` trước khi phát. Trình phát xử lý lần đầu của mỗi bài theo các bước sau.

1. **Xem trước vị trí.** Khi bài chưa phát, [player.js](player.js) lưu mốc chọn trong `queuedSeek`. Hàm `tapeTime()` trả về mốc này cho thanh tiến trình, [hai cuộn băng](cassette/cassette.js) và [bộ đếm D3/D6C](wm-d3/mechanism.js). Việc kéo thanh chưa buộc trình duyệt giải mã bài.
2. **Khởi động trong im lặng.** Khi PLAY bắt đầu phát bài có mốc chờ, `prepareFirstSeek()` tạm đưa hệ số khuếch đại của `vuBus` về 0, hoặc dùng `audio.muted` nếu chưa có đường âm thanh Web Audio. Tiếng phím vẫn phát riêng.
3. **Tua và xác nhận.** Các sự kiện `playing`, `seeked` và `timeupdate` gọi `applyFirstSeek()`. Khi có dữ liệu và trình duyệt đã kết thúc thao tác tua, mã kiểm tra thời gian thực của bài. Mốc được chấp nhận từ 0,05 giây trước đến dưới 1 giây sau vị trí yêu cầu để tính cả thời gian nhạc đã chạy trong lúc chờ sự kiện.
4. **Mở tiếng.** `clearQueuedSeek()` khôi phục mức âm thanh trước đó, xóa hẹn giờ và bỏ mốc chờ. Đồng hồ và cuộn băng tiếp tục theo `audio.currentTime`. Đổi bài cũng xóa mốc cũ để bài mới không bắt đầu nhầm đoạn.

Mã thử đặt vị trí tối đa ba lần. Nếu sau 8 giây vẫn chưa xác nhận được, máy dừng và hiện **Unable to seek. Try again.** Hãy chọn lại vị trí rồi nhấn PLAY. Khi bài đã phát thành công, những lần kéo tiếp theo cập nhật trực tiếp thời gian phát.

### Auto Stop

Trên điện thoại, trình duyệt có thể chặn tiếng phím nếu bộ hẹn giờ khởi động một phần tử âm thanh riêng. Khi phát hoặc tua, `prepareStopSound()` chuẩn bị tệp WAV của máy đang dùng. Đến lúc nhả phím, `playAutoStopSound()` dùng chung `AudioContext` với trình phát và đưa tiếng STOP thẳng ra loa hoặc tai nghe. Vì vậy, chỉnh âm lượng trên thân máy không làm thay đổi tiếng phím và tiếng phím không tác động lên VU hoặc PEAK.

Khi phát hết bài cuối, tua nhanh đến cuối bài hoặc tua ngược về đầu bài, `reachTapeEnd()` dừng chuyển động ngay và giữ các phím đang gài trong khoảng 2 giây. Sau đó `stopMusic()` nhả phím và phát tiếng STOP của máy đang hiển thị. Khi chỉ tua từ trạng thái dừng, phím tua được giữ và nhả, PLAY vẫn ở vị trí nghỉ. Tua đến ranh giới bài không tự chuyển bài.

Nhấn STOP trong khoảng chờ sẽ nhả phím ngay và hủy hẹn giờ. Đổi bài, kéo thanh tiến trình hoặc tua theo hướng ngược lại cũng hủy lần Auto Stop đang chờ. Cửa sổ băng vẫn dùng để phát hoặc dừng. Phím PLAY và phím cách chỉ gọi `pressPlay()`. Trên WM-3 và WM-D6C, Auto Stop không bật nắp. Nhấn STOP khi đã dừng mới mở nắp.

### Hai cách tua 10×

| Tình huống | Cách xử lý |
| --- | --- |
| FF khi đang phát | Trình phát tạm tắt tính năng giữ cao độ khi tua 10× để WebKit tiếp tục phát. Nếu bộ giải mã bị chậm hơn nửa giây thao tác tua, băng tiếp tục tua theo thời gian thực, có thể không có tiếng cho đến khi nhả phím. |
| REW khi đang phát | Tạm dừng nguồn chính. `reverseSound()` giải mã bài, đảo thứ tự mẫu trong từng kênh rồi phát bộ đệm đảo với tốc độ 10×. |
| FF hoặc REW khi đang dừng | Di chuyển vị trí mà không cần phát bài. |
| Kết thúc tua | `releaseWind()` dọn bộ hẹn giờ, dừng nguồn đảo, trả tốc độ về 1 và xét trạng thái trước khi tua cùng công tắc PAUSE. |

Với tua thủ công, `windPosition()` dùng **vị trí đầu + hướng × thời gian đã qua × 10**. Sau 2 giây REW từ 01:00, đích là 00:40. Mã cập nhật nguồn âm thanh theo nhịp khoảng 35 ms, còn phần hình dùng thời điểm của khung hình. Vị trí bị giới hạn trong thời lượng bài. Chuyển khỏi cửa sổ hoặc ẩn thẻ trình duyệt sẽ kết thúc thao tác tua.

Để hạn chế bộ nhớ, `reverseSound()` bỏ qua giải mã đảo khi bài dài hơn 1.200 giây (20 phút). Nếu không đọc được dữ liệu hoặc trình duyệt không giải mã được, vị trí vẫn lùi. Đây là lý do có thể thấy băng tua mà không nghe tiếng nhạc đảo.

### Thanh tiến trình có phải sóng âm thật?

Các cột do `draw()` vẽ trên Canvas bằng tổ hợp sin và cos theo số thứ tự cột. Chiều cao là họa tiết minh họa. Vị trí vạch và phần được tô màu lấy từ thời gian phát thật. `ResizeObserver` giúp vẽ lại khi vùng hiển thị đổi kích thước. Phép đo biên độ âm thanh thật nằm ở [bộ VU](#vu).

<a id="bang"></a>
## 7. Băng cassette và chuyển động của hai cuộn

| Tệp trong [cassette/](cassette/) | Vai trò |
| --- | --- |
| [tape.svg](cassette/tape.svg) | Hình nguồn của băng TDK MA-X46, phần cửa sổ, nhãn, vùng cắt và vị trí hai cuộn. Sửa tại đây khi đổi thiết kế băng chung. |
| [reel.svg](cassette/reel.svg) | Các định nghĩa SVG dùng lại cho cuộn, chất liệu, trục và ổ đỡ. Thay đổi họa tiết quay ở đây có thể ảnh hưởng cả mười máy. |
| [build.cjs](cassette/build.cjs) | Công cụ Node.js thay các tham chiếu cuộn và ổ đỡ trong `tape.svg` bằng ảnh `wheel.png` và `bearing.png`, giữ nguyên tâm quay và kích thước. |
| [artwork.js](cassette/artwork.js) | Kết quả sinh tự động chứa chuỗi `cassetteMarkup`. Trang dùng chuỗi này để tạo SVG ngay cả khi mở tệp trực tiếp. Sửa tay sẽ bị ghi đè trong lần tạo kế tiếp. |
| [cassette.css](cassette/cassette.css) | Quy tắc hiển thị dùng chung của băng. Kiểu riêng như kích thước cửa sổ, góc đặt và lớp kính nằm cùng mẫu máy. |
| [cassette.js](cassette/cassette.js) | Tạo và gắn băng, liên kết hai cuộn, tính bán kính, góc quay, đồng bộ với âm thanh và dừng hoạt ảnh khi không còn cần thiết. |

### Hình tĩnh và phần chuyển động

`createCassette()` sao chép khuôn SVG. `mountVerticalTape()` lấy các phần cần dùng cho cửa sổ chéo WM-100, giữ nguyên khoảng cách hai trục và tỷ lệ cuộn của WM-D6C. `bindTape()` tìm bốn phần tử của máy đang hiện. `#supply` và `#takeup` biểu diễn lượng băng. `#wheelL` và `#wheelR` là hai phần quay. Chỉ máy hiện hành nằm trong tài liệu nên các mẫu có thể dùng lại cùng ID.

### Vì sao một cuộn nhỏ dần và cuộn kia lớn dần?

Băng quấn thành nhiều lớp. Chiều dài băng tỷ lệ với diện tích vành tròn quanh lõi, do đó phải nội suy **bình phương bán kính**. Trong `reelRadii()`, gọi p là phần bài đã phát từ 0 đến 1, R là bán kính đầy và r là bán kính lõi.

```text
A = R² − r²
bán kính cuộn nhả = √(R² − A × p)
bán kính cuộn thu = √(r² + A × p)
```

| Vị trí | Cuộn nhả | Cuộn thu |
| --- | --- | --- |
| Đầu bài | R | r |
| Giữa bài | √((R² + r²) / 2) | √((R² + r²) / 2) |
| Cuối bài | r | R |

Cả mười máy dùng chung r = 174, R = 268 và khoảng cách hai trục 542 đơn vị SVG theo mẫu WM-D6C. Cửa sổ mỗi máy cắt phần băng nhìn thấy theo hình dáng riêng. WM-50 có lớp kính khói tối giảm độ sáng và độ bão hòa màu nhưng vẫn giữ nét các chi tiết trên băng. Cả hai cuộn phải bằng nhau ở giữa bài. Đây là phép thử nhanh khi nghi ngờ hình băng bị lệch.

`tapePose()` chuyển thời gian thành góc theo bán kính thay đổi. Cùng một vận tốc băng, cuộn nhỏ phải quay nhanh hơn cuộn lớn. `tapeSpeed = 560` là hằng số mô phỏng bằng đơn vị hình vẽ. `phaseL` và `phaseR` giữ góc quay thêm trong tiếng khởi động để nhạc vẫn bắt đầu đúng vị trí. WM-100 dùng `clockwise: true` để khớp hướng FWD.

### Cách giữ chuyển động đều

1. `connectTape()` lắng nghe phát, dừng, thay đổi tốc độ, nhảy thời gian và trạng thái hiển thị. `refreshTape()` chỉ đặt lịch nếu chưa có khung hình đang chờ.
2. `showTape()` dùng thời gian phát hoặc vị trí tua tính tại chính khung hình đó. Bán kính chỉ được ghi lại khi thay đổi sau khi làm tròn đến 0,25 đơn vị SVG.
3. `runHubMotion()` lấy mẫu đường góc theo thời lượng, từ 32 đến 1.200 khoảng. Góc được giữ liên tục qua 360° để tránh quay ngược khi nội suy. Web Animations chạy hai chuyển động trên cùng mốc thời gian. Khi chỉ đổi tốc độ hoặc tua, mã có thể dùng lại đường góc.
4. Cứ khoảng 500 ms, mã so đồng hồ hoạt ảnh với thời gian bài. Sai lệch trên 20 ms được hiệu chỉnh nhẹ với mức bù tối đa ±0,02 vào tốc độ. Khi vượt 120 ms nhân trị tuyệt đối tốc độ, mã đặt lại mốc thời gian.
5. WM-20 đặt hai tâm quay vào `.hub-layer` riêng để kính và phần tĩnh không phải quay theo. Khi chưa sẵn sàng chạy hoạt ảnh, đang khởi động hoặc thiếu API, `turnHub()` đặt góc trực tiếp.
6. Khi băng khuất, hoạt ảnh cuộn được hủy. Máy có bộ đếm vẫn có thể cần cập nhật số. Khi thẻ bị ẩn, mã ngừng vẽ băng và đồng bộ lại khi trở về.

<a id="vu"></a>
## 8. Đồng hồ VU và màn hình VFD

| Tệp trong [vu/](vu/) | Vai trò |
| --- | --- |
| [controls.js](vu/controls.js) | Dựng nút VU, bảng độ nhạy, thanh `#vuTrim`, nút đặt lại, số dB và bộ chọn Analog/VFD. Đây là nơi khai báo mặc định −7 dB, dải −18 đến +12 dB, bước 0,5 dB. |
| [analog.js](vu/analog.js) | Tạo hai mặt đồng hồ và kim SVG. Kim nằm trên nền tĩnh để có thể xoay riêng từng kênh. |
| [meter.png](vu/meter.png) | Ảnh nền đồng hồ đã dựng sẵn, dùng lại cho cả hai kênh. Khi chỉnh mặt số, cần kiểm tra cả bảng góc `graduations`. |
| [vfd.js](vu/vfd.js) | Dựng thang số, ký hiệu và hai hàng ô sáng bằng mã. Mỗi hàng có 25 ô. Vì thế không cần tệp ảnh chụp màn hình VFD. |
| [styles.css](vu/styles.css) | Định dạng mặt đồng hồ, vị trí kim, màu nền VFD, ô đang sáng và vùng sáng giữ đỉnh. |
| [meters.js](vu/meters.js) | Khởi tạo Web Audio, lấy mẫu hai kênh, tính độ lệch kim, đỉnh tín hiệu và cập nhật đồng hồ, VFD cùng đèn trên máy. |
| [demo-levels.js](vu/demo-levels.js) | Dữ liệu dự phòng khi mở trực tiếp mà thiếu gói âm thanh. Mỗi 10 ms lưu mức trung bình trị tuyệt đối và mức đỉnh của từng kênh trái, phải. |

### Tín hiệu đi đâu?

Bài mẫu qua HTTP, bài mẫu đã đóng gói trên máy và nhạc thêm bằng **Add music** đều dùng chung đường tín hiệu sau.

```text
Nhạc hoặc nguồn đảo khi REW → vuBus → tách kênh trái và phải
  Mỗi kênh ┬→ AnalyserNode riêng → đèn PEAK của WM-D6C
           └→ levelGain ┬→ ghép lại thành stereo → loa hoặc tai nghe
                        └→ AnalyserNode → Analog, VFD và đèn WM-D3
```

**Âm lượng WM-D6C.** Đèn PEAK trên thân máy đo tín hiệu trước thanh HEADPHONE VOLUME. Khi nhạc chạy ở mức âm lượng 0, tai nghe im tiếng nhưng đèn vẫn nhảy theo bài hát. Đồng hồ Analog và VFD bên ngoài đo tín hiệu sau thanh âm lượng. Khi đổi sang máy khác, `syncStereoVolume()` ngắt nhánh đo riêng của WM-D6C.

**Âm lượng TPS-L2 và WM-3.** Hai thanh LEFT và RIGHT điều chỉnh riêng từng kênh từ 0 đến 10. `syncStereoVolume()` chia giá trị cho 10 rồi thay đổi hệ số của `levelGain` với hằng số thời gian 8 ms. Hạ một bên sẽ giảm cả tiếng lẫn mức đo bên đó. Khi chuyển máy, trình phát áp dụng mức âm lượng của máy vừa chọn.

**Khi thiếu gói âm thanh trên máy.** Nếu mở bằng `file://` mà thiếu `music/demo.local.js`, trình phát dùng tệp M4A và số đo VU có sẵn. Lúc này bài mẫu chỉ có một mức âm lượng chung, bằng trung bình LEFT và RIGHT trên TPS-L2 và WM-3. Chạy `node tools/pack-local-demo.cjs` rồi tải lại trang để khôi phục hai kênh.

`startVU()` tạo đường âm thanh khi cần rồi dùng lại. Mỗi kênh có bộ đệm 4.096 mẫu. `renderVU()` ước tính số mẫu mới theo thời gian giữa hai khung hình và tần số lấy mẫu, chia thành nhóm tối đa 128 mẫu. Tiếng phím được phát bằng các đối tượng Audio riêng, ngoài đường đo nhạc.

- **Analog.** Tính trung bình trị tuyệt đối của mẫu, chuẩn hóa theo sóng sin tham chiếu −16 dBFS. `moveCoil()` giữ cả vị trí lẫn vận tốc kim theo mô hình dao động có giảm chấn. `deflection()` nội suy bảng `graduations` ra góc trên mặt số. Kim có quán tính ngay cả khi nhạc vừa dừng.
- **VFD.** `driveBars()` lấy đỉnh từng nhóm, cho mức sáng tăng nhanh rồi giảm dần và giữ đỉnh khoảng 0,32 giây. `paintBars()` đổi biên độ sang dB, so với 25 ngưỡng từ −40 đến +15 dB và chỉ cập nhật khi số ô hoặc vị trí đỉnh đổi. Do cách đo khác nhau, kim và thanh sáng có thể phản ứng khác nhau với cùng một tiếng trống.
- **Độ nhạy.** `setTrim()` chuyển dB thành hệ số `10 ** (dB / 20)`. Ở −7 dB, hệ số xấp xỉ 0,447. Thanh này chỉ điều chỉnh đồng hồ Analog và VFD bên ngoài. Đèn PEAK trên WM-D3 và WM-D6C giữ độ nhạy cố định. Chấm đặt lại lấy vị trí từ `defaultValue` của thanh trượt.
- **Khi dừng.** Vòng cập nhật chạy thêm đến khi kim và các đỉnh sáng trở về nghỉ. Khi đổi kiểu hiển thị, `chooseMeter()` bật phần đang chọn và dùng ngay giá trị hiện tại, không cần khởi động lại âm thanh.

<a id="may"></a>
## 9. Từng tệp của mười mẫu máy

Đọc bảng theo hàng để tìm mã của một máy. Mỗi liên kết dẫn đến **một tệp riêng**. Các cột ảnh liên kết tới bản vẽ nguồn hoặc ảnh kết xuất của máy. Trang dùng ảnh kết xuất sẵn trong [rendered/](rendered/) cùng các ảnh nền đã có. Tệp giao diện dựng các lớp tương tác và biểu tượng Front/Back. CSS đặt vị trí, tỷ lệ và trạng thái của từng phần.

| Máy | Mã dựng giao diện | Kiểu dáng và phím | Ảnh mặt trước | Ảnh mặt sau |
| --- | --- | --- | --- | --- |
| WM-DD | [view.js](wm-dd/view.js) dựng máy mặc định, cụm phím chéo, đèn pin và băng sau | [styles.css](wm-dd/styles.css) đặt nút, đèn, chuyển mặt dọc/ngang | [front.png](wm-dd/front.png) thân máy dọc | [back.png](wm-dd/back.png) vỏ quanh cửa sổ ngang |
| WM-2 | [view.js](wm-2/view.js) dùng bộ phím WM-DD, đổi PLAY thành FWD và hiển thị băng nằm ngang | [styles.css](wm-2/styles.css) căn vùng bấm và kính cửa sổ | [case.svg](wm-2/case.svg) vỏ bạc, [keys.jpg](wm-2/keys.jpg) làm mẫu cho độ sáng thành hốc và núm âm lượng. [Trình kết xuất](tools/render.html) tạo hốc ngay trên lớp sơn bạc | [Mặt sau](rendered/wm2-back.webp) có cửa sổ ngang bo góc dưới, mũi tên và dải gân dưới logo SONY. Bấm cửa sổ để phát hoặc dừng. |
| WM-20 | [view.js](wm-20/view.js) ghép băng trước, tách hai lớp quay và đồng bộ hình phím hai mặt | [styles.css](wm-20/styles.css) căn vùng băng, phím, độ sáng 125% | [front.png](wm-20/front.png) nền mặt có băng | [back.png](wm-20/back.png) nền mặt đối diện |
| WM-F5 | [view.js](wm-f5/view.js) gắn băng DD vào nhóm SVG `#f5Cassette` phía sau | [styles.css](wm-f5/styles.css) căn thân máy, kính, phím và cửa sổ riêng | [front.png](wm-f5/front.png) mặt điều khiển | [back.png](wm-f5/back.png) mặt cửa sổ băng |
| TPS-L2 | [view.js](wm-3/view.js) tạo một máy riêng từ mẫu WM-3, lưu riêng trạng thái nắp và âm lượng | [styles.css](wm-3/styles.css) chọn ảnh vỏ xanh và mặt phím riêng của TPS-L2 | [Mặt trước](wm-3/front.svg#tps-l2) có chữ STEREO và tem Walkman 1979 | [Mặt sau](wm-3/back.svg#tps-l2) có nhãn LISTEN |
| WM-3 | [view.js](wm-3/view.js) đồng bộ STOP/EJECT, nắp và hai thanh âm lượng | [styles.css](wm-3/styles.css) đặt phím hai mặt, kính, bản lề và bảng trượt | [front.svg](wm-3/front.svg) mặt trước và dải bạc | [back.svg](wm-3/back.svg) nhãn PLAY, rãnh dọc và chốt OPEN |
| WM-50 | [view.js](wm-50/view.js) dùng cùng phần băng động `createExposedCassette()` với WM-D6C | [styles.css](wm-50/styles.css) lấy phần vỏ cassette từ [mặt trước WM-D6C](rendered/d6c-front.webp), xoay cả băng −90° sau lớp kính khói tối và căn các phím bên | [front.png](wm-50/front.png) mặt có cửa sổ dọc | [back.png](wm-50/back.png) mặt lưng |
| WM-100 | [view.js](wm-100/view.js) lắp băng dọc vào cửa sổ chéo, tạo biểu tượng máy | [styles.css](wm-100/styles.css) bố trí vùng băng, mặt máy và phím bên | [front.png](wm-100/front.png) mặt AUTO REVERSE | [back.png](wm-100/back.png) mặt lưng |
| WM-D3 | [view.js](wm-d3/view.js) dựng bộ đếm, reset, PAUSE, dãy đèn và băng sau | [styles.css](wm-d3/styles.css) định vị phím chéo, số cuộn, công tắc và đèn | [front.svg](wm-d3/front.svg) mặt điều khiển Professional | [back.svg](wm-d3/back.svg) mặt khoang băng |
| WM-D6C | [view.js](wm-d6c/view.js) ghép khoang băng, nắp, cạnh điều khiển và công tắc ba nấc | [styles.css](wm-d6c/styles.css) điều khiển lớp nắp, trạng thái đèn, góc nhìn cạnh | [front.svg](wm-d6c/front.svg) thân trước | [back.svg](wm-d6c/back.svg) đáy máy có bốn chân |

### Các tệp riêng ngoài bốn tệp cơ bản

| Tệp | Dùng ở đâu |
| --- | --- |
| [wm-dd/play.wav](wm-dd/play.wav) | Tiếng gài PLAY của WM-DD, WM-2, WM-F5 và WM-D3. |
| [wm-dd/stop.wav](wm-dd/stop.wav) | Tiếng nhả STOP của WM-DD, WM-2, WM-F5, WM-D3 và WM-D6C. Mở nắp D6C lúc đã dừng bỏ qua tiếng này. |
| [wm-dd/wind.wav](wm-dd/wind.wav) | Tiếng nhấn FF và REW của WM-DD, WM-2, WM-F5, WM-D3 và WM-D6C. Đây là tiếng cơ khí lúc nhấn, tách biệt với âm thanh của bài khi tua. |
| [wm-20/play.wav](wm-20/play.wav) | Tiếng PLAY cho WM-20, WM-50 và WM-100. Trong `makeKeySounds()`, nếu thiếu âm tua riêng, `sounds.wind` dùng lại `sounds.play`. |
| [wm-20/stop.wav](wm-20/stop.wav) | Tiếng STOP của nhóm WM-20. |
| [wm-20/keys.png](wm-20/keys.png) | Ảnh cụm phím nhìn từ mặt trước WM-20. |
| [wm-20/back-keys.png](wm-20/back-keys.png) | Ảnh cùng cụm phím nhìn từ phía sau, giúp biểu diễn thao tác ở đúng góc nhìn. |
| [wm-3/walkman-1979.svg](wm-3/walkman-1979.svg) | Tem WALKMAN trên nắp TPS-L2 đời đầu, dùng lại trong menu chọn máy. Chữ SONY và STEREO nằm trong biến thể `#tps-l2` của `front.svg`. |
| [wm-3/side.svg](wm-3/side.svg) | Mặt cạnh gồm lưới MIC, giắc DC IN 3V với cực âm ở tâm, rãnh phím và thang chia hai kênh. Các nút và thanh trượt nằm trên lớp này. |
| [wm-3/bay.svg](wm-3/bay.svg) | Khoang máy và phần vỏ băng MA-X46 nhìn thấy khi mở nắp. |
| [wm-3/cover-mask.svg](wm-3/cover-mask.svg) | Mặt nạ khoét cửa sổ trên nắp, cho thấy hai cuộn ngay cả khi nắp đóng. |
| [wm-3/play.wav](wm-3/play.wav), [stop.wav](wm-3/stop.wav), [wind.wav](wm-3/wind.wav) | TPS-L2 và WM-3 dùng ba tệp này khi phát, dừng và tua hai hướng. WM-D6C dùng chung tệp PLAY với WM-3. |
| [wm-d3/mechanism.js](wm-d3/mechanism.js) | Hàm `makeRecorder()` tạo hai bộ điều khiển PAUSE, đèn và bộ đếm cho D3 và D6C. Sửa tệp này cần thử cả hai máy. |
| [wm-d6c/lid.svg](wm-d6c/lid.svg) | Hình nắp riêng để di chuyển độc lập với thân và băng khi mở. |
| [wm-d6c/keys.svg](wm-d6c/keys.svg) | Hình năm phím trên bảng điều khiển mặt cạnh. Ở mặt trước, CSS vẽ riêng mép phím và vân nổi theo màu vỏ máy. Hai mặt dùng chung vị trí ngang và trạng thái nhấn. |
| [wm-d6c/side.svg](wm-d6c/side.svg) | Trên mặt dưới WM-D6C, nhãn **QUARTZ** nằm bên trái rãnh HEADPHONE VOLUME, với dòng **AMORPHOUS HEAD** phía trên **CAPSTAN SERVO**. Trình phát dùng [ảnh kết xuất sẵn](rendered/d6c-side.webp). |

**Phạm vi mô phỏng.** WM-F5 dùng OFF để dừng và FM là chi tiết ngoại hình. Các chữ REC, Dolby và AUTO REVERSE trên vỏ không kích hoạt thu âm, xử lý giảm nhiễu hoặc tự đảo mặt bài. Trên WM-D6C, kéo thanh HEADPHONE VOLUME để chỉnh hai kênh cùng lúc. Mức 10 mặc định giữ nguyên âm lượng bài hát, mức 0 tắt tiếng nhạc. Âm thanh phím cơ giữ nguyên. Trang phát nhạc với âm lượng phần tử audio bằng 100%.

<a id="co"></a>
## 10. Bộ đếm, PAUSE và đèn trên máy

### Bảng phím trượt của TPS-L2, WM-3 và WM-D6C

Ba máy dùng chung nút `.side-toggle`. [controls.js](controls.js) đổi `aria-expanded` và thu bảng khi chuyển sang máy khác. [styles.css](styles.css) vẽ hai nét mũi tên bằng mặt nạ SVG. CSS từng máy xác định hướng trượt, vị trí phím và hành trình 460 ms. Khi bật giảm chuyển động, bảng đổi trạng thái ngay.

- **TPS-L2 và WM-3** mở bảng bên phải. Phím đen nhô ở cạnh máy và STOP/EJECT trên bảng cùng kích hoạt `#stop`. Nhấn khi đang phát hoặc tua để dừng, nhấn tiếp để mở nắp sang trái trong im lặng. Bấm cửa sổ vẫn phát hoặc dừng nhạc.
- **WM-D6C** có hai phím bấm được ngay ở mép dưới mặt trước, kể cả khi thu bảng. Nhấn **STOP/EJECT** màu xanh để dừng phát hoặc tua. Nhấn khi máy đã dừng để mở nắp. Nhấn **PAUSE** màu cam để tạm dừng, nhấn lại để nhả. Hai phím chuyển động đồng bộ với các phím tương ứng trên bảng bên dưới.

Khi mở bảng WM-D6C trên màn hình rộng tối đa 740 px, thân máy dịch lên và cụm VU cùng thông tin bài dịch xuống để chừa chỗ cho bảng. Thu bảng sẽ trả các phần về vị trí cũ và giữ nguyên trạng thái phát và PAUSE.

**Kéo nắp bằng tay hoặc chuột.** [cassette/lid.js](cassette/lid.js) nhận thao tác trên cả nắp và cửa sổ băng. Khi kéo ít nhất 5 px theo chiều mở hoặc đóng, nắp đi theo con trỏ và lần thả đó không kích hoạt Play/Stop. Chạm nhanh vào kính vẫn phát hoặc dừng, chạm phần nắp ngoài kính vẫn mở hoặc đóng.

Khi thả, máy dùng vận tốc trong 95 ms cuối để ước tính vị trí sau 140 ms. Nếu vượt nửa hành trình, nắp mở hẳn. Nếu chưa tới, nắp khép lại. Mô hình lò xo giảm chấn đưa nắp về đích mà không nảy quá bản lề. Giữ yên trước khi thả sẽ triệt tiêu quán tính. Khi hệ thống bật giảm chuyển động, nắp theo tay rồi về ngay đầu gần nhất.

Cả ba dùng `createExposedCassette()` trong [cassette.js](cassette/cassette.js) để ghép cuộn quay với vỏ băng xanh. Chỉ lớp nắp di chuyển, nên mở nắp vẫn thấy đúng lượng băng tại vị trí đang nghe. WM-3 xoay băng 90° và giữ tỷ lệ SVG bằng `xMidYMid slice` để hai cuộn tròn đều.

### WM-D3 và WM-D6C

Hai máy có hai biến trạng thái riêng trong từng lần gọi `makeRecorder()`. `armed` cho biết PLAY đã gài, còn `held` cho biết PAUSE đang chặn chuyển động. Chỉ thao tác trên công tắc PAUSE mới thay đổi `held`.

| Thao tác | Kết quả |
| --- | --- |
| Gạt PAUSE sang trái khi đang nghe | Nhạc và băng ngừng, PLAY vẫn gài. Công tắc không phát tiếng phím. |
| Nhấn PLAY trong khi PAUSE đang gài | Vẫn có tiếng PLAY. Nhạc chờ người nghe nhả PAUSE. |
| Nhấn STOP khi PAUSE đang gài | PLAY nhả, PAUSE giữ nguyên. Gạt PAUSE về phải sau đó không tự phát nhạc. |
| Gạt PAUSE sang phải khi PLAY còn gài | Phát tiếp từ vị trí đang giữ. Nếu đang tạm ngưng tua, thao tác tua được tiếp tục. |

Có thể bấm hoặc kéo công tắc. Mã giữ con trỏ, bỏ qua chuyển động nhỏ dưới 3 px và chọn nấc gần hơn khi thả. Trên WebKit, khi bấm PAUSE sau khi chọn vị trí và nhấn PLAY, bộ điều khiển ghi lại thời điểm ngay khi bấm để giữ băng ở đúng chỗ. Thao tác này bỏ qua các lệnh tua và yêu cầu chuyển vị trí còn đang xử lý.

**TAPE COUNTER** đếm vòng cuộn thu mô phỏng, không tính số giây. `turns()` suy ra số vòng từ vị trí bài và bán kính cuộn. `paint()` hiển thị ba trống số trong khoảng 000–999. Hàng đơn vị di chuyển liên tục, các hàng cao hơn bắt đầu chuyển ở phần cuối chu kỳ 9 sang 0. Nút reset nằm bên phải chữ số cuối trên D3 và phía dưới trên D6C. Reset ghi mốc vòng hiện tại vào `origin`, cho ba trống về 000 với thời gian hơi lệch nhau và không đổi vị trí nhạc. Tua ngược qua mốc 000 có thể đưa số về 999. Khi đổi bài, mốc được khởi tạo lại.

**Năm đèn PEAK trên WM-D3 và WM-D6C** lấy mức cao hơn của hai kênh. Hệ số cố định `recorderFactor` tương ứng −7 dB giữ nguyên độ nhạy mặc định trước đây. Thanh VU sensitivity chỉ điều chỉnh đồng hồ Analog và VFD bên ngoài. Hàm `level()` giảm thêm 5 dB riêng cho đèn rồi so với −10, −5, 0, +3 và +6 dB. Thay đổi phần giảm riêng này không đổi thang kim Analog.

### Các vùng bấm riêng của WM-D6C

- Ở mặt **Back**, ba phím nhô trên cạnh máy lần lượt là **PLAY** (phím lớn), **REW** (tua ngược) và **FF** (tua tới). Các phím dùng chung nút điều khiển với bảng bên dưới mặt trước nên giữ trạng thái khi lật máy. Khi Auto Stop kết thúc, phím tự nhả.

- Kéo **HEADPHONE VOLUME** trên bảng dưới để di chuyển cả thanh có rãnh và vạch chỉ mức từ 0 đến 10. Thang chia đứng yên. Khi dùng Tab để chọn thanh, vạch chỉ mức chuyển từ trắng sang xanh nhạt. Dùng phím mũi tên để chỉnh từng 0,1 mức.
- Trong [wm-d6c/styles.css](wm-d6c/styles.css), `.d6Volume svg` đặt `stroke: none` để thanh không nhận viền từ quy tắc SVG chung. Các rãnh có nét vẽ riêng trong [wm-d6c/view.js](wm-d6c/view.js) nên vẫn hiện rõ.
- Bấm **cửa sổ băng** để phát hoặc dừng. Bấm **phần nắp bao quanh** để đổi lớp `d6open` và mở hoặc đóng nắp.
- Nhấn STOP khi máy đang chạy để dừng. Nhấn STOP khi máy đã dừng và nắp đang đóng để mở nắp trong im lặng.
- Công tắc dưới dãy đèn có ba vị trí. **PEAK** hiển thị mức tín hiệu, **OFF** tắt đèn và **BATT** mô phỏng pin đầy khi chạy. BATT không đọc pin của điện thoại hay máy tính.
- Các thao tác trên cụm điều khiển cạnh máy và công tắc đo được chặn lan truyền để không vô tình đổi mặt máy.

<a id="sua"></a>
## 11. Chỉnh sửa và phát hành

### Sau khi sửa hình băng

Khi thay đổi bố cục băng trong [tape.svg](cassette/tape.svg), chạy `node cassette/build.cjs` từ thư mục chứa HTML để tạo lại [artwork.js](cassette/artwork.js).

### Kết xuất ảnh trước khi phát hành

Trang chạy trực tiếp với tài nguyên có sẵn. Chỉ cần kết xuất lại khi sửa hình nguồn. [tools/render.cjs](tools/render.cjs) mở máy chủ tạm trên 127.0.0.1. [tools/render.html](tools/render.html) dùng Canvas để ghép các lớp ở độ phân giải cao rồi ghi vào [rendered/](rendered/). Hai tệp công cụ này không chạy khi nghe nhạc.

1. Chạy `node tools/render.cjs` và mở địa chỉ mà lệnh in ra.
2. Bấm **Render decks** một lần, chờ **Complete: 30 files**. Để chỉ kết xuất WM-2, chọn **Render WM-2** và chờ **Complete: 3 files**. Kiểm tra ảnh xem trước rồi dừng máy chủ bằng Ctrl+C.
3. Đưa ảnh mới lên cùng mã nguồn, cập nhật phiên bản URL của ảnh thay đổi để tránh bộ nhớ đệm cũ. Kiểm tra lại khi đóng và mở nắp.

| Nhóm ảnh | Cách dùng |
| --- | --- |
| `wheel.png`, `bearing.png`, `spindle.png` | [reel.svg](cassette/reel.svg) cung cấp cuộn và ổ đỡ. WM-3 và TPS-L2 dùng [trục ba vạch](wm-3/spindle.svg) quay cùng cuộn. Bán kính băng và góc quay vẫn do bộ phát điều khiển. |
| `sticker.png`, `f5-sticker.png` | Hai bản từ [tem WM-20](wm-20/sticker.svg) nằm trên băng để không bị cuộn che. |
| [wm2-front.webp](rendered/wm2-front.webp), [wm2-back.webp](rendered/wm2-back.webp), [wm2-icon.webp](rendered/wm2-icon.webp) | Mặt trước có ba hốc phím với mép vát và vân bạc. Bốn phím nằm trên lớp riêng để nhấn và nhả tại chỗ. Mặt sau có cửa sổ ngang. Biểu tượng trong menu đã có sẵn các phím. |
| `20-back.webp` | Cân màu xanh của mặt sau theo mặt trước WM-20. Hai mặt dùng cùng độ sáng trong CSS. |
| `50-front.webp`, `50-back.webp` | Làm đều màu xanh của WM-50, giữ rãnh nổi ở mặt sau. Kính khói nằm trên lớp băng riêng. |
| `100-*`, `f5-front.webp`, `f5-back.webp` | Ghép logo và cân màu cả hai mặt. Vỏ vàng WM-F5 và vỏ đen WM-100 không còn dải sáng lệch một bên. Các nút bấm và cửa sổ băng vẫn có lớp riêng. |
| `wm3-*`, `tps-*`, `bay.webp` | Ghép vân sơn WM-DD với chữ, dải bạc và hình mặt máy. TPS-L2 dùng cùng màu xanh ở hai mặt. Mặt phím TPS-L2 dùng nền nhựa bạc mờ, nửa phải tối hơn nhẹ. Mỗi lưới MIC có 5 hàng và 5 cột. Nắp, khoang băng và bảng phím có thể di chuyển độc lập. |
| `d3-*`, `d6c-*`, `keys.png` | Vỏ và nắp đã có vân sơn. WM-D6C dùng chung một ảnh chứa năm phím, CSS cắt từng phím để chúng nhấn và nhả độc lập. Đèn, bộ đếm và âm lượng vẫn cập nhật trực tiếp. |

### Cân màu hai mặt máy

Lấy màu sơn mặt trước làm chuẩn khi lật máy. Hàm `matchPaint` trong [tools/render.html](tools/render.html) xử lý màu vỏ WM-20, WM-50, WM-F5 và WM-100 trong lúc kết xuất. Với WM-3, TPS-L2, WM-D3 và WM-D6C, hàm `paint` tạo nền từ vân sơn WM-DD. Độ phản sáng của mặt sau WM-D6C được điều chỉnh trong [back.svg](wm-d6c/back.svg).

Khi kiểm tra, hãy so sánh các vùng sơn trống ở hai mặt trong cùng chế độ sáng hoặc tối. Kính, phím và viền kim loại vẫn có phản chiếu riêng.

### Các thay đổi thường gặp

| Nhu cầu | Nơi bắt đầu và các phần cần kiểm tra |
| --- | --- |
| Đổi tên thẻ trình duyệt hoặc dòng cuối trang | Sửa `<title>` hoặc `<footer>` trong `index.html`. |
| Đổi bài mẫu | Thay tệp M4A, cập nhật thông tin trong `index.html`, chạy `node tools/pack-local-demo.cjs` để tạo lại gói mở trực tiếp. Nếu đổi tên tệp, sửa cả đường dẫn trong `demo.js` và `tools/pack-local-demo.cjs`. Cập nhật mức VU dự phòng bằng [công cụ đo](tools/measure-demo.swift) trên macOS với lệnh `swift tools/measure-demo.swift music/complicated-heart.m4a` và đường dẫn tương ứng. |
| Đổi máy mặc định | Trong [controls.js](controls.js), danh sách được sắp theo `year` rồi tìm WM-DD theo tên. Mặt máy WM-DD có sẵn trong DOM. Cần đồng bộ thân máy, biểu tượng, tên, `modelIndex` và âm phím. Chỉ đổi chỉ số sẽ làm trạng thái khác hình đang hiện. |
| Sắp xếp menu máy | Sửa thứ tự trong `models` ở `controls.js`, chú ý máy đang gắn lúc khởi động. Giữ thứ tự phụ thuộc script trong HTML. |
| Đổi vị trí nút hoặc kích thước một máy | Mở `styles.css` của máy đó. Kiểm tra vùng bấm thật lẫn hình phím ở cả hai mặt. |
| Đổi âm thanh phím | Kiểm tra `ddSounds`, `wm20Sounds` trong `player.js` và trường `sounds` của từng máy. Thay WAV chung ảnh hưởng mọi máy dùng nó. |
| Đổi tốc độ tua | Tìm `WIND_RATE` trong `player.js`. Sửa cả chuỗi hiển thị 10× và thử cả hai hướng. |
| Đổi độ nhạy ban đầu | Sửa `value` của `#vuTrim` trong `vu/controls.js`. Chấm mặc định và thao tác reset đọc từ cùng giá trị. |
| Đổi thang VFD | Cập nhật nhãn và số ô trong `vu/vfd.js`, các mốc `marks` trong `vu/meters.js` và cách chia cột trong `vu/styles.css`. |
| Đổi giao diện kính | Xem [hướng dẫn Liquid Glass](#glass). Các nút cơ trên thân máy có CSS riêng. |

### Khi thêm mẫu máy mới

1. Tạo thư mục riêng với hai ảnh, `view.js` và `styles.css`. Dựa vào một máy có hướng cửa sổ gần nhất. Chuẩn bị khuôn hai mặt `.original`, `.backcase` và hai SVG biểu tượng.
2. Thêm vị trí chèn khuôn nếu cần và đăng ký CSS, script trong HTML. Nạp giao diện sau bộ băng và trước mã cần truy cập mẫu mới.
3. Dùng `createCassette()` hoặc `mountVerticalTape()`. Giữ đúng bốn ID mà `bindTape()` cần. Dùng lại các nút chung của bộ phát và căn vùng nhấn lên hình phím.
4. Thêm mục `models` với `name`, `body`, `icons`, `sounds`. Chỉ đặt `frontTape: true` khi băng ở mặt trước. Chọn `roll` và `clockwise` theo hình học thực tế. Cập nhật lớp trên `body` trong `swapModel()` để bật đúng CSS.
5. Thử chuyển liên tục giữa máy mới và các máy cũ khi đang nghe, đang dừng và đang tua. Nếu mẫu mới có công tắc hoặc bộ đếm riêng, kiểm tra cả cách chọn `recorder`.

### Phát hành trên GitHub Pages

Trang công khai lấy mã từ nhánh `main` của kho liên kết ở đầu tài liệu. Kiểm tra thay đổi bằng `git status` và `git diff` trước khi đưa lên GitHub. Với tài nguyên đã đổi, kiểm tra tham số phiên bản `?v=...` trong HTML hoặc CSS để tránh dùng bản lưu cũ. Sau khi gộp thay đổi, theo dõi [GitHub Actions](https://github.com/walkman-ngocthai/walkman-ngocthai.github.io/actions) và kiểm tra trang công khai. Nếu chỉ sửa README, không cần tạo lại băng hay thay tham số phiên bản.

<a id="thu"></a>
## 12. Kiểm thử và xử lý lỗi

### Danh sách kiểm tra sau khi sửa

- [ ] Giả lập mạng chậm, kiểm tra tên bài và playlist có một bài trước khi nhận dữ liệu nhạc. Nhập nhạc riêng trong lúc chờ và kiểm tra bài mẫu không xuất hiện lại.
- [ ] Mở phiên mới qua HTTP, kiểm tra WM-DD, Front, bài mẫu, Analog và −7 dB.
- [ ] Mở trực tiếp `index.html`, phát bài mẫu, thử Analog và VFD, tua, dừng rồi thêm nhạc riêng. Kiểm tra kim trở về vị trí nghỉ khi dừng và tiếp tục chạy khi phát bài mới.
- [ ] Trên Safari iPhone, tải lại trang và kéo bài mẫu đến 02:04 trước lần nhấn PLAY đầu tiên. Xác nhận tiếng nhạc đúng đoạn, thời gian tăng qua 02:05 và trạng thái chuyển từ Starting sang Playing. Thử thêm một lần bằng cửa sổ băng sau khi tải lại.
- [ ] Khi mở trực tiếp, hạ âm lượng bài mẫu về 0 trên WM-D6C, WM-3 và TPS-L2. Kiểm tra đầu ra tắt tiếng, PEAK của WM-D6C vẫn nhảy và đổi máy hoặc thêm bài mới khôi phục đúng mức âm lượng.
- [ ] Trên WM-3 và TPS-L2, thử LEFT/RIGHT ở 0/10, 10/0 và 0/0 với bài mẫu khi mở từ ổ đĩa và qua HTTP. Kiểm tra riêng âm thanh và kim mỗi bên.
- [ ] Trên WebKit, kiểm tra WAV 8 kHz ở cả Analog và VFD. Chờ phát ổn định rồi giữ FF hai giây. Thả phím và kiểm tra tốc độ trở về 1×.
- [ ] Mở Add music tại 844 × 390 và kiểm tra cả viền dưới của menu.
- [ ] Nhấn PLAY rồi STOP ngay trong tiếng phím. Nhạc không được tự bật sau khi đã dừng.
- [ ] Thử lần lượt TPS-L2 → WM-2 → WM-3 → WM-DD → WM-F5 → WM-20 → WM-D6C → WM-50 → WM-D3 → WM-100. Đổi mặt, bấm cửa sổ và thử cả hai hướng tua trên mỗi máy.
- [ ] Trên WM-2, thử bấm vào tâm và sát mép FWD, STOP, FF và REW bằng chuột và màn hình cảm ứng. Chạm giữa FF và REW ở 390 × 844 phải giữ nguyên mặt máy và vị trí băng. Kiểm tra biểu tượng Back nằm ngang và thử phát qua cửa sổ băng ở mặt sau.
- [ ] Trên điện thoại, nhấn rồi nhả STOP trên WM-DD và WM-2. Kiểm tra vùng sáng biến mất khi nhấc tay. Trên WM-2, hiệu ứng phải nằm trong hốc từng phím.
- [ ] Trên điện thoại, để hai bài phát liên tiếp. Kiểm tra máy chỉ phát một tiếng STOP khoảng 2 giây sau khi hết bài cuối. Thử tua đến hai đầu băng, đổi máy trong lúc chờ và bấm STOP sớm để kiểm tra tiếng phím không lặp lại.
- [ ] Kiểm tra băng ở đầu, giữa và cuối bài. Ở giữa bài hai cuộn có bán kính bằng nhau. Quan sát cả kim khi băng đang quay, sau khi đổi máy và khi trở về từ thẻ khác.
- [ ] Thử STOP/EJECT ở cạnh WM-3 và trên bảng. Kéo từng kênh âm lượng, đổi máy và kiểm tra lại âm thanh hai bên.
- [ ] Mở và thu bảng WM-D6C trên điện thoại khi đang phát. Kiểm tra mũi tên không chạm VU và nhạc vẫn liên tục.
- [ ] Mở bảng phím WM-D6C, kéo HEADPHONE VOLUME từ 10 về 0 và kiểm tra nhãn QUARTZ vẫn hiện trọn vẹn.
- [ ] Khi thu bảng WM-D6C, thử PAUSE và STOP/EJECT ở mép máy. Gài PAUSE ở mặt trước rồi nhả trên bảng và thử chiều ngược lại. Các thao tác này phải giữ nguyên mặt máy.
- [ ] Thử công tắc PAUSE và reset trên D3, D6C. Thử STOP lần hai, cửa sổ, nắp và PEAK/OFF/BATT trên D6C.
- [ ] Với WM-D6C trên WebKit, chọn vị trí 00:52 trước khi phát, bấm PAUSE ngay sau khi nhạc bắt đầu. Kiểm tra bộ đếm và thanh thời gian giữ nguyên đến khi nhả PAUSE.
- [ ] Nhập nhiều tệp và thư mục con, thử bài có và thiếu thẻ. Kiểm tra demo được bỏ, danh sách sắp xếp đúng và bài đang nghe không phát lại khi kéo.
- [ ] Thử Liquid Glass bằng bấm nhanh, bấm rồi kéo ngay, đổi hướng, lăn chuột và vuốt ngang trước lần bấm đầu. Kiểm tra vuốt dọc vẫn cuộn trang.
- [ ] Thử màn hình hẹp, hai giao diện sáng/tối và chế độ giảm chuyển động. Kiểm tra các menu không tràn mép, Escape và bấm ngoài đóng được bảng.

### Chẩn đoán nhanh

| Hiện tượng | Kiểm tra đầu tiên |
| --- | --- |
| Có khung trang nhưng thiếu máy hoặc nút | Mở Console tìm lỗi đầu tiên. Trong Network, kiểm tra đường dẫn, phân biệt chữ hoa/thường và tài nguyên báo 404. |
| Bài mẫu có tiếng nhưng VU đứng yên hoặc hai kênh cùng đổi âm lượng | Khi mở trực tiếp, tạo lại `music/demo.local.js` bằng `node tools/pack-local-demo.cjs` rồi tải lại trang. Qua HTTP, bấm PLAY và tìm cảnh báo `VU unavailable`. |
| Thêm được tệp nhưng không phát được | Kiểm tra codec và thử một tệp khác. Bộ lọc nhận tên tệp không bảo đảm bộ giải mã của trình duyệt hỗ trợ. |
| Tên trong playlist khác tên đang hiển thị | So tên tệp với thẻ tiêu đề. Kiểm tra thẻ artist, albumartist và album nếu thiếu dòng. |
| Đổi SVG nhưng hình băng chưa đổi | Tạo lại `artwork.js`, kiểm tra đường dẫn phiên bản và tải lại trang. |
| Chỉ một máy bị lệch hoặc giật | Kiểm tra vùng cắt, lớp kính, bộ lọc và tâm quay trong thư mục máy đó trước khi sửa công thức chung. So sánh cùng bài, cùng mốc thời gian, cùng kích thước với DD. |
| Tất cả máy đều bị giật | Dùng bảng Performance của trình duyệt để tìm tác vụ dài và thời gian vẽ lại. Thử ẩn mặt có băng, đổi Analog/VFD và so sánh để khoanh vùng. |
| Vùng chọn kính có biểu tượng cũ sau khi đổi máy | Kiểm tra thứ tự thay SVG rồi gọi `syncViewLabels()` trong `swapModel()`. |
| Menu mở tức thì, không có độ nảy | Kiểm tra cài đặt giảm chuyển động của hệ thống và hỗ trợ Web Animations của trình duyệt. |

---

Walkman Player · copyright by NgocThai
