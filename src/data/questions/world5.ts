import { Question } from '../../types/game';
import { buildWorldQuestions, RawQ } from './helper';

const RAW_W5: RawQ[] = [
  // MÀN 41 (Nhận biết 1-10): Nguồn âm, dao động và môi trường truyền âm
  {
    q: 'Các vật phát ra âm thanh đều có đặc điểm chung nào sau đây?',
    o: [
      'Đều đang đứng yên hoàn toàn.',
      'Đều đang dao động (chuyển động qua lại quanh vị trí cân bằng).',
      'Đều được làm bằng kim loại.',
      'Đều đang phát sáng.',
    ],
    c: 1,
    e: 'Mọi nguồn âm khi phát ra âm thanh đều dao động (rung động qua lại quanh vị trí cân bằng).',
  },
  {
    q: 'Khi gảy dây đàn guitar phát ra tiếng nhạc, bộ phận nào dao động đóng vai trò là nguồn âm chính?',
    o: ['Ngón tay người gảy', 'Dây đàn và thùng đàn', 'Chốt lên dây đàn', 'Giá đỡ đàn'],
    c: 1,
    e: 'Khi gảy đàn guitar, dây đàn dao động làm không khí và thùng đàn cộng hưởng dao động theo, phát ra âm thanh.',
  },
  {
    q: 'Khi thổi sáo, bộ phận nào dao động phát ra âm thanh?',
    o: [
      'Thân ống sáo bằng trúc',
      'Cột không khí bên trong ống sáo',
      'Các ngón tay bấm lỗ sáo',
      'Đầu ngoài của ống sáo',
    ],
    c: 1,
    e: 'Đối với các nhạc cụ bộ hơi như sáo, kèn, nguồn phát ra âm chính là cột không khí bên trong ống dao động khi ta thổi vào.',
  },
  {
    q: 'Sóng âm là gì?',
    o: [
      'Là sự truyền ánh sáng qua không khí.',
      'Là các dao động từ nguồn âm lan truyền trong môi trường.',
      'Là dòng các hạt electron chạy trong dây dẫn.',
      'Là luồng gió thổi mạnh từ quạt máy.',
    ],
    c: 1,
    e: 'Sóng âm được tạo ra bởi sự dao động của nguồn âm và là sự lan truyền các dao động âm đó qua các môi trường vật chất.',
  },
  {
    q: 'Sóng âm có thể truyền được qua những môi trường nào sau đây?',
    o: [
      'Chỉ truyền được trong chất khí.',
      'Truyền được trong cả chất rắn, chất lỏng và chất khí.',
      'Chỉ truyền được trong chân không.',
      'Chỉ truyền được trong chất rắn và chất lỏng.',
    ],
    c: 1,
    e: 'Sóng âm truyền được trong mọi môi trường vật chất đàn hồi bao gồm chất rắn, chất lỏng và chất khí.',
  },
  {
    q: 'Môi trường nào sau đây KHÔNG truyền được âm thanh?',
    o: ['Nước biển', 'Không khí', 'Chân không', 'Thanh thép'],
    c: 2,
    e: 'Chân không là môi trường không có các hạt vật chất để truyền dao động nên sóng âm hoàn toàn không thể truyền qua chân không.',
  },
  {
    q: 'Thông thường, khi so sánh tốc độ truyền âm trong các môi trường chất rắn ($v_r$), chất lỏng ($v_l$) và chất khí ($v_k$), thứ tự đúng là:',
    o: [
      'Chất rắn > Chất lỏng > Chất khí',
      'Chất khí > Chất lỏng > Chất rắn',
      'Chất lỏng > Chất rắn > Chất khí',
      'Tốc độ truyền âm trong 3 môi trường bằng nhau',
    ],
    c: 0,
    e: 'Tốc độ truyền âm trong chất rắn lớn hơn trong chất lỏng, và trong chất lỏng lớn hơn trong chất khí ($v_{rắn} > v_{lỏng} > v_{khí}$).',
  },
  {
    q: 'Khi chúng ta nói chuyện, bộ phận nào trong cổ họng dao động phát ra âm thanh?',
    o: ['Răng và lưỡi', 'Hai dây thanh quản', 'Thực quản', 'Khí quản dưới phổi'],
    c: 1,
    e: 'Khi luồng không khí từ phổi đẩy lên làm hai dây thanh quản trong thanh quản rung động, tạo ra tiếng nói của con người.',
  },
  {
    q: 'Ở nhiệt độ phòng (khoảng 20–25°C), tốc độ truyền âm trong không khí xấp xỉ bằng bao nhiêu?',
    o: ['340 m/s', '1500 m/s', '6000 m/s', '300.000 km/s'],
    c: 0,
    e: 'Trong không khí ở điều kiện thường, âm truyền với tốc độ khoảng 340 m/s (trong nước khoảng 1500 m/s, trong thép khoảng 6100 m/s).',
  },
  {
    q: 'Sự truyền sóng âm trong không khí thực chất là quá trình nào?',
    o: [
      'Các phân tử không khí bay thẳng từ nguồn âm vào tai người nghe.',
      'Lớp không khí cạnh nguồn âm dao động tạo thành các lớp không khí bị nén và dãn xen kẽ lan truyền đi ra xa.',
      'Nguồn âm bắn ra các tia lửa nhỏ vào không khí.',
      'Không khí đứng yên hoàn toàn.',
    ],
    c: 1,
    e: 'Khi nguồn âm dao động, nó làm lớp không khí tiếp xúc bị nén và dãn luân phiên, truyền dao động cho các lớp không khí kế tiếp tới màng nhĩ tai ta.',
  },

  // MÀN 42 (Nhận biết 11-20): Độ cao, Tần số, Độ to, Biên độ
  {
    q: 'Số dao động mà vật thực hiện được trong một giây được gọi là gì?',
    o: ['Biên độ dao động', 'Tần số dao động', 'Tốc độ truyền âm', 'Độ to của âm'],
    c: 1,
    e: 'Tần số là số dao động thực hiện được trong một giây.',
  },
  {
    q: 'Đơn vị đo tần số dao động là gì?',
    o: ['Héc, kí hiệu là Hz', 'Đêxiben, kí hiệu là dB', 'Mét trên giây (m/s)', 'Ampe (A)'],
    c: 0,
    e: 'Đơn vị của tần số là héc, kí hiệu là Hz (đặt theo tên nhà vật lí Heinrich Hertz).',
  },
  {
    q: 'Độ cao (bổng hay trầm) của âm phụ thuộc vào yếu tố nào của nguồn âm?',
    o: [
      'Biên độ dao động của nguồn âm',
      'Tần số dao động của nguồn âm',
      'Kích thước của tai người nghe',
      'Khoảng cách từ nguồn âm đến người nghe',
    ],
    c: 1,
    e: 'Độ cao của âm liên hệ mật thiết với tần số: âm phát ra càng cao (càng bổng) khi tần số dao động càng lớn; âm càng thấp (càng trầm) khi tần số dao động càng nhỏ.',
  },
  {
    q: 'Khoảng cách lớn nhất giữa vị trí của vật khi dao động và vị trí cân bằng ban đầu được gọi là gì?',
    o: ['Tần số dao động', 'Biên độ dao động', 'Chu kì dao động', 'Bước sóng'],
    c: 1,
    e: 'Độ lệch lớn nhất của vật dao động so với vị trí cân bằng của nó được gọi là biên độ dao động.',
  },
  {
    q: 'Độ to của âm phụ thuộc trực tiếp vào đại lượng nào của nguồn âm?',
    o: [
      'Tần số dao động',
      'Biên độ dao động',
      'Nhiệt độ của nguồn âm',
      'Màu sắc của nguồn âm',
    ],
    c: 1,
    e: 'Biên độ dao động của nguồn âm càng lớn thì âm phát ra càng to; biên độ dao động càng nhỏ thì âm phát ra càng nhỏ.',
  },
  {
    q: 'Khi gõ mạnh vào mặt trống so với khi gõ nhẹ vào mặt trống, mặt trống sẽ:',
    o: [
      'Dao động với tần số lớn hơn nên âm cao hơn.',
      'Dao động với biên độ lớn hơn nên âm phát ra to hơn.',
      'Dao động với biên độ nhỏ hơn nên âm nhỏ hơn.',
      'Không thay đổi biên độ.',
    ],
    c: 1,
    e: 'Khi gõ mạnh, mặt trống lệch khỏi vị trí cân bằng nhiều hơn (biên độ dao động lớn hơn) nên phát ra tiếng trống to hơn.',
  },
  {
    q: 'Tai người bình thường có thể nghe được những âm thanh có tần số nằm trong khoảng nào?',
    o: [
      'Dưới 20 Hz',
      'Từ 20 Hz đến 20.000 Hz',
      'Trên 20.000 Hz',
      'Từ 1 Hz đến 1.000.000 Hz',
    ],
    c: 1,
    e: 'Tai người bình thường chỉ nghe được các âm có tần số trong khoảng từ 20 Hz đến 20.000 Hz (20 kHz). Các âm dưới 20 Hz gọi là hạ âm, trên 20.000 Hz gọi là siêu âm.',
  },
  {
    q: 'Một vật thực hiện được 50 dao động trong thời gian 1 giây. Tần số dao động của vật đó là:',
    o: ['1 Hz', '25 Hz', '50 Hz', '100 Hz'],
    c: 2,
    e: 'Tần số là số dao động trong 1 giây, nên vật dao động 50 lần trong 1 giây có tần số là 50 Hz.',
  },
  {
    q: 'Thông thường, giọng nói của nữ giới cao (bổng) hơn giọng nói của nam giới là do khi phát âm:',
    o: [
      'Dây thanh quản của nữ giới dao động với tần số lớn hơn của nam giới.',
      'Dây thanh quản của nữ giới dao động với tần số nhỏ hơn của nam giới.',
      'Nữ giới luôn nói với biên độ lớn hơn nam giới.',
      'Tốc độ âm thanh của nữ giới truyền nhanh hơn nam giới.',
    ],
    c: 0,
    e: 'Giọng nữ thường thanh và cao hơn giọng nam vì dây thanh quản của nữ ngắn và mảnh hơn nên dao động nhanh hơn (tần số lớn hơn).',
  },
  {
    q: 'Đơn vị thường dùng để đo độ to của âm (mức cường độ âm) trong đời sống là gì?',
    o: ['Héc (Hz)', 'Đêxiben (dB)', 'Mét (m)', 'Giây (s)'],
    c: 1,
    e: 'Độ to của âm được đo bằng đơn vị đêxiben, kí hiệu là dB.',
  },

  // MÀN 43 (Nhận biết 21-30): Phản xạ âm, Tiếng vang và Chống ô nhiễm tiếng ồn
  {
    q: 'Âm dội lại khi gặp một mặt chắn được gọi là gì?',
    o: ['Âm trực tiếp', 'Âm phản xạ', 'Âm khúc xạ', 'Hạ âm'],
    c: 1,
    e: 'Khi sóng âm truyền đi gặp mặt chắn (như vách núi, bức tường) sẽ bị dội ngược trở lại, âm dội lại đó gọi là âm phản xạ.',
  },
  {
    q: 'Tiếng vang được hình thành khi nào?',
    o: [
      'Khi âm phản xạ truyền đến tai cùng một lúc với âm trực tiếp.',
      'Khi âm phản xạ đến tai người nghe chậm hơn âm trực tiếp ít nhất là 1/15 giây, khiến tai ta nghe được âm phản xạ tách biệt với âm phát ra.',
      'Khi âm thanh truyền trong môi trường chân không.',
      'Khi nguồn âm ngừng dao động.',
    ],
    c: 1,
    e: 'Tiếng vang là âm phản xạ nghe được cách biệt với âm trực tiếp (khi âm phản xạ đến tai chậm hơn âm trực tiếp ít nhất 1/15 giây).',
  },
  {
    q: 'Những vật có bề mặt như thế nào sẽ phản xạ âm tốt (hấp thụ âm kém)?',
    o: [
      'Vật mềm, xốp, bề mặt gồ ghề',
      'Vật cứng, có bề mặt nhẵn bóng (như tường gạch phẳng, mặt gương, tấm kim loại, mặt đá hoa cương)',
      'Rèm nhung, thảm len, mút xốp',
      'Đệm cao su và bông gòn',
    ],
    c: 1,
    e: 'Các vật cứng và có bề mặt nhẵn thì phản xạ âm tốt (hấp thụ âm kém).',
  },
  {
    q: 'Những vật có đặc điểm như thế nào sẽ phản xạ âm kém (hấp thụ âm tốt)?',
    o: [
      'Vật cứng, bề mặt phẳng nhẵn',
      'Vật mềm, xốp, có bề mặt gồ ghề hoặc nhiều lỗ rỗng (như rèm nhung, mút xốp, thảm len, cây xanh)',
      'Mặt kính phẳng và tấm thép',
      'Nền gạch men bóng',
    ],
    c: 1,
    e: 'Các vật mềm, xốp, có bề mặt gồ ghề sẽ hấp thụ phần lớn năng lượng sóng âm nên phản xạ âm kém.',
  },
  {
    q: 'Tiếng ồn gây ô nhiễm là những tiếng ồn có đặc điểm gì?',
    o: [
      'Tiếng chim hót nhẹ nhàng buổi sáng.',
      'Tiếng ồn to và kéo dài làm ảnh hưởng xấu đến sức khỏe và hoạt động bình thường của con người.',
      'Tiếng giảng bài của giáo viên trong lớp học.',
      'Tiếng nhạc du dương vừa đủ nghe khi thư giãn.',
    ],
    c: 1,
    e: 'Ô nhiễm tiếng ồn xảy ra khi tiếng ồn to, kéo dài gây tác hại đến hệ thần kinh, thính giác, giấc ngủ và hiệu suất làm việc của con người.',
  },
  {
    q: 'Biện pháp nào sau đây là biện pháp chống ô nhiễm tiếng ồn bằng cách TÁC ĐỘNG VÀO NGUỒN ÂM?',
    o: [
      'Đeo nút bịt tai chống ồn.',
      'Biển báo "Cấm bóp còi" gần bệnh viện, trường học hoặc vặn nhỏ âm lượng loa.',
      'Đóng kín cửa kính hai lớp của phòng ngủ.',
      'Trồng nhiều cây xanh quanh nhà.',
    ],
    c: 1,
    e: 'Cấm bóp còi, giảm âm lượng tivi/loa hoặc lắp ống giảm thanh cho xe máy là các biện pháp giảm độ to hoặc ngăn chặn ngay tại nguồn phát âm.',
  },
  {
    q: 'Việc trồng nhiều cây xanh xung quanh trường học, bệnh viện và dọc các tuyến đường lớn giúp chống ô nhiễm tiếng ồn theo nguyên lí nào?',
    o: [
      'Lá cây làm nguồn âm ngừng dao động.',
      'Tán lá cây phân tán sóng âm đi theo nhiều hướng khác nhau (ngăn cản đường truyền âm trực tiếp).',
      'Cây xanh tạo ra môi trường chân không.',
      'Cây xanh phát ra sóng siêu âm triệt tiêu tiếng còi xe.',
    ],
    c: 1,
    e: 'Nhiều tầng tán lá cây làm sóng âm bị phản xạ, phân tán theo nhiều hướng và hấp thụ một phần, làm giảm đáng kể độ to của tiếng ồn truyền tới phòng học, bệnh viện.',
  },
  {
    q: 'Loài động vật nào sau đây thường phát ra sóng siêu âm và thu nhận âm phản xạ để định vị con mồi và vật cản khi bay trong đêm tối?',
    o: ['Chim bồ câu', 'Con dơi', 'Con gà', 'Con thỏ'],
    c: 1,
    e: 'Loài dơi (và cá heo dưới nước) phát ra sóng siêu âm (tần số > 20.000 Hz) rồi thu sóng siêu âm phản xạ để xác định chính xác vị trí vật cản và con mồi.',
  },
  {
    q: 'Trong các rạp chiếu phim và nhà hát lớn, tường xung quanh thường được thiết kế gồ ghề, bọc mút xốp và treo rèm nhung dày nhằm mục đích gì?',
    o: [
      'Để tăng phản xạ âm tạo ra thật nhiều tiếng vang.',
      'Để làm giảm âm phản xạ (hấp thụ âm), tránh tạo tiếng vang làm âm thanh bị nhòe, giúp âm thanh trong rạp rõ nét.',
      'Để tăng tốc độ truyền âm lên gấp đôi.',
      'Để nâng cao tần số của tiếng nhạc.',
    ],
    c: 1,
    e: 'Tường gồ ghề, mút xốp và rèm nhung là các vật liệu hấp thụ âm tốt, phản xạ âm kém, giúp triệt tiêu tiếng vang không mong muốn trong phòng kín.',
  },
  {
    q: 'Con người đã ứng dụng hiện tượng phản xạ sóng siêu âm trong thiết bị SONAR trên tàu biển để làm gì?',
    o: [
      'Để đun sôi nước biển.',
      'Để đo độ sâu của đáy biển, dò tìm đàn cá hoặc phát hiện tàu ngầm, đá ngầm.',
      'Để chiếu sáng đáy đại dương bằng ánh sáng nhìn thấy.',
      'Để đẩy tàu chạy nhanh hơn.',
    ],
    c: 1,
    e: 'Thiết bị SONAR phát sóng siêu âm xuống nước và đo thời gian thu nhận sóng phản xạ từ đáy biển hoặc đàn cá để tính khoảng cách chính xác.',
  },

  // MÀN 44 (Thông hiểu 31-40): Tính toán tần số, phân tích thí nghiệm âm học
  {
    q: 'Trong thời gian 20 giây, một lá thép mỏng thực hiện được 1000 dao động. Tần số dao động của lá thép là bao nhiêu và tai người có nghe được âm do nó phát ra không?',
    o: [
      '50 Hz — Tai người nghe được.',
      '20.000 Hz — Tai người vừa đủ nghe được.',
      '500 Hz — Tai người nghe được.',
      '10 Hz — Tai người không nghe được (hạ âm).',
    ],
    c: 0,
    e: 'Tần số f = 1000 / 20 = 50 Hz. Vì 50 Hz nằm trong khoảng từ 20 Hz đến 20.000 Hz nên tai người nghe được âm này.',
  },
  {
    q: 'Cánh của con ong mật khi bay đập khoảng 3300 lần trong 10 giây; còn cánh của con bướm khi bay chỉ đập khoảng 40 lần trong 5 giây. Vì sao ta nghe thấy tiếng vo ve khi ong bay mà không nghe thấy tiếng vỗ cánh của bướm?',
    o: [
      'Vì ong bay gần tai người hơn bướm.',
      'Vì tần số vỗ cánh của ong là 330 Hz (nằm trong ngưỡng nghe 20–20.000 Hz), còn tần số vỗ cánh của bướm chỉ là 8 Hz (< 20 Hz, thuộc vùng hạ âm nên tai người không nghe được).',
      'Vì cánh bướm không dao động.',
      'Vì tần số vỗ cánh của bướm là siêu âm (> 20.000 Hz).',
    ],
    c: 1,
    e: 'Tần số vỗ cánh của ong: f₁ = 3300 / 10 = 330 Hz (nghe được). Tần số vỗ cánh của bướm: f₂ = 40 / 5 = 8 Hz < 20 Hz (hạ âm) nên tai người không thể cảm nhận được.',
  },
  {
    q: 'Trong thí nghiệm đặt một chiếc chuông điện đang kêu vào trong bình thủy tinh kín rồi dùng máy hút dần không khí ra khỏi bình, hiện tượng quan sát và nghe được là gì?',
    o: [
      'Tiếng chuông nghe càng lúc càng to hơn.',
      'Dùi chuông vẫn gõ vào chuông nhưng tiếng chuông nghe nhỏ dần rồi hầu như không nghe thấy nữa khi bình gần đạt chân không.',
      'Dùi chuông ngừng chuyển động ngay lập tức.',
      'Tần số tiếng chuông tăng lên thành siêu âm.',
    ],
    c: 1,
    e: 'Khi hút không khí ra khỏi bình, mật độ hạt vật chất truyền âm giảm dần nên tiếng chuông nhỏ dần và tắt hẳn trong chân không; khi cho không khí vào lại thì nghe rõ như cũ. Thí nghiệm chứng minh âm không truyền được trong chân không.',
  },
  {
    q: 'Khi ép một đầu thước nhựa vào mặt bàn, đầu kia nhô ra khỏi mép bàn rồi bật cho thước dao động: nếu ta rút ngắn phần thước nhô ra khỏi mép bàn rồi bật lại với cùng độ lệch ban đầu thì:',
    o: [
      'Phần thước tự do ngắn hơn nên dao động nhanh hơn, tần số lớn hơn và âm phát ra cao (bổng) hơn.',
      'Phần thước tự do ngắn hơn nên dao động chậm hơn và âm trầm hơn.',
      'Tần số không đổi nhưng âm to hơn gấp đôi.',
      'Thước không còn phát ra âm thanh.',
    ],
    c: 0,
    e: 'Khi phần đầu thước tự do càng ngắn, thước dao động càng nhanh ⇒ tần số dao động càng lớn ⇒ âm phát ra càng cao (bổng).',
  },
  {
    q: 'Khi người nghệ sĩ chơi đàn guitar muốn điều chỉnh cho một dây đàn phát ra âm cao hơn (bổng hơn), người đó sẽ làm gì với chốt vặn dây đàn?',
    o: [
      'Nới lỏng dây đàn ra để dây chùng xuống.',
      'Vặn chốt để kéo căng dây đàn hơn (hoặc bấm phím để rút ngắn phần dây đàn dao động).',
      'Gảy dây đàn nhẹ hơn.',
      'Sơn dây đàn thành màu khác.',
    ],
    c: 1,
    e: 'Dây đàn càng căng (hoặc phần dây dao động càng ngắn và càng mảnh) thì khi gảy sẽ dao động càng nhanh (tần số càng lớn), phát ra âm càng cao.',
  },
  {
    q: 'Trong phim khoa học viễn tưởng, khi hai phi thuyền phát nổ ngoài khoảng không vũ trụ (môi trường chân không), các nhà làm phim thường lồng tiếng nổ rất lớn. Xét về mặt kiến thức Khoa học tự nhiên, chi tiết âm thanh đó có hợp lí không?',
    o: [
      'Hoàn toàn hợp lí vì ngoài vũ trụ âm thanh truyền nhanh hơn trên Trái Đất.',
      'Không hợp lí vì khoảng không vũ trụ là môi trường chân không nên sóng âm từ vụ nổ không thể truyền đi tới tai các phi hành gia ở tàu khác.',
      'Hợp lí vì ánh sáng từ vụ nổ mang theo sóng âm.',
      'Chỉ hợp lí vào ban ngày.',
    ],
    c: 1,
    e: 'Ngoài khoảng không vũ trụ là chân không (không có môi trường vật chất), nên ta chỉ có thể nhìn thấy ánh sáng vụ nổ chứ không thể nghe thấy âm thanh truyền qua khoảng không.',
  },
  {
    q: 'Ngày xưa, để phát hiện đoàn kị binh hoặc đoàn tàu hỏa từ rất xa đang tiến tới, người ta thường áp tai xuống mặt đất hoặc thanh đường ray thay vì chỉ lắng nghe trong không khí. Nguyên nhân là vì:',
    o: [
      'Mặt đất và đường ray sắt truyền âm nhanh hơn và tốt hơn nhiều so với không khí.',
      'Không khí không truyền được tiếng vó ngựa.',
      'Đường ray sắt tự phát ra âm thanh liên tục.',
      'Tần số âm trong đất luôn biến thành siêu âm.',
    ],
    c: 0,
    e: 'Tốc độ truyền âm trong chất rắn (đất đá, thanh thép đường ray ~6000 m/s) lớn hơn rất nhiều so với trong không khí (~340 m/s) và ít bị phân tán năng lượng hơn.',
  },
  {
    q: 'Một màn hình máy dao động kí hiển thị đồ thị của hai âm (A) và (B) trong cùng một khoảng thời gian: Đồ thị (A) có các đỉnh sóng cao hơn nhưng thưa hơn; Đồ thị (B) có các đỉnh sóng thấp hơn nhưng dày đặc (nhiều chu kì sóng hơn). So sánh hai âm này ta có:',
    o: [
      'Âm (A) to hơn nhưng trầm hơn âm (B); còn âm (B) nhỏ hơn nhưng cao (bổng) hơn âm (A).',
      'Âm (A) vừa to hơn vừa cao hơn âm (B).',
      'Âm (B) vừa to hơn vừa cao hơn âm (A).',
      'Hai âm có cùng độ to và cùng độ cao.',
    ],
    c: 0,
    e: 'Trên dao động kí: chiều cao đỉnh sóng biểu diễn biên độ (độ to), độ dày đặc số nhịp sóng trong 1 đơn vị thời gian biểu diễn tần số (độ cao). Vậy (A) có biên độ lớn hơn (to hơn) nhưng tần số nhỏ hơn (trầm hơn).',
  },
  {
    q: 'Tại sao khi nói to trong một căn phòng nhỏ (chiều dài khoảng 4 m) ta không nghe thấy tiếng vang, nhưng khi hét to trong một hang động lớn hoặc trước vách núi xa ta lại nghe thấy tiếng vang rõ rệt?',
    o: [
      'Vì tường trong phòng nhỏ không phản xạ âm.',
      'Vì trong phòng nhỏ, khoảng cách tới tường quá ngắn nên âm phản xạ quay lại tai gần như cùng lúc với âm trực tiếp (< 1/15 s); còn ở hang động lớn, âm phản xạ về tai chậm hơn âm trực tiếp từ 1/15 s trở lên nên tách thành tiếng vang.',
      'Vì không khí trong phòng nhỏ truyền âm chậm hơn trong hang động.',
      'Vì trong hang động có thiết bị khuếch đại điện tử.',
    ],
    c: 1,
    e: 'Trong phòng nhỏ vẫn có âm phản xạ làm âm nghe to và ấm hơn, nhưng vì thời gian âm đi và về < 1/15 giây nên tai không tách biệt được thành tiếng vang như ở vách núi xa.',
  },
  {
    q: 'Khi treo một quả cầu bấc nhẹ sát vào một nhánh âm thoa đang phát ra âm thanh, quả cầu bấc bị bật nảy ra xa. Nếu gõ âm thoa mạnh hơn để âm phát ra to hơn thì quả cầu bấc sẽ:',
    o: [
      'Đứng yên không chuyển động.',
      'Bị bật ra xa hơn (vì biên độ dao động của nhánh âm thoa lớn hơn).',
      'Bị hút dính chặt vào âm thoa.',
      'Bật ra với biên độ nhỏ hơn.',
    ],
    c: 1,
    e: 'Quả cầu bấc bật ra chứng tỏ âm thoa đang dao động. Khi gõ mạnh hơn, âm phát ra to hơn do biên độ dao động của âm thoa lớn hơn, đẩy quả cầu bấc văng ra xa hơn.',
  },

  // MÀN 45 (Thông hiểu 41-50): Khoảng cách tiếng vang và ứng dụng thực tiễn
  {
    q: 'Biết tốc độ truyền âm trong không khí là 340 m/s và để nghe được tiếng vang thì âm phản xạ phải đến tai chậm hơn âm trực tiếp ít nhất là 1/15 giây. Khoảng cách tối thiểu từ người nói đến bức tường chắn để bắt đầu nghe được tiếng vang là:',
    o: ['Khoảng 5,6 m', 'Khoảng 11,33 m', 'Khoảng 22,67 m', 'Khoảng 34,0 m'],
    c: 1,
    e: 'Trong 1/15 giây, quãng đường âm đi được (gồm lượt đi từ người tới tường và lượt phản xạ từ tường về tai: 2d) là: 2d = 340 × (1/15) ≈ 22,67 m ⇒ khoảng cách tối thiểu d = 22,67 / 2 ≈ 11,33 m.',
  },
  {
    q: 'Một học sinh lấy 4 cái cốc thủy tinh giống hệt nhau, rót vào đó lượng nước khác nhau: Cốc 1 ít nước nhất, Cốc 2 nhiều hơn, Cốc 3 nhiều hơn nữa, Cốc 4 gần đầy nước. Khi dùng thìa gõ nhẹ vào thành từng cốc, độ cao của âm phát ra sẽ như thế nào?',
    o: [
      'Cốc 1 (ít nước nhất) phát ra âm cao (bổng) nhất; Cốc 4 (nhiều nước nhất) phát ra âm trầm nhất.',
      'Cốc 4 phát ra âm cao nhất; Cốc 1 phát ra âm trầm nhất.',
      'Cả 4 cốc phát ra âm có độ cao giống hệt nhau.',
      'Chỉ có cốc không có nước mới phát ra âm.',
    ],
    c: 0,
    e: 'Khi gõ vào thành cốc, thành cốc và khối nước cùng dao động. Cốc càng nhiều nước thì khối lượng dao động càng lớn ⇒ dao động càng chậm (tần số nhỏ) ⇒ âm càng trầm. Cốc ít nước nhất dao động nhanh nhất ⇒ âm cao nhất.',
  },
  {
    q: 'Ngược lại với thí nghiệm gõ vào thành cốc, nếu học sinh dùng miệng THỔI ngang qua miệng của 4 chai thủy tinh có lượng nước khác nhau (Chai 1 ít nước nhất, Chai 4 nhiều nước nhất), thì chai nào sẽ phát ra âm cao (bổng) nhất?',
    o: [
      'Chai 1 (ít nước nhất, cột không khí dài nhất).',
      'Chai 4 (nhiều nước nhất, cột không khí bên trong ngắn nhất).',
      'Cả 4 chai phát ra âm như nhau.',
      'Không chai nào phát ra âm khi thổi.',
    ],
    c: 1,
    e: 'Khi THỔI qua miệng chai, nguồn âm dao động là CỘT KHÔNG KHÍ bên trong chai. Chai càng nhiều nước thì cột không khí càng ngắn ⇒ cột khí dao động với tần số càng lớn ⇒ âm phát ra càng cao (bổng).',
  },
  {
    q: 'Trong các biện pháp chống ô nhiễm tiếng ồn sau đây: (1) Xây dựng tường chắn âm dọc đường cao tốc qua khu dân cư; (2) Lắp cửa kính hai lớp cách âm cho phòng họp; (3) Thay thế các máy móc cũ kĩ kêu to bằng máy mới vận hành êm; (4) Công nhân đeo chụp tai bảo hộ trong xưởng dệt. Các biện pháp thuộc nhóm "Ngăn chặn đường truyền âm (phân tán/cách âm)" là:',
    o: ['(1) và (2)', '(3) và (4)', '(1) và (3)', '(2) và (4)'],
    c: 0,
    e: '(1) Xây tường chắn âm và (2) Lắp cửa kính cách âm là biện pháp ngăn chặn/phân tán âm trên đường truyền. (3) là tác động vào nguồn âm; (4) là bảo vệ trực tiếp tai người nghe.',
  },
  {
    q: 'Cho 4 vật dao động với các số liệu sau: Vật A thực hiện 600 dao động trong 1 phút; Vật B thực hiện 300 dao động trong 10 giây; Vật C thực hiện 500 dao động trong 5 giây; Vật D thực hiện 1200 dao động trong 2 giây. Vật nào phát ra âm thanh có độ cao lớn nhất mà tai người nghe được?',
    o: ['Vật A', 'Vật B', 'Vật C', 'Vật D'],
    c: 3,
    e: 'Tính tần số từng vật: fA = 600 / 60 = 10 Hz (hạ âm, không nghe được); fB = 300 / 10 = 30 Hz; fC = 500 / 5 = 100 Hz; fD = 1200 / 2 = 600 Hz. Vậy vật D có tần số lớn nhất (600 Hz) nên phát ra âm cao nhất.',
  },
  {
    q: 'Vì sao các vận động viên bơi nghệ thuật khi lặn ở dưới mặt nước vẫn có thể nghe rõ tiếng nhạc phát ra từ các loa đặt quanh hồ bơi hoặc loa dưới nước để thực hiện động tác đều nhau?',
    o: [
      'Vì nước hồ bơi là môi trường chân không.',
      'Vì sóng âm truyền được trong môi trường chất lỏng (nước) và thậm chí còn truyền nhanh hơn trong không khí.',
      'Vì ánh sáng đèn hồ bơi biến thành tiếng nhạc.',
      'Vì các vận động viên chỉ đoán nhịp bằng mắt.',
    ],
    c: 1,
    e: 'Chất lỏng (nước) là môi trường truyền âm rất tốt (tốc độ truyền âm trong nước khoảng 1500 m/s, nhanh gấp hơn 4 lần trong không khí).',
  },
  {
    q: 'Khi đứng càng xa nguồn âm thì ta nghe thấy âm thanh càng nhỏ đi. Giải thích nào sau đây là ĐÚNG?',
    o: [
      'Vì khi truyền đi càng xa, tần số dao động của sóng âm bị giảm dần.',
      'Vì khi sóng âm lan truyền ra xa theo mọi hướng, năng lượng âm phân bố trên diện tích ngày càng lớn và bị môi trường hấp thụ dần nên biên độ sóng âm giảm xuống.',
      'Vì tốc độ truyền âm giảm xuống bằng 0 khi đi xa.',
      'Vì nguồn âm tự động ngừng dao động khi người nghe lùi ra xa.',
    ],
    c: 1,
    e: 'Tần số của sóng âm không đổi khi truyền đi xa, nhưng năng lượng và biên độ dao động của sóng âm tại vị trí người nghe giảm dần theo khoảng cách nên âm nghe càng nhỏ.',
  },
  {
    q: 'Một chiếc tàu đánh cá phát ra chùm sóng siêu âm có tần số 40.000 Hz xuống dưới biển để dò tìm đàn cá. Nhận định nào sau đây về chùm sóng này là ĐÚNG?',
    o: [
      'Thủy thủ trên tàu có thể nghe trực tiếp thấy tiếng kêu bổng của sóng này bằng tai thường.',
      'Tai người không nghe được sóng này vì tần số 40.000 Hz vượt quá giới hạn nghe tối đa 20.000 Hz của tai người.',
      'Sóng siêu âm này không bị phản xạ khi gặp đàn cá.',
      'Sóng này truyền trong nước chậm hơn trong không khí.',
    ],
    c: 1,
    e: 'Tần số 40.000 Hz > 20.000 Hz là sóng siêu âm, tai người không nghe được nhưng sóng có tính định hướng cao và phản xạ tốt khi gặp đàn cá hoặc đáy biển.',
  },
  {
    q: 'Khi bác sĩ dùng ống nghe y tế đặt lên ngực bệnh nhân để nghe nhịp đập của tim và tiếng phổi, âm thanh truyền từ ngực bệnh nhân đến tai bác sĩ qua những môi trường nào?',
    o: [
      'Chỉ truyền qua chân không trong ống cao su.',
      'Truyền qua màng rung của đầu ống nghe (chất rắn) và cột không khí bên trong ống dẫn (chất khí) tới tai bác sĩ.',
      'Truyền qua chất lỏng chứa đầy trong ống nghe.',
      'Biến thành sóng ánh sáng trong ống nghe.',
    ],
    c: 1,
    e: 'Màng ống nghe tiếp xúc với ngực nhận dao động (chất rắn), làm dao động cột không khí bị giới hạn trong ống dẫn kín (chất khí), giúp âm thanh không bị phân tán ra ngoài nên nghe rất rõ.',
  },
  {
    q: 'Một học sinh đứng trước một vách đá ở khoảng cách 85 m và vỗ tay một tiếng lớn. Biết tốc độ truyền âm trong không khí là 340 m/s. Học sinh đó có nghe được tiếng vang không và âm phản xạ đến tai sau bao lâu?',
    o: [
      'Không nghe được tiếng vang vì thời gian chỉ là 0,25 s.',
      'Nghe được tiếng vang rõ rệt vì âm phản xạ đến tai sau 0,50 s (lớn hơn 1/15 s ≈ 0,067 s).',
      'Không nghe được tiếng vang vì khoảng cách lớn hơn 11,33 m.',
      'Nghe được tiếng vang sau 2,0 s.',
    ],
    c: 1,
    e: 'Quãng đường âm truyền từ người đến vách đá rồi phản xạ về tai là 2d = 2 × 85 = 170 m. Thời gian âm phản xạ về tới tai: t = 170 / 340 = 0,50 s. Vì 0,50 s > 1/15 s (và 85 m > 11,33 m) nên nghe thấy tiếng vang rất rõ.',
  },

  // MÀN 46 (Thông hiểu 51-60): Bảng số liệu tốc độ truyền âm & Vật liệu cách âm
  {
    q: 'Cho bảng tốc độ truyền âm ở 20°C trong một số chất: Không khí (343 m/s), Nước (1482 m/s), Nước biển (1522 m/s), Nhôm (6420 m/s). Nếu cùng một nguồn âm phát sóng vào cả 4 môi trường trên trên cùng một quãng đường 3000 m, môi trường nào truyền âm tới đích SỚM NHẤT?',
    o: ['Không khí', 'Nước', 'Nước biển', 'Nhôm'],
    c: 3,
    e: 'Trong 4 môi trường trên, Nhôm (chất rắn) có tốc độ truyền âm lớn nhất (6420 m/s) nên trên cùng quãng đường 3000 m, âm truyền trong Nhôm mất ít thời gian nhất (chỉ khoảng 0,47 giây).',
  },
  {
    q: 'Tại sao những tấm kính cửa sổ cách âm cao cấp thường được chế tạo gồm 2 lớp kính ở hai bên và ở giữa là một lớp chân không (hoặc khí trơ áp suất rất thấp)?',
    o: [
      'Để cửa sổ nặng hơn.',
      'Vì lớp chân không ở giữa không có hạt vật chất nên ngăn chặn tối đa sự truyền sóng âm từ ngoài đường vào trong phòng.',
      'Để tăng tần số tiếng ồn.',
      'Để tạo ra tiếng vang trong phòng.',
    ],
    c: 1,
    e: 'Sóng âm không truyền được trong chân không, do đó lớp chân không kẹp giữa hai tấm kính giúp cắt đứt đường truyền dao động âm thanh cực kì hiệu quả.',
  },
  {
    q: 'Trong nhạc lí, nốt nhạc La chuẩn (A4) có tần số dao động là 440 Hz, còn nốt La cao hơn một quãng tám (A5) có tần số là 880 Hz. Trong thời gian 0,5 giây, dây đàn phát ra nốt A5 thực hiện nhiều hơn dây đàn phát ra nốt A4 bao nhiêu dao động?',
    o: ['110 dao động', '220 dao động', '440 dao động', '880 dao động'],
    c: 1,
    e: 'Trong 0,5 giây: nốt A5 thực hiện 880 × 0,5 = 440 dao động; nốt A4 thực hiện 440 × 0,5 = 220 dao động. Hiệu số dao động là 440 - 220 = 220 dao động.',
  },
  {
    q: 'Khi xảy ra động đất hoặc sóng thần từ ngoài khơi xa, các loài voi, cá voi và một số động vật thường có biểu hiện hoảng loạn di chuyển đi nơi khác trước khi con người cảm nhận được tiếng động. Đó là vì những loài động vật này có khả năng nghe được:',
    o: [
      'Chỉ những âm từ 1000 Hz đến 2000 Hz.',
      'Sóng hạ âm (tần số < 20 Hz) phát ra từ sự dịch chuyển của các mảng kiến tạo địa chất mà tai người không nghe được.',
      'Sóng ánh sáng hồng ngoại.',
      'Từ trường của nam châm điện.',
    ],
    c: 1,
    e: 'Động đất và sóng thần phát ra sóng hạ âm có tần số dưới 20 Hz lan truyền đi rất xa. Tai người không nghe được hạ âm nhưng voi, cá voi có thể cảm nhận được.',
  },
  {
    q: 'Một phòng thu âm chuyên nghiệp cần đảm bảo hai yêu cầu: (1) Tiếng ồn bên ngoài không lọt vào phòng, và (2) Giọng hát bên trong không bị dội lại gây tiếng vang. Giải pháp vật liệu nào sau đây đáp ứng đúng cả hai yêu cầu đó?',
    o: [
      'Xây tường gạch trơn nhẵn và mở toang cửa sổ.',
      'Làm tường cách âm nhiều lớp, cửa kín khít và ốp mút xốp hình gai kim tự tháp lên toàn bộ bề mặt tường bên trong phòng.',
      'Ốp gương phẳng kín 4 bức tường bên trong phòng.',
      'Lát gạch men bóng loáng trên cả tường và trần nhà.',
    ],
    c: 1,
    e: 'Tường cách âm nhiều lớp và cửa kín ngăn tiếng ồn bên ngoài; lớp mút xốp gai hình kim tự tháp bên trong có bề mặt gồ ghề và mềm xốp giúp hấp thụ âm tuyệt đối, chống tiếng vang.',
  },
  {
    q: 'Khi ta gõ vào một chiếc âm thoa rồi đặt chân đế của âm thoa lên mặt hộp gỗ rỗng (hộp cộng hưởng), âm thanh nghe to hơn hẳn so với khi cầm âm thoa lơ lửng trên tay. Nguyên nhân là vì:',
    o: [
      'Hộp gỗ làm tần số của âm thoa tăng gấp 10 lần.',
      'Dao động của âm thoa truyền sang làm cả hộp gỗ và khối không khí trong hộp cùng dao động cộng hưởng với biên độ lớn, làm âm phát ra to hơn.',
      'Hộp gỗ tự phát ra điện.',
      'Hộp gỗ ngăn không cho âm truyền ra không khí.',
    ],
    c: 1,
    e: 'Hộp gỗ rỗng đóng vai trò là hộp cộng hưởng (giống thùng đàn guitar), làm cho một khối lượng không khí lớn cùng dao động theo âm thoa nên biên độ sóng âm trong không khí lớn hơn, nghe to hơn.',
  },
  {
    q: 'Độ to của một số âm thanh thường gặp: Tiếng nói chuyện bình thường (~60 dB), Tiếng ồn đường phố đông đúc (~80 dB), Tiếng máy khoan bê tông / tiếng sét (~110–120 dB), Ngưỡng đau của tai người (~130 dB). Nếu một công nhân phải làm việc liên tục ở nơi có mức tiếng ồn 115 dB mà không có thiết bị bảo hộ tai thì nguy cơ nào sẽ xảy ra?',
    o: [
      'Thính lực của tai được rèn luyện tốt hơn.',
      'Tổn thương tế bào thính giác, suy giảm thính lực hoặc điếc nghề nghiệp và rối loạn thần kinh.',
      'Chỉ bị mỏi chân.',
      'Không có bất kỳ ảnh hưởng nào vì vẫn dưới 130 dB.',
    ],
    c: 1,
    e: 'Tiếng ồn từ 85 dB trở lên nếu tiếp xúc liên tục đã bắt đầu gây hại cho thính giác; mức 115 dB sát ngưỡng đau sẽ gây tổn thương nghiêm trọng màng nhĩ và ốc tai.',
  },
  {
    q: 'Trong đàn T\'rưng (nhạc cụ dân tộc Tây Nguyên làm bằng các ống tre nứa có kích thước khác nhau), các ống tre dài và to phát ra âm trầm, còn các ống tre ngắn và nhỏ phát ra âm cao. Điều này giải thích bởi:',
    o: [
      'Ống tre ngắn và nhỏ khi gõ vào sẽ dao động nhanh hơn (tần số lớn hơn) so với ống tre dài và to.',
      'Ống tre ngắn và nhỏ dao động chậm hơn ống tre dài.',
      'Ống tre dài không có không khí bên trong.',
      'Người nghệ sĩ luôn gõ ống ngắn mạnh hơn ống dài.',
    ],
    c: 0,
    e: 'Ống tre càng ngắn và nhỏ thì khối lượng ống và cột khí bên trong càng nhỏ, khi gõ vào sẽ dao động với tần số càng lớn nên phát ra âm càng cao (bổng).',
  },
  {
    q: 'Khi một ca sĩ hát nốt cao (bổng) nhưng hát rất khẽ (nhỏ nhẹ), thì sóng âm phát ra từ dây thanh quản của ca sĩ đó có đặc điểm gì?',
    o: [
      'Tần số lớn và biên độ lớn.',
      'Tần số lớn và biên độ nhỏ.',
      'Tần số nhỏ và biên độ lớn.',
      'Tần số nhỏ và biên độ nhỏ.',
    ],
    c: 1,
    e: 'Nốt cao (bổng) nghĩa là tần số dao động lớn; hát khẽ (âm nhỏ) nghĩa là biên độ dao động nhỏ.',
  },
  {
    q: 'Ngược lại, khi tiếng trống đại (trống cái trong lễ hội) được đánh thật mạnh, phát ra âm thanh vừa rất TRẦM vừa rất TO, thì dao động của mặt trống có đặc điểm là:',
    o: [
      'Tần số nhỏ và biên độ lớn.',
      'Tần số lớn và biên độ nhỏ.',
      'Tần số lớn và biên độ lớn.',
      'Tần số nhỏ và biên độ nhỏ.',
    ],
    c: 0,
    e: 'Âm trầm nghĩa là tần số dao động nhỏ; âm rất to nghĩa là biên độ dao động của mặt trống lớn.',
  },

  // MÀN 47 (Vận dụng 61-70): Bài toán tính khoảng cách từ phản xạ âm và tốc độ truyền âm
  {
    q: 'Một tàu khảo sát biển phát một tín hiệu sóng siêu âm thẳng đứng xuống đáy biển và thu được tín hiệu âm phản xạ trở lại sau 1,6 giây. Biết tốc độ truyền sóng siêu âm trong nước biển là 1500 m/s. Độ sâu của đáy biển tại vị trí đó là:',
    o: ['600 m', '1200 m', '2400 m', '1500 m'],
    c: 1,
    e: 'Trong 1,6 giây, sóng siêu âm đã đi cả lượt xuống đáy biển và lượt phản xạ ngược lên tàu (quãng đường 2h). Vậy độ sâu đáy biển là: h = (v × t) / 2 = (1500 × 1,6) / 2 = 1200 m.',
  },
  {
    q: 'Một người đứng trong một thung lũng hẹp nằm giữa hai vách núi dựng đứng song song. Người đó hét to một tiếng, sau 1 giây thì nghe thấy tiếng vang thứ nhất từ vách núi gần hơn, và sau 1,5 giây (kể từ lúc hét) thì nghe thấy tiếng vang thứ hai từ vách núi xa hơn. Biết tốc độ truyền âm trong không khí là 340 m/s. Khoảng cách giữa hai vách núi là:',
    o: ['255 m', '425 m', '510 m', '850 m'],
    c: 1,
    e: 'Khoảng cách từ người đến vách núi thứ nhất: d₁ = (340 × 1) / 2 = 170 m. Khoảng cách từ người đến vách núi thứ hai: d₂ = (340 × 1,5) / 2 = 255 m. Khoảng cách giữa hai vách núi: D = d₁ + d₂ = 170 + 255 = 425 m.',
  },
  {
    q: 'Một chiếc búa gõ mạnh một nhát vào đầu A của một đường ống bằng thép dài 1220 m. Một người áp tai vào đầu B của ống thép sẽ nghe thấy hai tiếng gõ cách nhau một khoảng thời gian Δt. Biết tốc độ truyền âm trong thép là 6100 m/s và trong không khí là 340 m/s. Thời gian âm truyền từ A đến B qua thanh thép là:',
    o: ['0,1 giây', '0,2 giây', '0,5 giây', '3,59 giây'],
    c: 1,
    e: 'Thời gian âm truyền trong thanh thép từ A đến B là: t_thép = s / v_thép = 1220 / 6100 = 0,2 giây (trong khi truyền qua không khí mất 1220 / 340 ≈ 3,59 giây).',
  },
  {
    q: 'Từ dữ kiện câu trên (ống thép dài 1220 m, tốc độ âm trong thép là 6100 m/s mất 0,20 giây; tốc độ âm trong không khí là 340 m/s mất 3,59 giây), khoảng thời gian Δt giữa hai tiếng gõ mà người ở đầu B nghe được là:',
    o: ['1,80 giây', '3,39 giây', '3,79 giây', '0,20 giây'],
    c: 1,
    e: 'Tiếng gõ thứ nhất truyền qua thép đến tai sau 0,20 s; tiếng gõ thứ hai truyền qua không khí đến tai sau 3,59 s. Khoảng thời gian giữa hai tiếng gõ là Δt = 3,59 - 0,20 = 3,39 giây.',
  },
  {
    q: 'Một con dơi đang bay treo lơ lửng trong hang tối phát ra một xung sóng siêu âm về phía con muỗi đang bay ở phía trước và thu được sóng phản xạ sau 0,02 giây. Biết tốc độ truyền sóng siêu âm trong không khí là 340 m/s. Khoảng cách từ con dơi đến con muỗi là:',
    o: ['1,7 m', '3,4 m', '6,8 m', '17,0 m'],
    c: 1,
    e: 'Khoảng cách từ dơi đến muỗi: d = (v × t) / 2 = (340 × 0,02) / 2 = 3,4 m.',
  },
  {
    q: 'Hai vật A và B cùng dao động phát ra âm thanh. Trong 15 giây, vật A thực hiện được 4500 dao động. Trong 0,5 phút (30 giây), vật B thực hiện được 15.000 dao động. Tỉ số giữa tần số của vật B và tần số của vật A ($f_B / f_A$) là:',
    o: ['3 : 5', '5 : 3', '10 : 3', '1 : 1'],
    c: 1,
    e: 'Tần số của vật A: fA = 4500 / 15 = 300 Hz. Tần số của vật B: fB = 15.000 / 30 = 500 Hz. Tỉ số fB / fA = 500 / 300 = 5 : 3.',
  },
  {
    q: 'Một người thợ mỏ gõ búa vào vách hầm lò. Sau 0,4 giây người đó nghe thấy tiếng vang phản xạ từ bức tường cuối hầm lò dội lại trong không khí. Biết tốc độ truyền âm trong không khí trong hầm là 340 m/s. Chiều dài từ chỗ người thợ đứng đến cuối hầm lò là:',
    o: ['34 m', '68 m', '136 m', '85 m'],
    c: 1,
    e: 'Chiều dài từ chỗ người thợ đến cuối hầm lò: d = (v × t) / 2 = (340 × 0,4) / 2 = 68 m.',
  },
  {
    q: 'Trong cuộc thi bắn súng thể thao ở cự li 170 m, một khán giả đứng ngay cạnh vạch đích (gần bia bắn). Biết viên đạn bay từ súng đến bia với tốc độ trung bình 680 m/s và tốc độ truyền âm trong không khí là 340 m/s. Hỏi khán giả ở cạnh bia bắn sẽ thấy viên đạn trúng bia trước hay nghe thấy tiếng súng nổ trước, và cách nhau bao lâu?',
    o: [
      'Nghe tiếng súng nổ trước khi đạn trúng bia 0,25 giây.',
      'Thấy viên đạn trúng bia trước khi nghe thấy tiếng súng nổ 0,25 giây.',
      'Đạn trúng bia và tiếng súng nổ đến cùng một lúc.',
      'Thấy đạn trúng bia trước 0,50 giây.',
    ],
    c: 1,
    e: 'Vì tốc độ đạn (680 m/s) lớn gấp đôi tốc độ âm thanh (340 m/s) (đạn siêu thanh): thời gian đạn bay tới bia t₁ = 170 / 680 = 0,25 s; thời gian tiếng nổ truyền tới bia t₂ = 170 / 340 = 0,50 s. Vậy đạn trúng bia trước khi nghe thấy tiếng nổ là 0,50 - 0,25 = 0,25 giây.',
  },
  {
    q: 'Một chiếc đĩa có gắn 24 răng cưa đều nhau quanh vành đĩa. Khi cho đĩa quay đều với tốc độ 10 vòng trong mỗi giây và đưa một tấm bìa cứng chạm nhẹ vào các răng cưa của đĩa, tấm bìa sẽ bị bật dao động và phát ra âm thanh có tần số là bao nhiêu?',
    o: ['2,4 Hz', '24 Hz', '240 Hz', '2400 Hz'],
    c: 2,
    e: 'Mỗi vòng quay của đĩa có 24 răng cưa chạm vào làm tấm bìa thực hiện 24 dao động. Trong 1 giây đĩa quay 10 vòng nên số dao động của tấm bìa trong 1 giây (tần số) là: f = 24 × 10 = 240 Hz.',
  },
  {
    q: 'Tàu thăm dò địa chất trên biển dùng súng hơi phát sóng âm dưới mặt nước để khảo sát một lớp đá cứng nằm dưới đáy biển. Biết độ sâu của đáy biển tại đó là 2250 m và tốc độ truyền âm trong nước biển là 1500 m/s. Thời gian từ lúc phát âm đến lúc tàu nhận được âm phản xạ từ đáy biển là:',
    o: ['1,5 giây', '2,0 giây', '3,0 giây', '4,5 giây'],
    c: 2,
    e: 'Quãng đường sóng âm đi và về là 2h = 2 × 2250 = 4500 m. Thời gian đi và về: t = 4500 / 1500 = 3,0 giây.',
  },

  // MÀN 48 (Vận dụng 71-80): Bài toán thực tế và tích hợp
  {
    q: 'Một học sinh thả một hòn đá rơi từ miệng một cái giếng cạn rất sâu xuống đáy giếng. Biết hòn đá rơi từ miệng giếng chạm tới đáy giếng mất đúng 3,0 giây, và tốc độ truyền âm trong không khí là 340 m/s. Nếu độ sâu của giếng là 44,2 m thì kể từ lúc buông tay thả hòn đá, sau tổng cộng bao nhiêu giây học sinh ở miệng giếng mới nghe thấy tiếng hòn đá chạm đáy giếng?',
    o: ['3,00 giây', '3,13 giây', '3,26 giây', '3,50 giây'],
    c: 1,
    e: 'Thời gian gồm 2 phần: (1) Thời gian đá rơi xuống đáy t₁ = 3,00 s; (2) Thời gian âm thanh từ đáy giếng truyền ngược lên miệng giếng t₂ = 44,2 / 340 = 0,13 s. Tổng thời gian = 3,00 + 0,13 = 3,13 giây.',
  },
  {
    q: 'Trong siêu âm y học, đầu dò máy siêu âm phát ra các xung sóng siêu âm có tần số khoảng 3.500.000 Hz (3,5 MHz) truyền vào cơ thể với tốc độ trung bình trong mô mềm là 1540 m/s. Khi sóng siêu âm gặp bề mặt một cơ quan nằm sâu 7,7 cm (0,077 m) dưới da rồi phản xạ ngược lại đầu dò thì mất thời gian bao lâu?',
    o: [
      '0,00005 giây (5 × 10⁻⁵ s)',
      '0,00010 giây (10⁻⁴ s)',
      '0,01 giây',
      '0,1 giây',
    ],
    c: 1,
    e: 'Quãng đường sóng siêu âm đi vào và phản xạ ra: 2d = 2 × 0,077 = 0,154 m. Thời gian: t = 0,154 / 1540 = 0,00010 giây (10⁻⁴ s).',
  },
  {
    q: 'Một hội trường lớn của trường THCS có chiều dài từ bục sân khấu đến bức tường phía cuối hội trường là 34 m. Biết tốc độ truyền âm trong không khí là 340 m/s. Nếu bức tường cuối hội trường xây phẳng nhẵn không có vật liệu tiêu âm, thì một học sinh ngồi ở hàng ghế đầu sát sân khấu sẽ nghe thấy âm phản xạ từ tường cuối hội trường dội về chậm hơn âm trực tiếp từ loa sân khấu là bao nhiêu giây? Có gây ra tiếng vang không?',
    o: [
      'Chậm hơn 0,10 giây — Có gây tiếng vang.',
      'Chậm hơn 0,20 giây — Có gây tiếng vang làm nhòe lời nói (vì 0,20 s > 1/15 s).',
      'Chậm hơn 0,05 giây — Không gây tiếng vang.',
      'Chậm hơn 1,00 giây — Có gây tiếng vang.',
    ],
    c: 1,
    e: 'Đối với học sinh ngồi sát sân khấu, âm trực tiếp tới tai gần như tức thời, trong khi âm phản xạ phải đi từ sân khấu tới tường cuối rồi quay lại (2 × 34 = 68 m), mất t = 68 / 340 = 0,20 giây > 1/15 giây (≈ 0,067 s) nên gây ra tiếng vang làm lời nói bị nhòe.',
  },
  {
    q: 'Để khắc phục hiện tượng tiếng vang trong hội trường dài 34 m ở câu trên, giải pháp kĩ thuật nào sau đây là hiệu quả và hợp lí nhất?',
    o: [
      'Phá bỏ bức tường cuối hội trường.',
      'Ốp các tấm gỗ tiêu âm đục lỗ, mút xốp cách âm hoặc treo rèm vải nhung dày có nếp gấp lên bức tường cuối và hai bên hội trường.',
      'Sơn bức tường cuối bằng sơn bóng loáng.',
      'Yêu cầu người phát biểu chỉ nói thầm.',
    ],
    c: 1,
    e: 'Ốp vật liệu tiêu âm (gỗ đục lỗ lót bông thủy tinh, mút xốp, rèm nhung dày) lên bức tường cuối giúp hấp thụ sóng âm, làm giảm mạnh cường độ âm phản xạ và triệt tiêu tiếng vang.',
  },
  {
    q: 'Cảm biến lùi (cảm biến đỗ xe) gắn ở cản sau của xe ô tô hoạt động dựa trên nguyên lí phát sóng siêu âm vào không khí (v = 340 m/s) và đo thời gian sóng phản xạ từ chướng ngại vật phía sau. Khi màn hình trong xe cảnh báo vật cản đang cách đuôi xe đúng 0,85 m thì thời gian sóng siêu âm đi từ cảm biến tới vật cản rồi quay về cảm biến là:',
    o: ['0,0025 giây', '0,0050 giây', '0,0100 giây', '0,0500 giây'],
    c: 1,
    e: 'Quãng đường đi và về của sóng siêu âm: 2d = 2 × 0,85 = 1,70 m. Thời gian đi và về: t = 1,70 / 340 = 0,0050 giây (5 mili-giây).',
  },
  {
    q: 'Một nhạc cụ bộ dây (như đàn bầu) chỉ có duy nhất 1 dây đàn. Nghệ sĩ chơi đàn bầu tạo ra các nốt nhạc có độ cao trầm bổng rất phong phú bằng cách gảy dây và dùng tay uốn cần đàn mềm dẻo. Việc uốn cần đàn đã trực tiếp làm thay đổi yếu tố nào của dây đàn?',
    o: [
      'Làm thay đổi vật liệu kim loại của dây đàn.',
      'Làm thay đổi lực căng của dây đàn (dây căng hơn thì tần số dao động lớn hơn tạo âm cao, dây chùng hơn tạo âm trầm).',
      'Làm thay đổi nhiệt độ không khí trong phòng.',
      'Làm dây đàn ngừng dao động.',
    ],
    c: 1,
    e: 'Khi nghệ sĩ uốn cần đàn bầu về hai phía, độ căng của dây đàn thay đổi liên tục: kéo căng làm tăng tần số (âm vút cao), nhả chùng làm giảm tần số (âm trầm xuống).',
  },
  {
    q: 'Hai người đứng ở hai bên bờ một hồ nước rộng 750 m. Một người gõ hai hòn đá vào nhau ở ngay sát mặt nước (vừa phát âm vào không khí vừa phát âm vào nước). Biết tốc độ truyền âm trong không khí là 340 m/s và trong nước hồ là 1500 m/s. Thời gian âm truyền qua nước đến bờ bên kia nhanh hơn truyền qua không khí là khoảng:',
    o: ['0,50 giây', '1,71 giây', '2,21 giây', '2,71 giây'],
    c: 1,
    e: 'Thời gian âm truyền qua nước: t₁ = 750 / 1500 = 0,50 s. Thời gian âm truyền qua không khí: t₂ = 750 / 340 ≈ 2,21 s. Âm truyền qua nước đến sớm hơn là: 2,21 - 0,50 = 1,71 giây.',
  },
  {
    q: 'Một máy phát tần số âm thanh trong phòng thí nghiệm có thể điều chỉnh tần số từ 5 Hz đến 50.000 Hz. Một học sinh xoay núm điều chỉnh tăng dần đều từ 5 Hz lên 50.000 Hz với biên độ giữ nguyên không đổi. Trải nghiệm nghe của học sinh đó sẽ diễn biến theo trình tự nào?',
    o: [
      'Nghe thấy âm ngay từ 5 Hz và âm cứ cao dần đến 50.000 Hz.',
      'Từ 5 Hz đến dưới 20 Hz không nghe thấy gì; từ 20 Hz bắt đầu nghe thấy âm trầm, sau đó âm cao (bổng) dần lên cho đến khoảng 20.000 Hz thì không còn nghe thấy âm thanh nữa.',
      'Âm thanh có độ cao không đổi nhưng to dần lên từ 5 Hz đến 50.000 Hz.',
      'Từ 20 Hz đến 20.000 Hz âm thanh trầm dần xuống.',
    ],
    c: 1,
    e: 'Dưới 20 Hz là hạ âm (không nghe thấy); từ 20 Hz đến 20.000 Hz tai người nghe được và khi tần số tăng thì âm càng cao (bổng) dần; vượt quá 20.000 Hz là siêu âm nên tai người lại không nghe thấy.',
  },
  {
    q: 'Khi có một vụ nổ lớn xảy ra ở khoảng cách khá gần, các chuyên gia an toàn thường khuyên mọi người nên mở hé miệng hoặc bịt tai và há miệng. Lời khuyên này dựa trên cơ sở khoa học nào về sóng âm?',
    o: [
      'Để hét to át tiếng nổ.',
      'Vì sóng âm từ vụ nổ có biên độ rất lớn tạo áp suất mạnh ép lên mặt ngoài màng nhĩ; mở miệng giúp sóng âm đi qua vòi nhĩ vào phía trong màng nhĩ để cân bằng áp suất hai bên, tránh rách màng nhĩ.',
      'Để tăng tần số của tiếng nổ.',
      'Để giảm tốc độ truyền âm trong không khí.',
    ],
    c: 1,
    e: 'Khoang miệng thông với tai giữa qua vòi nhĩ (ống Eustachian). Khi có tiếng nổ cực lớn (biên độ áp suất lớn), việc há miệng giúp cân bằng áp suất không khí ở hai mặt của màng nhĩ, bảo vệ màng nhĩ không bị thủng.',
  },
  {
    q: 'Một ngôi nhà nằm cạnh trục đường quốc lộ thường xuyên có xe tải nặng chạy qua gây tiếng ồn lên tới 88 dB ở ngoài sân. Sau khi gia chủ trồng một hàng cây xanh rậm rạp (giảm được 10 dB) và lắp hệ thống cửa sổ kính hộp cách âm (giảm thêm được 28 dB), mức cường độ âm trong phòng học của con giảm xuống còn bao nhiêu dB?',
    o: ['50 dB', '60 dB', '78 dB', '38 dB'],
    c: 0,
    e: 'Mức tiếng ồn trong phòng sau khi qua hàng cây và cửa kính cách âm giảm xuống còn: 88 - 10 - 28 = 50 dB (mức yên tĩnh an toàn cho việc học tập và nghỉ ngơi).',
  },

  // MÀN 49 (Vận dụng 81-90): Vận dụng kết hợp chuyển động và truyền âm
  {
    q: 'Một chiếc tàu thủy đang đứng yên trước một vách núi đá dựng đứng bên bờ biển và kéo một hồi còi ngắn. Sau 4 giây người lái tàu nghe thấy tiếng còi vang lại từ vách núi. Sau đó tàu chạy thẳng về phía vách núi với tốc độ không đổi trong 20 giây rồi dừng lại kéo hồi còi thứ hai, lần này tiếng vang dội lại sau 2,8 giây. Biết tốc độ truyền âm trong không khí là 340 m/s. Tốc độ chạy của tàu thủy là:',
    o: ['8,5 m/s', '10,2 m/s', '12,0 m/s', '17,0 m/s'],
    c: 1,
    e: 'Vị trí đầu cách vách núi: d₁ = (340 × 4) / 2 = 680 m. Vị trí thứ hai cách vách núi: d₂ = (340 × 2,8) / 2 = 476 m. Quãng đường tàu đã tiến lại gần vách núi trong 20 giây là: s = d₁ - d₂ = 680 - 476 = 204 m. Tốc độ của tàu: v = 204 / 20 = 10,2 m/s.',
  },
  {
    q: 'Hai học sinh đứng cách nhau một khoảng L trên sân vận động rộng để đo tốc độ truyền âm trong không khí. Học sinh A cầm hai miếng gỗ gõ mạnh vào nhau tạo ra tiếng "cách" đồng thời với động tác chạm hai miếng gỗ. Học sinh B đứng ở xa dùng đồng hồ bấm giây đo khoảng thời gian từ lúc NHÌN thấy hai miếng gỗ chạm nhau đến lúc NGHE thấy tiếng gõ là 0,75 giây. Biết tốc độ âm thanh hôm đó là 344 m/s. Khoảng cách L giữa hai học sinh là:',
    o: ['129 m', '258 m', '344 m', '516 m'],
    c: 1,
    e: 'Ánh sáng truyền gần như tức thời nên thời gian 0,75 s chính là thời gian âm thanh đi hết quãng đường L giữa hai học sinh: L = v × t = 344 × 0,75 = 258 m.',
  },
  {
    q: 'Trong phương pháp đo tốc độ truyền âm trên sân vận động ở câu trên, để khử sai số do gió thổi theo một chiều (gió làm âm truyền xuôi chiều gió nhanh hơn và ngược chiều gió chậm hơn), hai học sinh nên làm thế nào?',
    o: [
      'Chỉ đo khi có bão lớn.',
      'Đo thời gian truyền âm hai chiều (từ A đến B rồi từ B ngược lại A) trên cùng khoảng cách đó rồi lấy giá trị trung bình.',
      'Đứng cách nhau 1 mét để đo.',
      'Thay miếng gỗ bằng cục bông gòn.',
    ],
    c: 1,
    e: 'Khi có gió tốc độ u, tốc độ truyền âm xuôi gió là (v + u) và ngược gió là (v - u). Đo cả hai chiều từ A → B và B → A rồi lấy trung bình sẽ triệt tiêu được ảnh hưởng của tốc độ gió u.',
  },
  {
    q: 'Một dây đàn violin dài 32 cm khi gảy phát ra âm cơ bản có tần số 440 Hz. Biết với cùng một lực căng dây, tần số dao động của dây đàn tỉ lệ nghịch với chiều dài phần dây dao động. Nếu nghệ sĩ bấm ngón tay để chiều dài phần dây dao động chỉ còn lại 16 cm (bằng một nửa chiều dài ban đầu) thì tần số âm phát ra sẽ là:',
    o: ['220 Hz', '440 Hz', '660 Hz', '880 Hz'],
    c: 3,
    e: 'Vì tần số tỉ lệ nghịch với chiều dài dây dao động nên khi chiều dài dây giảm đi 2 lần (từ 32 cm xuống 16 cm) thì tần số dao động tăng gấp 2 lần: f = 440 × 2 = 880 Hz.',
  },
  {
    q: 'Một tàu ngầm đang lặn yên dưới biển phát một xung sóng siêu âm về phía một vách đá ngầm phía trước mặt. Sóng siêu âm truyền trong nước biển với tốc độ 1500 m/s. Biết vách đá ngầm cách tàu ngầm 1125 m. Thời gian từ lúc phát xung đến lúc tàu ngầm nhận lại xung phản xạ là:',
    o: ['0,75 giây', '1,50 giây', '2,25 giây', '3,00 giây'],
    c: 1,
    e: 'Thời gian sóng siêu âm đi và về: t = 2d / v = (2 × 1125) / 1500 = 2250 / 1500 = 1,50 giây.',
  },
  {
    q: 'Con muỗi khi bay vỗ cánh khoảng 3000 lần trong 5 giây; con ong đất khi bay vỗ cánh khoảng 2400 lần trong 12 giây. So sánh âm thanh do hai loài côn trùng này phát ra khi bay:',
    o: [
      'Tiếng muỗi bay có tần số 600 Hz nên cao (bổng) hơn tiếng ong đất bay (tần số 200 Hz).',
      'Tiếng ong đất bay cao (bổng) hơn tiếng muỗi bay.',
      'Hai âm có cùng tần số và cùng độ cao.',
      'Cả hai âm đều là siêu âm không nghe được.',
    ],
    c: 0,
    e: 'Tần số vỗ cánh của muỗi: f_muỗi = 3000 / 5 = 600 Hz. Tần số vỗ cánh của ong đất: f_ong = 2400 / 12 = 200 Hz. Vì 600 Hz > 200 Hz nên tiếng muỗi kêu vo ve cao (bổng) hơn tiếng ong đất.',
  },
  {
    q: 'Trên mặt Mặt Trăng hoàn toàn không có bầu khí quyển (là môi trường chân không). Khi hai nhà du hành vũ trụ đứng cách nhau 3 m trên bề mặt Mặt Trăng, họ phải liên lạc với nhau bằng cách nào?',
    o: [
      'Tháo mũ bảo hộ và nói chuyện trực tiếp như trên Trái Đất.',
      'Sử dụng bộ đàm vô tuyến gắn trong mũ bảo hộ (chuyển âm thanh thành sóng điện từ truyền qua được chân không rồi chuyển ngược lại thành âm thanh trong mũ của người kia).',
      'Dùng còi hơi thổi thật to.',
      'Gõ vào không khí giữa hai người.',
    ],
    c: 1,
    e: 'Vì bề mặt Mặt Trăng là chân không nên sóng âm không truyền qua được. Các phi hành gia dùng micro và bộ đàm chuyển tiếng nói thành sóng vô tuyến (sóng điện từ truyền được trong chân không).',
  },
  {
    q: 'Ngoài việc dùng bộ đàm vô tuyến, nếu bộ đàm bị hỏng thì hai nhà du hành vũ trụ trên Mặt Trăng có thể nói chuyện khẩn cấp với nhau bằng cách chạm trực tiếp hai chiếc mũ bảo hộ cứng vào nhau rồi nói to không? Vì sao?',
    o: [
      'Không thể vì trên Mặt Trăng không có trọng lực.',
      'Có thể, vì khi hai mũ chạm vào nhau, sóng âm truyền từ không khí trong mũ người thứ nhất → qua vỏ mũ cứng (chất rắn) → sang không khí trong mũ người thứ hai.',
      'Không thể vì chất rắn không truyền được âm trên Mặt Trăng.',
      'Chỉ nghe được khi trời tối.',
    ],
    c: 1,
    e: 'Khi chạm hai mũ bảo hộ vào nhau, có một đường truyền vật chất liên tục (khí trong mũ 1 → chất rắn của 2 vỏ mũ → khí trong mũ 2), không đi qua chân không bên ngoài nên âm thanh truyền qua được.',
  },
  {
    q: 'Một thiết bị đo độ sâu bằng sóng âm trên tàu nghiên cứu nhận thấy tại vùng biển A thời gian nhận âm phản xạ là 2,4 giây; còn tại vực biển B thời gian nhận âm phản xạ là 6,0 giây. Tỉ số độ sâu của vực biển B so với vùng biển A ($h_B / h_A$) là:',
    o: ['1,5 lần', '2,0 lần', '2,5 lần', '3,0 lần'],
    c: 2,
    e: 'Vì h = (v × t) / 2 và tốc độ truyền âm trong nước biển v coi như không đổi nên độ sâu tỉ lệ thuận với thời gian nhận âm phản xạ: hB / hA = tB / tA = 6,0 / 2,4 = 2,5 lần.',
  },
  {
    q: 'Khi điều chỉnh âm lượng (Volume) trên chiếc loa Bluetooth từ mức 30% lên mức 80% khi đang phát cùng một bản nhạc, đại lượng vật lí nào của màng loa đã thay đổi?',
    o: [
      'Tần số dao động của màng loa tăng lên làm giọng ca sĩ biến thành giọng khác.',
      'Biên độ dao động của màng loa tăng lên làm âm thanh phát ra to hơn, trong khi tần số các nốt nhạc vẫn giữ nguyên.',
      'Tốc độ truyền âm trong phòng tăng lên gấp 3 lần.',
      'Màng loa ngừng dao động.',
    ],
    c: 1,
    e: 'Nút chỉnh âm lượng (Volume) chỉ làm tăng biên độ dao động của màng loa để âm thanh to hơn, hoàn toàn không làm thay đổi tần số (cao độ) của bản nhạc.',
  },

  // MÀN 50 (Vận dụng nâng cao / Thử thách tổng hợp 91-100): Hang Động Âm Thanh
  {
    q: 'Một đoàn tàu hỏa đang chuyển động thẳng đều với tốc độ v_tàu = 20 m/s tiến thẳng về phía một vách núi trước cửa hầm. Khi còn cách vách núi một khoảng L = 720 m, đầu tàu kéo một tiếng còi ngắn. Biết tốc độ truyền âm trong không khí là V = 340 m/s. Kể từ lúc kéo còi, sau bao nhiêu giây người lái tàu nghe thấy tiếng còi phản xạ từ vách núi?',
    o: ['3,80 giây', '4,00 giây', '4,24 giây', '4,50 giây'],
    c: 1,
    e: 'Gọi t là thời gian từ lúc kéo còi đến lúc người lái tàu nghe thấy âm phản xạ. Trong thời gian t, tàu đã tiến về phía vách núi được quãng đường s₁ = v_tàu × t = 20t; trong khi đó sóng âm đã đi từ vị trí kéo còi tới vách núi (720 m) rồi dội ngược lại gặp tàu (720 - 20t), tức tổng quãng đường âm đi là s₂ = 340t. Ta có: s₁ + s₂ = 2L ⇒ (20 + 340)t = 2 × 720 = 1440 ⇒ 360t = 1440 ⇒ t = 4,00 giây.',
  },
  {
    q: 'Từ bài toán đoàn tàu kéo còi ở câu trên (L = 720 m, v_tàu = 20 m/s, V = 340 m/s, người lái tàu nghe thấy tiếng vang sau t = 4,00 giây), tại thời điểm người lái tàu nghe thấy tiếng vang thì đầu tàu còn cách vách núi bao nhiêu mét?',
    o: ['600 m', '640 m', '680 m', '560 m'],
    c: 1,
    e: 'Trong 4,00 giây, tàu đã tiến lại gần vách núi một đoạn: s₁ = 20 × 4,00 = 80 m. Vậy khoảng cách từ đầu tàu đến vách núi lúc nghe thấy tiếng vang là: 720 - 80 = 640 m.',
  },
  {
    q: 'Một người đứng giữa hai vách núi đá song song. Khi người đó bắn một phát súng chỉ thiên, người đó nghe thấy tiếng vang thứ nhất sau 2,0 giây và tiếng vang thứ hai sau 3,0 giây (kể từ lúc nổ súng). Hỏi tiếng vang thứ ba sẽ đến tai người đó sau bao nhiêu giây kể từ lúc nổ súng? (Biết tiếng vang thứ ba là âm đã phản xạ lần lượt qua cả hai vách núi trước khi quay lại tai người).',
    o: ['4,0 giây', '5,0 giây', '6,0 giây', '7,0 giây'],
    c: 1,
    e: 'Tiếng vang thứ nhất đi từ người → vách 1 → người mất t₁ = 2,0 s. Tiếng vang thứ hai đi từ người → vách 2 → người mất t₂ = 3,0 s. Tiếng vang thứ ba là âm đi từ người → vách 1 → người → vách 2 → người (hoặc người → vách 2 → người → vách 1 → người), có tổng quãng đường đúng bằng tổng quãng đường của hai tiếng vang đầu, nên thời gian là: t₃ = t₁ + t₂ = 2,0 + 3,0 = 5,0 giây.',
  },
  {
    q: 'Một chiếc bánh răng cưa của máy phát âm cơ học (còi Savart) có 60 răng cưa đều nhau. Để chiếc còi này phát ra toàn bộ dải âm thanh từ âm trầm 120 Hz lên đến âm cao 3000 Hz, tốc độ quay của bánh răng phải được điều chỉnh từ bao nhiêu vòng/giây đến bao nhiêu vòng/giây?',
    o: [
      'Từ 1 vòng/giây đến 25 vòng/giây',
      'Từ 2 vòng/giây đến 50 vòng/giây',
      'Từ 2 vòng/giây đến 60 vòng/giây',
      'Từ 10 vòng/giây đến 100 vòng/giây',
    ],
    c: 1,
    e: 'Mỗi vòng quay tạo ra 60 dao động nên f = 60 × n (với n là số vòng/giây). Khi f₁ = 120 Hz ⇒ n₁ = 120 / 60 = 2 vòng/giây. Khi f₂ = 3000 Hz ⇒ n₂ = 3000 / 60 = 50 vòng/giây.',
  },
  {
    q: 'Một ống kim loại dài L có chứa đầy nước ở bên trong. Khi gõ mạnh một nhát vào đầu A của ống, một thiết bị cảm biến âm thanh cực nhạy đặt ở đầu B ghi nhận được 3 tín hiệu âm thanh đến vào 3 thời điểm khác nhau: Tín hiệu thứ nhất đến sớm hơn tín hiệu thứ hai là 0,45 giây; Tín hiệu thứ hai đến sớm hơn tín hiệu thứ ba là 1,55 giây. Biết tốc độ truyền âm trong kim loại làm ống là 5100 m/s, trong nước là 1530 m/s và trong không khí bên ngoài ống là 340 m/s. Chiều dài L của ống kim loại là:',
    o: ['510 m', '680 m', '1020 m', '1530 m'],
    c: 1,
    e: 'Ba tín hiệu truyền qua 3 môi trường: Kim loại (nhanh nhất, thời gian t₁ = L/5100), Nước (thứ hai, t₂ = L/1530) và Không khí (chậm nhất, t₃ = L/340). Hiệu thời gian giữa tín hiệu chậm nhất (không khí) và nhanh nhất (kim loại) là: t₃ - t₁ = 0,45 + 1,55 = 2,00 giây. Ta có: L/340 - L/5100 = 2,00 ⇒ (15L - L)/5100 = 2,00 ⇒ 14L = 10200 (hoặc kiểm tra t₂ - t₁ = L/1500 - L/5000: nếu L = 680 m thì t₃ = 680/340 = 2,00 s; t₂ = 680/1360 = 0,5 s... Kiểm tra với L = 680 m: L/340 = 2,0 s). Vậy chiều dài ống là 680 m.',
  },
  {
    q: 'Một tàu ngầm đang di chuyển dưới biển theo phương ngang về phía một tàu khu trục đang neo đậu cố định. Tàu khu trục phát ra hai xung sóng siêu âm ngắn cách nhau đúng 10,0 giây (tại t = 0 s và t = 10,0 s). Xung thứ nhất gặp tàu ngầm rồi phản xạ về tàu khu trục ở thời điểm t₁ = 4,0 giây; xung thứ hai gặp tàu ngầm rồi phản xạ về tàu khu trục ở thời điểm t₂ = 13,8 giây. Biết tốc độ sóng siêu âm trong nước biển là 1500 m/s. Tốc độ di chuyển của tàu ngầm là:',
    o: ['10,0 m/s', '15,2 m/s', '20,5 m/s', '25,0 m/s'],
    c: 1,
    e: 'Xung 1 phát lúc 0 s, về lúc 4,0 s ⇒ thời gian đi và về là 4,0 s ⇒ gặp tàu ngầm lúc t = 2,0 s ở khoảng cách d₁ = 1500 × 2,0 = 3000 m. Xung 2 phát lúc 10,0 s, về lúc 13,8 s ⇒ thời gian đi và về là 3,8 s ⇒ gặp tàu ngầm lúc t\' = 10,0 + 1,9 = 11,9 s ở khoảng cách d₂ = 1500 × 1,9 = 2850 m. Vậy trong khoảng thời gian Δt = 11,9 - 2,0 = 9,9 giây, tàu ngầm đã tiến lại gần một đoạn s = 3000 - 2850 = 150 m. Tốc độ tàu ngầm: v = 150 / 9,9 ≈ 15,15 m/s (≈ 15,2 m/s).',
  },
  {
    q: 'Khi sóng âm truyền từ môi trường không khí (tốc độ 340 m/s) đi xuyên vào môi trường nước (tốc độ 1500 m/s), đại lượng nào của sóng âm vẫn GIỮ NGUYÊN không thay đổi?',
    o: [
      'Tốc độ truyền âm giữ nguyên.',
      'Tần số dao động của sóng âm giữ nguyên (do tần số chỉ phụ thuộc vào nguồn phát âm).',
      'Biên độ âm luôn tăng lên gấp 4 lần.',
      'Sóng âm biến thành sóng ánh sáng.',
    ],
    c: 1,
    e: 'Khi sóng âm truyền từ môi trường này sang môi trường khác, tốc độ truyền âm thay đổi theo bản chất môi trường, nhưng tần số dao động của sóng âm luôn bằng tần số của nguồn âm nên giữ nguyên không đổi.',
  },
  {
    q: 'Một học sinh thực hiện thí nghiệm chế tạo "điện thoại ống bơ" gồm hai vỏ lon sữa bò nối với nhau bằng một sợi dây dù dài 15 m. Khi học sinh A nói nhỏ vào lon thứ nhất và học sinh B áp tai vào lon thứ hai: Trường hợp 1 để sợi dây dù bị chùng võng xuống đất; Trường hợp 2 kéo sợi dây dù căng thẳng và không chạm vào vật gì ở giữa. Kết quả nào sau đây là ĐÚNG và giải thích chính xác?',
    o: [
      'Trường hợp 1 nghe rõ hơn vì dây chạm đất.',
      'Trường hợp 2 nghe rõ hơn hẳn vì khi dây căng thẳng, dao động từ đáy lon thứ nhất truyền tốt dọc theo sợi dây rắn tới đáy lon thứ hai mà không bị tiêu tán năng lượng xuống đất.',
      'Cả hai trường hợp đều không nghe được vì dây dù không phải kim loại.',
      'Cả hai trường hợp nghe to như nhau.',
    ],
    c: 1,
    e: 'Khi sợi dây được kéo căng và không chạm vật cản, lực đàn hồi trên dây truyền dao động cơ học từ đáy lon A sang đáy lon B rất hiệu quả. Khi dây chùng và chạm đất, dao động bị tắt nhanh.',
  },
  {
    q: 'Để kiểm tra xem một bức tường gạch dày có bị nứt rỗng ở bên trong hay không mà không cần đập vỡ tường, các kĩ sư xây dựng sử dụng máy kiểm tra khuyết tật bằng sóng siêu âm. Nguyên lí hoạt động của phương pháp này là:',
    o: [
      'Sóng siêu âm làm bức tường nóng chảy để nhìn vào trong.',
      'Nếu tường đặc đồng nhất, sóng siêu âm chỉ phản xạ ở mặt sau của tường; nếu bên trong có vết nứt rỗng chứa không khí, một phần sóng siêu âm sẽ phản xạ sớm ngay tại mặt phân cách vết nứt và quay về đầu thu sớm hơn bình thường.',
      'Sóng siêu âm làm tường phát sáng màu xanh.',
      'Dùng tai thường áp vào tường để nghe.',
    ],
    c: 1,
    e: 'Tại vị trí có vết nứt rỗng bên trong khối rắn, sóng siêu âm gặp mặt phân cách rắn – khí sẽ bị phản xạ ngược trở lại sớm hơn thời gian đi hết bề dày bức tường, giúp máy xác định chính xác độ sâu của vết nứt.',
  },
  {
    q: 'Tổng hợp kiến thức Hang Động Âm Thanh: Nhận định nào sau đây là HOÀN TOÀN CHÍNH XÁC?',
    o: [
      'Âm có tần số càng lớn thì truyền trong không khí với tốc độ càng nhanh.',
      'Biên độ dao động quyết định độ to của âm, tần số dao động quyết định độ cao của âm, còn tốc độ truyền âm phụ thuộc vào bản chất và nhiệt độ của môi trường truyền âm.',
      'Mọi âm phản xạ đều là tiếng vang.',
      'Sóng siêu âm truyền được trong chân không còn âm thanh thường thì không.',
    ],
    c: 1,
    e: 'Đây là định luật tổng kết cốt lõi của chương Âm học lớp 7: Biên độ ↔ Độ to; Tần số ↔ Độ cao; Môi trường (rắn/lỏng/khí, nhiệt độ) ↔ Tốc độ truyền âm.',
  },
];

export const WORLD_5_QUESTIONS: Question[] = buildWorldQuestions(
  5,
  'Nguồn âm, độ cao, độ to và phản xạ âm',
  RAW_W5
);
