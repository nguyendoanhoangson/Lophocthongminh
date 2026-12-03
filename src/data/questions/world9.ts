import { Question } from '../../types/game';
import { buildWorldQuestions, RawQ } from './helper';

const RAW_W9: RawQ[] = [
  // MÀN 81 (Nhận biết 1-10): Cảm ứng ở sinh vật và Tập tính ở động vật
  {
    q: 'Khả năng tiếp nhận kích thích và phản ứng lại các kích thích từ môi trường bên ngoài cũng như bên trong cơ thể, đảm bảo cho sinh vật tồn tại và phát triển được gọi là gì?',
    o: ['Sự sinh sản của sinh vật', 'Cảm ứng ở sinh vật', 'Sự thoát hơi nước', 'Sự đột biến'],
    c: 1,
    e: 'Cảm ứng là khả năng cơ thể sinh vật tiếp nhận và phản ứng thích hợp với các kích thích từ môi trường để tồn tại và phát triển.',
  },
  {
    q: 'Khi đặt một chậu cây nhỏ trên bệ cửa sổ nơi chỉ có ánh sáng chiếu vào từ một phía, sau vài ngày ngọn cây sẽ uốn cong vươn về phía có ánh sáng. Hiện tượng này ở thực vật gọi là:',
    o: [
      'Tính hướng sáng (hướng sáng dương)',
      'Tính hướng nước',
      'Tính hướng trọng lực',
      'Tính hướng hóa',
    ],
    c: 0,
    e: 'Sự vận động sinh trưởng của ngọn cây hướng về phía nguồn ánh sáng được gọi là tính hướng sáng dương.',
  },
  {
    q: 'Rễ cây luôn sinh trưởng hướng về phía có nguồn nước và phân bón thích hợp trong đất. Hiện tượng này thể hiện:',
    o: [
      'Tính hướng sáng của rễ',
      'Tính hướng nước và hướng hóa dương của rễ',
      'Tính hướng tiếp xúc của tua cuốn',
      'Phản xạ có điều kiện',
    ],
    c: 1,
    e: 'Rễ cây có tính hướng nước dương (vươn tới nguồn nước) và hướng hóa dương (hướng tới nguồn muối khoáng dinh dưỡng, tránh xa chất độc).',
  },
  {
    q: 'Các cây thân leo như cây bầu, bí, mướp, đậu Hà Lan có các tua cuốn quấn chặt quanh giàn leo hoặc cọc tre khi chạm vào chúng. Hiện tượng này là biểu hiện của:',
    o: ['Tính hướng nước', 'Tính hướng tiếp xúc', 'Tính hướng trọng lực âm', 'Sự hô hấp tế bào'],
    c: 1,
    e: 'Khi tua cuốn chạm vào giá thể (cọc, giàn), các tế bào phía không tiếp xúc sinh trưởng nhanh hơn phía tiếp xúc làm tua cuốn uốn cong quấn quanh cọc, gọi là tính hướng tiếp xúc.',
  },
  {
    q: 'Khi ta chạm nhẹ ngón tay vào lá cây trinh nữ (cây xấu hổ), các lá chét lập tức khép cụp lại và cuống lá rũ xuống. Đây là ví dụ điển hình về:',
    o: [
      'Cảm ứng ở thực vật (ứng động không sinh trưởng do sự thay đổi sức trương nước của tế bào gốc lá)',
      'Tập tính kiếm ăn ở động vật',
      'Quá trình quang hợp của lá',
      'Sự chết của tế bào lá',
    ],
    c: 0,
    e: 'Hiện tượng lá cây trinh nữ khép lại khi va chạm là phản ứng cảm ứng nhanh ở thực vật nhằm tự vệ.',
  },
  {
    q: 'So sánh đặc điểm cảm ứng ở thực vật và cảm ứng ở động vật có hệ thần kinh:',
    o: [
      'Cảm ứng ở thực vật diễn ra nhanh hơn và đa dạng hơn ở động vật.',
      'Cảm ứng ở thực vật thường diễn ra chậm, khó nhận thấy hơn (chủ yếu bằng cử động sinh trưởng hoặc biến đổi trương nước); còn cảm ứng ở động vật có hệ thần kinh diễn ra nhanh, chính xác và đa dạng hơn.',
      'Thực vật hoàn toàn không có tính cảm ứng.',
      'Động vật không có khả năng cảm ứng với ánh sáng.',
    ],
    c: 1,
    e: 'Động vật có hệ thần kinh và các cơ quan thụ cảm, cơ quan vận động nên phản ứng cảm ứng diễn ra rất nhanh (các phản xạ); thực vật không có hệ thần kinh nên cảm ứng thường diễn ra chậm qua hormone thực vật.',
  },
  {
    q: 'Chuỗi những phản ứng của động vật trả lời kích thích từ môi trường (bên trong hoặc bên ngoài cơ thể), giúp động vật thích nghi với môi trường sống để tồn tại và phát triển được gọi là gì?',
    o: ['Sự quang hợp', 'Tập tính ở động vật', 'Sự biến thái', 'Sự phân bào'],
    c: 1,
    e: 'Tập tính là một chuỗi những phản ứng của động vật trả lời kích thích của môi trường, đảm bảo cho động vật tồn tại và phát triển.',
  },
  {
    q: 'Tập tính ở động vật được chia thành hai nhóm chính là:',
    o: [
      'Tập tính bẩm sinh và tập tính học được',
      'Tập tính ban ngày và tập tính ban đêm',
      'Tập tính trên cạn và tập tính dưới nước',
      'Tập tính nhanh và tập tính chậm',
    ],
    c: 0,
    e: 'Dựa vào nguồn gốc hình thành, tập tính gồm: Tập tính bẩm sinh (sinh ra đã có, di truyền từ bố mẹ) và Tập tính học được (hình thành trong đời sống cá thể qua học tập, rút kinh nghiệm).',
  },
  {
    q: 'Loại tập tính nào sau đây là TẬP TÍNH BẨM SINH ở động vật?',
    o: [
      'Nhện giăng tơ, tò vò xây tổ, gà con mới nở biết mổ thóc, thú con mới sinh biết bú sữa mẹ',
      'Chó biết làm toán, khỉ biết đi xe đạp trong rạp xiếc',
      'Cá cảnh nổi lên mặt nước khi nghe tiếng gõ vào thành bể cho ăn',
      'Con người biết đọc sách, viết chữ và đi xe đạp',
    ],
    c: 0,
    e: 'Nhện giăng tơ, thú con bú mẹ... là những tập tính sinh ra đã có, được quy định trong hệ gene di truyền từ bố mẹ và đặc trưng cho loài (tập tính bẩm sinh).',
  },
  {
    q: 'Loại tập tính nào sau đây là TẬP TÍNH HỌC ĐƯỢC?',
    o: [
      'Ếch đực kêu vào mùa sinh sản sau cơn mưa đầu hạ',
      'Chim én bay về phương Nam tránh rét theo bản năng loài',
      'Con vẹt học nói tiếng người, chuột nghe tiếng chuông chạy tới lấy thức ăn hoặc người tham gia giao thông dừng lại khi thấy đèn đỏ',
      'Ve sầu kêu vào mùa hè',
    ],
    c: 2,
    e: 'Vẹt nói tiếng người, chuột phản xạ với tiếng chuông, người dừng xe trước đèn đỏ là những tập tính hình thành trong đời sống qua quá trình học tập và rèn luyện.',
  },

  // MÀN 82 (Nhận biết 11-20): Khái niệm Sinh trưởng và Phát triển ở sinh vật
  {
    q: 'Sự tăng lên về kích thước và khối lượng của cơ thể sinh vật do sự tăng lên về số lượng và kích thước của các tế bào được gọi là:',
    o: ['Sự phát triển', 'Sự sinh trưởng', 'Sự cảm ứng', 'Sự bài tiết'],
    c: 1,
    e: 'Sinh trưởng ở sinh vật là sự tăng lên về kích thước và khối lượng cơ thể do sự tăng số lượng và kích thước tế bào.',
  },
  {
    q: 'Những biến đổi diễn ra trong vòng đời của một cá thể sinh vật, bao gồm ba quá trình liên quan mật thiết với nhau là: sinh trưởng, phân hóa tế bào và phát sinh hình thái các cơ quan của cơ thể được gọi là:',
    o: ['Sự phát triển', 'Sự quang hợp', 'Sự hô hấp', 'Sự di cư'],
    c: 0,
    e: 'Phát triển là toàn bộ những biến đổi của cơ thể sinh vật trong vòng đời, bao gồm sinh trưởng, phân hóa tế bào và phát sinh hình thái cơ quan mới.',
  },
  {
    q: 'Hiện tượng nào sau đây là biểu hiện chủ yếu của quá trình SINH TRƯỞNG?',
    o: [
      'Cây cam ra nụ và nở hoa.',
      'Chiều cao của một học sinh tăng từ 145 cm lên 152 cm và cân nặng tăng thêm 4 kg sau một năm.',
      'Nòng nọc đứt đuôi, mọc 4 chân biến thành ếch con.',
      'Hạt đậu nảy mầm phân hóa thành rễ mầm, thân mầm và lá mầm.',
    ],
    c: 1,
    e: 'Sự tăng chiều cao (kích thước) và cân nặng (khối lượng) là biểu hiện trực tiếp của quá trình sinh trưởng.',
  },
  {
    q: 'Hiện tượng nào sau đây là biểu hiện rõ nét của sự PHÁT TRIỂN (phân hóa và phát sinh hình thái cơ quan mới)?',
    o: [
      'Quả bí ngô tăng khối lượng từ 1 kg lên 3 kg.',
      'Từ chồi đỉnh của cây bưởi phân hóa tạo thành nụ hoa, hoa nở rồi kết thành quả non.',
      'Cây tre cao thêm 20 cm sau cơn mưa.',
      'Con lợn tăng cân từ 30 kg lên 50 kg.',
    ],
    c: 1,
    e: 'Sự hình thành cơ quan mới (từ mô phân sinh chồi phân hóa thành nụ hoa, hoa, quả) là biểu hiện của sự phát triển.',
  },
  {
    q: 'Ở thực vật, sự sinh trưởng (tăng chiều dài của thân, rễ và tăng đường kính của thân) diễn ra được là nhờ sự phân chia liên tục của các tế bào thuộc loại mô nào?',
    o: ['Mô bần đã chết', 'Mô phân sinh', 'Mô mạch gỗ', 'Lớp biểu bì già'],
    c: 1,
    e: 'Mô phân sinh là nhóm các tế bào chưa phân hóa, duy trì khả năng phân chia nguyên phân liên tục tạo ra các tế bào mới giúp thực vật sinh trưởng.',
  },
  {
    q: 'Loại mô phân sinh nào có ở đầu ngọn thân, chồi nách và đỉnh rễ của cả cây Một lá mầm và cây Hai lá mầm, giúp thân và rễ cây dài ra?',
    o: [
      'Mô phân sinh bên',
      'Mô phân sinh đỉnh (đỉnh thân, đỉnh chồi, đỉnh rễ)',
      'Mô phân sinh lóng',
      'Mô che chở',
    ],
    c: 1,
    e: 'Mô phân sinh đỉnh nằm ở chồi đỉnh, chồi nách và đỉnh rễ; khi các tế bào này phân chia giúp thân, cành và rễ dài ra (sinh trưởng sơ cấp).',
  },
  {
    q: 'Loại mô phân sinh nào phân bố theo hình trụ ở phần vỏ và trụ của thân, rễ các cây Hai lá mầm thân gỗ, giúp thân và rễ cây tăng trưởng về chiều ngang (đường kính to ra)?',
    o: [
      'Mô phân sinh đỉnh',
      'Mô phân sinh bên (tầng sinh mạch và tầng sinh bần)',
      'Mô phân sinh lóng',
      'Khí khổng',
    ],
    c: 1,
    e: 'Mô phân sinh bên có ở cây Hai lá mầm, hoạt động phân chia tế bào giúp thân và rễ cây to ra theo đường kính (sinh trưởng thứ cấp) và tạo ra các vòng gỗ hằng năm.',
  },
  {
    q: 'Các vòng đồng tâm sáng và sẫm màu xen kẽ nhau trên mặt cắt ngang thân cây gỗ lâu năm được gọi là gì và có ý nghĩa gì?',
    o: [
      'Các bó mạch rây — dùng để đếm số lá trên cây.',
      'Vòng gỗ hằng năm — mỗi năm cây tạo ra 1 vòng gỗ (gồm lớp gỗ sáng màu hình thành vào mùa mưa/xuân-hè và lớp gỗ sẫm màu hình thành vào mùa khô/thu-đông), giúp xác định tuổi của cây.',
      'Các vết nứt do sét đánh.',
      'Các ống dẫn khí oxygen.',
    ],
    c: 1,
    e: 'Dựa vào số vòng gỗ hằng năm trên mặt cắt ngang gốc cây gỗ, các nhà lâm học có thể xác định chính xác số năm tuổi của cây và điều kiện khí hậu từng năm.',
  },
  {
    q: 'Vòng đời của một cây có hoa điển hình (ví dụ cây đậu, cây cam, cây cà chua) diễn ra lần lượt qua các giai đoạn chính nào?',
    o: [
      'Cây trưởng thành → Hạt → Cây con → Cây ra hoa',
      'Hạt → Hạt nảy mầm → Cây mầm → Cây con → Cây trưởng thành → Cây ra hoa → Cây tạo quả và hạt',
      'Hoa → Quả → Cây con → Hạt nảy mầm',
      'Hạt → Cây ra hoa → Cây mầm → Cây con',
    ],
    c: 1,
    e: 'Chu trình sống (vòng đời) của thực vật có hoa bắt đầu từ Hạt → Nảy mầm → Cây mầm → Cây con → Cây trưởng thành → Ra hoa → Tạo quả và hạt mới.',
  },
  {
    q: 'Ở nhiều loài động vật (như côn trùng, ếch nhái), sự phát triển mà con non mới nở ra từ trứng có hình thái, cấu tạo và sinh lí RẤT KHÁC với con trưởng thành, phải trải qua nhiều lần biến đổi hình thái mới trở thành con trưởng thành được gọi là:',
    o: [
      'Phát triển không qua biến thái',
      'Phát triển qua biến thái (biến thái hoàn toàn hoặc biến thái không hoàn toàn)',
      'Sự sinh trưởng đơn thuần',
      'Sự cảm ứng hướng động',
    ],
    c: 1,
    e: 'Phát triển qua biến thái là kiểu phát triển có sự thay đổi đột ngột về hình thái, cấu tạo và sinh lí của động vật sau khi sinh ra hoặc nở từ trứng.',
  },

  // MÀN 83 (Nhận biết 21-30): Các giai đoạn phát triển ở động vật và các nhân tố ảnh hưởng
  {
    q: 'Vòng đời phát triển của những loài động vật nào sau đây thuộc kiểu PHÁT TRIỂN KHÔNG QUA BIẾN THÁI (con non mới sinh ra có cấu tạo hình thái tương tự con trưởng thành)?',
    o: [
      'Bướm, ruồi, muỗi, ong',
      'Người, các loài thú (chó, mèo, bò, hổ), chim, bò sát và đa số các loài cá',
      'Ếch đồng, cóc, nhái',
      'Châu chấu, cào cào, gián',
    ],
    c: 1,
    e: 'Ở người, thú, chim, bò sát và cá, con non mới sinh ra (hoặc mới nở) đã có đầy đủ các cơ quan và hình dáng giống con trưởng thành, chỉ lớn lên và hoàn thiện chức năng (không qua biến thái).',
  },
  {
    q: 'Vòng đời của loài Bướm trải qua 4 giai đoạn theo thứ tự nào sau đây (kiểu phát triển qua biến thái hoàn toàn)?',
    o: [
      'Trứng → Bướm non → Nhộng → Bướm trưởng thành',
      'Trứng → Sâu non (ấu trùng) → Nhộng → Bướm trưởng thành',
      'Trứng → Nhộng → Sâu non → Bướm trưởng thành',
      'Sâu non → Trứng → Nhộng → Bướm trưởng thành',
    ],
    c: 1,
    e: 'Bướm (cũng như muỗi, ruồi, ong, bọ cánh cứng) phát triển qua biến thái hoàn toàn gồm 4 giai đoạn: Trứng → Ấu trùng (sâu non/bọ gậy/dòi) → Nhộng → Trưởng thành.',
  },
  {
    q: 'Vòng đời của Ếch đồng trải qua các giai đoạn chủ yếu theo thứ tự nào?',
    o: [
      'Trứng → Ếch con không đuôi → Nòng nọc → Ếch trưởng thành',
      'Trứng → Nòng nọc (sống dưới nước, có đuôi, thở bằng mang) → Nòng nọc mọc chân → Ếch con (tiêu biến đuôi, thở bằng phổi và da) → Ếch trưởng thành',
      'Trứng → Nhộng → Ếch trưởng thành',
      'Nòng nọc → Trứng → Ếch con → Ếch trưởng thành',
    ],
    c: 1,
    e: 'Ếch phát triển qua biến thái: Trứng nở thành Nòng nọc (giống cá, có đuôi, thở bằng mang ngoài rồi mang trong) → mọc 2 chi sau rồi 2 chi trước → rụng đuôi thành Ếch con lên cạn → Ếch trưởng thành.',
  },
  {
    q: 'Vòng đời của Châu chấu (và cào cào, gián, ve sầu) thuộc kiểu phát triển qua biến thái không hoàn toàn, gồm các giai đoạn theo thứ tự nào?',
    o: [
      'Trứng → Sâu non → Nhộng → Châu chấu trưởng thành',
      'Trứng → Ấu trùng (châu chấu non có hình dạng gần giống trưởng thành nhưng chưa có cánh đủ, trải qua nhiều lần lột xác) → Châu chấu trưởng thành',
      'Trứng → Nòng nọc → Châu chấu trưởng thành',
      'Châu chấu non → Nhộng → Trứng',
    ],
    c: 1,
    e: 'Biến thái không hoàn toàn (châu chấu, gián, chuồn chuồn) KHÔNG có giai đoạn nhộng: Trứng → Ấu trùng (lột xác nhiều lần) → Trưởng thành.',
  },
  {
    q: 'Trong vòng đời phát triển của cây lúa hoặc cây ăn quả cũng như vật nuôi, nhân tố BÊN TRONG quan trọng nhất quyết định tốc độ và giới hạn sinh trưởng tối đa của mỗi loài là:',
    o: [
      'Lượng nước tưới mỗi ngày',
      'Nhân tố di truyền (đặc điểm giống/loài) và các hormone sinh trưởng',
      'Hướng gió thổi ngoài đồng',
      'Kích thước của chiếc chuồng nuôi',
    ],
    c: 1,
    e: 'Nhân tố bên trong gồm đặc điểm di truyền (gene của loài/giống) và hệ thống hormone sinh trưởng – phát triển quyết định giới hạn kích thước và chu kì sống của sinh vật.',
  },
  {
    q: 'Những nhân tố môi trường BÊN NGOÀI chủ yếu ảnh hưởng trực tiếp đến sự sinh trưởng và phát triển của cả thực vật và động vật là:',
    o: [
      'Nhiệt độ, ánh sáng, nước và các chất dinh dưỡng (thức ăn / phân bón khoáng)',
      'Chỉ có âm thanh và từ trường',
      'Chỉ có trọng lực của Mặt Trăng',
      'Màu sơn của chậu trồng cây',
    ],
    c: 0,
    e: 'Các nhân tố ngoại cảnh cốt lõi chi phối sinh trưởng và phát triển của sinh vật là: Nhiệt độ, Ánh sáng, Nước (độ ẩm) và Chất dinh dưỡng.',
  },
  {
    q: 'Vào mùa đông giá lạnh ở miền Bắc Việt Nam, người chăn nuôi gia súc, gia cầm thường che chắn chuồng trại kín gió, thắp đèn sưởi ấm và cho vật nuôi ăn thêm thức ăn giàu năng lượng nhằm mục đích gì?',
    o: [
      'Để vật nuôi không nhìn thấy trời mưa.',
      'Để giữ nhiệt độ môi trường chuồng nuôi gần với ngưỡng nhiệt độ cực thuận, giúp vật nuôi không bị mất nhiều năng lượng chống rét và vẫn sinh trưởng, phát triển bình thường.',
      'Để vật nuôi chuyển sang ngủ đông suốt 3 tháng.',
      'Để làm giảm khối lượng của vật nuôi.',
    ],
    c: 1,
    e: 'Khi nhiệt độ xuống quá thấp dưới ngưỡng thuận lợi, vật nuôi phải tiêu tốn phần lớn năng lượng thức ăn để tỏa nhiệt giữ ấm cơ thể dẫn đến chậm lớn và giảm sức đề kháng.',
  },
  {
    q: 'Trong trồng trọt, người nông dân thường bấm ngọn (tỉa đỉnh sinh trưởng) của các cây như cây mướp, bầu, bí, cà phê, chè hoặc cây cảnh nhằm mục đích gì?',
    o: [
      'Để cây chết đi.',
      'Loại bỏ mô phân sinh đỉnh (xóa bỏ ưu thế đỉnh) để kích thích các chồi nách phát triển mạnh thành nhiều cành bên, giúp cây sum suê, cho nhiều búp chè hoặc nhiều hoa và quả hơn.',
      'Để cây mọc thẳng vút lên cao như cây cau.',
      'Để rễ cây ngừng hút nước.',
    ],
    c: 1,
    e: 'Chồi đỉnh tiết hormone ức chế sự phát triển của các chồi nách phía dưới (ưu thế đỉnh). Khi bấm ngọn, các chồi nách được giải phóng và đâm chồi tạo nhiều cành ngang.',
  },
  {
    q: 'Ngược lại với cây lấy quả hoặc lấy lá, đối với các cây lâm nghiệp lấy gỗ thẳng và dài (như cây bạch đàn, cây thông, cây lim, cây keo), người trồng rừng sẽ tỉa cành như thế nào?',
    o: [
      'Bấm bỏ ngọn cây ngay khi cây mới cao 1 mét.',
      'Giữ nguyên chồi đỉnh (mô phân sinh đỉnh) và tỉa bỏ bớt các cành bên ở phía dưới để tập trung dinh dưỡng cho thân chính vươn cao, thẳng và ít mắt gỗ.',
      'Cắt bỏ toàn bộ lá trên ngọn cây.',
      'Uốn cong ngọn cây xuống mặt đất.',
    ],
    c: 1,
    e: 'Để lấy thân gỗ cao, thẳng và tròn đều, người ta bảo vệ tuyệt đối chồi ngọn và tỉa bỏ các cành ngang phía dưới.',
  },
  {
    q: 'Trong vòng đời của loài Bướm cải hại rau xanh, giai đoạn nào gây hại nặng nề nhất cho năng suất lá rau của người nông dân?',
    o: [
      'Giai đoạn Trứng',
      'Giai đoạn Sâu non (ấu trùng) — vì sâu non ăn lá rau liên tục với lượng rất lớn để tích lũy chất dinh dưỡng cho quá trình hóa nhộng',
      'Giai đoạn Nhộng (nằm bất động trong kén)',
      'Giai đoạn Bướm trưởng thành (chỉ hút mật hoa)',
    ],
    c: 1,
    e: 'Sâu non (ấu trùng) có bộ hàm nghiền khỏe và ăn lá rau rất phàm ăn để sinh trưởng nhanh, trong khi bướm trưởng thành chỉ có vòi hút mật hoa và giúp thụ phấn.',
  },

  // MÀN 84 (Thông hiểu 31-40): Giải thích cơ chế cảm ứng, tập tính và ứng dụng trong đời sống
  {
    q: 'Khi đặt một hạt đậu đang nảy mầm nằm ngang trên mặt bông ẩm trong hộp tối, sau vài ngày người ta luôn thấy rễ mầm uốn cong mọc cắm xuống dưới, còn thân mầm uốn cong mọc hướng thẳng lên trên. Hiện tượng này do tác nhân kích thích nào chi phối?',
    o: [
      'Do ánh sáng chiếu từ trên xuống.',
      'Do tác động của trọng lực Trái Đất (tính hướng trọng lực/hướng đất: rễ có tính hướng trọng lực dương luôn mọc xuôi theo chiều trọng lực, còn thân có tính hướng trọng lực âm luôn mọc ngược chiều trọng lực).',
      'Do gió thổi trong hộp kín.',
      'Do từ trường của bông ẩm.',
    ],
    c: 1,
    e: 'Dù đặt trong hộp tối hoàn toàn (không có kích thích ánh sáng), rễ vẫn mọc xuống dưới (hướng trọng lực dương) để bám đất tìm nước, và thân vẫn mọc lên trên (hướng trọng lực âm) để tìm ánh sáng.',
  },
  {
    q: 'Một học sinh làm thí nghiệm trồng cây trong chậu đất khô, ở một góc chậu có chôn một bình gốm nhỏ có lỗ thấm nước từ từ ra xung quanh. Sau 2 tuần nhổ cây lên quan sát, học sinh thấy toàn bộ bộ rễ của cây đều uốn cong và hướng tập trung dày đặc về phía bình gốm thấm nước, bất chấp hướng trọng lực thẳng đứng. Kết quả thí nghiệm này chứng minh điều gì?',
    o: [
      'Rễ cây không cần nước.',
      'Rễ cây có tính hướng nước dương rất mạnh (khi đất khô, kích thích nguồn nước mạnh hơn cả kích thích trọng lực khiến rễ uốn cong hướng về nguồn nước).',
      'Bình gốm là một thanh nam châm hút rễ cây.',
      'Rễ cây có tính hướng sáng dương.',
    ],
    c: 1,
    e: 'Thí nghiệm bình gốm thấm nước (hoặc chậu cát có nguồn nước lệch một bên) chứng minh tính hướng nước dương rõ rệt của bộ rễ thực vật.',
  },
  {
    q: 'Hoa hướng dương luôn hướng về phía Mặt Trời, còn hoa mười giờ thường nở rộ vào khoảng 9 – 10 giờ sáng khi nắng ấm và cụp lại vào buổi chiều tối. Sự nở hoa của cây hoa mười giờ là phản ứng cảm ứng của thực vật trước sự thay đổi của các tác nhân môi trường nào?',
    o: [
      'Trọng lực và từ trường',
      'Ánh sáng và nhiệt độ (quang ứng động và nhiệt ứng động)',
      'Nồng độ muối khoáng trong đất',
      'Sự va chạm cơ học của gió',
    ],
    c: 1,
    e: 'Sự đóng mở cánh hoa theo chu kì ngày đêm (như hoa mười giờ, hoa nghệ tây, hoa quỳnh) là phản ứng cảm ứng (ứng động sinh trưởng) với sự biến đổi của cường độ ánh sáng và nhiệt độ.',
  },
  {
    q: 'Người nông dân thường làm bù nhìn rơm trên cánh đồng lúa đang chín để xua đuổi chim sẻ đến ăn thóc. Trong vài ngày đầu chim sẻ rất sợ không dám bay xuống, nhưng sau khoảng 1 – 2 tuần, đàn chim sẻ lại dạn dĩ đậu cả lên vai bù nhìn rơm để ăn lúa. Sự thay đổi hành vi này của đàn chim sẻ là một hình thức tập tính học được nào?',
    o: [
      'Tập tính bẩm sinh di truyền.',
      'Sự quen nhờn (khi một kích thích lặp đi lặp lại nhiều lần mà không kèm theo bất kì nguy hiểm hay phần thưởng thực sự nào thì động vật không còn phản ứng sợ hãi với kích thích đó nữa).',
      'Tập tính di cư theo mùa.',
      'Tập tính bảo vệ lãnh thổ.',
    ],
    c: 1,
    e: 'Quen nhờn là hình thức học tập đơn giản nhất ở động vật: khi bù nhìn đứng yên mãi không gây hại, chim nhận ra kích thích vô hại nên ngừng phản ứng bỏ chạy.',
  },
  {
    q: 'Khi nuôi cá cảnh hoặc cá trắm, cá chép trong ao, trước mỗi lần rải thức ăn cho cá, người nuôi đều vỗ tay hoặc gõ kẻng. Sau một thời gian lặp đi lặp lại, chỉ cần nghe thấy tiếng vỗ tay hoặc tiếng kẻng là đàn cá đã bơi ùa lên mặt nước tại chỗ cho ăn dù chưa rải thức ăn. Cơ chế hình thành tập tính này là gì?',
    o: [
      'Bản năng bẩm sinh của mọi loài cá trong tự nhiên.',
      'Sự hình thành phản xạ có điều kiện (tập tính học được nhờ kết hợp kích thích âm thanh tiếng kẻng với kích thích thức ăn nhiều lần tạo đường liên hệ thần kinh tạm thời).',
      'Tính hướng âm thanh của thực vật.',
      'Do sóng âm đẩy cá nổi lên mặt nước.',
    ],
    c: 1,
    e: 'Đây là tập tính học được (phản xạ có điều kiện kiểu Pavlov): kết hợp kích thích trung tính (tiếng kẻng) với kích thích không điều kiện (thức ăn) nhiều lần giúp hình thành thói quen.',
  },
  {
    q: 'Tại sao vào những đêm hè ở vùng nông thôn, người ta thường dùng "bẫy đèn" (thắp một bóng đèn sáng ở phía trên một chậu nước pha chút xà phòng đặt ngoài ruộng) để tiêu diệt các loài bướm đêm (ngài) đẻ trứng sinh ra sâu đục thân hại lúa?',
    o: [
      'Để chiếu sáng cho cây lúa quang hợp vào ban đêm.',
      'Ứng dụng tập tính bẩm sinh lao vào nguồn sáng (hướng sáng dương) của nhiều loài côn trùng hoạt động ban đêm: bướm đêm bay lao vào bóng đèn sẽ rơi xuống chậu nước bên dưới, giúp tiêu diệt bướm trước khi chúng kịp đẻ trứng ra sâu non mà không gây ô nhiễm thuốc trừ sâu.',
      'Vì ánh sáng đèn làm trứng sâu trong đất bị ung.',
      'Để thu hút chim cú mèo đến bắt sâu.',
    ],
    c: 1,
    e: 'Bẫy đèn là biện pháp sinh học thân thiện với môi trường, lợi dụng tính hướng sáng bẩm sinh của côn trùng cánh vảy hoạt động ban đêm để diệt trưởng thành trước khi chúng sinh sản.',
  },
  {
    q: 'Ở học sinh lớp 7, muốn ghi nhớ sâu một kiến thức Khoa học tự nhiên mới hoặc rèn luyện một kĩ năng tốt (như giải bài tập nhanh, đánh đàn, chơi thể thao, dậy sớm đúng giờ), dựa trên cơ chế hình thành tập tính học được (phản xạ có điều kiện), chúng ta cần phải làm gì?',
    o: [
      'Chỉ cần đọc lướt qua một lần duy nhất rồi không bao giờ xem lại.',
      'Phải ôn tập, thực hành lặp đi lặp lại nhiều lần một cách chủ động và kiên trì để củng cố vững chắc các đường liên hệ thần kinh trên vỏ não (nếu không củng cố thường xuyên, đường liên hệ thần kinh tạm thời sẽ mờ dần và bị quên).',
      'Chờ đợi kiến thức tự di truyền từ bố mẹ.',
      'Thức trắng đêm trước ngày thi mà không cần học hàng ngày.',
    ],
    c: 1,
    e: 'Bản chất sinh lí của học tập và rèn luyện thói quen ở người là sự hình thành và củng cố các chuỗi phản xạ có điều kiện trên vỏ não thông qua sự lặp lại và vận dụng thường xuyên.',
  },
  {
    q: 'Vì sao các cây Một lá mầm như cây lúa, cây ngô, cây mía, cây tre có thể mọc dài ra rất nhanh ở từng đốt thân và thân cây đạt tới một độ to nhất định thì dừng lại, không thể to ra mãi năm này qua năm khác như cây đa hay cây phượng (cây Hai lá mầm)?',
    o: [
      'Vì cây tre và cây lúa không có mô phân sinh đỉnh.',
      'Vì cây Một lá mầm có mô phân sinh đỉnh và mô phân sinh lóng (ở các mắt đốt giúp lóng thân vươn dài rất nhanh), nhưng lại KHÔNG có mô phân sinh bên nên thân không thể tiếp tục tăng trưởng đường kính thứ cấp hàng năm.',
      'Vì cây Một lá mầm không có mạch gỗ và mạch rây.',
      'Vì cây Một lá mầm chỉ sống dưới nước.',
    ],
    c: 1,
    e: 'Cây Một lá mầm (lúa, ngô, mía, tre) có mô phân sinh đỉnh và mô phân sinh lóng giúp lóng thân dài ra nhanh, nhưng thiếu mô phân sinh bên nên không có sinh trưởng thứ cấp làm to thân.',
  },
  {
    q: 'Trong y tế dự phòng, để tiêu diệt loài muỗi vằn Aedes truyền bệnh sốt xuất huyết một cách tận gốc và hiệu quả nhất, chiến dịch "Diệt lăng quăng/bọ gậy" (khơi thông cống rãnh, úp các dụng cụ chứa nước đọng, thả cá bảy màu vào bể nước) đã tác động vào giai đoạn nào trong vòng đời biến thái hoàn toàn của muỗi?',
    o: [
      'Giai đoạn Muỗi trưởng thành đang bay trong không khí.',
      'Giai đoạn Trứng và Ấu trùng (bọ gậy/lăng quăng) cùng Nhộng (cung quăng) sống tập trung bắt buộc ở trong môi trường nước đọng.',
      'Chỉ tác động vào muỗi đực trưởng thành.',
      'Không liên quan đến vòng đời của muỗi.',
    ],
    c: 1,
    e: 'Trong vòng đời của muỗi (Trứng → Bọ gậy → Cung quăng → Muỗi trưởng thành), 3 giai đoạn đầu bắt buộc phải sống trong nước đọng và rất dễ tiêu diệt tập trung trước khi chúng hóa thành muỗi biết bay đi đốt người.',
  },
  {
    q: 'Ở miền Bắc nước ta, một số loài cây ăn quả như cây vải, cây nhãn cần có một đợt thời tiết mùa đông lạnh nhất định thì đến mùa xuân mới phân hóa mầm hoa và ra hoa sai quả; nếu mùa đông năm đó quá ấm áp thì cây vải lại chỉ ra lộc lá mà rất ít hoa. Ví dụ này chứng minh vai trò của nhân tố ngoại cảnh nào đối với sự phát triển (ra hoa) của thực vật?',
    o: [
      'Nhân tố tiếng ồn',
      'Nhân tố nhiệt độ (hiện tượng xuân hóa — sự phân hóa mầm hoa phụ thuộc vào giai đoạn nhiệt độ thấp mùa đông)',
      'Nhân tố trọng lực',
      'Nhân tố gió bão',
    ],
    c: 1,
    e: 'Nhiều loài thực vật có hoa cần trải qua một giai đoạn nhiệt độ thấp thích hợp (xuân hóa) để chuyển từ giai đoạn sinh trưởng sinh dưỡng (ra lá) sang giai đoạn phát triển sinh sản (phân hóa mầm hoa).',
  },

  // MÀN 85 (Thông hiểu 41-50): Vận dụng kiến thức cảm ứng và sinh trưởng vào nông nghiệp & con người
  {
    q: 'Tại các vùng chuyên canh hoa cúc (ở Đà Lạt, Hà Nội) hoặc vùng trồng cây thanh long (ở Bình Thuận, Long An), vào ban đêm người nông dân thường thắp hàng nghìn bóng đèn điện chiếu sáng cho vườn cây. Mục đích sinh học của việc thắp đèn ban đêm đối với cây thanh long và cây hoa cúc là gì?',
    o: [
      'Chỉ để chống trộm vào ban đêm.',
      'Dùng ánh sáng nhân tạo điều khiển độ dài thời gian chiếu sáng trong ngày (quang chu kì): với cây thanh long (cây ngày dài) thắp đèn đêm mùa đông giúp kích thích cây ra hoa trái vụ; còn với cây hoa cúc (cây ngày ngắn) thắp đèn đêm giúp KÌM HÃM sự ra hoa sớm để cây cúc tiếp tục vươn cao thân rồi mới tắt đèn cho nở hoa đúng dịp Tết!',
      'Để sưởi ấm cho đất khô hết nước.',
      'Để đuổi hết giun đất ra khỏi vườn.',
    ],
    c: 1,
    e: 'Sự ra hoa của nhiều loài thực vật phụ thuộc vào tương quan độ dài ngày và đêm (quang chu kì). Thắp đèn ban đêm giúp con người chủ động thúc đẩy cây ngày dài (thanh long) ra hoa trái vụ hoặc làm chậm sự ra hoa của cây ngày ngắn (hoa cúc) để đạt chiều cao cành đẹp đúng dịp lễ Tết.',
  },
  {
    q: 'Khi gieo trồng cây bầu, cây bí hoặc cây dưa leo, người nông dân luôn phải làm giàn tre hoặc căng lưới cho cây leo lên ngay khi cây bắt đầu xuất hiện các tua cuốn. Việc làm giàn dựa trên hiện tượng cảm ứng nào và mang lại lợi ích gì cho cây?',
    o: [
      'Dựa trên tính hướng nước của lá cây.',
      'Dựa trên tính hướng tiếp xúc của tua cuốn và tính hướng sáng của thân lá: giúp thân cây mềm yếu vươn cao cố định chắc chắn trên giàn, nhờ đó toàn bộ tán lá đón được nhiều ánh sáng Mặt Trời để quang hợp, thoáng khí và quả không bị nằm sát đất ẩm thối.',
      'Để rễ cây mọc lên trên giàn.',
      'Để cây không cần tưới nước nữa.',
    ],
    c: 1,
    e: 'Làm giàn là ứng dụng thực tiễn kết hợp tính hướng tiếp xúc (tua cuốn bám giàn) và tính hướng sáng (tán lá trải đều trên giàn đón nắng quang hợp và hạn chế sâu bệnh từ mặt đất ẩm).',
  },
  {
    q: 'Vì sao khi trồng các loại cây lấy củ hoặc rễ (như khoai lang, cà rốt, củ cải), người nông dân thường vun đất thành luống cao và tơi xốp, đồng thời tưới nước và bón phân theo rãnh luống ở độ sâu hợp lí thay vì chỉ rải phân và vẩy chút nước trên mặt đất?',
    o: [
      'Để phân bón không bị bay hơi lên trời.',
      'Ứng dụng tính hướng nước dương và hướng hóa dương của rễ cây: khi nước và phân bón nằm ở tầng đất sâu và tơi xốp của luống, bộ rễ sẽ đâm sâu và lan rộng khỏe mạnh xuống đất để hút dinh dưỡng, giúp cây bám chắc chống đổ ngã và củ phát triển to.',
      'Vì rễ cây có tính hướng sáng dương.',
      'Để lá cây chui xuống dưới đất.',
    ],
    c: 1,
    e: 'Nếu chỉ tưới nước và rải phân nông trên mặt đất, rễ cây (do tính hướng nước và hướng hóa) sẽ chỉ ăn nông sát mặt đất làm cây dễ bị khô hạn và dễ đổ ngã khi có gió bão.',
  },
  {
    q: 'Ở tuổi dậy thì (khoảng 11 – 16 tuổi ở học sinh THCS), cơ thể các em có sự tăng vọt về chiều cao và cân nặng, đồng thời có những biến đổi mạnh mẽ về thể chất và tâm sinh lí. Để đạt được chiều cao tối ưu và phát triển khỏe mạnh trong giai đoạn vàng này, các em cần thực hiện chế độ sinh hoạt nào?',
    o: [
      'Thức khuya chơi game đến 1 – 2 giờ sáng và chỉ uống nước ngọt.',
      'Ăn uống đủ chất dinh dưỡng (đặc biệt là chất đạm, Calcium, Vitamin D), tích cực tập luyện thể dục thể thao ngoài trời (bơi lội, bóng rổ, cầu lông...) và đi ngủ sớm trước 22 giờ (vì hormone sinh trưởng GH của tuyến yên tiết ra nhiều nhất khi ngủ sâu vào ban đêm từ 22 giờ đến 2 giờ sáng).',
      'Nhịn ăn hoàn toàn để giữ dáng.',
      'Ngồi yên một chỗ suốt cả ngày.',
    ],
    c: 1,
    e: 'Hormone sinh trưởng (GH) kích thích sụn tăng trưởng ở đầu xương dài ra được tiết ra mạnh nhất trong giấc ngủ sâu ban đêm (22h – 2h sáng) kết hợp với dinh dưỡng giàu đạm, Canxi, Vitamin D và vận động thể thao.',
  },
  {
    q: 'Trong chăn nuôi tằm lấy tơ dệt lụa, con tằm là ấu trùng (sâu non) của loài Bướm tằm (phát triển qua biến thái hoàn toàn). Người nuôi tằm thu hoạch kén tơ ở giai đoạn nào của vòng đời con tằm, và tại sao phải đem ươm tơ (nhúng kén vào nước nóng) trước khi nhộng bên trong vũ hóa thành bướm tằm?',
    o: [
      'Thu hoạch ngay khi trứng mới nở.',
      'Thu hoạch ở giai đoạn Nhộng (sau khi tằm chín nhả hết sợi tơ quấn thành chiếc kén bao bọc quanh mình để hóa nhộng); phải ươm tơ ở giai đoạn nhộng vì nếu để nhộng hóa thành bướm tằm, con bướm sẽ tiết dịch làm thủng một đầu kén để chui ra ngoài, làm đứt vụn sợi tơ dài liên tục của chiếc kén!',
      'Thu hoạch sau khi bướm đã bay đi mất.',
      'Vì con bướm mới là giai đoạn nhả tơ.',
    ],
    c: 1,
    e: 'Mỗi chiếc kén tằm được dệt từ một sợi tơ dài liên tục (tới gần 1000 m) do tằm chín nhả ra trước khi hóa nhộng. Nếu để bướm tằm cắn thủng kén chui ra, sợi tơ sẽ bị đứt thành nhiều đoạn ngắn không thể kéo sợi dệt lụa tốt được.',
  },
  {
    q: 'Khi quan sát hai mặt cắt ngang của hai thân cây gỗ cùng loài, cùng độ tuổi (cùng có 15 vòng gỗ hằng năm): Cây A được trồng ở vùng thung lũng đất màu mỡ, đủ nước và ấm áp nên các vòng gỗ rất dày và đường kính thân đạt 35 cm; Cây B mọc trên sườn núi đá khô cằn và lạnh giá nên các vòng gỗ rất mỏng sát nhau và đường kính thân chỉ đạt 14 cm. Sự khác biệt này chứng minh điều gì?',
    o: [
      'Số vòng gỗ không cho biết tuổi của cây.',
      'Cùng một kiểu gene di truyền (cùng loài, cùng tuổi), nhưng các nhân tố môi trường bên ngoài (nước, dinh dưỡng khoáng, nhiệt độ) ảnh hưởng rất lớn đến tốc độ hoạt động của mô phân sinh bên và mức độ sinh trưởng của cây.',
      'Cây B không có mô phân sinh bên.',
      'Cây A là cây Một lá mầm, còn Cây B là cây Hai lá mầm.',
    ],
    c: 1,
    e: 'Vào những năm hoặc ở những nơi điều kiện nước, khoáng và nhiệt độ thuận lợi, tầng sinh mạch (mô phân sinh bên) phân chia mạnh tạo ra vòng gỗ dày; nơi khô hạn thiếu dinh dưỡng thì vòng gỗ rất hẹp.',
  },
  {
    q: 'Nhiều loài chim (như chim én, sếu đầu đỏ, ngỗng trời) cứ đến mùa thu – đông lại bay hàng nghìn kilômét từ vùng ôn đới lạnh giá về phương Nam ấm áp, rồi đến mùa xuân lại bay trở về nơi cũ để làm tổ đẻ trứng. Tập tính di cư này có ý nghĩa sinh học gì đối với sự tồn tại của loài?',
    o: [
      'Chỉ để rèn luyện cơ cánh cho khỏe.',
      'Giúp chim tránh được điều kiện nhiệt độ quá lạnh giá của mùa đông và tìm kiếm nguồn thức ăn dồi dào ở vùng ấm áp, sau đó quay về nơi có điều kiện thuận lợi để sinh sản duy trì nòi giống.',
      'Vì chim bị mất khả năng cảm nhận từ trường vào mùa thu.',
      'Do con người huấn luyện chim bay.',
    ],
    c: 1,
    e: 'Tập tính di cư là tập tính bẩm sinh phức tạp giúp động vật tìm kiếm môi trường có nhiệt độ và nguồn thức ăn thích hợp theo mùa cũng như bãi đẻ an toàn.',
  },
  {
    q: 'Trong nông nghiệp hiện đại, người ta sử dụng bẫy Pheromone (chất dẫn dụ giới tính tổng hợp có mùi giống hệt chất do con cái tiết ra trong mùa sinh sản) đặt trong các lồng bẫy ngoài vườn cây ăn quả. Khi đó hàng loạt con đực (như ruồi đục quả đực, bướm sâu hại đực) sẽ bay vào bẫy và bị bắt giữ. Biện pháp này đã lợi dụng loại tập tính nào của côn trùng?',
    o: [
      'Tập tính ngủ đông của côn trùng.',
      'Tập tính sinh sản (tìm kiếm bạn tình thông qua kích thích hóa học mùi pheromone bẩm sinh) để thu gom diệt con đực, làm con cái không được thụ tinh nên không thể đẻ trứng nở ra sâu hại.',
      'Tập tính học được của ruồi đục quả.',
      'Tính hướng trọng lực của côn trùng.',
    ],
    c: 1,
    e: 'Bẫy pheromone ứng dụng tính cảm ứng hóa học và tập tính tìm bạn tình bẩm sinh của côn trùng để kiểm soát dịch hại an toàn, không để lại dư lượng hóa chất độc hại trên nông sản.',
  },
  {
    q: 'Đối với loài cá rô phi nuôi ở Việt Nam, các nhà ngư học xác định được: dưới 5,6°C cá chết rét; từ 5,6°C đến 42°C cá sống được, trong đó từ 20°C đến 35°C cá sinh trưởng và phát triển nhanh nhất (đạt tốc độ tối đa ở khoảng 30°C); trên 42°C cá chết nóng. Khoảng nhiệt độ từ 20°C đến 35°C được gọi là gì đối với sự sinh trưởng của cá rô phi?',
    o: [
      'Giới hạn chịu đựng tối đa.',
      'Khoảng nhiệt độ thuận lợi (cực thuận) cho sự sinh trưởng và phát triển của cá rô phi.',
      'Điểm gây chết của cá.',
      'Nhiệt độ ngủ đông của cá.',
    ],
    c: 1,
    e: 'Khoảng nhiệt độ 20°C – 35°C là khoảng cực thuận giúp các quá trình trao đổi chất, enzyme tiêu hóa và sinh trưởng của cá rô phi đạt hiệu quả cao nhất.',
  },
  {
    q: 'Nếu một người nông dân dùng hormone sinh trưởng thực vật (như Gibberellin giúp kéo dài thân hoặc chất kích thích tăng trưởng) phun cho rau ăn lá với nồng độ vượt quá mức quy định và thu hoạch bán ngay ngày hôm sau khi chất kích thích chưa kịp phân hủy hết, thì sẽ gây ra hậu quả gì?',
    o: [
      'Rau sẽ giàu vitamin và tốt hơn cho sức khỏe.',
      'Gây mất an toàn vệ sinh thực phẩm: dư lượng chất điều hòa sinh trưởng hóa học tồn lưu trong rau có thể gây ảnh hưởng xấu đến sức khỏe người tiêu dùng, đồng thời làm rau bị nhạt, xốp và nhanh thối hỏng.',
      'Rau sẽ biến thành cây thân gỗ.',
      'Không có bất kì ảnh hưởng nào.',
    ],
    c: 1,
    e: 'Khi sử dụng các chất điều hòa sinh trưởng trong nông nghiệp, bắt buộc phải tuân thủ đúng liều lượng, đúng giai đoạn và đảm bảo thời gian cách li an toàn trước khi thu hoạch.',
  },

  // MÀN 86 (Thông hiểu 51-60): Thí nghiệm chứng minh cảm ứng và sinh trưởng ở thực vật
  {
    q: 'Để chứng minh ngọn cây có tính hướng sáng dương, một nhóm học sinh chuẩn bị hai hộp bìa carton tối màu: Hộp 1 được khoét một lỗ tròn nhỏ ở thành bên phải để ánh sáng lọt vào từ một phía; Hộp 2 đậy kín hoàn toàn không có ánh sáng. Đặt vào mỗi hộp một chậu cây đậu non đang mọc thẳng đứng và tưới đủ ẩm. Sau 5 ngày mở hộp ra quan sát, hiện tượng ở hai chậu cây là:',
    o: [
      'Cả hai chậu cây đều mọc thẳng đứng và xanh tốt như nhau.',
      'Cây ở Hộp 1 có ngọn uốn cong hẳn về phía lỗ khoét bên phải nơi có ánh sáng chiếu vào; còn cây ở Hộp 2 mọc vươn thẳng lên trên nhưng thân mảnh khảnh và lá có màu vàng nhạt (do thiếu ánh sáng không tổng hợp được diệp lục).',
      'Cây ở Hộp 1 mọc cong sang bên trái (tránh lỗ sáng).',
      'Cây ở Hộp 2 uốn cong sang bên phải.',
    ],
    c: 1,
    e: 'Ở Hộp 1, ánh sáng chiếu từ một phía kích thích hormone sinh trưởng (auxin) phân bố nhiều hơn ở phía tối làm các tế bào phía tối dãn dài nhanh hơn phía sáng, khiến ngọn cây uốn cong về phía lỗ sáng.',
  },
  {
    q: 'Trong thí nghiệm Hộp 1 có lỗ chiếu sáng từ một phía ở câu trên, nếu học sinh đặt chậu cây đậu non lên một chiếc bàn xoay chậm đều liên tục (sao cho mọi phía của ngọn cây đều nhận được lượng ánh sáng qua lỗ tròn đồng đều như nhau trong suốt 5 ngày), thì ngọn cây đậu sẽ mọc theo hướng nào?',
    o: [
      'Ngọn cây xoắn lại như lò xo.',
      'Ngọn cây vẫn mọc THẲNG ĐỨNG lên trên mà không bị uốn cong sang bên phải (vì bàn xoay đều làm các phía của ngọn cây nhận được lượng ánh sáng bằng nhau nên tế bào các phía sinh trưởng đều nhau).',
      'Ngọn cây mọc cắm xuống đất.',
      'Cây ngừng sinh trưởng hoàn toàn.',
    ],
    c: 1,
    e: 'Khi chậu cây quay đều, ánh sáng phân bố đồng đều quanh mọi phía của ngọn cây (không còn sự chênh lệch ánh sáng giữa hai phía của thân) nên ngọn cây mọc thẳng đứng.',
  },
  {
    q: 'Một học sinh muốn kiểm tra xem ở rễ mầm của hạt đậu đang nảy mầm, vùng nào chính là nơi phân chia tế bào mạnh nhất làm rễ dài ra. Học sinh dùng bút mực không phai kẻ các vạch ngang cách đều nhau từng đoạn 1 mm tính từ chóp rễ trở lên gốc rễ trên một chiếc rễ mầm thẳng dài 10 mm. Sau 2 ngày đặt trong hộp ẩm, học sinh lấy rễ ra đo lại khoảng cách giữa các vạch mực và thấy:',
    o: [
      'Tất cả các khoảng giữa các vạch mực từ gốc rễ đến chóp rễ đều dãn rộng ra bằng nhau.',
      'Chỉ có các khoảng vạch nằm ngay sát phía trên chóp rễ (cách đầu mút rễ khoảng 1 – 4 mm, nơi có mô phân sinh đỉnh rễ và miền sinh trưởng dãn dài) là dãn rộng xa nhau ra rõ rệt nhất; còn các vạch ở phần gốc rễ phía trên hầu như giữ nguyên khoảng cách 1 mm!',
      'Chỉ có các vạch ở sát gốc rễ dãn rộng ra.',
      'Các vạch mực thu ngắn lại gần nhau hơn.',
    ],
    c: 1,
    e: 'Thí nghiệm đánh dấu vạch mực trên rễ mầm chứng minh sự sinh trưởng chiều dài của rễ chỉ diễn ra ở vùng đỉnh rễ (ngay sau chóp rễ là miền phân sinh đỉnh rễ và miền sinh trưởng dãn dài), không phải ở phần rễ già phía trên.',
  },
  {
    q: 'Nếu một bạn vô tình làm đứt mất phần đầu mút (1 – 2 mm đầu tiên chứa chóp rễ và mô phân sinh đỉnh rễ) của một chiếc rễ chính đang mọc thẳng, thì chiếc rễ chính đó sẽ thay đổi sự sinh trưởng như thế nào?',
    o: [
      'Chiếc rễ chính đó vẫn tiếp tục dài ra nhanh gấp đôi.',
      'Chiếc rễ chính đó không thể tiếp tục dài thêm được nữa (vì đã mất mô phân sinh đỉnh rễ), nhưng từ phần rễ phía trên sẽ kích thích đâm ra nhiều rễ bên (rễ phụ) tỏa ra xung quanh.',
      'Toàn bộ cây chết ngay lập tức.',
      'Rễ chính biến thành cành lá.',
    ],
    c: 1,
    e: 'Khi mất mô phân sinh đỉnh rễ, rễ chính ngừng dài ra nhưng lại giải phóng ưu thế đỉnh của rễ, kích thích hình thành nhiều rễ bên (ứng dụng khi đánh cây con đi cấy giúp bộ rễ chùm/rễ bên phát triển dày đặc).',
  },
  {
    q: 'Một chú khỉ con sống trong rừng tự nhiên: (1) Ngay khi mới sinh ra đã biết bám chặt vào lông bụng mẹ và bú sữa mẹ; (2) Sau vài tháng theo mẹ, khỉ con quan sát mẹ rồi học được cách dùng một hòn đá cứng đập vỡ vỏ quả hạt dẻ rừng để lấy nhân ăn, và biết tránh xa một loài quả rừng có màu đỏ sặc sỡ nhưng có vị đắng gây đau bụng. Trong các hành vi trên của khỉ con, đâu là tập tính bẩm sinh và đâu là tập tính học được?',
    o: [
      'Tất cả (1) và (2) đều là tập tính bẩm sinh.',
      'Hành vi (1) (bám lông mẹ và bú sữa) là tập tính bẩm sinh; còn hành vi (2) (dùng đá đập hạt và tránh quả độc qua trải nghiệm) là tập tính học được.',
      'Tất cả (1) và (2) đều là tập tính học được.',
      'Hành vi (1) là tập tính học được, hành vi (2) là tập tính bẩm sinh.',
    ],
    c: 1,
    e: 'Bám bụng mẹ và bú sữa là bản năng sinh ra đã có (tập tính bẩm sinh); còn sử dụng công cụ (hòn đá) và nhận biết thức ăn an toàn qua bắt chước, thử và sai là tập tính học được.',
  },
  {
    q: 'Trong các loài động vật sau: (1) Cá chép, (2) Chim bồ câu, (3) Bướm tằm, (4) Châu chấu, (5) Ếch đồng, (6) Mèo nhà. Nếu phân loại chúng vào 3 nhóm kiểu phát triển: Nhóm I (Không qua biến thái), Nhóm II (Qua biến thái hoàn toàn), Nhóm III (Qua biến thái không hoàn toàn), thì cách sắp xếp nào sau đây là ĐÚNG?',
    o: [
      'Nhóm I: (1), (2), (6); Nhóm II: (3), (5); Nhóm III: (4)',
      'Nhóm I: (3), (4); Nhóm II: (1), (2), (6); Nhóm III: (5)',
      'Nhóm I: (1), (5); Nhóm II: (4); Nhóm III: (2), (3), (6)',
      'Nhóm I: (2), (6); Nhóm II: (4); Nhóm III: (1), (3), (5)',
    ],
    c: 0,
    e: 'Cá chép (1), Chim bồ câu (2), Mèo nhà (6) phát triển không qua biến thái (Nhóm I). Bướm tằm (3) và Ếch đồng (5) phát triển qua biến thái hoàn toàn (Nhóm II). Châu chấu (4) phát triển qua biến thái không hoàn toàn (Nhóm III).',
  },
  {
    q: 'Tại sao sâu bướm và châu chấu non trong quá trình sinh trưởng lớn lên lại bắt buộc phải trải qua nhiều lần "lột xác" (bỏ lớp vỏ cũ chật hẹp bên ngoài), trong khi con mèo hay con người lớn lên lại không cần phải lột xác?',
    o: [
      'Vì côn trùng thích thay đổi màu sắc.',
      'Vì cơ thể côn trùng (châu chấu, sâu, tôm, cua) được bao bọc bởi một lớp vỏ kitin cứng ở bên ngoài (bộ xương ngoài) không thể tự lớn theo kịp cơ thể, nên khi cơ thể bên trong lớn lên chúng phải lột bỏ vỏ cũ và hình thành vỏ mới rộng hơn; còn người và mèo có bộ xương ở bên trong và lớp da đàn hồi lớn lên đồng thời với cơ thể.',
      'Vì lớp vỏ cũ của côn trùng bị tan trong không khí.',
      'Vì mèo sống trên cạn còn châu chấu sống dưới nước.',
    ],
    c: 1,
    e: 'Lớp vỏ kitin cứng bên ngoài của chân khớp giới hạn sự tăng kích thước cơ thể, do đó sự sinh trưởng của chúng diễn ra theo từng bậc ngắt quãng gắn liền với các lần lột xác.',
  },
  {
    q: 'Một học sinh đóng một chiếc đinh sắt nhỏ vào thân một cây phượng vĩ ở độ cao đúng 1,20 m tính từ mặt đất (lúc đó cây phượng cao 3,0 m). Sau 4 năm, cây phượng đã vươn cao lên tới 6,0 m (cao gấp đôi) và thân cây to ra nhiều. Hỏi lúc này chiếc đinh sắt nằm ở độ cao bao nhiêu mét tính từ mặt đất?',
    o: [
      'Ở độ cao 2,40 m (tăng gấp đôi theo chiều cao cây).',
      'Vẫn nằm ở độ cao đúng 1,20 m tính từ mặt đất (và bị lớp vỏ gỗ mới bao trùm dần theo bề ngang)!',
      'Ở độ cao 4,20 m.',
      'Hạ thấp xuống độ cao 0,60 m.',
    ],
    c: 1,
    e: 'Đây là câu hỏi tư duy sinh học rất thú vị: Cây Hai lá mầm chỉ dài thêm về chiều cao ở phần NGỌN (nhờ mô phân sinh đỉnh ở đầu cành/ngọn), còn phần thân gỗ già ở độ cao 1,20 m chỉ to ra theo bề ngang (nhờ mô phân sinh bên) chứ không hề dãn dài lên trên! Do đó chiếc đinh vẫn ở độ cao 1,20 m so với mặt đất.',
  },
  {
    q: 'Vào mùa xuân ấm áp và có mưa phùn ẩm ướt, các hạt giống gieo xuống đất nảy mầm rất nhanh và đồng đều; ngược lại nếu gieo hạt vào đất khô hạn hoặc đất đang đóng băng lạnh giá thì hạt không thể nảy mầm được. Điều này cho thấy để hạt nảy mầm cần hai điều kiện ngoại cảnh tiên quyết nào (bên cạnh khí oxygen)?',
    o: [
      'Ánh sáng chói chang và gió mạnh.',
      'Đủ nước (độ ẩm để hạt trương nước kích hoạt enzyme) và nhiệt độ ấm áp thích hợp.',
      'Từ trường mạnh và âm thanh lớn.',
      'Nhiều phân bón hóa học đậm đặc phủ kín hạt.',
    ],
    c: 1,
    e: 'Ba điều kiện ngoại cảnh cốt lõi để một hạt giống tốt nảy mầm là: Đủ nước (độ ẩm), Đủ khí oxygen (để hô hấp) và Nhiệt độ thích hợp (thường không cần ánh sáng ở giai đoạn hạt mới nảy mầm trong đất).',
  },
  {
    q: 'Ở loài ếch đồng, hormone thyroxine do tuyến giáp tiết ra có vai trò kích thích nòng nọc biến thái thành ếch con. Trong một thí nghiệm kinh điển: nếu các nhà khoa học phẫu thuật cắt bỏ tuyến giáp của nòng nọc (làm thiếu hoàn toàn hormone thyroxine) nhưng vẫn cho nòng nọc ăn đầy đủ chất dinh dưỡng, kết quả điều gì đã xảy ra với con nòng nọc đó?',
    o: [
      'Nòng nọc biến thành ếch con ngay lập tức trong 1 giờ.',
      'Nòng nọc không thể biến thái thành ếch được (không rụng đuôi, không mọc hoàn chỉnh phổi để lên cạn) mà cứ tiếp tục sinh trưởng trở thành một "con nòng nọc khổng lồ" sống mãi dưới nước!',
      'Nòng nọc biến thành con cá chép.',
      'Nòng nọc quay ngược trở lại thành quả trứng.',
    ],
    c: 1,
    e: 'Thí nghiệm chứng minh sự phân biệt và mối liên hệ giữa Sinh trưởng và Phát triển cũng như vai trò của hormone: khi thiếu hormone thyroxine, quá trình sinh trưởng (lớn lên) vẫn diễn ra nhưng quá trình phát triển biến thái (phân hóa thành ếch) bị ngừng lại!',
  },

  // MÀN 87 (Vận dụng 61-70): Bài toán thực tiễn nông nghiệp, lâm nghiệp và chăn nuôi
  {
    q: 'Một nhà lâm học kiểm tra mặt cắt ngang gốc của một cây thông vừa bị đổ sau bão ở vùng núi ôn đới. Ông đếm được tất cả 25 vòng gỗ hằng năm (tính từ tâm ruột ra đến sát vỏ). Khi quan sát kĩ độ dày của các vòng gỗ, ông nhận thấy các vòng gỗ thứ 18, 19 và 20 (tính từ tâm ra) mỏng chỉ bằng 1/3 so với các vòng gỗ khác, và trên vòng gỗ thứ 15 có một vết sẹo đen ở một phía. Từ những dấu vết sinh học này, nhà lâm học có thể suy ra lịch sử sống của cây thông đó như thế nào?',
    o: [
      'Cây thông này 50 năm tuổi vì mỗi năm tạo ra 2 vòng gỗ.',
      'Cây thông này 25 năm tuổi; vào năm cây 15 tuổi đã từng có một vụ cháy rừng nhỏ làm sém một bên thân cây; và trong 3 năm liên tiếp khi cây từ 18 đến 20 tuổi (tức cách đây 5 – 7 năm), khu vực này đã xảy ra một đợt hạn hán kéo dài hoặc rét đậm khắc nghiệt làm cây sinh trưởng rất chậm!',
      'Cây thông này mới 15 năm tuổi.',
      'Độ dày vòng gỗ không liên quan đến thời tiết các năm trước.',
    ],
    c: 1,
    e: 'Mỗi vòng gỗ ứng với 1 năm tuổi (25 vòng = 25 tuổi). Ngành nghiên cứu niên đại qua vòng cây (Dendrochronology) dựa vào độ rộng hẹp của từng vòng gỗ để biết chính xác những năm nào mưa thuận gió hòa (vòng gỗ rộng) và những năm nào hạn hán/lạnh giá hoặc cháy rừng (vòng gỗ hẹp, có sẹo than).',
  },
  {
    q: 'Khi trồng cây cà chua trong vườn gia đình, khi cây đạt chiều cao khoảng 1,2 – 1,5 m và đã ra được 4 – 5 chùm hoa quả chính, người làm vườn có kinh nghiệm thường ngắt bỏ chồi ngọn và tỉa bỏ các chồi nách phụ không cần thiết. Biện pháp kĩ thuật này giúp ích gì cho năng suất và chất lượng quả cà chua?',
    o: [
      'Làm cho quả cà chua có màu xanh mãi không chín.',
      'Giúp cây ngừng tiêu tốn chất dinh dưỡng vào việc vươn dài cành lá vô ích, từ đó tập trung toàn bộ chất hữu cơ do lá quang hợp được vận chuyển về nuôi các chùm quả hiện có giúp quả to, chín đều và ngọt hơn.',
      'Làm cho rễ cây cà chua ngừng hút muối khoáng.',
      'Để cây cà chua biến thành cây lâu năm.',
    ],
    c: 1,
    e: 'Việc bấm ngọn và tỉa chồi vô hiệu ở giai đoạn cây đã đậu quả giúp điều tiết dòng vận chuyển chất dinh dưỡng của mạch rây tập trung nuôi quả đạt kích thước và phẩm chất tối đa.',
  },
  {
    q: 'Để tiêu diệt loài ruồi vàng đục quả (phát triển qua biến thái hoàn toàn: Trứng đẻ dưới vỏ quả → Ấu trùng/dòi ăn rỗng bên trong quả làm quả rụng → Ấu trùng chui ra khỏi quả rụng xuống đất hóa Nhộng → Vũ hóa thành Ruồi trưởng thành bay lên đẻ trứng lứa mới), người nông dân cần phối hợp đồng bộ những biện pháp sinh học nào để cắt đứt vòng đời của chúng?',
    o: [
      'Chỉ cần tưới thật nhiều nước lên lá cây.',
      'Phối hợp: (1) Treo bẫy pheromone hoặc bẫy dính màu vàng để bắt ruồi trưởng thành; (2) Bao trái non bằng túi chuyên dụng để ruồi cái không chích đẻ trứng vào quả được; và (3) Thu gom toàn bộ các quả bị thối rụng đem tiêu hủy (chôn sâu với vôi bột) để diệt ấu trùng trước khi chúng chui xuống đất hóa nhộng!',
      'Chỉ thu gom quả rụng rồi vứt sang bờ mương bên cạnh.',
      'Bón thật nhiều phân đạm khi quả đang chín.',
    ],
    c: 1,
    e: 'Hiểu rõ từng giai đoạn vòng đời của sâu hại giúp tấn công đồng thời vào các khâu yếu nhất: bao quả ngăn đẻ trứng, bẫy pheromone diệt trưởng thành và tiêu hủy quả rụng để cắt đứt nguồn ấu trùng hóa nhộng dưới đất.',
  },
  {
    q: 'Một bạn học sinh làm thí nghiệm gieo 3 lô hạt cải giống hệt nhau (mỗi lô 50 hạt) vào 3 đĩa Petri có lót bông: Đĩa 1 tưới đủ ẩm và để ở nhiệt độ phòng 25°C; Đĩa 2 để bông khô hoàn toàn ở nhiệt độ phòng 25°C; Đĩa 3 tưới đủ ẩm nhưng đặt vào ngăn đá tủ lạnh (-5°C). Sau 3 ngày, chỉ có các hạt ở Đĩa 1 nảy mầm (49/50 hạt), còn Đĩa 2 và Đĩa 3 không có hạt nào nảy mầm. Trong thí nghiệm này, Đĩa 1 đóng vai trò gì và việc so sánh Đĩa 1 với Đĩa 2, Đĩa 1 với Đĩa 3 chứng minh điều gì?',
    o: [
      'Đĩa 1 là lô thí nghiệm thừa không cần thiết.',
      'Đĩa 1 là lô đối chứng chuẩn: so sánh Đĩa 1 với Đĩa 2 chứng minh nước là điều kiện bắt buộc để hạt nảy mầm; so sánh Đĩa 1 với Đĩa 3 chứng minh nhiệt độ thích hợp là điều kiện bắt buộc để hạt nảy mầm.',
      'Chứng minh hạt cải chỉ nảy mầm khi có ánh sáng mạnh.',
      'Chứng minh hạt ở Đĩa 2 và Đĩa 3 đã bị mục nát trước khi gieo.',
    ],
    c: 1,
    e: 'Thiết kế lô đối chứng chuẩn (Đĩa 1) và chỉ thay đổi từng nhân tố duy nhất ở Đĩa 2 (thiếu nước) và Đĩa 3 (nhiệt độ quá thấp) là phương pháp thực nghiệm khoa học chuẩn mực để chứng minh vai trò của nước và nhiệt độ.',
  },
  {
    q: 'Tại sao khi sản xuất giá đỗ (từ hạt đậu xanh nảy mầm) tại nhà, người ta luôn phải ủ hạt đậu ở trong bóng tối (che kín ánh sáng) và tưới nước sạch đều đặn mỗi ngày, chứ không đem rổ giá đỗ ra phơi ngoài ánh nắng Mặt Trời?',
    o: [
      'Vì ánh nắng Mặt Trời làm hạt đậu xanh không thể nảy mầm được.',
      'Vì trong bóng tối, thân mầm của cây giá đỗ có xu hướng vươn dài nhanh, mập, giòn, màu trắng ngà và ngọt; nếu để ngoài ánh sáng, cây mầm sẽ nhanh chóng hình thành chất diệp lục làm lá mầm xanh lại, thân hóa xơ cứng và có vị chát không còn ngon như giá đỗ.',
      'Vì trong bóng tối hạt đậu thực hiện quang hợp mạnh hơn ngoài nắng.',
      'Để giá đỗ không cần hô hấp tế bào.',
    ],
    c: 1,
    e: 'Khi nảy mầm trong tối, cây mầm sử dụng chất dinh dưỡng dự trữ trong hai lá mầm để kéo dài trụ dưới lá mầm tạo nên cọng giá đỗ trắng, mập và mềm giòn; nếu gặp ánh sáng cây sẽ chuyển sang tổng hợp diệp lục và mô cơ giới cứng để quang hợp.',
  },
  {
    q: 'Khi sản xuất mạch nha (kẹo mạch nha truyền thống làm từ hạt lúa hoặc hạt đại mạch đang nảy mầm), tại sao người ta lại phải chờ cho hạt thóc/hạt đại mạch nảy mầm vừa nhú mầm non rồi mới đem chế biến mà không dùng luôn hạt thóc khô chưa nảy mầm?',
    o: [
      'Vì hạt thóc khô không có tinh bột.',
      'Vì khi hạt bắt đầu nảy mầm, phôi hạt tiết ra một lượng lớn enzyme amylase phân giải tinh bột dự trữ trong hạt (không ngọt) thành đường maltose (đường mạch nha có vị ngọt thanh tự nhiên) để nuôi mầm non!',
      'Vì hạt nảy mầm hút thêm đường từ không khí.',
      'Vì vỏ trấu biến thành đường khi gặp nước.',
    ],
    c: 1,
    e: 'Trong hạt khô, chất dự trữ ở dạng tinh bột không tan và không ngọt; khi hạt nảy mầm, hệ enzyme amylase hoạt hóa mạnh mẽ thủy phân tinh bột thành đường mạch nha (maltose) dễ hòa tan phục vụ sự sinh trưởng của cây mầm.',
  },
  {
    q: 'Một con chó nghiệp vụ của lực lượng cứu hộ được huấn luyện bài bản để tìm kiếm nạn nhân bị vùi lấp sau sạt lở đất thông qua khứu giác siêu nhạy và nhận phần thưởng từ huấn luyện viên mỗi khi hoàn thành nhiệm vụ. Khả năng đánh hơi tìm người theo hiệu lệnh của chó nghiệp vụ được xây dựng trên nền tảng nào?',
    o: [
      'Hoàn toàn là tập tính bẩm sinh tự nhiên không cần huấn luyện.',
      'Là sự kết hợp giữa năng lực giác quan và bản năng săn tìm bẩm sinh của loài chó với quá trình huấn luyện kiên trì của con người để hình thành chuỗi tập tính học được (phản xạ có điều kiện phức tạp).',
      'Do gắn chip điều khiển vào chân chó.',
      'Do tính hướng hóa của thực vật.',
    ],
    c: 1,
    e: 'Huấn luyện động vật luôn dựa trên những khả năng sinh học bẩm sinh ưu việt của loài (như khứu giác nhạy bén của chó) kết hợp với phương pháp củng cố phần thưởng để xây dựng tập tính học được chuyên biệt.',
  },
  {
    q: 'Khi trồng cây cảnh bonsai hoặc uốn cây thế nghệ thuật, ngoài việc dùng dây kẽm uốn cành, các nghệ nhân còn vận dụng tính cảm ứng nào của thực vật bằng cách xoay hướng chậu cây định kì hoặc bố trí nguồn chiếu sáng hợp lí để tán cây phát triển cân đối từ mọi phía?',
    o: [
      'Tính hướng nước của lá cây',
      'Tính hướng sáng dương của ngọn và cành non (nếu để cố định một hướng sáng thì cây sẽ bị lệch tán về một phía; xoay chậu định kì giúp tán cây phân bố đều quanh thân)',
      'Tính hướng trọng lực dương của ngọn cây',
      'Tính hướng hóa âm của hoa',
    ],
    c: 1,
    e: 'Đối với cây cảnh đặt ở hiên nhà hoặc gần cửa sổ, việc xoay chậu cây định kì giúp khắc phục hiện tượng ngọn cây chỉ nghiêng lệch về một phía có ánh sáng.',
  },
  {
    q: 'Một loài sâu hại lá lúa có tổng nhiệt hữu hiệu cho một vòng đời (từ trứng đến khi trưởng thành đẻ trứng lứa mới) không đổi và phụ thuộc chặt chẽ vào nhiệt độ môi trường: vào mùa xuân ấm áp (nhiệt độ trung bình 22°C) một vòng đời của nó kéo dài 35 ngày, nhưng vào mùa hè nóng ẩm (nhiệt độ trung bình 30°C - nằm trong ngưỡng cực thuận) một vòng đời của nó rút ngắn chỉ còn 21 ngày. Thông tin này giúp nhà nông dự báo điều gì?',
    o: [
      'Mùa hè sâu hại sẽ tự biến mất hoàn toàn.',
      'Vào mùa hè nóng ẩm (trong ngưỡng thuận lợi), tốc độ sinh trưởng và phát triển của sâu hại diễn ra nhanh hơn nhiều, số lứa sâu sinh ra trong một vụ lúa nhiều hơn nên nguy cơ bùng phát dịch sâu hại cao hơn, cần thăm đồng và phòng trừ sớm hơn.',
      'Nhiệt độ không ảnh hưởng đến thời gian phát triển của côn trùng.',
      'Mùa đông lạnh giá sâu phát triển nhanh nhất.',
    ],
    c: 1,
    e: 'Côn trùng là động vật biến nhiệt; khi nhiệt độ môi trường tăng trong giới hạn thuận lợi, tốc độ trao đổi chất và phát triển rút ngắn thời gian hoàn thành vòng đời, làm số thế hệ sâu hại tăng nhanh.',
  },
  {
    q: 'Cây tre Mạnh Tông có một kỉ lục sinh trưởng đáng kinh ngạc trong thế giới thực vật: trong giai đoạn măng tre vươn cao thành cây tre non vào mùa mưa, nó có thể cao thêm tới 90 cm chỉ trong 1 ngày đêm (24 giờ)! Tính tốc độ dài ra trung bình của cây măng tre này theo đơn vị milimét trên giờ (mm/h) và cho biết loại mô phân sinh nào đóng góp chính tạo nên tốc độ vươn cao thần tốc ở từng đốt tre đó?',
    o: [
      '3,75 mm/h — Nhờ mô phân sinh bên.',
      '37,5 mm/h (3,75 cm/h) — Nhờ sự hoạt động đồng loạt của các mô phân sinh lóng nằm ở tất cả các đốt dọc theo thân tre cùng với mô phân sinh đỉnh!',
      '90 mm/h — Nhờ mô bần.',
      '0,375 mm/h — Nhờ lông hút của rễ.',
    ],
    c: 1,
    e: 'Đổi 90 cm = 900 mm. Tốc độ vươn cao trung bình = $900\\text{ mm} / 24\\text{ h} = 37,5\\text{ mm/h}$! Sở dĩ tre cao nhanh kỷ lục như vậy là vì cây tre có hàng chục đốt, tại mỗi đốt đều có một "mô phân sinh lóng" cùng phân chia và dãn dài đồng thời một lúc!',
  },

  // MÀN 88 (Vận dụng 71-80): Phân tích dữ liệu sinh trưởng và giải quyết tình huống
  {
    q: 'Theo dõi sự tăng trưởng khối lượng của 100 gam hạt đậu xanh từ lúc bắt đầu ngâm nước cho đến khi nảy mầm thành cây giá đỗ trong bóng tối suốt 5 ngày: Khối lượng TƯƠI (cân cả nước trong cây mầm) tăng từ 100 g lên 550 g; nhưng nếu đem sấy khô hoàn toàn để cân khối lượng CHẤT KHÔ (chất hữu cơ thực chất) thì khối lượng chất khô lại GIẢM từ 88 g (trong 100 g hạt ban đầu) xuống còn 68 g ở ngày thứ 5. Vì sao khối lượng tươi tăng gấp hơn 5 lần mà khối lượng chất khô lại giảm đi 20 g?',
    o: [
      'Vì chiếc cân điện tử bị hỏng khi cân chất khô.',
      'Khối lượng tươi tăng mạnh là do hạt và cây mầm hút rất nhiều nước để trương tế bào; còn khối lượng chất khô (chất hữu cơ) giảm đi 20 g là do cây mầm mọc trong tối chưa quang hợp được mà phải liên tục phân giải chất hữu cơ dự trữ trong hạt qua quá trình hô hấp tế bào để lấy năng lượng sinh trưởng!',
      'Vì chất hữu cơ tự bay hơi theo nước khi để trong bóng tối.',
      'Vì rễ cây mầm thải chất hữu cơ ra ngoài không khí.',
    ],
    c: 1,
    e: 'Đây là bài toán thực nghiệm sinh lí thực vật rất sâu sắc: Khi nảy mầm trong tối (chưa có lá xanh quang hợp), cây mầm tăng kích thước và khối lượng tươi nhờ hút nước, nhưng tiêu hao chất hữu cơ dự trữ cho hô hấp tế bào nên khối lượng chất khô giảm xuống.',
  },
  {
    q: 'Tiếp nối bài toán hạt đậu nảy mầm ở câu trên: kể từ thời điểm nào trong vòng đời của cây đậu con thì tổng khối lượng CHẤT KHÔ của cây sẽ ngừng giảm và bắt đầu TĂNG LÊN liên tục?',
    o: [
      'Khi cây vẫn còn nằm sâu dưới lòng đất tối.',
      'Khi cây mầm vươn lên khỏi mặt đất, ra lá thật màu xanh lục và được chiếu sáng để thực hiện quá trình quang hợp với cường độ lớn hơn cường độ hô hấp tế bào!',
      'Khi cây đã già và rụng hết lá.',
      'Khi ngừng tưới nước cho cây.',
    ],
    c: 1,
    e: 'Ngay khi lá xanh xuất hiện và đón ánh sáng thực hiện quang hợp vượt trên điểm bù ánh sáng, lượng chất hữu cơ mới tổng hợp lớn hơn lượng phân giải do hô hấp, làm sinh khối khô của cây tăng lên.',
  },
  {
    q: 'Để nghiên cứu bộ phận nào của ngọn cây là nơi tiếp nhận kích thích ánh sáng dẫn đến tính hướng sáng, nhà bác học Charles Darwin đã làm thí nghiệm trên cây mầm cỏ với ánh sáng chiếu từ một phía: Lô 1 (để nguyên cây mầm) → ngọn uốn cong về phía sáng; Lô 2 (dùng một chiếc mũ nhỏ tối màu chắn sáng chụp kín đúng phần ĐỈNH NGỌN khoảng 2 mm đầu tiên, phần thân bên dưới vẫn được chiếu sáng) → cây mọc thẳng đứng không uốn cong; Lô 3 (dùng vòng chắn sáng che phần thân bên dưới nhưng để ĐỈNH NGỌN lộ ra đón ánh sáng) → cây vẫn uốn cong về phía sáng ở phần thân bên dưới! Thí nghiệm của Darwin đã chứng minh điều gì?',
    o: [
      'Phần gốc rễ là nơi tiếp nhận kích thích ánh sáng.',
      'Chính phần ĐỈNH NGỌN của cây mầm là bộ phận tiếp nhận kích thích ánh sáng từ một phía, sau đó truyền tín hiệu (hormone auxin) xuống phần thân ngay phía dưới làm phần thân đó sinh trưởng không đều và uốn cong về phía sáng!',
      'Ánh sáng không liên quan đến sự uốn cong của ngọn cây.',
      'Chiếc mũ tối màu làm cây chết.',
    ],
    c: 1,
    e: 'Thí nghiệm cổ điển của Charles Darwin chứng minh nơi tiếp nhận kích thích ánh sáng nằm ở đỉnh ngọn cây mầm, còn nơi thực hiện phản ứng uốn cong nằm ở vùng sinh trưởng dãn dài ngay phía dưới đỉnh ngọn.',
  },
  {
    q: 'Tại sao những chú rùa biển con ngay sau khi vừa tự phá vỏ trứng chui lên khỏi hố cát trên bãi biển hoang vắng vào ban đêm (không hề có rùa bố hay rùa mẹ ở bên cạnh dẫn đường) đã lập tức biết bò thẳng một mạch về phía mặt biển có ánh trăng phản chiếu lấp lánh để bơi ra khơi? Tuy nhiên, ở những bãi biển xây nhiều khách sạn và đèn đường sáng rực phía trong bờ, nhiều chú rùa con lại bò nhầm vào phía đường phố dẫn đến nguy hiểm. Hiện tượng này giải thích như thế nào?',
    o: [
      'Do rùa con muốn đi tham quan thành phố.',
      'Rùa con mới nở có tập tính bẩm sinh định hướng bò về phía đường chân trời sáng hơn (trong tự nhiên ban đêm mặt biển phản chiếu ánh trăng/sao luôn sáng hơn cồn cát tối trong bờ); ánh đèn nhân tạo quá sáng từ đường phố đã làm nhiễu kích thích định hướng bẩm sinh này của rùa con!',
      'Do tập tính học được từ rùa mẹ.',
      'Do từ trường của đèn đường hút rùa con.',
    ],
    c: 1,
    e: 'Đây là ví dụ thực tế về bảo tồn đa dạng sinh học: tập tính bẩm sinh hướng về ánh sáng mặt biển ban đêm của rùa biển con bị ô nhiễm ánh sáng nhân tạo ven biển làm sai lệch, vì vậy các khu bảo tồn rùa biển luôn yêu cầu tắt hoặc che chắn đèn ven biển vào mùa rùa nở.',
  },
  {
    q: 'Trong kĩ thuật nhân giống cây ăn quả bằng phương pháp ghép cành (hoặc ghép mắt): người ta lấy một cành/mắt ghép của giống cam ngon đặt áp khít vào vết cắt trên gốc ghép của một cây bưởi khỏe mạnh. Để cành ghép có thể sống liền da và nhận được nước, chất dinh dưỡng từ gốc ghép, yêu cầu kĩ thuật quan trọng nhất khi đặt cành ghép vào gốc ghép là gì?',
    o: [
      'Chỉ cần buộc hai lớp bần chết ở ngoài cùng chạm vào nhau.',
      'Phải đặt sao cho lớp mô phân sinh bên (tầng sinh mạch) và hệ mạch dẫn của cành ghép áp sát, trùng khít với tầng sinh mạch và hệ mạch dẫn của gốc ghép để các tế bào mô phân sinh phân chia tạo mô sẹo nối liền mạch gỗ và mạch rây giữa gốc và cành!',
      'Phải xoay ngược đầu ngọn của cành ghép cắm xuống dưới.',
      'Phải bôi một lớp mỡ cách nước ngăn giữa cành ghép và gốc ghép.',
    ],
    c: 1,
    e: 'Nhờ khả năng phân chia mạnh mẽ của mô phân sinh bên (tầng sinh mạch), khi đặt trùng khít tầng sinh mạch của cành ghép và gốc ghép, chúng sẽ phân chia tạo cầu nối mạch gỗ và mạch rây thông suốt.',
  },
  {
    q: 'Biểu đồ sinh trưởng chiều cao của con người từ lúc sơ sinh đến lúc trưởng thành cho thấy có hai giai đoạn tốc độ tăng trưởng chiều cao diễn ra nhanh vượt bậc (hai "đỉnh" tăng trưởng): Giai đoạn thứ nhất là trong 1 – 2 năm đầu đời (trẻ sơ sinh cao thêm khoảng 25 cm trong năm đầu tiên); Giai đoạn thứ hai là giai đoạn nào?',
    o: [
      'Giai đoạn từ 30 đến 40 tuổi.',
      'Giai đoạn tuổi dậy thì (khoảng 10 – 14 tuổi ở nữ và 12 – 16 tuổi ở nam, chiều cao có thể tăng từ 8 – 12 cm mỗi năm dưới tác động phối hợp của hormone sinh trưởng GH và hormone sinh dục).',
      'Giai đoạn sau 60 tuổi.',
      'Tốc độ tăng chiều cao của người luôn giữ không đổi từ 1 đến 25 tuổi.',
    ],
    c: 1,
    e: 'Giai đoạn dậy thì (lứa tuổi THCS) là đỉnh cao tăng trưởng chiều cao cuối cùng trước khi các đĩa sụn tăng trưởng ở đầu xương cốt hóa hoàn toàn khi trưởng thành.',
  },
  {
    q: 'Loài cá hồi có vòng đời rất đặc biệt: Trứng cá hồi nở ra ở các con suối nước ngọt thượng nguồn; cá hồi non lớn lên rồi bơi xuôi dòng ra biển lớn sống nhiều năm để sinh trưởng thành cá hồi trưởng thành; đến mùa sinh sản, đàn cá hồi trưởng thành lại vượt hàng trăm kilômét ngược dòng thác dữ để quay trở về đúng con suối thượng nguồn nơi chúng từng chào đời để đẻ trứng. Hành trình di cư tìm về suối nguồn của cá hồi sử dụng sự kết hợp của những cơ chế cảm ứng nào?',
    o: [
      'Chỉ bơi ngẫu nhiên theo dòng nước chảy xuôi.',
      'Khi ở ngoài đại dương xa xôi, cá hồi định hướng nhờ cảm nhận từ trường Trái Đất; khi về đến gần cửa sông quê hương, chúng sử dụng khứu giác cực nhạy (hướng hóa) để nhận ra chính xác "mùi" đặc trưng của dòng nước suối nơi chúng đã ghi nhớ từ lúc còn là cá non!',
      'Cá hồi chỉ nhìn biển báo trên bờ sông.',
      'Cá hồi bay trên không trung về nguồn.',
    ],
    c: 1,
    e: 'Các nghiên cứu sinh học chứng minh cá hồi kết hợp la bàn từ sinh học khi vượt đại dương và dấu ấn khứu giác (imprinting - ghi nhớ hóa học mùi nước suối từ giai đoạn cá bột) để tìm về đúng nơi sinh ra.',
  },
  {
    q: 'Một người nông dân trồng hai ruộng ngô cạnh nhau cùng một giống ngô và cùng ngày gieo hạt: Ruộng A được bón phân cân đối theo từng giai đoạn (giai đoạn cây con bón thúc đạm và lân giúp phát triển rễ, thân, lá; giai đoạn trổ cờ kết hạt bón bổ sung kali giúp vận chuyển chất hữu cơ về hạt); Ruộng B chỉ bón duy nhất một lượng phân đạm cực lớn vào lúc cây sắp trổ cờ. Kết quả thu hoạch Ruộng A cho bắp to, hạt chắc mẩy; còn Ruộng B cây ngô chỉ tốt lốp lá xanh đen, thân mềm yếu bị đổ rạp khi gió và bắp rất ít hạt. Bài học thực tiễn rút ra từ đây là gì?',
    o: [
      'Không bao giờ được bón phân đạm cho cây ngô.',
      'Nhu cầu chất dinh dưỡng khoáng của cây thay đổi theo từng giai đoạn sinh trưởng và phát triển trong vòng đời; phải bón phân đúng loại, đúng liều lượng và đúng thời điểm sinh lí của cây thì mới đạt năng suất cao.',
      'Chỉ cần bón phân vào ngày cuối cùng trước khi thu hoạch.',
      'Phân bón không ảnh hưởng đến sự phát triển của hạt.',
    ],
    c: 1,
    e: 'Mỗi giai đoạn sinh trưởng và phát triển trong vòng đời thực vật cần tỉ lệ các nguyên tố khoáng (N, P, K) khác nhau: giai đoạn sinh trưởng sinh dưỡng cần nhiều N, P; giai đoạn ra hoa tạo quả/hạt cần nhiều K và P. Thừa N lúc ra hoa làm cây lốp lá, chậm ra hoa và dễ đổ ngã.',
  },
  {
    q: 'Khi quan sát tập tính của loài chim tu hú (hoặc chim cu gáy Cuckoo châu Âu): chim tu hú mẹ không tự làm tổ ấp trứng mà thường lén đẻ trứng của mình vào tổ của các loài chim nhỏ khác (như chim chích, chim sẻ). Khi chim tu hú non nở ra trước (dù mắt còn chưa mở), hễ lưng của nó chạm phải các quả trứng khác trong tổ của chim chủ là nó liền dùng lưng đẩy hất hết các quả trứng đó rơi ra khỏi tổ để độc chiếm toàn bộ thức ăn do chim bố mẹ nuôi mớm cho! Hành vi đẩy trứng của chim tu hú non mới nở thuộc loại tập tính gì?',
    o: [
      'Tập tính học được do nhìn chim tu hú mẹ làm mẫu.',
      'Tập tính bẩm sinh (phản xạ không điều kiện được lập trình sẵn trong hệ gene ngay từ khi mới nở, kích hoạt khi da lưng chim non cảm nhận sự tiếp xúc với vật tròn trong tổ).',
      'Tập tính vị tha bảo vệ đàn.',
      'Sự quen nhờn với kích thích.',
    ],
    c: 1,
    e: 'Chim tu hú non nở ra trong tổ chim khác, chưa từng gặp chim tu hú bố mẹ và mắt còn nhắm kín nhưng đã thực hiện chính xác chuỗi động tác đẩy trứng ra khỏi tổ khi lưng chạm vào trứng — đó là một tập tính bẩm sinh điển hình.',
  },
  {
    q: 'Ở các vùng trồng thanh long, sau một thời gian nhiều năm liên tục thắp đèn ban đêm để ép cây thanh long ra hoa kết quả trái vụ quanh năm mà không cho cây có thời gian nghỉ và không bón bù đủ phân hữu cơ, người nông dân nhận thấy cây bị suy kiệt nhanh, cành gầy guộc và năng suất giảm dần. Nguyên nhân sinh học của hiện tượng này là:',
    o: [
      'Do ánh sáng đèn điện làm lá thanh long ngừng quang hợp vào ban ngày.',
      'Vì sự ra hoa và tạo quả tiêu tốn một lượng chất hữu cơ và khoáng chất cực lớn của cây; nếu ép cây phát triển sinh sản liên tục mà không có giai đoạn phục hồi sinh trưởng sinh dưỡng và bổ sung dinh dưỡng đầy đủ thì cây sẽ bị cạn kiệt nguồn dự trữ.',
      'Do đèn điện tạo ra từ trường làm hỏng rễ cây.',
      'Do cây thanh long đã quen nhờn với ánh sáng Mặt Trời.',
    ],
    c: 1,
    e: 'Sinh trưởng sinh dưỡng (tích lũy dinh dưỡng ở rễ, thân, cành) là nền tảng cung cấp vật chất và năng lượng cho phát triển sinh sản (ra hoa, tạo quả). Khai thác bền vững đòi hỏi phải cân đối giữa hai quá trình này.',
  },

  // MÀN 89 (Vận dụng 81-90): Vận dụng kết hợp điều khiển sinh trưởng & cảm ứng
  {
    q: 'Một tàu vũ trụ thực hiện thí nghiệm trồng hạt đậu nảy mầm trong buồng trạm vũ trụ ở trạng thái "vi trọng lực" (không trọng lượng). Nếu trong buồng trồng cây đó hoàn toàn TỐI và độ ẩm cùng chất dinh dưỡng được phun sương đồng đều từ mọi phía xung quanh hạt đậu đang nảy mầm, thì rễ mầm và thân mầm sẽ mọc theo hướng nào?',
    o: [
      'Rễ vẫn mọc thẳng xuống sàn tàu và thân mọc thẳng lên trần tàu.',
      'Vì không có trọng lực (không có hướng trọng lực) và cũng không có sự chênh lệch ánh sáng hay độ ẩm từ một phía, nên rễ mầm và thân mầm sẽ mọc theo hướng ngẫu nhiên tùy theo tư thế đặt phôi hạt ban đầu!',
      'Hạt đậu không thể nảy mầm được khi thiếu trọng lực.',
      'Rễ và thân xoắn chặt vào nhau thành hình cầu.',
    ],
    c: 1,
    e: 'Các thí nghiệm thực tế trên Trạm Vũ trụ Quốc tế (ISS) chứng minh: trong môi trường không trọng lực và không có gradient ánh sáng/độ ẩm định hướng, rễ và thân cây mầm mọc theo hướng ngẫu nhiên. Để định hướng cho cây trên vũ trụ, các nhà khoa học phải bật đèn LED chiếu sáng từ phía trên và đặt nguồn ẩm/dinh dưỡng ở phía dưới gốc!',
  },
  {
    q: 'Tiếp nối thí nghiệm trồng cây trên trạm vũ trụ ở trạng thái không trọng lực ở câu trên: khi các nhà khoa học bật dàn đèn LED chiếu sáng ở phía trên buồng trồng cây và đặt giá thể giữ nước ẩm chứa muối khoáng ở phía dưới, thì cây đậu trên trạm vũ trụ đã mọc rất đúng hướng (thân vươn lên phía đèn, rễ đâm vào giá thể ẩm phía dưới). Khi đó những hình thức cảm ứng nào đã thay thế hoàn toàn cho tính hướng trọng lực để định hướng sự phát triển của cây?',
    o: [
      'Tính hướng tiếp xúc và tính hướng âm thanh.',
      'Tính hướng sáng dương của thân ngọn (vươn về phía đèn LED) và tính hướng nước dương, hướng hóa dương của bộ rễ (đâm vào giá thể ẩm chứa dinh dưỡng)!',
      'Tính hướng từ trường của lá cây.',
      'Tập tính học được của hạt đậu.',
    ],
    c: 1,
    e: 'Nhờ tính hướng sáng dương của ngọn và tính hướng nước, hướng hóa dương của rễ, các nhà khoa học vũ trụ hoàn toàn có thể điều khiển cây trồng mọc đúng hướng ngay cả khi không có trọng lực.',
  },
  {
    q: 'Trong chăn nuôi gia cầm (gà đẻ trứng công nghiệp), các trang trại hiện đại thường áp dụng chế độ chiếu sáng nhân tạo kéo dài thời gian sáng trong ngày lên khoảng 14 – 16 giờ/ngày kết hợp với thức ăn giàu đạm và Calcium. Cơ chế sinh học nào giải thích việc kéo dài thời gian chiếu sáng lại làm gà đẻ trứng đều và nhiều hơn?',
    o: [
      'Vì gà cần ánh sáng để tự quang hợp tổng hợp vỏ trứng.',
      'Ánh sáng tác động qua cơ quan thị giác (mắt) truyền xung thần kinh về não và tuyến yên của gà, kích thích tiết các hormone điều hòa sinh trưởng và phát triển trứng ở buồng trứng, đồng thời giúp gà có thêm thời gian ăn uống tiêu hóa thức ăn.',
      'Vì ánh sáng làm nhiệt độ cơ thể gà tăng lên 60°C.',
      'Vì gà không thể ngủ trong bóng tối.',
    ],
    c: 1,
    e: 'Ở chim và gia cầm, nhân tố ánh sáng (độ dài ngày) kích thích hệ thần kinh – nội tiết (vùng dưới đồi – tuyến yên) tiết hormone kích thích sự phát triển của nang trứng và quá trình rụng trứng.',
  },
  {
    q: 'Khi một con thú săn mồi (như báo hoa mai) rình bắt một con linh dương trên đồng cỏ, cả hai con vật đều thực hiện hàng loạt hành vi: Báo rình mồi ẩn nấp dưới chiều gió, chọn thời điểm tăng tốc vồ mồi; Linh dương vểnh tai nghe tiếng động, ngửi mùi và chạy zig-zag để thoát thân. Sự đấu trí sinh tồn giữa vật săn mồi và con mồi cho thấy vai trò gì của hệ thần kinh và các tập tính ở động vật?',
    o: [
      'Tập tính chỉ có lợi cho thú săn mồi mà không có lợi cho con mồi.',
      'Cảm ứng nhanh nhạy qua hệ thần kinh cùng sự kết hợp linh hoạt giữa bản năng bẩm sinh và kinh nghiệm học được giúp cả hai loài thích nghi cao nhất với môi trường sống, vừa giúp thú săn mồi kiếm được thức ăn vừa giúp những cá thể con mồi nhanh nhẹn nhất sống sót.',
      'Các hành vi đó hoàn toàn không liên quan đến hệ thần kinh.',
      'Linh dương chạy theo tính hướng sáng.',
    ],
    c: 1,
    e: 'Cung phản xạ thần kinh nhanh nhạy và các tập tính săn mồi / trốn tránh kẻ thù được chọn lọc và hoàn thiện qua trải nghiệm cá thể đóng vai trò quyết định sự sống còn của động vật trong tự nhiên.',
  },
  {
    q: 'Tại sao khi trồng các loại cây ăn quả lâu năm hoặc cây lấy gỗ từ hạt, cây thường có bộ rễ cọc đâm rất sâu xuống lòng đất (chống chịu hạn và gió bão rất tốt); trong khi các cây nhân giống bằng cành chiết hoặc cành giâm thường chỉ có hệ rễ bất định (rễ chùm) ăn nông gần mặt đất?',
    o: [
      'Vì cành chiết không có mạch gỗ.',
      'Vì cây mọc từ hạt có rễ mầm chính phát triển từ phôi hạt với mô phân sinh đỉnh rễ chính có tính hướng trọng lực dương rất mạnh đâm thẳng xuống sâu; còn cành chiết/giâm không có rễ mầm phôi mà chỉ mọc ra các rễ phụ (rễ bất định) từ mô sẹo ở vết cắt vỏ nên tỏa ngang ở tầng đất mặt.',
      'Vì hạt giống luôn nặng hơn cành chiết.',
      'Vì cành chiết không có tính hướng nước.',
    ],
    c: 1,
    e: 'Rễ cọc phát triển từ rễ mầm của phôi hạt có khả năng đâm thẳng xuống tầng đất sâu theo hướng trọng lực dương; còn rễ từ cành giâm/chiết là rễ bất định mọc ngang từ mô vỏ.',
  },
  {
    q: 'Trong một thí nghiệm khảo sát ảnh hưởng của nhiệt độ lên thời gian phát triển từ trứng đến khi nở thành cá bột của một loài cá chép: ở 15°C trứng cần 8 ngày mới nở; ở 20°C trứng cần 5 ngày để nở; ở 25°C trứng chỉ cần 3 ngày để nở (tỉ lệ nở đạt cao nhất 95%); nhưng ở 34°C phần lớn phôi trứng bị dị dạng và chết trước khi nở. Từ dữ liệu này, trong trại sản xuất cá giống nhân tạo, các kĩ sư thủy sản nên duy trì nhiệt độ bể ấp trứng cá chép ở mức nào?',
    o: [
      'Ở 15°C để trứng nở thật chậm.',
      'Ở khoảng 25°C (ngưỡng nhiệt độ cực thuận giúp thời gian ấp trứng ngắn nhất là 3 ngày đồng thời tỉ lệ nở và chất lượng cá bột khỏe mạnh đạt cao nhất 95%).',
      'Ở 34°C để trứng chín nhanh.',
      'Ở 0°C để bảo quản trứng.',
    ],
    c: 1,
    e: 'Dữ liệu thực nghiệm cho thấy 25°C là nhiệt độ cực thuận cho sự phân chia và phân hóa tế bào phôi cá chép (vừa rút ngắn thời gian ấp xuống 3 ngày vừa đạt tỉ lệ sống 95%).',
  },
  {
    q: 'Cây gọng vó (Drosera) có những chiếc lông tuyến trên mặt lá tiết ra giọt dịch trong suốt dính như sương mai. Ngay khi một con muỗi đậu vào và vùng vẫy chạm vào một vài lông tuyến, chỉ trong vài chục giây hàng chục chiếc lông tuyến xung quanh cùng uốn cong gập vào giữa, giữ chặt con muỗi và tiết enzyme tiêu hóa nó. Phản ứng uốn cong các lông tuyến để bắt mồi của cây gọng vó là sự kết hợp của những hình thức cảm ứng nào?',
    o: [
      'Tính hướng trọng lực và hướng sáng.',
      'Cảm ứng tiếp xúc (cơ học do con mồi vùng vẫy chạm vào lông tuyến) kết hợp với cảm ứng hóa học (nhận biết các hợp chất chứa nitrogen từ cơ thể con mồi để duy trì sự gập lông và tiết dịch tiêu hóa)!',
      'Tập tính học được của cây gọng vó.',
      'Phản xạ có điều kiện qua hệ thần kinh trung ương.',
    ],
    c: 1,
    e: 'Các nghiên cứu thực nghiệm cho thấy nếu chỉ chạm bằng một hạt cát vô cơ, lông tuyến cây gọng vó chỉ hơi cong lại rồi nhanh chóng duỗi ra; nhưng khi chạm bằng côn trùng (vừa có kích thích va chạm cơ học vừa có kích thích hóa học từ protein con mồi), lá sẽ gập chặt và tiết dịch tiêu hóa.',
  },
  {
    q: 'Một học sinh muốn huấn luyện chú cún con mới nuôi đi vệ sinh đúng vào khay cát quy định ở góc sân. Dựa trên quy luật hình thành tập tính học được ở động vật có hệ thần kinh phát triển, phương pháp huấn luyện nào sau đây là khoa học và nhân văn nhất?',
    o: [
      'Đánh đập chú cún thật đau mỗi buổi tối dù cún không làm gì sai.',
      'Quan sát thời điểm cún thường muốn đi vệ sinh (ngay sau khi ngủ dậy hoặc sau khi ăn 15 phút) để dẫn cún vào đúng khay cát; mỗi lần cún đi đúng vào khay thì lập tức khen ngợi, vuốt ve và thưởng ngay một miếng thức ăn ngon (củng cố tích cực lặp đi lặp lại nhiều lần).',
      'Nhốt cún trong lồng tối suốt 1 tháng.',
      'Chỉ đọc sách hướng dẫn cho cún nghe một lần.',
    ],
    c: 1,
    e: 'Phương pháp củng cố tích cực (thưởng thức ăn/khen ngợi ngay lập tức sau hành vi đúng) lặp đi lặp lại giúp hình thành liên kết thần kinh bền vững và nhanh chóng ở động vật có vú.',
  },
  {
    q: 'Khi cắt ngang thân một cây gỗ Bạch đàn trồng ở vùng có khí hậu nhiệt đới chia làm hai mùa rõ rệt (mùa mưa kéo dài 6 tháng và mùa khô kéo dài 6 tháng mỗi năm), người ta đếm được từ tâm ra ngoài có 8 lớp gỗ màu sáng (tế bào mạch gỗ to, thành mỏng) xen kẽ với 8 lớp gỗ màu sẫm (tế bào mạch gỗ nhỏ, thành dày). Hỏi cây bạch đàn này đã sống được bao nhiêu năm?',
    o: ['16 năm', '8 năm', '4 năm', '24 năm'],
    c: 1,
    e: 'Mỗi năm có 1 mùa mưa (tạo 1 lớp gỗ sáng màu) và 1 mùa khô (tạo 1 lớp gỗ sẫm màu). Một cặp gồm 1 lớp sáng + 1 lớp sẫm hợp thành 1 vòng gỗ hằng năm. Vậy 8 lớp sáng xen kẽ 8 lớp sẫm tương ứng với 8 vòng gỗ hằng năm, tức cây đã sống được 8 năm!',
  },
  {
    q: 'Tại sao việc phá rừng đầu nguồn và biến đổi khí hậu làm thay đổi nhiệt độ, lượng mưa bất thường lại đe dọa nghiêm trọng đến sự sinh trưởng, phát triển và tập tính sinh sản của nhiều loài động thực vật hoang dã?',
    o: [
      'Vì động thực vật hoang dã không có khả năng cảm ứng.',
      'Vì mọi giai đoạn sinh trưởng, phát triển (nảy mầm, ra hoa, biến thái của ấu trùng) và tập tính (di cư, làm tổ, tìm bạn tình) của sinh vật đều thích nghi chặt chẽ với chu kì nhiệt độ, ánh sáng và nguồn nước ổn định của hệ sinh thái; khi môi trường biến đổi cực đoan vượt quá giới hạn chịu đựng sẽ làm rối loạn vòng đời và gây suy giảm quần thể.',
      'Vì rừng đầu nguồn làm giảm lượng khí oxygen của Trái Đất.',
      'Vì biến đổi khí hậu chỉ ảnh hưởng đến cây Một lá mầm.',
    ],
    c: 1,
    e: 'Sự sinh trưởng, phát triển và tập tính của sinh vật gắn liền với các tín hiệu mùa vụ (nhiệt độ, độ ẩm, quang chu kì) và nơi ở; bảo vệ rừng và môi trường sống là bảo vệ điều kiện hoàn thành vòng đời của muôn loài.',
  },

  // MÀN 90 (Vận dụng nâng cao / Thử thách tổng hợp 91-100): Vùng Đất Sinh Trưởng
  {
    q: 'Nhà sinh lí thực vật Boysen-Jensen đã làm thí nghiệm giải mã bản chất tín hiệu truyền từ đỉnh ngọn cây mầm xuống vùng thân phía dưới khi chiếu sáng từ một phía: (1) Nếu cắt rời đỉnh ngọn rồi đặt chèn một lát thạch agar mỏng (cho phép các chất hóa học hòa tan thấm qua) vào giữa đỉnh ngọn và phần thân dưới, khi chiếu sáng một phía thì cây mầm VẪN uốn cong về phía sáng; (2) Nhưng nếu thay lát thạch bằng một lá mica mỏng không thấm nước (ngăn không cho chất hóa học khuếch tán qua) đặt chèn vào giữa đỉnh ngọn và thân dưới, thì cây mầm KHÔNG còn uốn cong được nữa. Thí nghiệm này đã chứng minh bản chất của tín hiệu hướng sáng truyền từ đỉnh ngọn xuống thân là gì?',
    o: [
      'Là một dòng điện chạy qua dây thần kinh của cây.',
      'Là một chất hóa học hòa tan trong nước (hormone thực vật Auxin) được tổng hợp ở đỉnh ngọn và khuếch tán đi xuống phía dưới kích thích tế bào thân dãn dài!',
      'Là sóng âm thanh truyền từ ngọn xuống rễ.',
      'Là tia sáng phản xạ bên trong thân cây.',
    ],
    c: 1,
    e: 'Vì tín hiệu đi xuyên qua được khối thạch agar ẩm nhưng bị chặn lại bởi lá mica không thấm nước, Boysen-Jensen đã chứng minh đanh thép rằng tín hiệu cảm ứng hướng sáng ở thực vật có bản chất là một chất hóa học khuếch tán (sau này được xác định là hormone Auxin).',
  },
  {
    q: 'Tiếp nối thí nghiệm của Boysen-Jensen ở câu trên: khi ánh sáng chiếu vào đỉnh ngọn từ phía bên PHẢI, hormone Auxin từ đỉnh ngọn lại di chuyển tập trung nhiều hơn sang phía bên TRÁI (phía khuất sáng). Nếu ở thí nghiệm (2), ta chỉ cài một mảnh mica nhỏ chắn đúng một nửa thân ở phía bên TRÁI (phía tối), còn ở thí nghiệm (3) ta chỉ cài mảnh mica nhỏ chắn đúng một nửa thân ở phía bên PHẢI (phía sáng), thì hiện tượng ở hai cây sẽ khác nhau như thế nào?',
    o: [
      'Cả hai cây đều uốn cong mạnh như nhau.',
      'Cây bị chắn mica ở phía bên TRÁI (phía tối) hầu như không uốn cong được (vì dòng Auxin đi xuống ở phía tối bị mica chặn lại); còn cây bị chắn mica ở phía bên PHẢI (phía sáng) vẫn uốn cong bình thường về phía sáng vì dòng Auxin ở phía tối bên trái vẫn đi xuống kích thích tế bào phía tối dài ra nhanh hơn!',
      'Cây bị chắn ở phía bên phải không uốn cong được, còn cây chắn bên trái uốn cong mạnh.',
      'Cả hai cây đều uốn cong sang bên trái.',
    ],
    c: 1,
    e: 'Sự uốn cong hướng sáng dương của thân là do Auxin tập trung nhiều ở phía tối (bên trái) kích thích tế bào phía tối dãn dài nhanh hơn phía sáng. Do đó chặn lá mica ở phía tối sẽ ngăn sự uốn cong, còn chặn ở phía sáng thì dòng Auxin phía tối vẫn đi xuống làm cây uốn cong bình thường!',
  },
  {
    q: 'Trong nông nghiệp bảo vệ thực vật hiện đại, các nhà khoa học đã chế tạo ra các chế phẩm sinh học có cấu trúc tương tự hormone "Juvenile" (hormone trẻ hóa của côn trùng, có tác dụng giữ cho sâu non cứ ở mãi giai đoạn ấu trùng và ngăn cản quá trình biến thái thành nhộng và bướm trưởng thành) hoặc chất ức chế tổng hợp vỏ kitin. Khi phun chế phẩm sinh học này lên đồng ruộng đúng vào đợt sâu non tuổi nhỏ đang phát triển, cơ chế tiêu diệt quần thể sâu hại của phương pháp này là gì?',
    o: [
      'Làm sâu non biến thành bướm trưởng thành ngay lập tức trong 5 phút.',
      'Làm rối loạn quá trình lột xác và ngăn không cho sâu non hóa nhộng để phát triển thành bướm trưởng thành có khả năng sinh sản, từ đó cắt đứt hoàn toàn thế hệ sâu hại tiếp theo mà không gây độc cho con người và động vật có xương sống (vì người không có quá trình lột xác vỏ kitin hay biến thái qua nhộng)!',
      'Làm lá cây biến thành kim loại.',
      'Dùng sóng siêu âm đuổi sâu.',
    ],
    c: 1,
    e: 'Các chất điều hòa sinh trưởng côn trùng (IGR - Insect Growth Regulators) tấn công đặc hiệu vào cơ chế hormone lột xác và biến thái của côn trùng, cực kì an toàn cho con người và thú vì động vật có xương sống không có hệ hormone biến thái và vỏ kitin này.',
  },
  {
    q: 'Nhà tập tính học đoạt giải Nobel Konrad Lorenz đã phát hiện ra hiện tượng "In vết" (Imprinting) ở loài ngỗng xám: Những chú ngỗng con vừa mới nở ra từ trứng trong máy ấp, sinh vật chuyển động đầu tiên mà chúng nhìn thấy trong vài giờ đầu đời chính là ông Lorenz; kể từ đó đàn ngỗng con luôn đi theo ông Lorenz khắp nơi như đi theo ngỗng mẹ, thậm chí khi đưa ngỗng mẹ thật đến chúng cũng bỏ qua ngỗng mẹ để chạy về phía ông Lorenz! Hiện tượng "In vết" này cho thấy mối quan hệ đặc biệt nào giữa tập tính bẩm sinh và tập tính học được?',
    o: [
      'Ngỗng con hoàn toàn không có tập tính bẩm sinh.',
      'Khuôn mẫu hành vi "đi theo vật chuyển động đầu tiên nhìn thấy khi mới nở để được bảo vệ" là bản năng bẩm sinh di truyền, nhưng việc nhận diện cụ thể đối tượng nào là "mẹ" lại được học và ghi nhớ cực nhanh trong một "giai đoạn nhạy cảm" ngay sau khi nở!',
      'Ông Lorenz đã dạy ngỗng con học toán trong 3 năm.',
      'Ngỗng con bị hỏng thị giác khi mới nở.',
    ],
    c: 1,
    e: 'Hiện tượng "In vết" (Imprinting) là cầu nối độc đáo giữa bẩm sinh và học tập: xu hướng bám theo đối tượng đầu tiên là bản năng bẩm sinh, nhưng hình ảnh đối tượng cụ thể được ghi nhớ không đảo ngược trong khung thời gian vàng ngay sau khi nở.',
  },
  {
    q: 'Để tính toán thời gian phát triển của côn trùng hoặc cá, các nhà sinh học dùng công thức Tổng nhiệt hữu hiệu: $S = (T - C) \\times N$, trong đó $T$ là nhiệt độ trung bình môi trường (°C), $C$ là nhiệt độ ngưỡng phát triển tối thiểu (dưới nhiệt độ $C$ sinh vật ngừng phát triển), và $N$ là số ngày cần thiết để hoàn thành vòng đời. Biết một loài ong mắt đỏ (thiên địch có ích diệt sâu hại) có ngưỡng nhiệt phát triển $C = 10^\\circ\\text{C}$ và tổng nhiệt hữu hiệu cho một vòng đời là $S = 180$ độ-ngày. Nếu nuôi nhân giống loài ong mắt đỏ này trong phòng ấm có nhiệt độ ổn định $T = 28^\\circ\\text{C}$ thì cần bao nhiêu ngày ($N$) để ong hoàn thành một vòng đời?',
    o: ['6 ngày', '10 ngày', '15 ngày', '18 ngày'],
    c: 1,
    e: 'Áp dụng công thức: $180 = (28 - 10) \\times N \\Rightarrow 180 = 18 \\times N \\Rightarrow N = 180 / 18 = 10$ ngày.',
  },
  {
    q: 'Vẫn với loài ong mắt đỏ có ngưỡng nhiệt phát triển $C = 10^\\circ\\text{C}$ và tổng nhiệt hữu hiệu $S = 180$ độ-ngày ở câu trên: nếu vào mùa đông nhiệt độ ngoài trời giảm xuống còn $T = 22^\\circ\\text{C}$, thì thời gian hoàn thành một vòng đời ($N$) của loài ong này sẽ kéo dài thành bao nhiêu ngày?',
    o: ['10 ngày', '12 ngày', '15 ngày', '20 ngày'],
    c: 2,
    e: 'Khi $T = 22^\\circ\\text{C}$, ta có: $180 = (22 - 10) \\times N \\Rightarrow 180 = 12 \\times N \\Rightarrow N = 180 / 12 = 15$ ngày.',
  },
  {
    q: 'Một cây mầm đậu được gắn nằm ngang trên một trục quay của "máy hồi chuyển" (Clinostat - thiết bị quay tròn chậm đều quanh trục nằm ngang với tốc độ khoảng 1 vòng/10 phút, làm cho hướng tác dụng của trọng lực Trái Đất lên mọi phía trên – dưới của rễ mầm và thân mầm được trung hòa đồng đều nhau). Sau 3 ngày quay liên tục trên máy hồi chuyển trong buồng tối, hình dạng của rễ mầm và thân mầm sẽ như thế nào?',
    o: [
      'Rễ vẫn cong xuống đất và thân vẫn cong lên trời.',
      'Cả rễ mầm và thân mầm đều tiếp tục mọc THẲNG theo đúng phương nằm ngang ban đầu mà không bị uốn cong lên hay xuống (vì sự quay tròn đều quanh trục ngang làm hormone sinh trưởng không bị dồn lệch về một mặt nào của thân và rễ)!',
      'Rễ và thân xoắn thành vòng tròn.',
      'Cây mầm chết ngay khi máy quay.',
    ],
    c: 1,
    e: 'Máy hồi chuyển (Clinostat) là thiết bị kinh điển trong sinh lí thực vật dùng để loại bỏ tác động một chiều của trọng lực: khi trục nằm ngang quay đều, mọi phía của rễ và thân đều luân phiên ở phía dưới như nhau nên hormone phân bố đều, khiến cả rễ và thân mọc thẳng theo phương ngang!',
  },
  {
    q: 'So sánh đường cong sinh trưởng của một cây thân gỗ lâu năm (như cây lim, cây thông) với đường cong sinh trưởng của một con thú (như con chó, con hổ) hoặc con người trong suốt cuộc đời, sự khác biệt cơ bản nhất về giới hạn thời gian sinh trưởng là gì?',
    o: [
      'Cả thực vật và động vật đều ngừng lớn ngay sau 1 năm tuổi.',
      'Động vật có xương sống (và con người) có kiểu "sinh trưởng có giới hạn": cơ thể chỉ tăng kích thước đến khi đạt độ tuổi trưởng thành thì dừng lại và duy trì ổn định; trong khi cây thân gỗ lâu năm có kiểu "sinh trưởng không giới hạn": nhờ các mô phân sinh đỉnh và mô phân sinh bên duy trì khả năng phân chia suốt đời nên cây tiếp tục cao thêm, ra cành lá mới và to đường kính thân cho đến tận cuối đời!',
      'Động vật lớn lên suốt đời còn cây gỗ chỉ lớn trong 2 năm đầu.',
      'Không có sự khác biệt nào.',
    ],
    c: 1,
    e: 'Nhờ hệ thống mô phân sinh (đỉnh và bên) tồn tại hoạt động suốt vòng đời, thực vật lâu năm có sự sinh trưởng liên tục (không giới hạn) gắn với các mùa thuận lợi hàng năm; còn động vật chỉ sinh trưởng kích thước đến giai đoạn trưởng thành.',
  },
  {
    q: 'Khi người nông dân trồng hoa đào (ở miền Bắc) hoặc hoa mai vàng (ở miền Nam) để phục vụ Tết Nguyên Đán: vào khoảng tháng 11 – 12 âm lịch, nếu dự báo thời tiết trước Tết năm đó NÓNG ẤM bất thường (sẽ làm nụ hoa đào/mai nở bung quá sớm trước Tết) hoặc LẠNH GIÁ kéo dài (sẽ làm nụ hoa không kịp nở đúng mùng 1 Tết), người trồng hoa đã vận dụng tổng hợp các kiến thức sinh trưởng – phát triển để điều khiển hoa nở đúng ngày Tết bằng những biện pháp kĩ thuật nào?',
    o: [
      'Không thể điều khiển được, hoàn toàn phó mặc cho thời tiết.',
      'Kết hợp thời điểm tuốt lá (loại bỏ lá già để tập trung dinh dưỡng và giảm chất ức chế từ lá giúp kích thích mầm hoa phát triển) với việc điều chỉnh nhiệt độ và nước tưới: nếu trời quá lạnh thì quây nilon, thắp đèn sưởi ấm và tưới nước ấm để thúc hoa nở nhanh; nếu trời quá nắng nóng thì che lưới giảm nắng, phun nước mát và khoanh vỏ nhẹ để kìm hãm tốc độ nở hoa!',
      'Cắt bỏ hết toàn bộ nụ hoa trên cành.',
      'Bón thật nhiều muối ăn vào gốc đào.',
    ],
    c: 1,
    e: 'Nghệ thuật điều khiển hoa đào, hoa mai nở đúng Tết của nghệ nhân Việt Nam là sự vận dụng nhuần nhuyễn mối quan hệ giữa dinh dưỡng/hormone (tuốt lá đúng ngày) và nhân tố nhiệt độ, ánh sáng, nước đối với tốc độ phát triển của mầm hoa.',
  },
  {
    q: 'Tổng hợp kiến thức Vùng Đất Sinh Trưởng: Nhận định nào sau đây đúc kết CHÍNH XÁC toàn bộ quy luật Cảm ứng, Sinh trưởng và Phát triển ở sinh vật trong chương trình KHTN 7?',
    o: [
      'Sinh trưởng và phát triển là hai quá trình hoàn toàn tách rời nhau, không chịu ảnh hưởng của môi trường.',
      'Cảm ứng giúp sinh vật (thực vật qua hướng động/ứng động, động vật qua các phản xạ và tập tính bẩm sinh/học được) phản ứng thích nghi với kích thích môi trường; trong khi Sinh trưởng (tăng kích thước, khối lượng) và Phát triển (phân hóa tế bào, phát sinh hình thái cơ quan, biến thái) là hai quá trình gắn bó mật thiết trong vòng đời sinh vật, chịu sự chi phối của nhân tố di truyền, hormone bên trong và các nhân tố nhiệt độ, ánh sáng, nước, dinh dưỡng bên ngoài.',
      'Mọi loài động vật đều phát triển qua biến thái hoàn toàn và mọi tập tính của động vật đều do học tập mà có.',
      'Thực vật lớn lên nhờ hệ thần kinh còn động vật lớn lên nhờ mô phân sinh.',
    ],
    c: 1,
    e: 'Phương án B tổng kết trọn vẹn và chuẩn xác toàn bộ kiến thức về Cảm ứng, Tập tính, Sinh trưởng và Phát triển ở thực vật và động vật.',
  },
];

export const WORLD_9_QUESTIONS: Question[] = buildWorldQuestions(
  9,
  'Cảm ứng, sinh trưởng và phát triển ở sinh vật',
  RAW_W9
);
