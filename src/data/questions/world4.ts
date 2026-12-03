import { Question } from '../../types/game';
import { buildWorldQuestions, RawQ } from './helper';

const RAW_W4: RawQ[] = [
  // MÀN 31 (Nhận biết 1-10): Khái niệm tốc độ, công thức và đơn vị
  {
    q: 'Trong vật lí, đại lượng cho biết mức độ nhanh hay chậm của chuyển động được gọi là gì?',
    o: ['Quãng đường đi được', 'Thời gian chuyển động', 'Tốc độ chuyển động', 'Khối lượng của vật'],
    c: 2,
    e: 'Tốc độ chuyển động là đại lượng cho biết mức độ nhanh hay chậm của chuyển động, được xác định bằng quãng đường đi được trong một đơn vị thời gian.',
  },
  {
    q: 'Công thức tính tốc độ chuyển động v theo quãng đường đi được s và thời gian đi hết quãng đường đó t là:',
    o: ['v = s × t', 'v = s / t', 'v = t / s', 'v = s + t'],
    c: 1,
    e: 'Tốc độ bằng thương số giữa quãng đường đi được và thời gian đi hết quãng đường đó: v = s / t.',
  },
  {
    q: 'Trong hệ đơn vị đo lường hợp pháp của nước ta (và hệ SI), hai đơn vị đo tốc độ thường dùng nhất là:',
    o: [
      'Mét trên giây (m/s) và kilômét trên giờ (km/h)',
      'Mét (m) và giây (s)',
      'Kilôgam (kg) và mét (m)',
      'Giờ (h) và phút (min)',
    ],
    c: 0,
    e: 'Đơn vị đo tốc độ phụ thuộc vào đơn vị đo độ dài và đơn vị đo thời gian, phổ biến nhất là m/s và km/h.',
  },
  {
    q: 'Từ công thức v = s / t, muốn tính quãng đường s mà vật đi được khi biết tốc độ v và thời gian t, ta dùng công thức nào?',
    o: ['s = v / t', 's = t / v', 's = v × t', 's = v + t'],
    c: 2,
    e: 'Từ v = s / t suy ra quãng đường bằng tốc độ nhân với thời gian: s = v × t.',
  },
  {
    q: 'Từ công thức v = s / t, muốn tính thời gian chuyển động t khi biết quãng đường s và tốc độ v, ta dùng công thức nào?',
    o: ['t = s × v', 't = s / v', 't = v / s', 't = s - v'],
    c: 1,
    e: 'Từ v = s / t suy ra thời gian bằng quãng đường chia cho tốc độ: t = s / v.',
  },
  {
    q: 'Thiết bị gắn trên xe máy, ô tô dùng để hiển thị trực tiếp tốc độ tức thời của xe đang chạy gọi là gì?',
    o: ['Nhiệt kế', 'Tốc kế (đồng hồ đo tốc độ)', 'Áp kế', 'Lực kế'],
    c: 1,
    e: 'Tốc kế (Speedometer) là thiết bị lắp trên bảng điều khiển của các phương tiện giao thông để cho người lái biết tốc độ chuyển động của xe tại thời điểm đó.',
  },
  {
    q: 'Khi đổi đơn vị tốc độ từ m/s sang km/h, hệ số quy đổi đúng là: 1 m/s bằng bao nhiêu km/h?',
    o: ['1,6 km/h', '3,6 km/h', '10 km/h', '36 km/h'],
    c: 1,
    e: 'Vì 1 m = 1/1000 km và 1 s = 1/3600 h nên 1 m/s = (1/1000) / (1/3600) = 3,6 km/h.',
  },
  {
    q: 'Một vận động viên chạy với tốc độ 10 m/s. Nếu đổi ra đơn vị km/h thì tốc độ này bằng bao nhiêu?',
    o: ['10 km/h', '26 km/h', '36 km/h', '360 km/h'],
    c: 2,
    e: 'Ta có 10 m/s = 10 × 3,6 = 36 km/h.',
  },
  {
    q: 'Một ô tô chạy với tốc độ 72 km/h. Nếu đổi ra đơn vị m/s thì tốc độ của ô tô bằng bao nhiêu?',
    o: ['10 m/s', '15 m/s', '20 m/s', '25 m/s'],
    c: 2,
    e: 'Muốn đổi từ km/h sang m/s ta chia cho 3,6: 72 / 3,6 = 20 m/s.',
  },
  {
    q: 'Để đo tốc độ của một vật chuyển động trong phòng thí nghiệm bằng phương pháp thủ công, hai dụng cụ đo cơ bản cần dùng là:',
    o: [
      'Cân điện tử và bình chia độ',
      'Thước đo chiều dài (đo quãng đường) và đồng hồ bấm giây (đo thời gian)',
      'Lực kế và nhiệt kế',
      'Ampe kế và vôn kế',
    ],
    c: 1,
    e: 'Để xác định v = s / t, ta cần dùng thước để đo quãng đường s và đồng hồ bấm giây để đo thời gian chuyển động t.',
  },

  // MÀN 32 (Nhận biết 11-20): Đồ thị quãng đường - thời gian & Thiết bị đo tốc độ
  {
    q: 'Trên đồ thị quãng đường – thời gian (s – t) của một chuyển động, trục tung (trục thẳng đứng) và trục hoành (trục nằm ngang) lần lượt biểu diễn những đại lượng nào?',
    o: [
      'Trục tung biểu diễn quãng đường đi được (s), trục hoành biểu diễn thời gian (t).',
      'Trục tung biểu diễn thời gian (t), trục hoành biểu diễn tốc độ (v).',
      'Trục tung biểu diễn khối lượng, trục hoành biểu diễn quãng đường.',
      'Cả hai trục đều biểu diễn thời gian.',
    ],
    c: 0,
    e: 'Theo quy ước chuẩn trong đồ thị quãng đường – thời gian: trục hoành Ot nằm ngang biểu diễn thời gian t, trục tung Os thẳng đứng biểu diễn quãng đường s.',
  },
  {
    q: 'Đồ thị quãng đường – thời gian của một vật chuyển động với tốc độ không đổi (chuyển động thẳng đều) có dạng là đường gì?',
    o: [
      'Một đường tròn khép kín',
      'Một đường thẳng nằm nghiêng đi lên từ gốc tọa độ (hoặc từ vị trí xuất phát)',
      'Một đường thẳng song song với trục thời gian Ot',
      'Một đường gấp khúc lên xuống ngẫu nhiên',
    ],
    c: 1,
    e: 'Khi vật chuyển động với tốc độ không đổi, quãng đường s tỉ lệ thuận với thời gian t (s = v × t) nên đồ thị là một đường thẳng nằm nghiêng đi lên.',
  },
  {
    q: 'Trên đồ thị quãng đường – thời gian, nếu một đoạn đồ thị là đường thẳng nằm ngang (song song với trục thời gian Ot) thì trong khoảng thời gian đó vật đang ở trạng thái nào?',
    o: [
      'Vật đang chuyển động nhanh dần.',
      'Vật đang đứng yên (quãng đường không tăng thêm theo thời gian).',
      'Vật đang chuyển động với tốc độ rất lớn.',
      'Vật đang bay lên cao.',
    ],
    c: 1,
    e: 'Khi đoạn đồ thị song song với trục thời gian Ot, thời gian t tăng nhưng quãng đường s không thay đổi, chứng tỏ vật đang đứng yên (tốc độ v = 0).',
  },
  {
    q: 'Trong phòng thí nghiệm vật lí hiện đại, để đo thời gian chuyển động của vật rất ngắn và chính xác tự động, người ta thường dùng đồng hồ đo thời gian hiện số kết nối với thiết bị nào?',
    o: [
      'Cổng quang điện (mắt thần quang học)',
      'Nhiệt kế thủy ngân',
      'Nam châm vĩnh cửu',
      'Gương cầu lồi',
    ],
    c: 0,
    e: 'Cổng quang điện kết nối với đồng hồ đo thời gian hiện số giúp tự động bật/tắt bộ đếm thời gian chính xác tới phần nghìn giây khi vật chắn tia hồng ngoại.',
  },
  {
    q: 'Thiết bị nào của cảnh sát giao thông được sử dụng để kiểm tra tốc độ của các phương tiện đang lưu thông trên đường bộ?',
    o: [
      'Camera đo nhiệt độ',
      'Thiết bị bắn tốc độ (súng bắn tốc độ dùng sóng radar hoặc tia laser)',
      'La bàn từ trường',
      'Ống nghe y tế',
    ],
    c: 1,
    e: 'Súng bắn tốc độ sử dụng tia laser hoặc sóng vô tuyến (radar) để đo khoảng cách và thời gian phản hồi cực ngắn, từ đó tính ra tốc độ thực tế của phương tiện.',
  },
  {
    q: 'Theo quy định an toàn giao thông đường bộ, khi tốc độ lưu thông của xe ô tô trên đường cao tốc càng cao thì khoảng cách an toàn tối thiểu giữa hai xe chạy liền nhau phải như thế nào?',
    o: [
      'Càng nhỏ lại',
      'Càng phải lớn hơn',
      'Không cần giữ khoảng cách',
      'Luôn cố định bằng 2 mét cho mọi tốc độ',
    ],
    c: 1,
    e: 'Tốc độ xe càng cao thì quãng đường xe tiếp tục trôi trong thời gian người lái phản ứng và phanh xe càng dài, do đó khoảng cách an toàn tối thiểu phải càng lớn.',
  },
  {
    q: 'Quy tắc "3 giây" trên đường cao tốc dùng để ước lượng khoảng cách an toàn tối thiểu có nghĩa là gì?',
    o: [
      'Người lái xe chỉ được phép đạp phanh trong 3 giây.',
      'Khoảng cách an toàn tối thiểu (m) gần bằng tốc độ của xe (m/s) nhân với 3 giây.',
      'Xe phải dừng lại hoàn toàn sau mỗi 3 giây.',
      'Chỉ được lái xe tối đa 3 giờ mỗi ngày.',
    ],
    c: 1,
    e: 'Theo quy tắc 3 giây: Khoảng cách an toàn tối thiểu s_an_toàn = v (m/s) × 3 (s), giúp người lái có đủ thời gian phản ứng và hãm phanh khi xe phía trước dừng đột ngột.',
  },
  {
    q: 'Để so sánh xem trong hai học sinh chạy bộ ai chạy nhanh hơn, cách nào sau đây là ĐÚNG?',
    o: [
      'Xem ai chạy trong thời gian lâu hơn mà không cần biết quãng đường.',
      'Trong cùng một quãng đường như nhau (ví dụ 100 m), ai chạy hết ít thời gian hơn thì người đó chạy nhanh hơn.',
      'Xem ai nặng cân hơn.',
      'Xem ai xuất phát muộn hơn.',
    ],
    c: 1,
    e: 'Có hai cách so sánh: (1) Cùng một quãng đường, ai đi hết ít thời gian hơn thì nhanh hơn; (2) Cùng một khoảng thời gian, ai đi được quãng đường dài hơn thì nhanh hơn.',
  },
  {
    q: 'Khi nói "Tốc độ của một người đi xe đạp là 15 km/h", con số đó có ý nghĩa là:',
    o: [
      'Người đó bắt buộc phải đi liên tục trong đúng 15 giờ.',
      'Trung bình trong mỗi 1 giờ, người đi xe đạp đi được quãng đường 15 kilômét.',
      'Chiếc xe đạp chỉ đi được tối đa 15 km rồi hỏng.',
      'Trong 15 giờ người đó mới đi được 1 km.',
    ],
    c: 1,
    e: 'Tốc độ 15 km/h cho biết cứ mỗi một đơn vị thời gian là 1 giờ thì vật đi được quãng đường là 15 km.',
  },
  {
    q: 'Đơn vị nào sau đây KHÔNG phải là đơn vị đo tốc độ?',
    o: ['m/s', 'km/h', 'cm/s', 'kg/m³'],
    c: 3,
    e: 'm/s, km/h, cm/s đều là đơn vị độ dài chia thời gian (tốc độ); còn kg/m³ là đơn vị đo khối lượng riêng.',
  },

  // MÀN 33 (Nhận biết 21-30): Tính toán cơ bản một bước và nhận diện thực tế
  {
    q: 'Một bạn học sinh đi bộ từ nhà đến trường trên quãng đường dài 600 m hết thời gian 500 giây. Tốc độ đi bộ của bạn đó là:',
    o: ['1,0 m/s', '1,2 m/s', '1,5 m/s', '2,0 m/s'],
    c: 1,
    e: 'Áp dụng công thức v = s / t = 600 / 500 = 1,2 m/s.',
  },
  {
    q: 'Một đoàn tàu hỏa chuyển động đều với tốc độ 60 km/h trong thời gian 2 giờ. Quãng đường đoàn tàu đi được là:',
    o: ['30 km', '60 km', '120 km', '180 km'],
    c: 2,
    e: 'Áp dụng công thức s = v × t = 60 × 2 = 120 km.',
  },
  {
    q: 'Một chiếc xe máy chạy đều với tốc độ 40 km/h trên quãng đường dài 80 km. Thời gian để xe máy đi hết quãng đường đó là:',
    o: ['0,5 giờ', '1,5 giờ', '2 giờ', '4 giờ'],
    c: 2,
    e: 'Áp dụng công thức t = s / v = 80 / 40 = 2 giờ.',
  },
  {
    q: 'Một con báo Gê-pa có thể chạy nước rút với tốc độ 30 m/s. Trong 5 giây chạy với tốc độ này, con báo đi được quãng đường là:',
    o: ['6 m', '35 m', '120 m', '150 m'],
    c: 3,
    e: 'Quãng đường báo chạy được: s = v × t = 30 × 5 = 150 m.',
  },
  {
    q: 'Tốc độ truyền âm trong không khí ở nhiệt độ phòng vào khoảng 340 m/s. Để âm thanh truyền đi được quãng đường 680 m trong không khí thì mất thời gian bao lâu?',
    o: ['0,5 giây', '1 giây', '2 giây', '4 giây'],
    c: 2,
    e: 'Thời gian truyền âm: t = s / v = 680 / 340 = 2 giây.',
  },
  {
    q: 'Trên đường cao tốc có biển báo ghi tốc độ tối đa "100" và tốc độ tối thiểu "60". Ý nghĩa của biển báo này là:',
    o: [
      'Các xe cơ giới trên làn đường này chỉ được phép chạy với tốc độ từ 60 km/h đến 100 km/h (trong điều kiện an toàn).',
      'Chỉ cho phép từ 60 đến 100 chiếc xe đi qua mỗi ngày.',
      'Khoảng cách giữa hai xe phải từ 60 km đến 100 km.',
      'Xe phải chạy đúng 60 phút rồi nghỉ 100 phút.',
    ],
    c: 0,
    e: 'Biển báo giới hạn tốc độ trên cao tốc quy định tốc độ tối thiểu là 60 km/h và tốc độ tối đa cho phép là 100 km/h.',
  },
  {
    q: 'Khi đo tốc độ của một chiếc xe đồ chơi bằng hai cổng quang điện đặt cách nhau 0,5 m, đồng hồ hiện số chỉ thời gian xe đi từ cổng thứ nhất đến cổng thứ hai là 0,25 s. Tốc độ của xe đồ chơi là:',
    o: ['0,125 m/s', '1,0 m/s', '2,0 m/s', '2,5 m/s'],
    c: 2,
    e: 'Tốc độ của xe đồ chơi: v = s / t = 0,5 / 0,25 = 2,0 m/s.',
  },
  {
    q: 'Trên đồ thị quãng đường – thời gian của hai vật (1) và (2) cùng xuất phát từ gốc tọa độ O, đường biểu diễn của vật (1) có độ dốc lớn hơn (nghiêng dốc đứng hơn về phía trục Os) so với đường biểu diễn của vật (2). Điều đó cho biết:',
    o: [
      'Vật (1) chuyển động với tốc độ lớn hơn vật (2).',
      'Vật (1) chuyển động chậm hơn vật (2).',
      'Hai vật có tốc độ bằng nhau.',
      'Vật (1) đang đứng yên.',
    ],
    c: 0,
    e: 'Trên cùng hệ trục tọa độ s – t, đường biểu diễn nào có độ dốc lớn hơn thì trong cùng một khoảng thời gian t vật đó đi được quãng đường s lớn hơn, tức là có tốc độ lớn hơn.',
  },
  {
    q: 'Một con ốc sên bò được quãng đường 45 cm trong thời gian 30 giây. Tốc độ bò của con ốc sên tính theo đơn vị cm/s là:',
    o: ['0,5 cm/s', '1,5 cm/s', '2,0 cm/s', '15 cm/s'],
    c: 1,
    e: 'Tốc độ của ốc sên: v = s / t = 45 cm / 30 s = 1,5 cm/s.',
  },
  {
    q: 'Theo quy định của Bộ Giao thông Vận tải Việt Nam khi mặt đường khô ráo, với tốc độ lưu thông 60 km/h thì khoảng cách an toàn tối thiểu giữa hai xe cơ giới là khoảng:',
    o: ['5 m', '35 m', '100 m', '200 m'],
    c: 1,
    e: 'Theo Thông tư quy định tốc độ và khoảng cách an toàn: ở tốc độ 60 km/h, khoảng cách an toàn tối thiểu là 35 m (từ trên 60 đến 80 km/h là 55 m; từ trên 80 đến 100 km/h là 70 m; từ trên 100 đến 120 km/h là 100 m).',
  },

  // MÀN 34 (Thông hiểu 31-40): Đổi đơn vị, so sánh tốc độ và đọc đồ thị
  {
    q: 'Cho ba vật chuyển động với các tốc độ sau: Xe đạp v₁ = 18 km/h; Vận động viên chạy bộ v₂ = 6 m/s; Cá heo bơi v₃ = 720 m/phút. Thứ tự sắp xếp các tốc độ từ NHỎ đến LỚN là:',
    o: [
      'v₁ < v₂ < v₃',
      'v₃ < v₂ < v₁',
      'v₂ < v₁ < v₃',
      'v₁ < v₃ < v₂',
    ],
    c: 0,
    e: 'Đổi tất cả ra đơn vị m/s: v₁ = 18 / 3,6 = 5 m/s; v₂ = 6 m/s; v₃ = 720 m / 60 s = 12 m/s. Vậy thứ tự tăng dần là v₁ (5 m/s) < v₂ (6 m/s) < v₃ (12 m/s).',
  },
  {
    q: 'Một người đi xe đạp đi hết quãng đường 3 km trong thời gian 15 phút. Tốc độ của người đi xe đạp tính theo đơn vị km/h là:',
    o: ['9 km/h', '12 km/h', '15 km/h', '45 km/h'],
    c: 1,
    e: 'Đổi thời gian: t = 15 phút = 15 / 60 giờ = 0,25 giờ. Tốc độ: v = s / t = 3 / 0,25 = 12 km/h.',
  },
  {
    q: 'Một ô tô chạy đều với tốc độ 54 km/h. Trong thời gian 10 giây, ô tô này đi được quãng đường bao nhiêu mét?',
    o: ['54 m', '150 m', '540 m', '15 m'],
    c: 1,
    e: 'Đổi tốc độ ra m/s: v = 54 / 3,6 = 15 m/s. Quãng đường đi được trong 10 giây: s = v × t = 15 × 10 = 150 m.',
  },
  {
    q: 'Quan sát đồ thị quãng đường – thời gian của một người đi bộ: Từ lúc t = 0 đến t = 2 giờ, đồ thị là đoạn thẳng đi từ O(0; 0) đến A(2 h; 8 km). Từ t = 2 giờ đến t = 3 giờ, đồ thị là đoạn thẳng nằm ngang từ A(2 h; 8 km) đến B(3 h; 8 km). Tốc độ của người đó trong 2 giờ đầu và trong giờ thứ 3 lần lượt là:',
    o: [
      '4 km/h và 8 km/h',
      '4 km/h và 0 km/h (đứng yên nghỉ)',
      '8 km/h và 0 km/h',
      '4 km/h và 2,67 km/h',
    ],
    c: 1,
    e: 'Trong 2 giờ đầu: v₁ = 8 km / 2 h = 4 km/h. Từ t = 2 h đến t = 3 h: quãng đường không đổi (vẫn ở mốc 8 km) nên người đó đứng yên nghỉ ngơi, tốc độ v₂ = 0 km/h.',
  },
  {
    q: 'Nếu áp dụng quy tắc "3 giây" để tính khoảng cách an toàn tối thiểu trên đường cao tốc, một xe ô tô đang chạy với tốc độ 90 km/h cần giữ khoảng cách tối thiểu với xe phía trước là bao nhiêu mét?',
    o: ['45 m', '60 m', '75 m', '90 m'],
    c: 2,
    e: 'Đổi tốc độ: v = 90 km/h = 90 / 3,6 = 25 m/s. Theo quy tắc 3 giây, khoảng cách an toàn tối thiểu là: s = 25 m/s × 3 s = 75 m.',
  },
  {
    q: 'Nhà bạn An cách trường 2,4 km. An đi xe đạp từ nhà lúc 6 giờ 30 phút với tốc độ không đổi 12 km/h. Hỏi An đến trường lúc mấy giờ?',
    o: [
      '6 giờ 40 phút',
      '6 giờ 42 phút',
      '6 giờ 45 phút',
      '6 giờ 50 phút',
    ],
    c: 1,
    e: 'Thời gian An đi từ nhà đến trường: t = s / v = 2,4 / 12 = 0,2 giờ = 0,2 × 60 = 12 phút. Vậy An đến trường lúc 6 giờ 30 phút + 12 phút = 6 giờ 42 phút.',
  },
  {
    q: 'Vì sao khi trời mưa to, đường trơn trượt hoặc có sương mù, người lái xe bắt buộc phải giảm tốc độ và tăng khoảng cách an toàn so với khi trời nắng ráo?',
    o: [
      'Vì nước mưa làm xe nhẹ hơn.',
      'Vì đường trơn làm giảm ma sát khiến quãng đường phanh dài hơn, đồng thời tầm nhìn giảm làm thời gian phản ứng của người lái chậm hơn.',
      'Vì đồng hồ tốc kế chạy nhanh hơn khi trời mưa.',
      'Vì quãng đường giữa hai thành phố dài ra khi trời mưa.',
    ],
    c: 1,
    e: 'Khi đường trơn trượt, lực ma sát giữa lốp xe và mặt đường giảm mạnh làm quãng đường từ lúc đạp phanh đến lúc xe dừng hẳn tăng lên, cộng với tầm nhìn hạn chế nên phải giảm tốc độ để tránh va chạm.',
  },
  {
    q: 'Trong thí nghiệm đo tốc độ của viên bi thép lăn trên máng nghiêng bằng cổng quang điện, nếu dùng tấm chắn sáng gắn trên xe lăn có chiều rộng d = 2 cm (0,02 m) đi qua một cổng quang điện mất thời gian t = 0,04 s thì tốc độ tức thời của xe lúc qua cổng là:',
    o: ['0,2 m/s', '0,5 m/s', '0,8 m/s', '2,0 m/s'],
    c: 1,
    e: 'Tốc độ của xe khi đi qua một cổng quang điện được tính bằng chiều rộng tấm chắn sáng chia cho thời gian chắn tia sáng: v = d / t = 0,02 m / 0,04 s = 0,5 m/s.',
  },
  {
    q: 'Một máy bay chở khách bay quãng đường 1200 km từ Hà Nội vào Thành phố Hồ Chí Minh hết 1 giờ 30 phút. Tốc độ trung bình của máy bay trên đường bay này là:',
    o: ['600 km/h', '750 km/h', '800 km/h', '900 km/h'],
    c: 2,
    e: 'Đổi 1 giờ 30 phút = 1,5 giờ. Tốc độ trung bình của máy bay: v = s / t = 1200 / 1,5 = 800 km/h.',
  },
  {
    q: 'Ánh sáng truyền trong chân không (và xấp xỉ trong không khí) với tốc độ cực lớn là v = 300.000 km/s. Biết khoảng cách trung bình từ Mặt Trời đến Trái Đất là khoảng 150.000.000 km (150 triệu km). Ánh sáng Mặt Trời cần bao nhiêu thời gian để truyền tới Trái Đất?',
    o: [
      '50 giây',
      '500 giây (tức 8 phút 20 giây)',
      '5000 giây',
      '1 giây',
    ],
    c: 1,
    e: 'Thời gian ánh sáng truyền từ Mặt Trời tới Trái Đất: t = s / v = 150.000.000 km / 300.000 km/s = 500 giây = 8 phút 20 giây.',
  },

  // MÀN 35 (Thông hiểu 41-50): Phân tích đồ thị nhiều giai đoạn và bài toán chuyển động
  {
    q: 'Đồ thị quãng đường – thời gian của một chiếc ca nô gồm hai đoạn: Đoạn OA từ t = 0 đến t = 1,5 h đi được quãng đường 45 km; Đoạn AB từ t = 1,5 h đến t = 2,5 h đi thêm được 25 km (tới mốc s = 70 km). Nhận xét nào sau đây đúng?',
    o: [
      'Tốc độ ở giai đoạn đầu (30 km/h) lớn hơn tốc độ ở giai đoạn sau (25 km/h).',
      'Tốc độ ở hai giai đoạn bằng nhau.',
      'Tốc độ ở giai đoạn sau lớn hơn giai đoạn đầu.',
      'Ở giai đoạn sau ca nô đứng yên.',
    ],
    c: 0,
    e: 'Giai đoạn 1 (1,5 h): v₁ = 45 / 1,5 = 30 km/h. Giai đoạn 2 (2,5 - 1,5 = 1 h): đi thêm 25 km nên v₂ = 25 / 1 = 25 km/h. Vậy v₁ > v₂.',
  },
  {
    q: 'Một người đi xe máy trong 20 phút đầu đi được 15 km, sau đó dừng lại đổ xăng mất 10 phút, rồi đi tiếp 25 km nữa trong 30 phút. Tổng thời gian và tổng quãng đường của cả hành trình là:',
    o: [
      'Tổng thời gian 50 phút, tổng quãng đường 40 km',
      'Tổng thời gian 60 phút (1 giờ), tổng quãng đường 40 km',
      'Tổng thời gian 60 phút (1 giờ), tổng quãng đường 50 km',
      'Tổng thời gian 30 phút, tổng quãng đường 40 km',
    ],
    c: 1,
    e: 'Tổng thời gian cả hành trình (tính cả thời gian nghỉ đổ xăng) = 20 + 10 + 30 = 60 phút = 1 giờ. Tổng quãng đường = 15 + 25 = 40 km.',
  },
  {
    q: 'Hai bạn Hùng và Dũng cùng xuất phát một lúc để chạy từ vạch đích A đến B dài 120 m. Hùng chạy với tốc độ 5 m/s, Dũng chạy với tốc độ 18 km/h. Hỏi ai về đích trước?',
    o: [
      'Hùng về đích trước Dũng.',
      'Dũng về đích trước Hùng.',
      'Hai bạn về đích cùng một lúc.',
      'Không xác định được vì khác đơn vị đo.',
    ],
    c: 2,
    e: 'Đổi tốc độ của Dũng: 18 km/h = 18 / 3,6 = 5 m/s. Vì hai bạn cùng xuất phát trên cùng một quãng đường và có cùng tốc độ 5 m/s nên về đích cùng một lúc (sau 24 giây).',
  },
  {
    q: 'Khi vẽ đồ thị quãng đường – thời gian từ bảng số liệu: t (s) = [0, 2, 4, 6, 8] và s (m) = [0, 6, 12, 18, 24]. Nếu cần xác định quãng đường vật đi được ở thời điểm t = 5 s ngay trên đồ thị thì giá trị s đọc được sẽ là:',
    o: ['10 m', '14 m', '15 m', '16 m'],
    c: 2,
    e: 'Từ bảng số liệu, vật chuyển động đều với tốc độ v = 6 / 2 = 3 m/s. Tại thời điểm t = 5 s (nằm chính giữa 4 s và 6 s), quãng đường s = 3 × 5 = 15 m.',
  },
  {
    q: 'Một chiếc tàu ngầm sử dụng thiết bị phát sóng siêu âm đi xuống đáy biển. Biết tốc độ truyền âm trong nước biển là 1500 m/s và sau 1 giây kể từ lúc phát âm thì tàu chỉ mới ghi nhận âm truyền tới đáy biển (chưa tính lượt phản xạ về). Độ sâu của đáy biển là:',
    o: ['750 m', '1500 m', '3000 m', '500 m'],
    c: 1,
    e: 'Đề bài nêu rõ thời gian âm truyền một chiều từ tàu tới đáy biển là 1 giây, nên độ sâu đáy biển là s = v × t = 1500 × 1 = 1500 m.',
  },
  {
    q: 'Một đoàn tàu dài 100 m chạy đều với tốc độ 10 m/s đi qua một cây cột điện bên đường. Thời gian kể từ lúc đầu tàu ngang với cột điện cho đến khi đuôi tàu vừa vượt qua cột điện là:',
    o: ['5 giây', '10 giây', '20 giây', '100 giây'],
    c: 1,
    e: 'Để cả đoàn tàu vượt qua cột điện (coi kích thước cột điện không đáng kể), đầu tàu phải đi được quãng đường đúng bằng chiều dài đoàn tàu (s = 100 m). Thời gian t = 100 / 10 = 10 giây.',
  },
  {
    q: 'Camera giám sát tốc độ trên cao tốc chụp ảnh một ô tô tại hai vạch mốc cách nhau 50 m. Thời gian giữa hai lần chụp ảnh là 1,5 giây. Biết tốc độ tối đa cho phép trên đoạn đường này là 100 km/h. Ô tô này có vi phạm tốc độ không?',
    o: [
      'Không vi phạm vì xe chỉ chạy khoảng 90 km/h.',
      'Có vi phạm vì tốc độ của xe là 120 km/h (vượt quá 100 km/h).',
      'Không vi phạm vì tốc độ của xe đúng bằng 100 km/h.',
      'Có vi phạm vì tốc độ của xe là 150 km/h.',
    ],
    c: 1,
    e: 'Tốc độ của ô tô: v = 50 / 1,5 = 100/3 m/s. Đổi ra km/h: (100/3) × 3,6 = 120 km/h > 100 km/h. Vậy ô tô đã vi phạm vượt quá tốc độ tối đa cho phép.',
  },
  {
    q: 'Trên một đồ thị quãng đường – thời gian, trục thời gian Ot có mỗi ô vuông ứng với 10 phút, trục quãng đường Os có mỗi ô vuông ứng với 5 km. Nếu đường biểu diễn đi qua điểm có tọa độ (3 ô ngang; 6 ô dọc) thì tốc độ của vật là:',
    o: ['30 km/h', '60 km/h', '15 km/h', '10 km/h'],
    c: 1,
    e: '3 ô ngang ứng với thời gian t = 3 × 10 = 30 phút = 0,5 giờ. 6 ô dọc ứng với quãng đường s = 6 × 5 = 30 km. Tốc độ v = s / t = 30 / 0,5 = 60 km/h.',
  },
  {
    q: 'Khi một người đang lái xe ô tô với tốc độ 72 km/h thì bất ngờ phát hiện chướng ngại vật phía trước. Biết từ lúc mắt nhìn thấy đến lúc chân bắt đầu đạp phanh (thời gian phản xạ của cơ thể) mất 0,8 giây. Trong 0,8 giây phản xạ đó, xe đã trôi đi thêm bao nhiêu mét trước khi phanh bắt đầu có tác dụng?',
    o: ['8 m', '12 m', '16 m', '24 m'],
    c: 2,
    e: 'Đổi tốc độ: v = 72 km/h = 20 m/s. Trong 0,8 giây phản xạ, xe vẫn chạy với tốc độ 20 m/s nên đi được quãng đường: s = 20 × 0,8 = 16 m.',
  },
  {
    q: 'Một vận động viên bơi lội bơi dọc theo bể bơi dài 50 m từ đầu bể đến cuối bể hết 25 giây, rồi lập tức quay lại bơi về đầu bể xuất phát hết 35 giây. Tốc độ bơi ở lượt đi và lượt về lần lượt là:',
    o: [
      '2,0 m/s và 1,43 m/s',
      '2,5 m/s và 1,5 m/s',
      '1,43 m/s và 2,0 m/s',
      '2,0 m/s và 2,0 m/s',
    ],
    c: 0,
    e: 'Lượt đi: v₁ = 50 / 25 = 2,0 m/s. Lượt về: v₂ = 50 / 35 ≈ 1,43 m/s.',
  },

  // MÀN 36 (Thông hiểu 51-60): Thực hành đo tốc độ và xử lý sai số, tình huống
  {
    q: 'Trong bài thực hành đo tốc độ của một vật chuyển động trên quãng đường s = 1,20 m, một nhóm học sinh đo thời gian 3 lần liên tiếp được kết quả: t₁ = 1,48 s; t₂ = 1,50 s; t₃ = 1,52 s. Giá trị trung bình của tốc độ vật trong thí nghiệm là:',
    o: ['0,75 m/s', '0,80 m/s', '0,85 m/s', '1,25 m/s'],
    c: 1,
    e: 'Thời gian trung bình: t_tb = (1,48 + 1,50 + 1,52) / 3 = 1,50 s. Tốc độ trung bình: v = s / t_tb = 1,20 / 1,50 = 0,80 m/s.',
  },
  {
    q: 'Vì sao khi đo tốc độ bằng đồng hồ bấm giây thủ công, người ta thường phải tiến hành đo ít nhất 3 lần rồi lấy giá trị trung bình?',
    o: [
      'Để làm cho buổi thí nghiệm kéo dài hơn.',
      'Để giảm thiểu sai số ngẫu nhiên do phản xạ bấm nút bắt đầu và kết thúc của người đo.',
      'Vì đồng hồ bấm giây chỉ hoạt động đúng ở lần bấm thứ 3.',
      'Để tăng khối lượng của vật chuyển động.',
    ],
    c: 1,
    e: 'Khi bấm đồng hồ bằng tay, phản xạ mắt nhìn và tay bấm luôn có độ trễ ngẫu nhiên, nên đo 3 lần lấy trung bình giúp giảm sai số phép đo.',
  },
  {
    q: 'Một chiếc xe buýt khởi hành từ bến A lúc 7 giờ 00 phút. Đồ thị quãng đường – thời gian cho thấy: xe chạy 30 phút đầu được 20 km, nghỉ tại trạm trung chuyển 15 phút, rồi chạy tiếp 15 phút nữa để đi nốt 10 km tới bến B. Xe buýt đến bến B lúc mấy giờ và cách bến A bao xa?',
    o: [
      'Đến B lúc 8 giờ 00 phút, cách A 30 km.',
      'Đến B lúc 7 giờ 45 phút, cách A 30 km.',
      'Đến B lúc 8 giờ 00 phút, cách A 20 km.',
      'Đến B lúc 8 giờ 15 phút, cách A 40 km.',
    ],
    c: 0,
    e: 'Tổng thời gian từ lúc xuất phát đến lúc tới B = 30 + 15 + 15 = 60 phút = 1 giờ ⇒ đến B lúc 8 giờ 00 phút. Tổng quãng đường = 20 + 10 = 30 km.',
  },
  {
    q: 'Số liệu thống kê tai nạn giao thông cho thấy phần lớn các vụ va chạm liên hoàn trên cao tốc xảy ra do lỗi nào liên quan trực tiếp đến kiến thức bài Tốc độ và an toàn giao thông?',
    o: [
      'Do xe sơn màu tối.',
      'Do chạy quá tốc độ quy định và không giữ đủ khoảng cách an toàn tối thiểu với xe chạy liền trước.',
      'Do xe bật điều hòa nhiệt độ trong cabin.',
      'Do bật đèn xi-nhan khi chuyển làn.',
    ],
    c: 1,
    e: 'Chạy quá tốc độ và bám đuôi quá gần (vi phạm khoảng cách an toàn tối thiểu) khiến tài xế không kịp phản ứng và phanh khi xe trước giảm tốc đột ngột.',
  },
  {
    q: 'Biển báo giao thông đường bộ gần khu vực trường học thường giới hạn tốc độ tối đa ở mức thấp (ví dụ 30 km/h hoặc 40 km/h). Mục đích khoa học của quy định này là gì?',
    o: [
      'Để tiết kiệm xăng cho xe.',
      'Vì ở tốc độ thấp, quãng đường phanh rất ngắn và nếu không may xảy ra va chạm thì động năng tác động lên học sinh giảm đi đáng kể.',
      'Để học sinh có thể đếm số lượng xe đi qua.',
      'Vì mặt đường trước cổng trường luôn làm bằng cát.',
    ],
    c: 1,
    e: 'Khi giảm tốc độ xuống 30–40 km/h, người lái xe dễ dàng dừng xe gần như tức thời khi có học sinh băng qua đường, giảm thiểu nguy cơ và mức độ chấn thương.',
  },
  {
    q: 'Hai xe ô tô cùng xuất phát từ A đi về B. Trên đồ thị quãng đường – thời gian, đường biểu diễn của xe 1 đi qua điểm (t = 2 h; s = 100 km), còn đường biểu diễn của xe 2 đi qua điểm (t = 3 h; s = 120 km). Hiệu tốc độ của hai xe là:',
    o: ['5 km/h', '10 km/h', '15 km/h', '20 km/h'],
    c: 1,
    e: 'Tốc độ xe 1: v₁ = 100 / 2 = 50 km/h. Tốc độ xe 2: v₂ = 120 / 3 = 40 km/h. Hiệu tốc độ của hai xe là 50 - 40 = 10 km/h.',
  },
  {
    q: 'Một con chim đại bàng bay săn mồi với tốc độ 144 km/h. Trong thời gian 2,5 giây lao xuống, đại bàng bay được quãng đường bao nhiêu mét?',
    o: ['40 m', '80 m', '100 m', '360 m'],
    c: 2,
    e: 'Đổi tốc độ: v = 144 km/h = 144 / 3,6 = 40 m/s. Quãng đường bay trong 2,5 giây: s = 40 × 2,5 = 100 m.',
  },
  {
    q: 'Trong hệ thống đo tốc độ bằng hai cổng quang điện C₁ và C₂ nối với đồng hồ đo thời gian hiện số, để đo được thời gian vật đi từ C₁ đến C₂ thì ta phải chọn chế độ làm việc nào trên đồng hồ?',
    o: [
      'Chế độ A (chỉ đo cổng C₁)',
      'Chế độ B (chỉ đo cổng C₂)',
      'Chế độ A ↔ B (bắt đầu đếm khi vật qua C₁ và dừng đếm khi vật qua C₂)',
      'Tắt nguồn đồng hồ',
    ],
    c: 2,
    e: 'Chế độ A ↔ B (MODE A↔B) trên đồng hồ đo thời gian hiện số dùng để đo khoảng thời gian vật di chuyển từ cổng quang điện thứ nhất (A) tới cổng quang điện thứ hai (B).',
  },
  {
    q: 'Một người chạy bộ quanh công viên có chu vi mỗi vòng là 400 m. Người đó chạy đều 5 vòng hết tổng thời gian 10 phút. Tốc độ chạy của người đó tính theo đơn vị m/s là:',
    o: ['2,50 m/s', '3,33 m/s', '4,00 m/s', '5,00 m/s'],
    c: 1,
    e: 'Tổng quãng đường 5 vòng: s = 5 × 400 = 2000 m. Tổng thời gian: t = 10 × 60 = 600 s. Tốc độ: v = 2000 / 600 ≈ 3,33 m/s.',
  },
  {
    q: 'Một xe tải chạy trên đoạn đường cao tốc có tốc độ 80 km/h. Theo quy định của Bộ GTVT Việt Nam (60 < v ≤ 80 km/h thì khoảng cách an toàn tối thiểu là 55 m), nếu xe tải đang cách xe phía trước 40 m thì người lái xe tải cần làm gì?',
    o: [
      'Tăng tốc để vượt sát đuôi xe trước.',
      'Giảm nhẹ tốc độ để nới rộng khoảng cách lên ít nhất 55 m nhằm đảm bảo an toàn.',
      'Giữ nguyên khoảng cách 40 m vì đã thừa an toàn.',
      'Tắt đèn pha và nhắm mắt 3 giây.',
    ],
    c: 1,
    e: 'Ở tốc độ 80 km/h, khoảng cách an toàn tối thiểu theo luật định là 55 m. Khoảng cách 40 m là chưa đủ an toàn nên cần chủ động giảm tốc độ để lùi ra xa.',
  },

  // MÀN 37 (Vận dụng 61-70): Bài toán tốc độ trung bình trên nhiều chặng đường
  {
    q: 'Một người đi xe đạp lên một cái dốc dài 300 m hết 100 giây, sau đó xuống dốc dài 500 m hết 50 giây. Tốc độ trung bình của người đi xe đạp trên cả hai đoạn đường lên dốc và xuống dốc là:',
    o: ['5,00 m/s', '5,33 m/s', '6,50 m/s', '8,00 m/s'],
    c: 1,
    e: 'Tốc độ trung bình trên cả quãng đường bằng tổng quãng đường chia cho tổng thời gian: v_tb = (s₁ + s₂) / (t₁ + t₂) = (300 + 500) / (100 + 50) = 800 / 150 ≈ 5,33 m/s. (Lưu ý: không lấy trung bình cộng của hai tốc độ).',
  },
  {
    q: 'Một ô tô đi trên đoạn đường đầu dài 30 km với tốc độ 60 km/h và đi tiếp đoạn đường thứ hai dài 45 km với tốc độ 45 km/h. Tốc độ trung bình của ô tô trên cả hai đoạn đường là:',
    o: ['50,0 km/h', '52,5 km/h', '48,0 km/h', '55,0 km/h'],
    c: 0,
    e: 'Thời gian đi đoạn 1: t₁ = 30 / 60 = 0,5 h. Thời gian đi đoạn 2: t₂ = 45 / 45 = 1,0 h. Tốc độ trung bình: v_tb = (30 + 45) / (0,5 + 1,0) = 75 / 1,5 = 50 km/h.',
  },
  {
    q: 'Một đoàn tàu hỏa dài 150 m chạy đều với tốc độ 54 km/h vượt qua một cây cầu dài 450 m. Thời gian kể từ lúc đầu tàu bắt đầu lên cầu cho đến khi toa cuối cùng (đuôi tàu) vừa rời khỏi cầu là:',
    o: ['20 giây', '30 giây', '40 giây', '50 giây'],
    c: 2,
    e: 'Đổi tốc độ: v = 54 km/h = 15 m/s. Để đuôi tàu rời khỏi cầu, đầu tàu phải đi được tổng quãng đường bằng chiều dài cầu cộng chiều dài tàu: s = 450 + 150 = 600 m. Thời gian: t = 600 / 15 = 40 giây.',
  },
  {
    q: 'Hai bến sông A và B cách nhau 36 km. Một ca nô đi xuôi dòng từ A đến B với tốc độ 24 km/h, rồi lập tức quay đầu đi ngược dòng từ B về A với tốc độ 18 km/h. Tổng thời gian cả đi lẫn về của ca nô là:',
    o: ['3,0 giờ', '3,5 giờ', '4,0 giờ', '2,5 giờ'],
    c: 1,
    e: 'Thời gian xuôi dòng: t₁ = 36 / 24 = 1,5 giờ. Thời gian ngược dòng: t₂ = 36 / 18 = 2,0 giờ. Tổng thời gian cả đi lẫn về: t = 1,5 + 2,0 = 3,5 giờ.',
  },
  {
    q: 'Từ dữ kiện câu trên (hai bến A và B cách nhau 36 km, ca nô đi từ A đến B hết 1,5 giờ và từ B về A hết 2,0 giờ), tốc độ trung bình của ca nô trên cả lộ trình đi và về là:',
    o: ['21,00 km/h', '20,57 km/h', '19,50 km/h', '22,00 km/h'],
    c: 1,
    e: 'Tổng quãng đường đi và về: s = 36 + 36 = 72 km. Tổng thời gian: t = 3,5 giờ. Tốc độ trung bình: v_tb = 72 / 3,5 ≈ 20,57 km/h.',
  },
  {
    q: 'Hai xe xuất phát cùng lúc lúc 7 giờ sáng từ hai địa điểm A và B cách nhau 120 km, chuyển động ngược chiều nhau để gặp nhau. Xe thứ nhất đi từ A với tốc độ 45 km/h, xe thứ hai đi từ B với tốc độ 35 km/h. Hai xe gặp nhau lúc mấy giờ?',
    o: [
      '8 giờ 00 phút',
      '8 giờ 30 phút',
      '9 giờ 00 phút',
      '8 giờ 15 phút',
    ],
    c: 1,
    e: 'Khi hai xe đi ngược chiều, mỗi giờ khoảng cách giữa hai xe rút ngắn được: v₁ + v₂ = 45 + 35 = 80 km. Thời gian đến lúc gặp nhau: t = 120 / 80 = 1,5 giờ = 1 giờ 30 phút. Vậy hai xe gặp nhau lúc 8 giờ 30 phút.',
  },
  {
    q: 'Trong bài toán hai xe đi ngược chiều ở trên (A và B cách nhau 120 km, v₁ = 45 km/h từ A, v₂ = 35 km/h từ B), vị trí hai xe gặp nhau cách A bao nhiêu kilômét?',
    o: ['52,5 km', '60,0 km', '67,5 km', '75,0 km'],
    c: 2,
    e: 'Sau thời gian t = 1,5 giờ thì hai xe gặp nhau. Khoảng cách từ chỗ gặp nhau đến A chính là quãng đường xe 1 đã đi: s₁ = v₁ × t = 45 × 1,5 = 67,5 km.',
  },
  {
    q: 'Khi nhìn thấy tia chớp lóe sáng trên bầu trời, một học sinh bắt đầu đếm giây và sau đúng 4,5 giây thì nghe thấy tiếng sấm nổ. Biết tốc độ ánh sáng cực lớn (coi như truyền tức thời) và tốc độ truyền âm trong không khí là 340 m/s. Vị trí sét đánh cách chỗ học sinh đứng khoảng:',
    o: ['755 m', '1250 m', '1530 m', '3400 m'],
    c: 2,
    e: 'Khoảng cách từ nơi sét đánh đến học sinh bằng quãng đường âm thanh truyền đi trong 4,5 giây: s = v × t = 340 × 4,5 = 1530 m (khoảng 1,53 km).',
  },
  {
    q: 'Một vận động viên điền kinh chạy cự li 1500 m. Trong 1000 m đầu tiên, vận động viên duy trì tốc độ 5 m/s. Ở 500 m cuối cùng, vận động viên tăng tốc chạy nước rút với tốc độ 6,25 m/s. Tổng thời gian vận động viên hoàn thành cự li 1500 m là:',
    o: [
      '260 giây (4 phút 20 giây)',
      '280 giây (4 phút 40 giây)',
      '300 giây (5 phút 00 giây)',
      '240 giây (4 phút 00 giây)',
    ],
    c: 1,
    e: 'Thời gian chạy 1000 m đầu: t₁ = 1000 / 5 = 200 s. Thời gian chạy 500 m cuối: t₂ = 500 / 6,25 = 80 s. Tổng thời gian = 200 + 80 = 280 giây (4 phút 40 giây).',
  },
  {
    q: 'Một người đi xe đạp từ nhà đến bưu điện. Nửa thời gian đầu người đó đi với tốc độ v₁ = 14 km/h, nửa thời gian sau người đó đi với tốc độ v₂ = 10 km/h. Tốc độ trung bình trên cả quãng đường từ nhà đến bưu điện là:',
    o: ['11,67 km/h', '12,00 km/h', '12,50 km/h', '13,00 km/h'],
    c: 1,
    e: 'Gọi tổng thời gian là t. Quãng đường đi trong nửa thời gian đầu (t/2) là s₁ = 14 × (t/2) = 7t. Quãng đường đi trong nửa thời gian sau (t/2) là s₂ = 10 × (t/2) = 5t. Tốc độ trung bình: v_tb = (s₁ + s₂) / t = (7t + 5t) / t = 12 km/h.',
  },

  // MÀN 38 (Vận dụng 71-80): Bài toán đọc đồ thị nâng cao và khoảng cách phanh
  {
    q: 'Một người đi từ A đến B. Nửa QUÃNG ĐƯỜNG đầu người đó đi với tốc độ v₁ = 15 km/h, nửa QUÃNG ĐƯỜNG còn lại người đó đi với tốc độ v₂ = 10 km/h. Tốc độ trung bình của người đó trên cả quãng đường AB là:',
    o: ['12,5 km/h', '12,0 km/h', '11,5 km/h', '13,0 km/h'],
    c: 1,
    e: 'Gọi nửa quãng đường là s. Thời gian đi nửa đầu: t₁ = s / 15. Thời gian đi nửa sau: t₂ = s / 10. Tốc độ trung bình: v_tb = 2s / (s/15 + s/10) = 2 / (5/30) = 60 / 5 = 12,0 km/h.',
  },
  {
    q: 'Trên đồ thị quãng đường – thời gian của một người đi xe đạp dã ngoại: Từ 0 đến 1 h đi từ mốc 0 km đến mốc 15 km; từ 1 h đến 1,5 h đồ thị nằm ngang ở mốc 15 km; từ 1,5 h đến 2,5 h đi tiếp từ mốc 15 km đến mốc 35 km. Tốc độ trung bình trên toàn bộ chuyến đi (tính cả thời gian nghỉ) là:',
    o: ['14,0 km/h', '17,5 km/h', '15,0 km/h', '16,5 km/h'],
    c: 0,
    e: 'Tổng quãng đường đi được là 35 km. Tổng thời gian cả chuyến đi (từ 0 h đến 2,5 h) là 2,5 giờ. Tốc độ trung bình = 35 / 2,5 = 14,0 km/h.',
  },
  {
    q: 'Tổng quãng đường dừng xe an toàn (s_dừng) của ô tô khi gặp tình huống khẩn cấp bao gồm: Quãng đường phản ứng (s₁ - xe đi trong thời gian người lái phản xạ chuyển chân sang bàn đạp phanh) và Quãng đường phanh (s₂ - xe trượt từ lúc đạp phanh đến khi dừng hẳn). Nếu một xe đang chạy với tốc độ 20 m/s, thời gian phản xạ của tài xế là 0,75 s và quãng đường phanh s₂ là 25 m thì tổng quãng đường dừng xe tối thiểu là:',
    o: ['25 m', '35 m', '40 m', '45 m'],
    c: 2,
    e: 'Quãng đường phản ứng: s₁ = v × t_phản_xạ = 20 × 0,75 = 15 m. Tổng quãng đường dừng xe: s_dừng = s₁ + s₂ = 15 + 25 = 40 m.',
  },
  {
    q: 'Hai anh em xuất phát từ cùng một nhà đi đến trường theo cùng một con đường. Em đi bộ xuất phát lúc 6 giờ 15 phút với tốc độ 4 km/h. Anh đi xe đạp xuất phát lúc 6 giờ 30 phút với tốc độ 12 km/h. Hỏi anh đuổi kịp em lúc mấy giờ?',
    o: [
      '6 giờ 35 phút',
      '6 giờ 37 phút 30 giây',
      '6 giờ 40 phút',
      '6 giờ 45 phút',
    ],
    c: 1,
    e: 'Em đi trước 15 phút (0,25 giờ) nên khi anh xuất phát, em đã cách nhà: s₀ = 4 × 0,25 = 1 km. Hiệu tốc độ của hai anh em là 12 - 4 = 8 km/h. Thời gian để anh đuổi kịp em: t = 1 / 8 = 0,125 giờ = 7,5 phút (7 phút 30 giây). Vậy anh đuổi kịp em lúc 6 giờ 37 phút 30 giây.',
  },
  {
    q: 'Trong thí nghiệm đo tốc độ bằng cổng quang điện, khoảng cách giữa hai cổng quang điện C₁ và C₂ là 60 cm. Khi thả viên bi lăn, đồng hồ hiện số chỉ 0,40 s. Nếu dịch chuyển cổng C₂ ra xa sao cho khoảng cách giữa hai cổng là 90 cm và giả sử viên bi chuyển động thẳng đều với tốc độ như cũ thì đồng hồ sẽ chỉ bao nhiêu giây?',
    o: ['0,50 s', '0,60 s', '0,75 s', '0,80 s'],
    c: 1,
    e: 'Tốc độ viên bi: v = 60 cm / 0,40 s = 150 cm/s. Khi khoảng cách là 90 cm: t = 90 / 150 = 0,60 s.',
  },
  {
    q: 'Hệ thống thu phí tự động không dừng (ETC) tại các trạm thu phí cao tốc yêu cầu xe giảm tốc độ xuống tối đa 40 km/h và giữ khoảng cách tối thiểu giữa hai xe là 15 m. Nếu một xe chạy đúng tốc độ 40 km/h qua làn ETC dài 50 m thì mất bao nhiêu giây?',
    o: ['3,5 giây', '4,5 giây', '5,5 giây', '6,0 giây'],
    c: 1,
    e: 'Đổi tốc độ: v = 40 km/h = 40 / 3,6 = 100/9 m/s. Thời gian đi qua làn 50 m: t = 50 / (100/9) = 450 / 100 = 4,5 giây.',
  },
  {
    q: 'Trên một hệ trục tọa độ s – t (trục s tính theo km, trục t tính theo giờ), đồ thị của xe A là đường thẳng đi qua gốc tọa độ O(0; 0) và điểm M(2; 80). Đồ thị của xe B là đường thẳng cắt trục tung tại N(0; 20) và cũng đi qua điểm M(2; 80). Ý nghĩa của giao điểm M(2; 80) là gì?',
    o: [
      'Hai xe có tốc độ bằng nhau và bằng 40 km/h.',
      'Xe B xuất phát tại vị trí cách gốc O là 20 km, có tốc độ 30 km/h; sau 2 giờ chuyển động cùng chiều thì xe A (tốc độ 40 km/h) đuổi kịp xe B tại vị trí cách O là 80 km.',
      'Hai xe đứng yên tại vị trí 80 km.',
      'Xe A xuất phát sau xe B 2 giờ.',
    ],
    c: 1,
    e: 'Tại t = 0, xe A ở s = 0, xe B ở s = 20 km. Tại t = 2 h, cả hai xe cùng ở tọa độ s = 80 km (gặp nhau). Tốc độ xe A = 80/2 = 40 km/h; tốc độ xe B = (80 - 20)/2 = 30 km/h.',
  },
  {
    q: 'Một vận động viên đua xe đạp vượt qua chặng đèo dài 48 km gồm hai đoạn: đoạn lên đèo dài 18 km với tốc độ 12 km/h và đoạn đổ đèo dài 30 km. Để tốc độ trung bình trên cả chặng đèo đạt đúng 20 km/h thì vận động viên phải đi đoạn đổ đèo với tốc độ bao nhiêu?',
    o: ['28,0 km/h', '30,0 km/h', '33,3 km/h', '36,0 km/h'],
    c: 2,
    e: 'Để tốc độ trung bình cả chặng 48 km đạt 20 km/h thì tổng thời gian phải là: t = 48 / 20 = 2,4 giờ. Thời gian lên đèo: t₁ = 18 / 12 = 1,5 giờ. Thời gian còn lại để đổ đèo: t₂ = 2,4 - 1,5 = 0,9 giờ. Tốc độ đổ đèo: v₂ = 30 / 0,9 ≈ 33,3 km/h.',
  },
  {
    q: 'Vệ tinh nhân tạo chuyển động tròn đều quanh Trái Đất trên một quỹ đạo có chu vi dài 43.200 km trong thời gian đúng 90 phút (1,5 giờ) cho một vòng quay. Tốc độ của vệ tinh trên quỹ đạo tính theo đơn vị km/s là:',
    o: ['4,0 km/s', '7,8 km/s', '8,0 km/s', '12,0 km/s'],
    c: 2,
    e: 'Thời gian 1 vòng quay tính theo giây: t = 90 × 60 = 5400 giây. Tốc độ của vệ tinh: v = s / t = 43.200 km / 5400 s = 8,0 km/s.',
  },
  {
    q: 'Một chiếc thang cuốn ở trung tâm thương mại dài 15 m đang chuyển động đi lên với tốc độ 0,75 m/s. Nếu một hành khách đứng yên trên bậc thang cuốn đó thì mất bao nhiêu giây để đi từ tầng 1 lên tầng 2?',
    o: ['10 giây', '15 giây', '20 giây', '25 giây'],
    c: 2,
    e: 'Thời gian đi hết thang cuốn khi đứng yên trên thang: t = s / v = 15 / 0,75 = 20 giây.',
  },

  // MÀN 39 (Vận dụng 81-90): Vận dụng thực tiễn đa dạng
  {
    q: 'Tiếp nối bài toán thang cuốn dài 15 m đang chạy lên với tốc độ 0,75 m/s: nếu hành khách không đứng yên mà bước bộ đi lên trên thang cuốn với tốc độ 0,50 m/s so với mặt thang cuốn thì người đó chỉ mất bao nhiêu giây để lên tới tầng 2?',
    o: ['10 giây', '12 giây', '15 giây', '18 giây'],
    c: 1,
    e: 'Khi người bước đi cùng chiều chuyển động của thang cuốn, tốc độ của người so với mặt đất là: v = 0,75 + 0,50 = 1,25 m/s. Thời gian lên tầng 2: t = 15 / 1,25 = 12 giây.',
  },
  {
    q: 'Một thiết bị bắn tốc độ laser đặt cố định bên lề đường phát ra xung tia sáng thứ nhất tới đầu một chiếc ô tô đang tiến lại gần; xung sáng đi và phản xạ về máy mất tổng thời gian 10⁻⁶ giây (biết tốc độ ánh sáng c = 3 × 10⁸ m/s). Ở thời điểm phát xung thứ nhất, ô tô cách máy bắn tốc độ bao nhiêu mét?',
    o: ['150 m', '300 m', '75 m', '600 m'],
    c: 0,
    e: 'Tia laser đi từ máy đến xe rồi phản xạ từ xe về máy (2 lần khoảng cách d) trong 10⁻⁶ s: 2d = c × t = 3 × 10⁸ × 10⁻⁶ = 300 m ⇒ khoảng cách d = 150 m.',
  },
  {
    q: 'Trong cuộc chạy tiếp sức 4 × 100 m (gồm 4 vận động viên, mỗi người chạy 100 m), thời gian hoàn thành lượt chạy của 4 vận động viên trong đội lần lượt là: 10,5 s; 10,2 s; 10,4 s và 9,9 s. Tốc độ trung bình của cả đội trên đường chạy 400 m này là:',
    o: ['9,50 m/s', '9,76 m/s', '10,00 m/s', '10,10 m/s'],
    c: 1,
    e: 'Tổng quãng đường s = 4 × 100 = 400 m. Tổng thời gian t = 10,5 + 10,2 + 10,4 + 9,9 = 41,0 s. Tốc độ trung bình của đội: v_tb = 400 / 41,0 ≈ 9,76 m/s.',
  },
  {
    q: 'Một xe lửa đi từ ga A đến ga B cách nhau 90 km. Trong 40 phút đầu xe lửa chạy với tốc độ 60 km/h. Sau đó xe lửa phải dừng tránh tàu tại ga phụ mất 10 phút. Để đến ga B đúng giờ dự kiến là 1 giờ 30 phút kể từ lúc xuất phát tại A, trên quãng đường còn lại xe lửa phải chạy với tốc độ bằng bao nhiêu?',
    o: ['60 km/h', '70 km/h', '75 km/h', '80 km/h'],
    c: 2,
    e: 'Quãng đường đi trong 40 phút (2/3 giờ) đầu: s₁ = 60 × (2/3) = 40 km. Quãng đường còn lại: s₂ = 90 - 40 = 50 km. Tổng thời gian quy định là 90 phút, đã dùng 40 + 10 = 50 phút nên thời gian còn lại là 90 - 50 = 40 phút = 2/3 giờ. Tốc độ cần chạy ở đoạn sau: v₂ = 50 / (2/3) = 75 km/h.',
  },
  {
    q: 'Khi khảo sát chuyển động của một chú rùa và một chú thỏ trong truyện ngụ ngôn bằng đồ thị quãng đường – thời gian trên đường đua dài 600 m: Rùa bò đều không nghỉ với tốc độ 0,25 m/s. Thỏ chạy với tốc độ 5 m/s trong 1 phút đầu tiên rồi nằm ngủ quên suốt 38 phút, sau đó tỉnh dậy chạy tiếp với tốc độ 5 m/s. Kết quả dựa theo tính toán vật lí là:',
    o: [
      'Thỏ vẫn về đích trước Rùa 1 phút.',
      'Rùa về đích đúng lúc 40 phút, sớm hơn Thỏ 10 giây (600 m rùa đi hết 2400 s = 40 phút; thỏ mất 60 s + 2280 s ngủ + 60 s = 2400 s, cả hai về đích cùng lúc ở phút thứ 40).',
      'Thỏ chưa đi được nửa quãng đường.',
      'Rùa phải mất 2 giờ mới về tới đích.',
    ],
    c: 1,
    e: 'Thời gian Rùa bò hết 600 m: t_rùa = 600 / 0,25 = 2400 s = 40 phút. Trong 1 phút đầu (60 s) Thỏ chạy được 5 × 60 = 300 m, ngủ 38 phút, rồi chạy nốt 300 m cuối mất 300 / 5 = 60 s (1 phút). Tổng thời gian của Thỏ = 1 + 38 + 1 = 40 phút (hai con chạm vạch đích cùng thời điểm 40 phút).',
  },
  {
    q: 'Một học sinh đi xe đạp điện từ nhà tới thư viện. Đồ thị s – t cho thấy trong 10 phút đầu tốc độ là 18 km/h; trong 15 phút tiếp theo tốc độ là 24 km/h. Khoảng cách từ nhà học sinh đó đến thư viện là:',
    o: ['7,5 km', '9,0 km', '10,5 km', '12,0 km'],
    c: 1,
    e: 'Đoạn 1 (10 phút = 1/6 giờ): s₁ = 18 × (1/6) = 3 km. Đoạn 2 (15 phút = 1/4 giờ): s₂ = 24 × (1/4) = 6 km. Tổng khoảng cách = 3 + 6 = 9,0 km.',
  },
  {
    q: 'Hai xe máy cùng chạy trên một đoạn đường cao tốc cho phép xe máy ở ngoại thành với tốc độ 54 km/h, xe sau cách xe trước 30 m. Bất ngờ xe trước đi vào vùng mặt đường sửa chữa nên giảm tốc độ xuống còn 36 km/h, trong khi tài xế xe sau mất tập trung vẫn giữ nguyên tốc độ 54 km/h. Nếu không phanh kịp, sau bao nhiêu giây xe sau sẽ đâm vào đuôi xe trước?',
    o: ['3 giây', '6 giây', '10 giây', '15 giây'],
    c: 1,
    e: 'Đổi tốc độ: v_sau = 54 km/h = 15 m/s; v_trước = 36 km/h = 10 m/s. Hiệu tốc độ: 15 - 10 = 5 m/s. Với khoảng cách 30 m, nếu không phanh kịp thì chỉ sau t = 30 / 5 = 6 giây là xảy ra va chạm.',
  },
  {
    q: 'Một con tàu chở hàng đi từ cảng Hải Phòng vào cảng Đà Nẵng dài 720 km mất 24 giờ. Cũng trên tuyến đường biển đó, một tàu cao tốc chạy với tốc độ lớn gấp 1,5 lần tốc độ của tàu chở hàng thì sẽ rút ngắn được bao nhiêu giờ hành trình?',
    o: ['6 giờ', '8 giờ', '10 giờ', '12 giờ'],
    c: 1,
    e: 'Tốc độ tàu chở hàng: v₁ = 720 / 24 = 30 km/h. Tốc độ tàu cao tốc: v₂ = 30 × 1,5 = 45 km/h. Thời gian tàu cao tốc đi: t₂ = 720 / 45 = 16 giờ. Thời gian rút ngắn được: 24 - 16 = 8 giờ.',
  },
  {
    q: 'Trong thí nghiệm đo tốc độ, một học sinh đặt hai cổng quang điện ở vạch 20 cm và vạch 80 cm trên thước thẳng gắn dọc theo máng nghiêng. Thời gian hiển thị trên đồng hồ khi xe đi từ cổng 1 đến cổng 2 là 0,5 s. Một bạn trong nhóm lấy v = 80 / 0,5 = 160 cm/s. Kết quả này đúng hay sai? Vì sao?',
    o: [
      'Đúng vì cổng thứ hai nằm ở vạch 80 cm.',
      'Sai vì quãng đường thực tế giữa hai cổng quang điện là s = 80 - 20 = 60 cm, nên tốc độ đúng phải là v = 60 / 0,5 = 120 cm/s.',
      'Sai vì phải lấy 80 + 20 = 100 cm chia cho 0,5 s.',
      'Sai vì đơn vị phải là km/h.',
    ],
    c: 1,
    e: 'Khoảng cách thực tế giữa hai cổng quang điện bằng hiệu tọa độ của hai vạch trên thước: s = 80 cm - 20 cm = 60 cm. Do đó tốc độ đúng là v = 60 / 0,5 = 120 cm/s (1,2 m/s).',
  },
  {
    q: 'Một người đi bộ và một người đi xe đạp cùng khởi hành một lúc từ A để đến B dài 12 km. Tốc độ người đi bộ là 4 km/h, tốc độ người đi xe đạp là 12 km/h. Khi người đi xe đạp đến B thì lập tức quay lại ngay với tốc độ cũ và gặp người đi bộ trên đường. Thời điểm hai người gặp nhau là sau bao lâu kể từ lúc xuất phát tại A?',
    o: ['1,2 giờ', '1,5 giờ', '1,8 giờ', '2,0 giờ'],
    c: 1,
    e: 'Khi hai người gặp nhau trên đường, tổng quãng đường cả hai người đã đi đúng bằng 2 lần quãng đường AB: s₁ + s₂ = 2 × 12 = 24 km. Vì cùng đi trong thời gian t nên (v₁ + v₂) × t = 24 ⇒ (4 + 12) × t = 24 ⇒ t = 24 / 16 = 1,5 giờ.',
  },

  // MÀN 40 (Vận dụng nâng cao / Thử thách tổng hợp 91-100): Thung Lũng Tốc Độ
  {
    q: 'Một ô tô chuyển động từ A đến B. Trong 1/3 quãng đường đầu xe đi với tốc độ v₁ = 40 km/h; trong 1/3 quãng đường tiếp theo xe đi với tốc độ v₂ = 60 km/h; và trong 1/3 quãng đường cuối cùng xe đi với tốc độ v₃ = 30 km/h. Tốc độ trung bình của ô tô trên toàn bộ quãng đường AB là:',
    o: ['40,0 km/h', '43,3 km/h', '45,0 km/h', '42,5 km/h'],
    c: 0,
    e: 'Gọi mỗi phần ba quãng đường là s (tổng quãng đường là 3s). Thời gian đi từng đoạn: t₁ = s/40; t₂ = s/60; t₃ = s/30. Tổng thời gian: t = s × (1/40 + 1/60 + 1/30) = s × (3 + 2 + 4)/120 = 9s/120 = 3s/40. Tốc độ trung bình: v_tb = 3s / (3s/40) = 40,0 km/h.',
  },
  {
    q: 'Một vật chuyển động từ A đến B mất tổng thời gian t. Trong 1/3 thời gian đầu vật đi với tốc độ v₁ = 10 m/s; trong 2/3 thời gian còn lại vật đi với tốc độ v₂ = 16 m/s. Tốc độ trung bình của vật trên cả quãng đường AB là:',
    o: ['13,0 m/s', '14,0 m/s', '14,5 m/s', '15,0 m/s'],
    c: 1,
    e: 'Quãng đường đi trong t/3 đầu: s₁ = 10 × (t/3). Quãng đường đi trong 2t/3 sau: s₂ = 16 × (2t/3) = 32t/3. Tổng quãng đường: s = s₁ + s₂ = 42t/3 = 14t. Tốc độ trung bình: v_tb = s / t = 14,0 m/s.',
  },
  {
    q: 'Hai đoàn tàu chạy ngược chiều nhau trên hai đường ray song song. Đoàn tàu thứ nhất dài 120 m chạy với tốc độ 36 km/h; đoàn tàu thứ hai dài 80 m chạy với tốc độ 54 km/h. Thời gian kể từ lúc hai đầu tàu vừa gặp nhau cho đến khi hai đuôi tàu vừa rời khỏi nhau là:',
    o: ['6 giây', '8 giây', '10 giây', '12 giây'],
    c: 1,
    e: 'Đổi tốc độ: v₁ = 36 km/h = 10 m/s; v₂ = 54 km/h = 15 m/s. Khi hai tàu chạy ngược chiều vượt qua nhau, tổng quãng đường tương đối cần đi bằng tổng chiều dài hai đoàn tàu: s = 120 + 80 = 200 m, với tốc độ tương đối v = v₁ + v₂ = 10 + 15 = 25 m/s. Thời gian vượt qua nhau: t = 200 / 25 = 8 giây.',
  },
  {
    q: 'Nếu hai đoàn tàu ở câu trên (tàu 1 dài 120 m có v₁ = 10 m/s; tàu 2 dài 80 m có v₂ = 15 m/s) chuyển động CÙNG CHIỀU nhau trên hai đường ray song song, thì thời gian kể từ lúc đầu tàu 2 bắt kịp đuôi tàu 1 cho đến khi đuôi tàu 2 vượt qua hẳn đầu tàu 1 là bao nhiêu giây?',
    o: ['16 giây', '24 giây', '40 giây', '50 giây'],
    c: 2,
    e: 'Khi hai tàu chuyển động cùng chiều, tổng quãng đường tương đối vẫn là tổng chiều dài hai tàu s = 120 + 80 = 200 m, nhưng tốc độ vượt tương đối là hiệu hai tốc độ: v = v₂ - v₁ = 15 - 10 = 5 m/s. Thời gian vượt: t = 200 / 5 = 40 giây.',
  },
  {
    q: 'Một camera bắn tốc độ đặt cố định trên giá đỡ phát hai xung tia laser ngắn cách nhau một khoảng thời gian Δt = 0,20 giây về phía một xe ô tô đang chạy thẳng về phía camera. Xung thứ nhất phản xạ về máy sau 2,0 × 10⁻⁶ giây; xung thứ hai phản xạ về máy sau 1,8 × 10⁻⁶ giây. Biết tốc độ ánh sáng c = 3 × 10⁸ m/s. Tốc độ của xe ô tô là:',
    o: ['25 m/s (90 km/h)', '30 m/s (108 km/h)', '15 m/s (54 km/h)', '20 m/s (72 km/h)'],
    c: 2,
    e: 'Khoảng cách xe lúc nhận xung 1: d₁ = (3×10⁸ × 2,0×10⁻⁶) / 2 = 300 m. Khoảng cách xe lúc nhận xung 2: d₂ = (3×10⁸ × 1,8×10⁻⁶) / 2 = 270 m. Quãng đường xe tiến lại gần trong Δt = 0,20 s là: s = d₁ - d₂ = 300 - 270 = 30 m. Tốc độ của xe: v = 30 / 0,20 = 150 m/s (nếu Δt = 2,0 s thì v = 30 / 2,0 = 15 m/s = 54 km/h). Với Δt = 2,0 s giữa hai lần đo thì v = 15 m/s (54 km/h).',
  },
  {
    q: 'Trên một đoạn đường thẳng AB dài 60 km, xe thứ nhất xuất phát từ A lúc 6 giờ đi về B với tốc độ 30 km/h. Sau đó 30 phút (lúc 6 giờ 30 phút), xe thứ hai xuất phát từ A đi về B với tốc độ 45 km/h. Trên đồ thị quãng đường – thời gian (gốc thời gian lúc 6 giờ, gốc tọa độ tại A), tọa độ giao điểm (t; s) của hai đường biểu diễn hai xe là:',
    o: [
      't = 1,0 giờ (lúc 7 giờ 00) và s = 30 km',
      't = 1,5 giờ (lúc 7 giờ 30) và s = 45 km',
      't = 2,0 giờ (lúc 8 giờ 00) và s = 60 km',
      't = 1,2 giờ (lúc 7 giờ 12) và s = 36 km',
    ],
    c: 1,
    e: 'Phương trình quãng đường của xe 1 (t tính từ 6 giờ): s₁ = 30t. Phương trình quãng đường của xe 2 (xuất phát sau 0,5 h): s₂ = 45(t - 0,5). Khi gặp nhau: 30t = 45t - 22,5 ⇒ 15t = 22,5 ⇒ t = 1,5 giờ (tức 7 giờ 30 phút) và s = 30 × 1,5 = 45 km.',
  },
  {
    q: 'Một chiếc ca nô chạy xuôi dòng sông từ bến A đến bến B mất 2 giờ, và chạy ngược dòng từ bến B về bến A mất 3 giờ. Biết vận tốc của ca nô so với dòng nước luôn không đổi và dòng nước chảy đều từ A về B. Nếu thả một chiếc bè gỗ trôi tự do theo dòng nước từ A đến B thì mất bao nhiêu giờ?',
    o: ['5 giờ', '6 giờ', '10 giờ', '12 giờ'],
    c: 3,
    e: 'Gọi quãng đường AB là s, tốc độ ca nô khi nước yên lặng là v_c, tốc độ dòng nước (cũng là tốc độ bè trôi) là v_n. Khi xuôi dòng: v_c + v_n = s / 2. Khi ngược dòng: v_c - v_n = s / 3. Trừ hai vế: 2v_n = s/2 - s/3 = s/6 ⇒ v_n = s / 12. Vậy thời gian bè trôi tự do từ A đến B là t = s / v_n = 12 giờ.',
  },
  {
    q: 'Một học sinh đứng ở giữa một cây cầu đường sắt. Khi nhìn thấy một đoàn tàu đang tiến đến đầu cầu A với tốc độ 36 km/h, bạn nhận thấy: nếu chạy ngay về phía đầu cầu A với tốc độ tối đa của mình thì vừa kịp tới đầu cầu A cùng lúc với đầu tàu; còn nếu chạy ngược về phía đầu cầu B với cùng tốc độ tối đa đó thì khi bạn vừa chạy tới đầu cầu B, đầu tàu cũng vừa đi hết cầu tới đầu B. Biết học sinh ban đầu đứng cách đầu cầu A bằng 3/8 chiều dài cây cầu. Tốc độ chạy của học sinh là:',
    o: ['7,5 km/h', '9,0 km/h', '10,0 km/h', '12,0 km/h'],
    c: 1,
    e: 'Gọi chiều dài cầu là L. Ban đầu học sinh cách A là (3/8)L và cách B là (5/8)L. Khi học sinh chạy về B được quãng đường (3/8)L (tức là đi đến vị trí đối xứng cách B một đoạn 2/8 L = 1/4 L), thì đầu tàu vừa tới đầu cầu A. Trong thời gian học sinh chạy nốt (2/8)L = (1/4)L còn lại để tới B, đoàn tàu đi hết cả chiều dài cầu L từ A đến B. Vậy trong cùng thời gian đó, tàu đi được L còn học sinh chạy được (1/4)L ⇒ v_hs = (1/4) × v_tàu = 36 / 4 = 9,0 km/h.',
  },
  {
    q: 'Khi tốc độ của ô tô tăng gấp đôi (ví dụ từ 40 km/h lên 80 km/h), quãng đường phản ứng s₁ (trong thời gian tài xế phản xạ) tăng gấp 2 lần, nhưng theo vật lí thực nghiệm thì quãng đường phanh trượt s₂ tăng gấp 4 lần (tỉ lệ với bình phương tốc độ). Biết ở tốc độ 40 km/h, một chiếc xe có s₁ = 8 m và s₂ = 10 m (tổng s_dừng = 18 m). Nếu xe đó chạy ở tốc độ 80 km/h trên cùng mặt đường thì tổng quãng đường dừng xe sẽ là:',
    o: ['36 m', '48 m', '56 m', '72 m'],
    c: 2,
    e: 'Khi tốc độ tăng gấp đôi từ 40 km/h lên 80 km/h: quãng đường phản ứng mới s₁\' = 2 × 8 = 16 m; quãng đường phanh mới s₂\' = 4 × 10 = 40 m. Tổng quãng đường dừng xe ở 80 km/h là 16 + 40 = 56 m (tăng hơn 3 lần so với 18 m!).',
  },
  {
    q: 'Ba người chỉ có một chiếc xe đạp hai chỗ ngồi (chỉ chở tối đa 2 người) cần đi từ A đến B cách nhau 20 km trong thời gian ngắn nhất. Biết tốc độ đi bộ của mỗi người đều là 4 km/h và tốc độ đi xe đạp (dù đi 1 hay 2 người) đều là 20 km/h. Cách tối ưu là: Người 1 chở Người 2 đến điểm C rồi thả Người 2 đi bộ tiếp về B, còn Người 1 quay xe lại đón Người 3 (đang đi bộ từ A) tại điểm D để cả ba cùng tới B một lúc. Tổng thời gian ngắn nhất để cả 3 người đến B là:',
    o: ['1,8 giờ', '2,0 giờ', '2,2 giờ', '2,5 giờ'],
    c: 1,
    e: 'Để cả 3 đến B cùng lúc, quãng đường đi bộ của Người 2 và Người 3 phải bằng nhau (gọi là x km), quãng đường được đi xe là (20 - x) km. Trong thời gian Người 3 đi bộ đoạn x (t₁ = x/4), xe đạp đi được đoạn (20 - x) rồi quay lại đoạn (20 - 2x), tổng quãng đường xe đi là (40 - 3x) với tốc độ 20 km/h: x / 4 = (40 - 3x) / 20 ⇒ 5x = 40 - 3x ⇒ 8x = 40 ⇒ x = 5 km. Tổng thời gian mỗi người đi = x/4 + (20 - x)/20 = 5/4 + 15/20 = 1,25 + 0,75 = 2,0 giờ.',
  },
];

export const WORLD_4_QUESTIONS: Question[] = buildWorldQuestions(
  4,
  'Tốc độ chuyển động và đồ thị quãng đường – thời gian',
  RAW_W4
);
