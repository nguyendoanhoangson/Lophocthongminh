import { Question } from '../../types/game';
import { buildWorldQuestions, RawQ } from './helper';

const RAW_W8: RawQ[] = [
  // MÀN 71 (Nhận biết 1-10): Trao đổi chất, chuyển hóa năng lượng và Quang hợp
  {
    q: 'Tập hợp các quá trình cơ thể sinh vật lấy các chất từ môi trường, biến đổi chúng thành các chất cần thiết cho cơ thể và tạo năng lượng cung cấp cho các hoạt động sống, đồng thời trả lại môi trường các chất thải được gọi là gì?',
    o: [
      'Quá trình cảm ứng ở sinh vật',
      'Quá trình trao đổi chất và chuyển hóa năng lượng',
      'Quá trình sinh sản vô tính',
      'Quá trình di truyền',
    ],
    c: 1,
    e: 'Trao đổi chất và chuyển hóa năng lượng gồm hai mặt gắn liền nhau: trao đổi các chất với môi trường (lấy chất cần thiết, thải chất bã) và biến đổi chất kèm chuyển hóa năng lượng trong tế bào.',
  },
  {
    q: 'Quá trình lá cây sử dụng nước và khí carbon dioxide nhờ năng lượng ánh sáng đã được diệp lục hấp thụ để tổng hợp chất hữu cơ (glucose/tinh bột) và giải phóng khí oxygen được gọi là:',
    o: ['Hô hấp tế bào', 'Quang hợp', 'Thoát hơi nước', 'Lên men'],
    c: 1,
    e: 'Quang hợp là quá trình tổng hợp chất hữu cơ từ các chất vô cơ (nước và CO₂) dưới tác dụng của năng lượng ánh sáng mặt trời và chất diệp lục, đồng thời giải phóng khí O₂.',
  },
  {
    q: 'Bào quan nào trong tế bào thịt lá của thực vật chứa sắc tố diệp lục và là nơi trực tiếp diễn ra quá trình quang hợp?',
    o: ['Ti thể', 'Lục lạp', 'Nhân tế bào', 'Không bào'],
    c: 1,
    e: 'Lục lạp là bào quan chứa chất diệp lục (chlorophyll) có khả năng hấp thụ và chuyển hóa quang năng thành hóa năng trong quá trình quang hợp.',
  },
  {
    q: 'Trong quá trình quang hợp ở thực vật, hai nguyên liệu đầu vào được cây lấy từ môi trường là:',
    o: [
      'Khí oxygen và chất hữu cơ (glucose)',
      'Nước (H₂O) và khí carbon dioxide (CO₂)',
      'Khí nitrogen và muối khoáng',
      'Khí oxygen và nước',
    ],
    c: 1,
    e: 'Phương trình quang hợp dạng chữ: Nước + Carbon dioxide --(Ánh sáng, Diệp lục)--> Glucose (Tinh bột) + Oxygen.',
  },
  {
    q: 'Hai sản phẩm tạo thành của quá trình quang hợp ở cây xanh là:',
    o: [
      'Nước và khí carbon dioxide',
      'Chất hữu cơ (glucose / tinh bột) và khí oxygen (O₂)',
      'Khí carbon dioxide và nhiệt năng',
      'Muối khoáng và khí nitrogen',
    ],
    c: 1,
    e: 'Sản phẩm của quang hợp là chất hữu cơ (glucose, sau đó chuyển hóa thành tinh bột) và khí oxygen thoát ra môi trường.',
  },
  {
    q: 'Trong quá trình quang hợp, sự chuyển hóa năng lượng diễn ra như thế nào?',
    o: [
      'Chuyển hóa từ hóa năng sang nhiệt năng.',
      'Chuyển hóa từ quang năng (năng lượng ánh sáng) sang hóa năng (tích lũy trong các liên kết hóa học của chất hữu cơ).',
      'Chuyển hóa từ cơ năng sang điện năng.',
      'Không có sự chuyển hóa năng lượng.',
    ],
    c: 1,
    e: 'Trong quang hợp, năng lượng ánh sáng (quang năng) được diệp lục hấp thụ và chuyển hóa thành năng lượng hóa học (hóa năng) dự trữ trong phân tử glucose/tinh bột.',
  },
  {
    q: 'Cơ quan chính thực hiện quá trình quang hợp ở hầu hết các loài thực vật là:',
    o: ['Rễ cây', 'Thân gỗ già', 'Lá cây', 'Hạt khô'],
    c: 2,
    e: 'Lá cây là cơ quan quang hợp chính của thực vật với cấu tạo phiến lá bản dẹt, nhiều lục lạp, hệ gân lá và nhiều khí khổng phù hợp với chức năng quang hợp.',
  },
  {
    q: 'Bộ phận nào trên bề mặt biểu bì của lá cây giúp khí carbon dioxide đi vào trong lá và khí oxygen cùng hơi nước thoát ra ngoài môi trường?',
    o: ['Lông hút', 'Khí khổng', 'Mô phân sinh đỉnh', 'Vỏ cây'],
    c: 1,
    e: 'Khí khổng trên lớp biểu bì lá (tập trung nhiều ở mặt dưới lá ở nhiều cây trên cạn) đóng mở giúp thực hiện quá trình trao đổi khí và thoát hơi nước.',
  },
  {
    q: 'Để phát hiện sự tạo thành tinh bột trong lá cây sau khi quang hợp ngoài ánh sáng, người ta thường dùng dung dịch thuốc thử nào nhỏ lên lá (đã đun cách thủy trong cồn để tẩy diệp lục)?',
    o: [
      'Dung dịch nước vôi trong',
      'Dung dịch iodine (iốt) — làm phần lá có tinh bột chuyển sang màu xanh tím đặc trưng',
      'Dung dịch nước muối ăn',
      'Cồn y tế nguyên chất',
    ],
    c: 1,
    e: 'Dung dịch iodine (I₂) khi tác dụng với hồ tinh bột sẽ tạo ra phức chất có màu xanh tím đặc trưng.',
  },
  {
    q: 'Khi đưa que đóm còn tàn đỏ vào miệng ống nghiệm thu khí thoát ra từ cành rong đuôi chó đặt ngoài nắng, que đóm bùng cháy trở lại. Hiện tượng này chứng minh quá trình quang hợp đã nhả ra khí gì?',
    o: ['Khí carbon dioxide (CO₂)', 'Khí oxygen (O₂)', 'Khí nitrogen (N₂)', 'Hơi nước'],
    c: 1,
    e: 'Khí oxygen (O₂) có tính chất duy trì và kích thích sự cháy, làm que đóm còn tàn đỏ bùng cháy thành ngọn lửa.',
  },

  // MÀN 72 (Nhận biết 11-20): Hô hấp tế bào và Trao đổi khí
  {
    q: 'Quá trình phân giải các chất hữu cơ (chủ yếu là glucose) trong tế bào với sự tham gia của khí oxygen để tạo thành nước, khí carbon dioxide và giải phóng năng lượng (ATP và nhiệt) cung cấp cho các hoạt động sống được gọi là:',
    o: ['Quang hợp', 'Hô hấp tế bào', 'Thoát hơi nước', 'Hấp thụ khoáng'],
    c: 1,
    e: 'Hô hấp tế bào là quá trình phân giải chất hữu cơ tạo năng lượng ATP cho mọi hoạt động sống của tế bào và cơ thể.',
  },
  {
    q: 'Bào quan nào trong tế bào của cả thực vật và động vật là nơi chủ yếu diễn ra quá trình hô hấp tế bào?',
    o: ['Lục lạp', 'Ti thể', 'Thành tế bào', 'Màng sinh chất'],
    c: 1,
    e: 'Ti thể được ví như "nhà máy năng lượng" của tế bào vì là nơi diễn ra quá trình hô hấp tế bào tạo ra năng lượng ATP.',
  },
  {
    q: 'Trong quá trình hô hấp tế bào, sự chuyển hóa năng lượng diễn ra theo chiều nào?',
    o: [
      'Từ quang năng thành hóa năng.',
      'Từ hóa năng tích lũy trong chất hữu cơ (glucose) chuyển thành hóa năng dễ sử dụng trong phân tử ATP và nhiệt năng.',
      'Từ nhiệt năng thành quang năng.',
      'Từ cơ năng thành quang năng.',
    ],
    c: 1,
    e: 'Hô hấp tế bào giải phóng năng lượng hóa học (hóa năng) tích trữ trong glucose thành năng lượng ATP phục vụ hoạt động sống và một phần tỏa ra dưới dạng nhiệt năng giữ ấm cơ thể.',
  },
  {
    q: 'Quá trình hô hấp tế bào ở thực vật diễn ra vào thời gian nào và ở bộ phận nào của cây?',
    o: [
      'Chỉ diễn ra vào ban đêm ở lá cây.',
      'Diễn ra liên tục suốt ngày đêm ở tất cả các cơ quan, tế bào đang sống của cây (rễ, thân, lá, hoa, quả, hạt đang nảy mầm).',
      'Chỉ diễn ra vào ban ngày khi có ánh sáng Mặt Trời.',
      'Chỉ diễn ra ở những lá già đã rụng.',
    ],
    c: 1,
    e: 'Mọi tế bào sống của thực vật (rễ, thân, lá, hoa, quả, hạt) đều phải hô hấp liên tục cả ngày lẫn đêm để duy trì sự sống.',
  },
  {
    q: 'Trao đổi khí giữa cơ thể sinh vật với môi trường ngoài thực hiện dựa trên cơ chế vật lí cơ bản nào?',
    o: [
      'Sự truyền thẳng của ánh sáng.',
      'Sự khuếch tán (các phân tử khí di chuyển từ nơi có nồng độ cao đến nơi có nồng độ thấp).',
      'Sự phản xạ âm thanh.',
      'Lực hút của từ trường.',
    ],
    c: 1,
    e: 'Các chất khí (O₂ và CO₂) trao đổi qua bề mặt trao đổi khí hoặc qua khí khổng theo cơ chế khuếch tán từ nơi có nồng độ/phân áp cao đến nơi có nồng độ/phân áp thấp.',
  },
  {
    q: 'Ở động vật, các loài giun đất thực hiện quá trình trao đổi khí với môi trường qua bộ phận nào?',
    o: ['Qua hệ thống ống khí', 'Qua bề mặt da ẩm ướt', 'Qua mang', 'Qua phổi'],
    c: 1,
    e: 'Giun đất (và ếch nhái khi ở nơi ẩm) trao đổi khí trực tiếp qua lớp da mỏng, ẩm ướt và có nhiều mao mạch máu dưới da.',
  },
  {
    q: 'Các loài côn trùng (như châu chấu, gián, ong, kiến) thực hiện trao đổi khí qua cơ quan nào?',
    o: [
      'Qua mang',
      'Qua hệ thống ống khí (thông với bên ngoài qua các lỗ thở ở hai bên thành bụng)',
      'Qua phổi',
      'Qua vảy sừng',
    ],
    c: 1,
    e: 'Côn trùng trao đổi khí nhờ hệ thống ống khí phân nhánh chằng chịt đưa không khí từ các lỗ thở ở bụng tới tận các tế bào.',
  },
  {
    q: 'Các loài động vật sống dưới nước như cá, tôm, cua, trai sông trao đổi khí qua cơ quan nào?',
    o: ['Qua phổi', 'Qua mang', 'Qua hệ thống ống khí', 'Qua lông mao'],
    c: 1,
    e: 'Cá, tôm, cua, thân mềm dưới nước sử dụng mang có nhiều phiến mang mỏng chứa mạng lưới mao mạch dày đặc để trao đổi O₂ và CO₂ hòa tan trong nước.',
  },
  {
    q: 'Ở người và các loài thú, chim, bò sát, cơ quan chuyên trách thực hiện trao đổi khí là:',
    o: ['Dạ dày', 'Phổi (trong hệ hô hấp)', 'Thận', 'Gan'],
    c: 1,
    e: 'Phổi với hàng trăm triệu phế nang được bao bọc bởi mạng lưới mao mạch máu dày đặc là cơ quan trao đổi khí của bò sát, chim, thú và con người.',
  },
  {
    q: 'Tại các phế nang trong phổi của con người, quá trình trao đổi khí giữa không khí trong phế nang và máu trong mao mạch diễn ra như thế nào?',
    o: [
      'Khí CO₂ đi từ phế nang vào máu, còn khí O₂ đi từ máu ra phế nang.',
      'Khí O₂ khuếch tán từ không khí trong phế nang vào máu, còn khí CO₂ khuếch tán từ máu vào phế nang để thở ra ngoài.',
      'Cả O₂ và CO₂ đều đi từ máu ra phế nang.',
      'Không có sự trao đổi khí ở phế nang.',
    ],
    c: 1,
    e: 'Không khí hít vào phế nang giàu O₂ nên O₂ khuếch tán vào máu; máu về phổi giàu CO₂ nên CO₂ khuếch tán vào phế nang và được thải ra ngoài khi thở ra.',
  },

  // MÀN 73 (Nhận biết 21-30): Trao đổi nước và chất dinh dưỡng ở Thực vật & Động vật
  {
    q: 'Ở thực vật trên cạn, nước và muối khoáng hòa tan trong đất được rễ cây hấp thụ chủ yếu qua tế bào nào của rễ?',
    o: ['Tế bào chóp rễ', 'Tế bào lông hút (ở miền hút của rễ)', 'Tế bào bần ở gốc rễ già', 'Tế bào khí khổng'],
    c: 1,
    e: 'Miền hút của rễ có hàng triệu tế bào lông hút với thành tế bào mỏng, không thấm cutin và không bào trung tâm lớn giúp hấp thụ nước và muối khoáng từ đất.',
  },
  {
    q: 'Trong thân cây, dòng mạch nào có chức năng vận chuyển nước và muối khoáng từ rễ lên thân và lá (dòng đi lên)?',
    o: ['Mạch rây (Phloem)', 'Mạch gỗ (Xylem)', 'Biểu bì', 'Tầng sinh vỏ'],
    c: 1,
    e: 'Mạch gỗ (Xylem) gồm các tế bào chết có thành hóa gỗ bền chắc, nối thông từ rễ lên thân và gân lá để vận chuyển nước và muối khoáng (dòng đi lên).',
  },
  {
    q: 'Trong thân cây, dòng mạch nào có chức năng vận chuyển các chất hữu cơ do lá tổng hợp được từ quang hợp đến các cơ quan khác của cây như rễ, củ, quả, hạt để nuôi cây hoặc dự trữ (dòng đi xuống)?',
    o: ['Mạch gỗ (Xylem)', 'Mạch rây (Phloem)', 'Lông hút', 'Khí khổng'],
    c: 1,
    e: 'Mạch rây (Phloem) gồm các tế bào sống vận chuyển chất hữu cơ (như đường saccharose) từ lá xuống thân, rễ, củ, quả.',
  },
  {
    q: 'Khoảng 98% lượng nước mà rễ cây hút vào từ đất sẽ đi đâu?',
    o: [
      'Đọng lại hoàn toàn trong rễ cây.',
      'Thoát ra ngoài không khí dưới dạng hơi nước chủ yếu qua các khí khổng ở lá (quá trình thoát hơi nước).',
      'Chuyển hết thành muối khoáng.',
      'Chảy ngược lại xuống đất qua chóp rễ.',
    ],
    c: 1,
    e: 'Chỉ khoảng 1–2% lượng nước cây hút vào được giữ lại để quang hợp và tạo mô mới, còn tới ~98% thoát ra ngoài qua khí khổng ở lá giúp tạo động lực hút nước và làm mát lá.',
  },
  {
    q: 'Nước chiếm khoảng bao nhiêu phần trăm khối lượng cơ thể người trưởng thành?',
    o: ['Khoảng 10 – 20%', 'Khoảng 60 – 75%', 'Khoảng 98%', 'Khoảng 5%'],
    c: 1,
    e: 'Nước chiếm khoảng 60% – 75% khối lượng cơ thể người (ở trẻ em tỉ lệ này còn cao hơn), là dung môi và môi trường cho mọi phản ứng sinh hóa.',
  },
  {
    q: 'Ở người, đường đi của thức ăn trong ống tiêu hóa lần lượt đi qua các cơ quan theo thứ tự nào sau đây?',
    o: [
      'Khoang miệng → Thực quản → Dạ dày → Ruột non → Ruột già → Trực tràng → Hậu môn',
      'Khoang miệng → Khí quản → Phổi → Dạ dày → Ruột non',
      'Khoang miệng → Dạ dày → Thực quản → Ruột già → Ruột non',
      'Khoang miệng → Gan → Thận → Dạ dày → Hậu môn',
    ],
    c: 0,
    e: 'Ống tiêu hóa của người bắt đầu từ khoang miệng → hầu, thực quản → dạ dày → ruột non → ruột già (đại tràng) → trực tràng → hậu môn.',
  },
  {
    q: 'Trong ống tiêu hóa của người, bộ phận nào là nơi tiêu hóa hoàn toàn thức ăn và hấp thụ hầu hết các chất dinh dưỡng vào máu?',
    o: ['Thực quản', 'Dạ dày', 'Ruột non', 'Ruột già'],
    c: 2,
    e: 'Ruột non là đoạn dài nhất của ống tiêu hóa, có đủ các loại enzyme tiêu hóa và bề mặt niêm mạc có vô số nếp gấp, lông ruột, vi nhung mao giúp hấp thụ tối đa chất dinh dưỡng.',
  },
  {
    q: 'Hệ cơ quan nào trong cơ thể người có nhiệm vụ bơm và vận chuyển máu mang khí oxygen cùng các chất dinh dưỡng đi nuôi toàn bộ các tế bào trong cơ thể, đồng thời đưa khí carbon dioxide và chất thải đến các cơ quan bài tiết?',
    o: ['Hệ tiêu hóa', 'Hệ tuần hoàn (tim và hệ mạch máu)', 'Hệ vận động', 'Hệ thần kinh'],
    c: 1,
    e: 'Hệ tuần hoàn gồm tim (hoạt động như cái bơm) và hệ mạch máu (động mạch, mao mạch, tĩnh mạch) thực hiện vận chuyển các chất đi khắp cơ thể.',
  },
  {
    q: 'Ở người, hệ tuần hoàn máu gồm hai vòng tuần hoàn khép kín là:',
    o: [
      'Vòng tuần hoàn nhỏ (vòng tuần hoàn phổi) và vòng tuần hoàn lớn (đi khắp cơ thể)',
      'Vòng tuần hoàn đầu và vòng tuần hoàn chân',
      'Vòng tuần hoàn nước và vòng tuần hoàn khí',
      'Vòng tuần hoàn ngày và vòng tuần hoàn đêm',
    ],
    c: 0,
    e: 'Hệ tuần hoàn kép ở người gồm: Vòng tuần hoàn nhỏ đưa máu từ tim lên phổi trao đổi khí rồi về tim; Vòng tuần hoàn lớn đưa máu giàu O₂ từ tim đi nuôi khắp các cơ quan trong cơ thể rồi trở về tim.',
  },
  {
    q: 'Các nhóm chất dinh dưỡng chính trong thức ăn của con người gồm: chất bột đường (carbohydrate), chất đạm (protein), chất béo (lipid), cùng với hai nhóm chất không cung cấp năng lượng nhưng vô cùng thiết yếu là:',
    o: [
      'Khí carbon dioxide và khí nitrogen',
      'Vitamin và chất khoáng (cùng với nước và chất xơ)',
      'Tinh bột và đường mía',
      'Dầu thực vật và mỡ động vật',
    ],
    c: 1,
    e: 'Vitamin và chất khoáng tuy không trực tiếp cung cấp năng lượng nhưng tham gia cấu tạo enzyme, hormone, xương, máu và điều hòa mọi hoạt động sinh lí của cơ thể.',
  },

  // MÀN 74 (Thông hiểu 31-40): Mối quan hệ giữa Quang hợp và Hô hấp tế bào, các yếu tố ảnh hưởng
  {
    q: 'So sánh hai quá trình Quang hợp và Hô hấp tế bào ở thực vật, nhận định nào sau đây là ĐÚNG?',
    o: [
      'Hai quá trình này hoàn toàn giống nhau về nguyên liệu và sản phẩm.',
      'Đó là hai quá trình trái ngược nhau nhưng thống nhất và phụ thuộc lẫn nhau: sản phẩm của quang hợp (chất hữu cơ và O₂) là nguyên liệu cho hô hấp tế bào; ngược lại sản phẩm của hô hấp tế bào (CO₂ và H₂O) lại là nguyên liệu cho quang hợp.',
      'Cây xanh chỉ quang hợp mà không bao giờ hô hấp tế bào.',
      'Hô hấp tế bào tạo ra tinh bột, còn quang hợp phân giải tinh bột.',
    ],
    c: 1,
    e: 'Quang hợp tổng hợp chất hữu cơ và tích lũy năng lượng, còn hô hấp tế bào phân giải chất hữu cơ và giải phóng năng lượng. Sản phẩm của quá trình này là nguyên liệu của quá trình kia.',
  },
  {
    q: 'Đặc điểm cấu tạo nào sau đây của lá cây xanh phù hợp trực tiếp với chức năng thu nhận được nhiều ánh sáng cho quá trình quang hợp?',
    o: [
      'Phiến lá thường có dạng bản dẹt, diện tích bề mặt lớn và các lá trên cành xếp lệch nhau (so le) để không che khuất ánh sáng của nhau.',
      'Lá có cuống gắn vào cành.',
      'Lá có màu vàng khi già và rụng vào mùa đông.',
      'Mặt dưới lá có ít bụi hơn mặt trên.',
    ],
    c: 0,
    e: 'Phiến lá bản dẹt, rộng và cách sắp xếp lá trên thân cành giúp lá hứng được tối đa các tia sáng Mặt Trời từ các góc chiếu khác nhau.',
  },
  {
    q: 'Vì sao không nên để quá nhiều chậu cây xanh hoặc hoa tươi có tán lá lớn ở trong phòng ngủ đóng kín cửa suốt ban đêm?',
    o: [
      'Vì ban đêm cây xanh vẫn tiếp tục quang hợp làm phòng quá nhiều khí oxygen.',
      'Vì ban đêm không có ánh sáng nên cây ngừng quang hợp nhưng vẫn diễn ra hô hấp tế bào: cây hút khí oxygen và thải ra khí carbon dioxide (CO₂), làm không khí trong phòng kín bị thiếu O₂ và dư CO₂ gây ngạt thở, mệt mỏi cho người ngủ.',
      'Vì ban đêm cây xanh hút hết hơi nước trong phòng.',
      'Vì cây xanh phát ra tiếng ồn lớn vào ban đêm.',
    ],
    c: 1,
    e: 'Ban đêm cây không quang hợp mà chỉ hô hấp, cạnh tranh khí O₂ với con người và thải ra nhiều khí CO₂ trong phòng kín không thông thoáng.',
  },
  {
    q: 'Khi bảo quản các loại nông sản tươi (như rau xanh, hoa quả tươi) sau thu hoạch, tại sao người ta thường bảo quản ở nhiệt độ thấp (trong ngăn mát tủ lạnh hoặc kho lạnh) thay vì để ở nơi nóng bức?',
    o: [
      'Để tăng cường độ hô hấp tế bào lên mức tối đa.',
      'Nhiệt độ thấp (nhưng chưa đóng băng) giúp làm giảm cường độ hô hấp tế bào và giảm sự thoát hơi nước của rau quả, từ đó hạn chế sự phân giải chất hữu cơ giúp rau quả tươi ngon lâu hơn.',
      'Để rau quả tiếp tục quang hợp trong bóng tối của tủ lạnh.',
      'Để làm đóng băng hoàn toàn tế bào rau xanh thành đá.',
    ],
    c: 1,
    e: 'Sau khi thu hoạch, rau quả tươi vẫn tiếp tục hô hấp tế bào làm tiêu hao chất dinh dưỡng, giảm khối lượng và sinh nhiệt. Bảo quản lạnh hợp lí giúp ức chế bớt cường độ hô hấp.',
  },
  {
    q: 'Đối với các loại hạt ngũ cốc khô (như thóc, ngô, đậu) dùng để cất giữ lâu dài trong kho, biện pháp quan trọng nhất trước khi đưa vào kho bảo quản là gì?',
    o: [
      'Ngâm hạt vào nước ấm.',
      'Phơi hoặc sấy khô hạt đến độ ẩm an toàn (khoảng 11–13%) để đưa cường độ hô hấp tế bào của hạt về mức tối thiểu, ngăn hạt nảy mầm và chống nấm mốc.',
      'Đặt hạt ở nơi ẩm ướt và nóng.',
      'Chiếu đèn cực mạnh 24/24 giờ.',
    ],
    c: 1,
    e: 'Nước là môi trường và nguyên liệu cho các phản ứng enzyme của hô hấp. Khi hạt được phơi khô, hàm lượng nước tự do rất thấp làm hô hấp giảm tới mức tối thiểu (trạng thái tiềm sinh).',
  },
  {
    q: 'Trong thí nghiệm chứng minh lá cây tạo ra tinh bột khi có ánh sáng: người ta dùng băng giấy đen bịt kín một phần ở cả hai mặt của một chiếc lá trên cây (đã để trong tối 48 giờ), rồi đưa cây ra phơi nắng 5 giờ. Sau khi ngắt lá, tẩy sắc tố diệp lục bằng cồn sôi và nhỏ dung dịch iodine, kết quả quan sát được là:',
    o: [
      'Toàn bộ chiếc lá đều chuyển sang màu xanh tím.',
      'Phần lá không bị bịt giấy đen (nhận được ánh sáng) chuyển sang màu xanh tím; còn phần lá bị bịt giấy đen (không nhận được ánh sáng) không chuyển màu xanh tím.',
      'Phần lá bị bịt giấy đen chuyển sang màu xanh tím, phần ngoài nắng không đổi màu.',
      'Không phần nào của lá đổi màu.',
    ],
    c: 1,
    e: 'Chỉ phần lá được chiếu sáng mới thực hiện quang hợp tổng hợp được tinh bột nên bắt màu xanh tím với iodine; phần bị bịt giấy đen không có ánh sáng nên không tạo được tinh bột.',
  },
  {
    q: 'Trong thí nghiệm trên, vì sao trước khi bịt băng giấy đen và đem cây ra phơi nắng, người ta lại phải đặt chậu cây ở trong buồng tối hoàn toàn khoảng 2 ngày (48 giờ)?',
    o: [
      'Để cho cây ngủ nghỉ.',
      'Để cây sử dụng hoặc vận chuyển hết lượng tinh bột đã có sẵn trong lá từ trước, đảm bảo lượng tinh bột phát hiện được ở cuối thí nghiệm hoàn toàn là do mới tạo ra trong lúc phơi nắng.',
      'Để lá cây rụng bớt.',
      'Để tăng lượng diệp lục trong lá lên gấp đôi.',
    ],
    c: 1,
    e: 'Để cây trong tối 48 giờ giúp tiêu thụ hết tinh bột cũ có sẵn trong lá (nhờ hô hấp và vận chuyển về thân/rễ), giúp phần bịt giấy đen không còn tinh bột tồn dư.',
  },
  {
    q: 'Khí khổng ở lá cây được cấu tạo bởi hai tế bào hình hạt đậu nằm áp sát nhau. Khi hai tế bào hình hạt đậu này Trương nước (no nước) và khi chúng Mất nước thì độ mở của khí khổng thay đổi như thế nào?',
    o: [
      'Khi no nước thì khí khổng đóng lại, khi mất nước thì khí khổng mở ra.',
      'Khi no nước thì thành mỏng phía ngoài căng ra kéo thành dày phía trong cong theo làm khí khổng MỞ RA; khi mất nước tế bào xẹp xuống làm khí khổng ĐÓNG LẠI.',
      'Khí khổng luôn mở cố định không phụ thuộc lượng nước.',
      'Khí khổng chỉ mở khi lá cây đã khô héo.',
    ],
    c: 1,
    e: 'Do thành trong của tế bào hình hạt đậu dày còn thành ngoài mỏng, nên khi tế bào trương nước, thành ngoài dãn nhiều hơn kéo thành trong cong theo làm lỗ khí mở ra; khi thiếu nước cây đóng khí khổng để hạn chế mất nước.',
  },
  {
    q: 'Quá trình thoát hơi nước qua lá cây có hai vai trò sinh lí vô cùng quan trọng đối với đời sống của cây xanh là:',
    o: [
      'Làm cây nhẹ bớt và đuổi côn trùng.',
      '(1) Tạo ra lực hút đầu trên giúp vận chuyển dòng nước và muối khoáng từ rễ lên lá theo mạch gỗ; và (2) Hạ nhiệt độ bề mặt lá trong những ngày nắng nóng, đồng thời khi khí khổng mở thoát hơi nước thì khí CO₂ mới khuếch tán vào lá để quang hợp.',
      'Làm cho rễ cây ngừng hút nước.',
      'Biến mạch gỗ thành mạch rây.',
    ],
    c: 1,
    e: 'Thoát hơi nước là động lực đầu trên kéo cột nước và khoáng đi lên theo mạch gỗ, làm mát lá khỏi bị đốt cháy dưới nắng gắt và tạo điều kiện cho CO₂ đi vào lá.',
  },
  {
    q: 'Vì sao khi bứng (đào) một cây lớn đi trồng ở nơi khác, người làm vườn thường phải tỉa bớt một phần cành lá và chọn ngày râm mát hoặc chiều mát để trồng?',
    o: [
      'Để cây trông gọn gàng dễ chở trên xe.',
      'Vì khi mới bứng cây, bộ rễ và các lông hút bị đứt gãy chưa hút được nhiều nước; việc tỉa bớt lá và trồng lúc mát giúp giảm mạnh sự thoát hơi nước qua lá, giữ cân bằng nước để cây không bị héo chết.',
      'Vì lá cũ không còn khả năng quang hợp.',
      'Để cây không bị gió thổi.',
    ],
    c: 1,
    e: 'Khi mới đánh cây đi trồng, rễ bị tổn thương mất nhiều lông hút nên khả năng hút nước rất kém. Tỉa bớt lá giúp giảm diện tích thoát hơi nước, tránh cho cây bị mất nước nghiêm trọng.',
  },

  // MÀN 75 (Thông hiểu 41-50): Thí nghiệm vận chuyển các chất, tuần hoàn và dinh dưỡng
  {
    q: 'Nếu cắm một cành hoa huệ trắng (hoặc cành cần tây) tươi vào một cốc nước có pha màu thực phẩm đỏ để ngoài chỗ thoáng sáng khoảng 2 giờ, sau đó cắt ngang thân cành hoa để quan sát thì phần nào trong thân bị nhuộm màu đỏ?',
    o: [
      'Toàn bộ lát cắt ngang thân đều đỏ đều như nhau.',
      'Chỉ có các bó MẠCH GỖ (Xylem) trong thân và gân lá cùng cánh hoa chuyển sang màu đỏ.',
      'Chỉ có lớp vỏ ngoài cùng và mạch rây chuyển sang màu đỏ.',
      'Nước màu đỏ không thể đi lên thân cây.',
    ],
    c: 1,
    e: 'Nước (kèm chất màu hòa tan) được vận chuyển từ dưới lên trên tới lá và hoa theo dòng mạch gỗ (Xylem), nên khi cắt ngang thân chỉ thấy các bó mạch gỗ bắt màu đỏ.',
  },
  {
    q: 'Khi người ta bóc bỏ một khoanh vỏ (chứa mạch rây) bao quanh một cành cây gỗ (nhưng vẫn giữ nguyên phần gỗ ở bên trong), sau một thời gian khoảng vài tuần sẽ thấy mép vỏ PHÍA TRÊN vết cắt phình to ra. Hiện tượng này chứng minh điều gì?',
    o: [
      'Mạch gỗ vận chuyển nước từ trên xuống dưới.',
      'Mạch rây nằm ở phần vỏ có chức năng vận chuyển các chất hữu cơ từ lá đi xuống; khi mạch rây bị cắt đứt, chất hữu cơ từ lá chuyển xuống bị ứ đọng lại ở mép trên vết cắt kích thích tế bào phân chia làm phình to mép vỏ phía trên.',
      'Nước từ rễ đi lên bị tắc ở mép trên vết cắt.',
      'Cành cây phía trên vết cắt bị khô héo ngay lập tức.',
    ],
    c: 1,
    e: 'Vì phần mạch gỗ bên trong vẫn còn nguyên nên nước vẫn lên nuôi lá bình thường; còn dòng mạch rây ở lớp vỏ dẫn chất hữu cơ từ lá đi xuống bị chặn lại tại mép trên khoanh vỏ nên tích tụ làm mép trên phình to (ứng dụng trong kĩ thuật chiết cành).',
  },
  {
    q: 'Tại sao khi trời nắng gắt vào buổi trưa hè (nhiệt độ lên tới 39–40°C), ta không nên tưới nước lạnh trực tiếp lên lá cây hoặc gốc cây đang phơi nắng ngoài ruộng?',
    o: [
      'Vì nước sẽ bốc hơi làm mưa ngay lập tức.',
      'Vì khi trời quá nắng nóng, rễ cây bị sốc nhiệt giảm hút nước trong khi các giọt nước đọng trên lá hoạt động như những thấu kính hội tụ ánh sáng làm cháy lá, đồng thời hơi nước bốc lên nóng hầm hập làm cây dễ bị héo rũ.',
      'Vì ban ngày rễ cây hoàn toàn không hút nước.',
      'Vì nước làm trôi mất chất diệp lục bên trong lục lạp.',
    ],
    c: 1,
    e: 'Thời điểm tưới nước hợp lí nhất trong mùa hè là sáng sớm hoặc chiều mát khi nhiệt độ đất và không khí dịu nhẹ.',
  },
  {
    q: 'Khi chúng ta chạy bộ nhanh hoặc tập thể dục nặng, tại sao nhịp thở lại tăng nhanh và sâu hơn, đồng thời nhịp tim cũng đập nhanh hơn bình thường?',
    o: [
      'Do cơ thể bị mất thăng bằng.',
      'Vì khi vận động mạnh, các tế bào cơ cần rất nhiều năng lượng ATP nên tăng cường độ hô hấp tế bào: thở nhanh giúp lấy nhiều khí O₂ và thải nhanh khí CO₂; tim đập nhanh giúp bơm máu vận chuyển O₂ và glucose tới cơ bắp kịp thời.',
      'Để làm giảm nhiệt độ của phổi xuống 0°C.',
      'Vì khi chạy bộ hệ tiêu hóa ngừng hoạt động.',
    ],
    c: 1,
    e: 'Sự phối hợp thống nhất giữa hệ vận động, hệ hô hấp và hệ tuần hoàn: cơ co mạnh → hô hấp tế bào tăng vọt → cần nhiều O₂ và glucose, thải nhiều CO₂ → phổi tăng thông khí và tim tăng nhịp co bóp.',
  },
  {
    q: 'Bệnh bướu cổ ở người chủ yếu do chế độ ăn uống hằng ngày bị thiếu hụt nguyên tố khoáng chất vi lượng nào (thường được bổ sung vào muối ăn)?',
    o: ['Calcium (Canxi)', 'Iron (Sắt)', 'Iodine (Iốt)', 'Sodium (Natri)'],
    c: 2,
    e: 'Iodine (Iốt) là thành phần cấu tạo hormone tuyến giáp (thyroxine). Khi thiếu iodine, tuyến giáp phải phình to để cố gắng sản xuất hormone, gây bệnh bướu cổ và thiểu năng trí tuệ ở trẻ.',
  },
  {
    q: 'Nếu chế độ ăn của một học sinh bị thiếu chất Sắt (Iron - Fe), học sinh đó thường có biểu hiện da xanh xao, hay hoa mắt chóng mặt và dễ mệt mỏi khi học tập. Nguyên nhân sinh học của hiện tượng này là:',
    o: [
      'Thiếu sắt làm xương bị giòn.',
      'Sắt là thành phần cấu tạo nên hemoglobin trong tế bào hồng cầu; thiếu sắt dẫn đến thiếu máu, làm giảm khả năng vận chuyển khí oxygen đến não và các tế bào để thực hiện hô hấp tế bào tạo năng lượng.',
      'Thiếu sắt làm phổi không co giãn được.',
      'Thiếu sắt làm thức ăn không xuống được dạ dày.',
    ],
    c: 1,
    e: 'Thiếu sắt gây bệnh thiếu máu dinh dưỡng do giảm lượng hemoglobin vận chuyển O₂ trong máu, khiến các tế bào (đặc biệt là tế bào não) bị thiếu O₂ để hô hấp sinh năng lượng.',
  },
  {
    q: 'Vì sao trẻ em cần được tắm nắng nhẹ vào buổi sáng sớm và ăn các thực phẩm giàu Calcium (Canxi) cùng Vitamin D?',
    o: [
      'Để da chuyển sang màu xanh.',
      'Ánh nắng sáng sớm giúp tiền vitamin D dưới da chuyển hóa thành Vitamin D, mà Vitamin D là chất giúp cơ thể hấp thụ và chuyển hóa Calcium vào xương để phòng chống bệnh còi xương và giúp xương phát triển chiều cao.',
      'Để cơ thể tự tổng hợp tinh bột như cây xanh.',
      'Vì Calcium cung cấp nhiều năng lượng hơn chất béo.',
    ],
    c: 1,
    e: 'Nếu ăn nhiều Calcium nhưng thiếu Vitamin D thì ruột non không hấp thụ hiệu quả được Calcium vào máu và xương, dễ dẫn đến còi xương ở trẻ em hoặc loãng xương ở người lớn.',
  },
  {
    q: 'Khi bắt một con cá sống dưới nước đưa lên cạn, dù trong không khí có hàm lượng khí oxygen (~21%) cao hơn nhiều so với lượng oxygen hòa tan trong nước, nhưng sau một thời gian ngắn con cá vẫn bị chết ngạt. Giải thích nào sau đây là ĐÚNG?',
    o: [
      'Vì khí oxygen trong không khí có độc đối với cá.',
      'Vì khi ở trong nước các lá mang xòe rộng ra có diện tích trao đổi khí lớn và ẩm ướt; khi lên cạn, mất lực đẩy của nước nên các phiến mang dính bết lại với nhau và bị khô đi, khiến diện tích trao đổi khí giảm đột ngột làm cá không lấy được O₂.',
      'Vì cá chỉ hít thở bằng khí nitrogen.',
      'Vì trên cạn ánh sáng quá mạnh.',
    ],
    c: 1,
    e: 'Bề mặt trao đổi khí hiệu quả phải luôn rộng và ẩm ướt. Khi cá lên cạn, các cung mang và phiến mang xẹp dính vào nhau và khô nhanh nên quá trình khuếch tán O₂ vào mao mạch mang bị đình trệ.',
  },
  {
    q: 'Ngược lại, vì sao sau những trận mưa lớn kéo dài làm đất ngập úng nước, ta thường thấy giun đất phải bò từ dưới đất chui lên mặt đất, và cây trồng trên cạn (như cây ngô, cây đậu, cây rau) nếu bị ngập úng rễ lâu ngày sẽ bị héo vàng rồi chết?',
    o: [
      'Vì nước mưa quá lạnh.',
      'Vì nước lấp đầy các khe thoáng trong đất làm đẩy hết không khí ra ngoài; giun đất và tế bào lông hút của rễ cây bị thiếu khí oxygen để hô hấp (rễ cây hô hấp yếm khí sinh chất độc làm thối rễ, mất khả năng hút nước khiến cây héo chết).',
      'Vì giun đất lên mặt đất để quang hợp.',
      'Vì cây hút quá nhiều nước nên nổ tung.',
    ],
    c: 1,
    e: 'Khi đất ngập nước lâu, trong đất thiếu khí O₂: giun đất không hô hấp qua da dưới đất ngập được nên phải bò lên; rễ cây thiếu O₂ không hô hấp hiếu khí được dẫn đến lông hút chết, cây không hút được nước nữa nên lá héo rũ.',
  },
  {
    q: 'Trong hệ thống phòng chống bệnh tật của hệ tuần hoàn người, thành phần nào của máu có chức năng bảo vệ cơ thể bằng cách thực bào (ăn vi khuẩn) và tiết ra kháng thể tiêu diệt mầm bệnh xâm nhập?',
    o: [
      'Tế bào hồng cầu',
      'Tế bào bạch cầu (hàng rào miễn dịch của cơ thể)',
      'Tiểu cầu',
      'Nước mô',
    ],
    c: 1,
    e: 'Trong máu: Hồng cầu vận chuyển khí O₂ và CO₂; Tiểu cầu tham gia quá trình đông máu bảo vệ vết thương; còn Bạch cầu có nhiệm vụ tiêu diệt vi khuẩn, virus và tạo miễn dịch bảo vệ cơ thể.',
  },

  // MÀN 76 (Thông hiểu 51-60): Bảo vệ sức khỏe hệ hô hấp, tiêu hóa, tuần hoàn và bài tiết
  {
    q: 'Trong khói thuốc lá có chứa khí độc Carbon monoxide (CO). Vì sao khi hít phải khí CO (từ khói thuốc lá hoặc từ việc đốt than tổ ong sưởi ấm trong phòng kín) lại gây ngạt thở nguy hiểm đến tính mạng?',
    o: [
      'Vì khí CO làm đông cứng dạ dày.',
      'Vì khí CO kết hợp rất chặt với hemoglobin trong hồng cầu (mạnh gấp khoảng 200 lần so với khí O₂), làm hồng cầu mất khả năng vận chuyển khí O₂ đi nuôi não và các tế bào.',
      'Vì khí CO làm nhiệt độ cơ thể giảm xuống 0°C.',
      'Vì khí CO biến thành nước trong phổi.',
    ],
    c: 1,
    e: 'Khí CO chiếm chỗ của O₂ trên phân tử hemoglobin tạo thành carboxyhemoglobin rất bền, khiến máu không thể chở O₂ tới tế bào dù phổi vẫn hít thở.',
  },
  {
    q: 'Tại sao khi ăn cơm hoặc bánh mì trắng, nếu ta nhai kĩ và giữ lâu trong khoang miệng sẽ cảm thấy có vị ngọt?',
    o: [
      'Vì trong cơm trắng đã được trộn sẵn đường mía từ trước.',
      'Vì trong nước bọt ở khoang miệng có chứa enzyme amylase đã biến đổi một phần tinh bột (không ngọt) trong cơm thành đường maltose (có vị ngọt).',
      'Vì răng nghiền tinh bột biến thành chất béo.',
      'Vì lưỡi tự tiết ra đường khi nhai.',
    ],
    c: 1,
    e: 'Quá trình tiêu hóa hóa học bắt đầu ngay tại khoang miệng: enzyme amylase trong nước bọt phân giải một phần tinh bột chín thành đường đôi maltose có vị ngọt.',
  },
  {
    q: 'Trong hệ bài tiết nước tiểu của người, cơ quan nào đóng vai trò như một "máy lọc máu sinh học" gồm khoảng 2 triệu đơn vị chức năng (nephron) để lọc các chất thải độc hại (như urea, uric acid) và nước dư thừa ra khỏi máu tạo thành nước tiểu?',
    o: ['Dạ dày', 'Hai quả thận', 'Phổi', 'Lá lách'],
    c: 1,
    e: 'Hai quả thận của hệ bài tiết lọc máu liên tục suốt ngày đêm để giữ lại các chất dinh dưỡng, tế bào máu và thải các chất cặn bã hòa tan theo nước tiểu ra ngoài.',
  },
  {
    q: 'Để phòng tránh bệnh sỏi thận và bảo vệ hệ bài tiết nước tiểu khỏe mạnh, thói quen sinh hoạt nào sau đây là ĐÚNG và khoa học?',
    o: [
      'Thường xuyên nhịn đi tiểu và chỉ uống nước khi thật khát, ăn thật mặn.',
      'Uống đủ lượng nước cần thiết mỗi ngày (khoảng 1,5 – 2 lít), không nhịn tiểu và hạn chế ăn quá mặn hoặc quá nhiều thực phẩm tạo kết tủa muối.',
      'Chỉ uống nước ngọt có ga thay cho nước lọc.',
      'Ăn thật nhiều muối trong mỗi bữa ăn.',
    ],
    c: 1,
    e: 'Uống đủ nước và đi tiểu kịp thời giúp hòa loãng các muối khoáng và đào thải nhanh ra ngoài, ngăn không cho các muối (như calcium oxalate, urate) lắng đọng kết tinh tạo thành sỏi thận.',
  },
  {
    q: 'Trong một thí nghiệm chứng minh hô hấp ở hạt đang nảy mầm: Bình A đựng 100 g hạt đậu xanh đang nảy mầm và Bình B đựng 100 g hạt đậu xanh đã luộc chín để nguội. Cả hai bình được đậy nút kín trong 3 giờ, sau đó dẫn khí trong mỗi bình sục vào hai ống nghiệm đựng nước vôi trong (Ca(OH)₂). Hiện tượng xảy ra là:',
    o: [
      'Nước vôi trong ở cả hai ống nghiệm đều bị vẩn đục.',
      'Chỉ có ống nghiệm dẫn khí từ Bình A (hạt đang nảy mầm) làm nước vôi trong bị vẩn đục trắng (do tạo kết tủa CaCO₃), vì hạt sống đang nảy mầm hô hấp mạnh thải ra nhiều khí CO₂; còn hạt ở Bình B đã luộc chín (tế bào đã chết) nên không hô hấp.',
      'Chỉ có ống nghiệm dẫn khí từ Bình B bị vẩn đục.',
      'Không có ống nghiệm nào bị vẩn đục.',
    ],
    c: 1,
    e: 'Hạt đang nảy mầm ở Bình A hô hấp rất mạnh thải ra nhiều khí CO₂ làm đục nước vôi trong; hạt ở Bình B đã luộc chín nên tế bào và enzyme đã bất hoạt, không còn hô hấp tế bào.',
  },
  {
    q: 'Vẫn trong thí nghiệm với Bình A (chứa hạt đậu đang nảy mầm đậy kín trong bình cách nhiệt có cắm nhiệt kế) và Bình B (hạt đậu đã luộc chín): sau 4 giờ quan sát số chỉ trên hai nhiệt kế, ta sẽ thấy:',
    o: [
      'Nhiệt độ ở cả hai bình đều giảm xuống 0°C.',
      'Nhiệt độ ở Bình A tăng cao hơn hẳn so với Bình B, vì quá trình hô hấp tế bào của hạt đang nảy mầm đã giải phóng một phần năng lượng dưới dạng nhiệt năng.',
      'Nhiệt độ ở Bình B cao hơn Bình A.',
      'Nhiệt độ hai bình luôn bằng nhau tuyệt đối.',
    ],
    c: 1,
    e: 'Hô hấp tế bào phân giải chất hữu cơ tạo ra ATP và giải phóng nhiệt năng, do đó bình chứa hạt đang nảy mầm sẽ ấm lên làm số chỉ nhiệt kế tăng cao.',
  },
  {
    q: 'Người nông dân thường thực hiện biện pháp "xới đất, làm cỏ, vun gốc" cho cây trồng trên cạn. Tác dụng sinh học chính của việc làm cho đất tơi xốp quanh gốc cây là gì?',
    o: [
      'Để ánh sáng chiếu trực tiếp vào rễ cây giúp rễ quang hợp.',
      'Giúp đất có nhiều khe thoáng chứa không khí (giàu khí oxygen), tạo điều kiện thuận lợi cho các tế bào rễ thực hiện hô hấp tế bào lấy năng lượng để chủ động hút nước và muối khoáng.',
      'Để cắt đứt hết các lông hút của rễ.',
      'Để nước thoát hết ra khỏi đất ngay lập tức.',
    ],
    c: 1,
    e: 'Quá trình hấp thụ chủ động muối khoáng ở tế bào lông hút của rễ cần rất nhiều năng lượng ATP từ hô hấp tế bào của rễ. Đất tơi xốp giúp cung cấp đủ khí O₂ cho rễ hô hấp mạnh.',
  },
  {
    q: 'Ở thực vật, hầu hết các loài cây sống trên cạn (như cây táo, cây cam, cây bàng) có mật độ khí khổng ở mặt dưới lá nhiều hơn hẳn so với mặt trên lá. Đặc điểm thích nghi này mang lại lợi ích gì cho cây?',
    o: [
      'Để mặt trên lá nhẵn đẹp hơn.',
      'Vì mặt trên lá tiếp xúc trực tiếp với ánh nắng Mặt Trời gay gắt; việc tập trung khí khổng ở mặt dưới lá (nơi râm mát hơn) giúp cây vẫn trao đổi khí CO₂ hiệu quả mà hạn chế bị mất quá nhiều nước do nắng chiếu trực tiếp.',
      'Vì khí CO₂ chỉ bay từ dưới mặt đất lên.',
      'Để nước mưa không rơi vào mặt trên của lá.',
    ],
    c: 1,
    e: 'Đặt phần lớn khí khổng ở mặt dưới lá là sự thích nghi tuyệt vời giúp thực vật trên cạn tránh bị bốc hơi nước quá mức dưới ánh nắng trực tiếp và tránh bụi/nước mưa làm bít tắc lỗ khí.',
  },
  {
    q: 'Trái ngược với cây trên cạn, ở những loài thực vật có lá nổi phẳng trên mặt nước (như cây súng, lá sen nổi trên mặt nước), các khí khổng lại phân bố ở đâu?',
    o: [
      'Chỉ tập trung ở mặt dưới lá (mặt tiếp xúc với nước).',
      'Chỉ phân bố ở mặt trên của lá (mặt tiếp xúc với không khí) để có thể trao đổi khí trực tiếp với không khí và thoát hơi nước.',
      'Không có khí khổng nào trên lá.',
      'Chỉ nằm ở rễ dưới bùn.',
    ],
    c: 1,
    e: 'Vì mặt dưới của lá súng nằm áp sát trên mặt nước nên không thể trao đổi khí với không khí hay thoát hơi nước được; do đó khí khổng chỉ tập trung ở mặt trên của lá.',
  },
  {
    q: 'Vì sao trong thực đơn dinh dưỡng hằng ngày, chúng ta được khuyên nên ăn đa dạng nhiều loại thực phẩm (cơm, thịt/cá/trứng/đậu, rau xanh, trái cây) và uống đủ nước thay vì chỉ ăn một món yêu thích duy nhất?',
    o: [
      'Chỉ để đỡ bị ngán khi ăn.',
      'Vì không có một loại thực phẩm đơn lẻ nào chứa đầy đủ và cân đối tất cả các chất dinh dưỡng (đường bột, đạm, béo, chất xơ, các loại vitamin và muối khoáng) mà quá trình trao đổi chất của cơ thể cần.',
      'Để làm dạ dày to ra.',
      'Vì ăn một món sẽ làm thức ăn không đi qua được thực quản.',
    ],
    c: 1,
    e: 'Mỗi loại thực phẩm chỉ giàu một vài nhóm chất nhất định; phối hợp đa dạng thực phẩm giúp cung cấp đủ các acid amin thiết yếu, vitamin, khoáng chất và năng lượng cân đối.',
  },

  // MÀN 77 (Vận dụng 61-70): Phân tích biểu đồ quang hợp, hô hấp và tính toán sinh lí
  {
    q: 'Trong nhà kính nông nghiệp công nghệ cao trồng cà chua và dưa lưới, để tăng năng suất quang hợp của cây vào ban ngày, bên cạnh việc điều chỉnh ánh sáng và tưới nước nhỏ giọt, các kĩ sư nông nghiệp còn bơm bổ sung thêm một lượng khí carbon dioxide (CO₂) vào nhà kính (nâng nồng độ CO₂ từ 0,03% lên khoảng 0,08 – 0,10%). Tuy nhiên, nếu tăng nồng độ CO₂ lên quá cao (ví dụ trên 0,5% – 1%) thì cường độ quang hợp không tăng thêm nữa mà cây lại bị ngộ độc. Điều này cho thấy:',
    o: [
      'Cây không cần khí CO₂ để quang hợp.',
      'Nồng độ CO₂ tăng trong giới hạn thích hợp sẽ làm tăng cường độ quang hợp, nhưng khi đã đạt điểm bão hòa CO₂ thì quang hợp không tăng nữa và nếu quá cao sẽ gây độc, ức chế hô hấp của cây.',
      'Càng bơm nhiều CO₂ đến 100% thì cây càng lớn nhanh.',
      'Bơm CO₂ vào ban đêm khi tắt đèn sẽ giúp cây quang hợp mạnh nhất.',
    ],
    c: 1,
    e: 'Cường độ quang hợp tăng tỉ lệ với nồng độ CO₂ cho tới trị số bão hòa; vượt quá ngưỡng bão hòa sẽ làm đóng khí khổng và gây ngộ độc cho tế bào thực vật.',
  },
  {
    q: 'Một học sinh thiết kế thí nghiệm khảo sát ảnh hưởng của khoảng cách từ đèn bàn đến cành rong đuôi chó (cường độ ánh sáng) đối với tốc độ quang hợp bằng cách đếm số bọt khí oxygen thoát ra trong 1 phút và thu được bảng số liệu: Khoảng cách 10 cm → 42 bọt khí/phút; Khoảng cách 20 cm → 28 bọt khí/phút; Khoảng cách 30 cm → 15 bọt khí/phút; Khoảng cách 40 cm → 6 bọt khí/phút. Kết luận nào rút ra từ bảng số liệu này là ĐÚNG?',
    o: [
      'Khoảng cách từ đèn đến cành rong càng xa thì tốc độ quang hợp càng mạnh.',
      'Khi khoảng cách từ đèn đến cành rong càng gần (cường độ ánh sáng càng mạnh trong giới hạn thích hợp), tốc độ quang hợp của cành rong càng cao nên số bọt khí oxygen giải phóng ra trong 1 phút càng nhiều.',
      'Ánh sáng không ảnh hưởng đến số bọt khí.',
      'Các bọt khí thoát ra là khí nitrogen.',
    ],
    c: 1,
    e: 'Số bọt khí O₂ thoát ra trong 1 phút tỉ lệ thuận với tốc độ quang hợp. Khi đèn càng gần (10 cm), cường độ ánh sáng chiếu tới cành rong càng mạnh nên tốc độ quang hợp càng cao (42 bọt/phút).',
  },
  {
    q: 'Một cây xanh trong một ngày đêm (24 giờ): vào ban ngày (12 giờ chiếu sáng) quá trình quang hợp hấp thụ trung bình 15 gam khí CO₂ mỗi giờ; đồng thời suốt cả ngày đêm (24 giờ) quá trình hô hấp tế bào của cây thải ra trung bình 2,5 gam khí CO₂ mỗi giờ. Tính lượng khí CO₂ ròng mà cây xanh này đã lấy bớt khỏi bầu khí quyển sau một ngày đêm (24 giờ)?',
    o: ['60 gam CO₂', '120 gam CO₂', '180 gam CO₂', '240 gam CO₂'],
    c: 1,
    e: 'Tổng lượng CO₂ cây hấp thụ qua quang hợp trong 12 giờ ban ngày = 12 × 15 = 180 gam. Tổng lượng CO₂ cây thải ra qua hô hấp trong 24 giờ = 24 × 2,5 = 60 gam. Lượng CO₂ ròng cây đã lọc sạch khỏi khí quyển trong 1 ngày đêm = 180 - 60 = 120 gam.',
  },
  {
    q: 'Một học sinh lấy hai chậu cây nhỏ giống hệt nhau, tưới đủ nước rồi bọc kín phần chậu đất bằng túi nilon (để nước từ đất không bốc hơi trực tiếp ra ngoài). Trước khi đưa ra phơi nắng, học sinh dùng vaseline (mỡ khoáng không thấm nước) bôi kín toàn bộ mặt dưới của tất cả các lá ở Chậu 1, và bôi vaseline kín toàn bộ mặt trên của tất cả các lá ở Chậu 2 (biết loài cây này có khí khổng tập trung chủ yếu ở mặt dưới lá). Sau 4 giờ đặt trên bàn cân, kết quả khối lượng hai chậu cây thay đổi như thế nào?',
    o: [
      'Cả hai chậu đều giảm khối lượng bằng nhau.',
      'Chậu 2 giảm khối lượng nhiều hơn hẳn so với Chậu 1, vì Chậu 2 không bị bít mặt dưới lá nên các khí khổng ở mặt dưới vẫn thoát hơi nước mạnh; còn Chậu 1 bị vaseline bít kín các khí khổng ở mặt dưới nên thoát hơi nước rất ít.',
      'Chậu 1 giảm khối lượng nhiều hơn Chậu 2.',
      'Khối lượng hai chậu đều tăng lên gấp đôi.',
    ],
    c: 1,
    e: 'Vì khí khổng tập trung chủ yếu ở mặt dưới lá nên khi bôi vaseline ở mặt trên (Chậu 2), khí khổng ở mặt dưới vẫn mở và thoát hơi nước bình thường làm khối lượng chậu giảm mạnh; còn Chậu 1 bị bít mặt dưới nên hầu như không thoát hơi nước qua khí khổng được.',
  },
  {
    q: 'Ở người trưởng thành khỏe mạnh lúc nghỉ ngơi, nhịp tim đập trung bình khoảng 75 nhịp/phút và trong mỗi nhịp co bóp, tâm thất trái bơm vào động mạch chủ khoảng 70 ml máu. Tính tổng thể tích máu mà tim bơm đi trong 1 phút (lưu lượng tim)?',
    o: [
      '3500 ml (3,5 lít/phút)',
      '5250 ml (5,25 lít/phút)',
      '7500 ml (7,5 lít/phút)',
      '1450 ml (1,45 lít/phút)',
    ],
    c: 1,
    e: 'Thể tích máu tim bơm trong 1 phút = Số nhịp/phút × Thể tích 1 lần co bóp = 75 × 70 = 5250 ml = 5,25 lít/phút (gần bằng toàn bộ lượng máu trong cơ thể người được bơm tuần hoàn qua tim trong mỗi phút!).',
  },
  {
    q: 'Biết rằng khi cơ thể phân giải hoàn toàn 1 gam chất bột đường (carbohydrate) hoặc 1 gam chất đạm (protein) đều cung cấp khoảng 4 kcal năng lượng, còn 1 gam chất béo (lipid) cung cấp khoảng 9 kcal năng lượng. Một khẩu phần bữa sáng của học sinh lớp 7 gồm có: 80 g chất bột đường, 25 g chất đạm và 10 g chất béo. Tổng năng lượng mà khẩu phần bữa sáng này cung cấp cho học sinh là:',
    o: ['320 kcal', '420 kcal', '510 kcal', '650 kcal'],
    c: 2,
    e: 'Năng lượng từ chất bột đường = 80 × 4 = 320 kcal. Năng lượng từ chất đạm = 25 × 4 = 100 kcal. Năng lượng từ chất béo = 10 × 9 = 90 kcal. Tổng năng lượng = 320 + 100 + 90 = 510 kcal.',
  },
  {
    q: 'Tại sao khi một người bị tiêu chảy cấp hoặc sốt cao ra nhiều mồ hôi liên tục, bác sĩ luôn chỉ định việc đầu tiên và cấp bách nhất là phải cho bệnh nhân uống dung dịch Oresol (nước pha muối khoáng và đường glucose theo tỉ lệ chuẩn) từng ngụm nhỏ?',
    o: [
      'Để làm giảm nhịp thở của phổi.',
      'Để bù đắp nhanh chóng lượng nước và các chất điện giải (muối khoáng Na⁺, K⁺, Cl⁻) đã bị mất đi, giúp duy trì thể tích máu, cân bằng áp suất thẩm thấu và đảm bảo các quá trình trao đổi chất không bị rối loạn nguy hiểm.',
      'Vì Oresol là thuốc kháng sinh diệt vi khuẩn.',
      'Để làm dạ dày ngừng co bóp.',
    ],
    c: 1,
    e: 'Mất nước và chất điện giải cấp tính làm máu cô đặc, tụt huyết áp và rối loạn hoạt động thần kinh – cơ; dung dịch Oresol pha đúng tỉ lệ giúp ruột non hấp thụ nước và điện giải vào máu nhanh nhất.',
  },
  {
    q: 'Trong nông nghiệp, để bảo quản táo, lê hoặc thanh long tươi xuất khẩu đi xa hàng tháng trời, ngoài việc giữ lạnh người ta còn sử dụng công nghệ "khí quyển điều chỉnh" (CA - Controlled Atmosphere) bằng cách giảm nồng độ khí O₂ trong kho từ 21% xuống còn khoảng 2–3% và tăng nhẹ khí CO₂ cùng khí N₂. Cơ sở khoa học của công nghệ này là gì?',
    o: [
      'Để quả táo tiếp tục quang hợp trong kho tối.',
      'Khi nồng độ O₂ giảm xuống mức thấp vừa đủ (2–3%), quá trình hô hấp tế bào của quả bị kìm hãm xuống mức rất chậm mà chưa chuyển sang lên men yếm khí gây hỏng quả, giúp giữ nguyên lượng đường, vitamin và độ giòn của quả trong thời gian dài.',
      'Để biến khí N₂ thành đường glucose.',
      'Để làm vỏ quả dày lên gấp đôi.',
    ],
    c: 1,
    e: 'O₂ là nguyên liệu của hô hấp tế bào. Giảm O₂ xuống mức tối thiểu an toàn (2–3%) giúp làm chậm tối đa tốc độ hô hấp phân giải chất hữu cơ của trái cây.',
  },
  {
    q: 'Một người nông dân bón phân đạm (urea) quá liều lượng rất đậm đặc sát vào gốc cây rau vào ngày nắng ráo mà không tưới đủ nước. Chỉ sau vài giờ, cây rau bị héo rũ như bị luộc chín ("cháy phân"). Giải thích hiện tượng này dựa trên cơ chế trao đổi nước ở rễ:',
    o: [
      'Phân đạm bốc cháy tạo lửa đốt lá rau.',
      'Khi nồng độ muối khoáng hòa tan trong đất quá cao (đặc hơn dịch tế bào lông hút), nước không những không đi từ đất vào rễ mà còn bị rút ngược từ trong tế bào rễ ra ngoài đất, làm tế bào lông hút mất nước co nguyên sinh và cây héo chết.',
      'Phân đạm làm bít hết các khí khổng ở lá.',
      'Rễ cây hút hết phân đạm lên làm tắc mạch rây.',
    ],
    c: 1,
    e: 'Nước chỉ đi từ nơi có nồng độ chất tan thấp (nhược trương) sang nơi có nồng độ chất tan cao (ưu trương). Bón phân quá đặc làm dung dịch đất ưu trương hơn dịch tế bào rễ, rút nước từ rễ ra ngoài gây héo cây.',
  },
  {
    q: 'Tại sao những cây sống ở vùng sa mạc khô hạn (như cây xương rồng) lại có lá biến đổi thành gai nhọn, còn thân cây thì mọng nước và có màu xanh lục?',
    o: [
      'Để không loài chim nào đậu lên cây được.',
      'Lá biến thành gai giúp giảm tối đa diện tích bề mặt thoát hơi nước để giữ nước trong môi trường sa mạc khô cằn; còn thân cây mọng nước vừa dự trữ nước vừa chứa nhiều diệp lục màu xanh để thay thế lá thực hiện chức năng quang hợp.',
      'Vì cây xương rồng không cần quang hợp và không cần nước.',
      'Vì gai xương rồng dùng để hút nước từ không khí.',
    ],
    c: 1,
    e: 'Ở sa mạc rất ít nước, lá xương rồng tiêu giảm thành gai để chống mất nước do thoát hơi nước, còn thân xanh chứa lục lạp đảm nhận luôn chức năng quang hợp và dự trữ nước.',
  },

  // MÀN 78 (Vận dụng 71-80): Thực tiễn y sinh học, môi trường và thí nghiệm tổng hợp
  {
    q: 'Trong một bể cá cảnh bằng thủy tinh đặt ở nơi có ánh sáng, người nuôi cá thường trồng thêm các cây thủy sinh (như rong đuôi chó, cỏ thìa) và lắp thêm máy sục khí. Vai trò sinh thái của cây thủy sinh đối với đàn cá trong bể vào ban ngày là gì?',
    o: [
      'Làm cho nước trong bể nóng lên.',
      'Khi có ánh sáng, cây thủy sinh quang hợp hấp thụ khí CO₂ (do cá hô hấp thải ra) và giải phóng khí O₂ hòa tan vào nước cung cấp cho cá hô hấp, đồng thời hấp thụ bớt các chất thải khoáng giúp nước sạch hơn.',
      'Hút hết khí oxygen của cá vào ban ngày.',
      'Làm cá không cần ăn thức ăn.',
    ],
    c: 1,
    e: 'Cây thủy sinh và cá tạo thành vòng tuần hoàn trao đổi khí hỗ trợ nhau vào ban ngày: cá thải CO₂ cho cây quang hợp, cây nhả O₂ cho cá hô hấp.',
  },
  {
    q: 'Khi quan sát tiêu bản hiển vi lớp biểu bì mặt dưới lá cây lẻ bạn (hoặc lá thài lài tía), một học sinh đếm được trong một ô kính hiển vi có diện tích 1 mm² có 150 khí khổng. Nếu một chiếc lá có tổng diện tích mặt dưới là 40 cm² (biết 1 cm² = 100 mm²) và giả sử mật độ khí khổng phân bố đều, thì tổng số khí khổng ở mặt dưới chiếc lá đó là khoảng bao nhiêu?',
    o: [
      '6.000 khí khổng',
      '60.000 khí khổng',
      '600.000 khí khổng',
      '1.500.000 khí khổng',
    ],
    c: 2,
    e: 'Đổi diện tích: 40 cm² = 40 × 100 = 4.000 mm². Tổng số khí khổng ở mặt dưới chiếc lá = 4.000 × 150 = 600.000 khí khổng!',
  },
  {
    q: 'Một học sinh thực hiện thí nghiệm với một chiếc lá của cây đa cảnh có đặc điểm "lá đốm" (phần giữa lá có màu xanh lục do có diệp lục, còn viền mép lá có màu trắng kem do tế bào ở đó hoàn toàn không có lục lạp và diệp lục). Sau khi để cây ngoài nắng 5 giờ, học sinh ngắt lá, đun trong cồn để tẩy màu rồi nhỏ dung dịch iodine lên toàn bộ mặt lá. Kết quả thu được sẽ là:',
    o: [
      'Cả phần giữa lá và phần viền trắng đều chuyển màu xanh tím.',
      'Chỉ có phần giữa lá (nơi vốn có màu xanh chứa lục lạp) chuyển sang màu xanh tím, còn phần viền lá màu trắng (không có diệp lục) không chuyển màu xanh tím.',
      'Chỉ có phần viền trắng chuyển sang màu xanh tím.',
      'Toàn bộ lá không đổi màu.',
    ],
    c: 1,
    e: 'Thí nghiệm trên lá đốm chứng minh vai trò bắt buộc của sắc tố diệp lục (trong lục lạp) đối với quang hợp: dù cùng nhận ánh sáng và CO₂ như nhau nhưng vùng viền lá không có diệp lục thì không thể quang hợp tạo tinh bột.',
  },
  {
    q: 'Tại sao khi một người bị hóc dị vật đường thở (thức ăn rơi nhầm vào thanh quản – khí quản thay vì xuống thực quản), người đó sẽ bị ho sặc sụa, tím tái và nếu không được sơ cứu kịp thời (như nghiệm pháp Heimlich) trong vài phút sẽ nguy hiểm đến tính mạng?',
    o: [
      'Vì thức ăn trong khí quản không tiêu hóa được.',
      'Vì khí quản là đường dẫn khí duy nhất đưa không khí vào hai lá phổi; khi bị bít tắc, sự thông khí ở phổi ngừng lại, máu không nhận được khí O₂ để cung cấp cho tế bào não hô hấp (tế bào não chỉ chịu được thiếu O₂ hoàn toàn trong khoảng 4–5 phút).',
      'Vì khí quản nối trực tiếp với dạ dày.',
      'Vì thức ăn làm phổi bị thủng ngay lập tức.',
    ],
    c: 1,
    e: 'Tế bào thần kinh ở não có nhu cầu năng lượng ATP từ hô hấp tế bào cực cao và liên tục; khi đường dẫn khí bị tắc nghẽn làm ngừng cung cấp O₂, não sẽ bị tổn thương không hồi phục chỉ sau vài phút.',
  },
  {
    q: 'Cấu tạo của ruột non ở người có chiều dài tới 4 – 6 m, niêm mạc ruột có nhiều nếp gấp vòng, trên các nếp gấp có hàng triệu lông ruột và trên bề mặt mỗi tế bào lông ruột lại có các vi nhung mao, làm cho tổng diện tích bề mặt bên trong của ruột non lên tới khoảng 250 – 300 m² (rộng bằng một sân quần vợt!). Đặc điểm cấu tạo này có ý nghĩa sinh học gì?',
    o: [
      'Để chứa được 300 kg thức ăn cùng một lúc.',
      'Làm tăng tối đa diện tích bề mặt tiếp xúc với thức ăn đã tiêu hóa và chứa mạng lưới mao mạch máu, mạch bạch huyết dày đặc, giúp quá trình hấp thụ chất dinh dưỡng diễn ra nhanh chóng và triệt để nhất.',
      'Để ngăn không cho chất dinh dưỡng đi vào máu.',
      'Để tạo ra khí oxygen trong ruột non.',
    ],
    c: 1,
    e: 'Sự thống nhất giữa cấu tạo và chức năng: diện tích bề mặt hấp thụ khổng lồ (250–300 m²) cùng thành lông ruột rất mỏng có mao mạch máu bên trong giúp ruột non hấp thụ hiệu quả hầu hết các chất dinh dưỡng.',
  },
  {
    q: 'Khi bị đứt tay chảy máu nhẹ, chỉ sau khoảng vài phút vết thương ở người bình thường tự động ngừng chảy máu và hình thành một cục máu đông bịt kín vết rách mạch máu. Thành phần nào của máu đóng vai trò khởi phát quá trình đông máu tự vệ này?',
    o: [
      'Tế bào hồng cầu',
      'Tiểu cầu (khi chạm vào bờ vết rách mạch máu sẽ vỡ ra giải phóng enzyme giúp biến chất sinh tơ máu thành mạng lưới tơ máu giữ các tế bào máu lại tạo thành cục máu đông)',
      'Khí carbon dioxide',
      'Nước tiểu',
    ],
    c: 1,
    e: 'Tiểu cầu đóng vai trò then chốt trong cơ chế đông máu giúp bảo vệ cơ thể khỏi mất máu khi mạch máu bị tổn thương.',
  },
  {
    q: 'Trong nông nghiệp trồng lúa hoặc trồng ngô, nếu trồng các khóm cây với mật độ quá dày đặc sát khít vào nhau thì năng suất thu hoạch hạt lại bị giảm sút so với trồng với mật độ hợp lí. Giải thích nào sau đây dựa trên kiến thức quang hợp và hô hấp là ĐÚNG?',
    o: [
      'Trồng dày làm cây không lớn lên về chiều cao được.',
      'Khi trồng quá dày, các tầng lá phía dưới bị che khuất không nhận được đủ ánh sáng để quang hợp nhưng vẫn tiêu tốn chất hữu cơ để hô hấp tế bào suốt ngày đêm, đồng thời bộ rễ cạnh tranh gay gắt nước và muối khoáng nên lượng chất hữu cơ tích lũy vào hạt giảm.',
      'Trồng dày làm lá cây mất hết khí khổng.',
      'Trồng dày làm cây biến thành loài khác.',
    ],
    c: 1,
    e: 'Trồng với mật độ hợp lí giúp toàn bộ các tầng lá nhận đủ ánh sáng và lưu thông khí CO₂ tốt, làm lượng chất hữu cơ tổng hợp từ quang hợp vượt xa lượng tiêu hao do hô hấp.',
  },
  {
    q: 'Một vận động viên sau khi chạy nước rút 400 m với cường độ cực đại thường cảm thấy đau mỏi ở bắp chân và vẫn phải thở gấp một lúc lâu sau khi đã dừng chạy. Nguyên nhân sinh lí của hiện tượng này là:',
    o: [
      'Do xương chân bị dài ra khi chạy.',
      'Khi chạy nước rút cực đại, lượng O₂ cung cấp không kịp nhu cầu của cơ nên tế bào cơ phải phân giải glucose trong điều kiện thiếu O₂ tạo ra sản phẩm trung gian là lactic acid gây mỏi cơ; sau khi dừng chạy cơ thể vẫn phải thở gấp để trả "nợ oxygen" nhằm phân giải hết chất này và phục hồi ATP.',
      'Do phổi bị rách khi chạy.',
      'Do máu ngừng chảy xuống chân khi chạy.',
    ],
    c: 1,
    e: 'Khi cơ hoạt động quá sức vượt ngưỡng cung cấp O₂ tức thời, sự phân giải thiếu O₂ sinh ra lactic acid tích tụ gây đau mỏi cơ, cần bổ sung O₂ sau khi chạy để chuyển hóa hết.',
  },
  {
    q: 'Cây nắp ấm và cây bắt ruồi là những loài thực vật có lá màu xanh lục sống ở những vùng đất đầm lầy rất nghèo dinh dưỡng khoáng (đặc biệt là thiếu hợp chất chứa Nitrogen). Các loài cây này có thêm chiếc "bẫy lá" bắt côn trùng và tiết dịch tiêu hóa côn trùng để làm gì?',
    o: [
      'Vì chúng không có lục lạp nên không thể quang hợp được.',
      'Chúng vẫn tự quang hợp bằng lá xanh để tổng hợp đường bột như cây bình thường, còn việc bắt và tiêu hóa côn trùng là để bổ sung nguồn nguyên tố khoáng Nitrogen (đạm) mà vùng đất nghèo dinh dưỡng không cung cấp đủ.',
      'Để lấy khí oxygen từ bụng con ruồi.',
      'Để tự vệ khỏi động vật ăn cỏ.',
    ],
    c: 1,
    e: 'Thực vật bắt mồi (nắp ấm, gọng vó, bèo đất) vẫn có diệp lục và quang hợp bình thường; việc tiêu hóa côn trùng giúp chúng lấy các hợp chất chứa Nitrogen để tổng hợp protein.',
  },
  {
    q: 'Khi đo lượng nước hút vào bởi rễ (A) và lượng nước thoát ra qua lá (B) của một cây đậu khỏe mạnh trong một ngày nắng có gió nhẹ nhưng đất bị thiếu nước vào buổi trưa, các nhà sinh lí thực vật nhận thấy vào lúc 12 giờ trưa tỉ số B / A > 1 (lượng thoát hơi nước lớn hơn lượng hút vào) làm lá cây hơi héo rũ xuống. Ngay sau đó cây sẽ tự điều chỉnh sinh lí như thế nào để tự cứu mình?',
    o: [
      'Mở toang toàn bộ khí khổng ra gấp đôi.',
      'Các tế bào hình hạt đậu mất bớt nước làm các khí khổng trên lá đóng bớt lại để giảm nhanh lượng nước thoát ra (B), chờ rễ hút nước bù đắp lại cân bằng nước.',
      'Rụng toàn bộ lá ngay lúc 12 giờ trưa.',
      'Bơm nước từ lá ngược xuống đất.',
    ],
    c: 1,
    e: 'Khi cây thiếu nước (thoát hơi nước > hút nước), tế bào khí khổng giảm độ trương nước làm khí khổng tự động đóng lại (hoặc khép nhỏ) để ngăn chặn sự mất nước thêm.',
  },

  // MÀN 79 (Vận dụng 81-90): Vận dụng tích hợp Hóa - Lý - Sinh trong trao đổi chất
  {
    q: 'Trong phương trình tổng quát của quá trình quang hợp: $6\\text{CO}_2 + 6\\text{H}_2\\text{O} \\xrightarrow{\\text{Ánh sáng, Diệp lục}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2$. Biết khối lượng phân tử của $\\text{CO}_2 = 44\\text{ amu}$, của glucose $\\text{C}_6\\text{H}_{12}\\text{O}_6 = 180\\text{ amu}$ và của $\\text{O}_2 = 32\\text{ amu}$ (tỉ lệ khối lượng $\\text{C}_6\\text{H}_{12}\\text{O}_6 : 6\\text{O}_2 = 180 : 192$). Nếu một khu rừng xanh tổng hợp được 180 kg chất hữu cơ (quy ra glucose) thì đã giải phóng vào bầu khí quyển bao nhiêu kilôgam khí oxygen?',
    o: ['96 kg khí oxygen', '180 kg khí oxygen', '192 kg khí oxygen', '264 kg khí oxygen'],
    c: 2,
    e: 'Theo tỉ lệ khối lượng trong phản ứng quang hợp: cứ tạo ra 180 phần khối lượng glucose ($\\text{C}_6\\text{H}_{12}\\text{O}_6$) thì giải phóng $6 \\times 32 = 192$ phần khối lượng khí $\\text{O}_2$. Vậy tổng hợp 180 kg glucose sẽ nhả ra 192 kg khí oxygen!',
  },
  {
    q: 'Một người trưởng thành trung bình mỗi giờ hô hấp cần sử dụng khoảng 32 gam khí oxygen. Dựa vào kết quả câu trên (cứ tổng hợp 180 gam glucose từ quang hợp thì cây xanh giải phóng 192 gam khí oxygen), lượng khí oxygen do cây xanh giải phóng khi tổng hợp được 180 gam glucose đủ cung cấp cho một người trưởng thành hô hấp trong bao nhiêu giờ?',
    o: ['3 giờ', '6 giờ', '9 giờ', '12 giờ'],
    c: 1,
    e: 'Số giờ hô hấp được cung cấp bởi 192 gam khí oxygen là: $192 / 32 = 6$ giờ.',
  },
  {
    q: 'Khi quan sát lát cắt ngang thân cây gỗ hai lá mầm lâu năm, thứ tự sắp xếp từ ngoài vào trong của phần vỏ và phần trụ dẫn là: Biểu bì/Bần → Vỏ → Mạch rây (Phloem) → Tầng sinh trụ → Mạch gỗ (Xylem) → Ruột. Vì sao khi một con thú rừng (như thỏ, dê hoặc chuột) gặm mất một vòng vỏ sâu quanh gốc cây thân gỗ vào mùa đông thì đến mùa xuân năm sau cả cây gỗ lớn có thể bị chết, dù phần gỗ cứng ở lõi vẫn còn nguyên?',
    o: [
      'Vì vết gặm làm cây bị ngã gãy.',
      'Vì mạch rây nằm ngay sát dưới lớp vỏ; khi bị gặm đứt hoàn toàn một vòng mạch rây quanh gốc, chất hữu cơ từ lá không thể vận chuyển xuống nuôi bộ rễ, làm bộ rễ bị đói chết dần, từ đó rễ không còn hút được nước và khoáng cung cấp lên trên khiến cả cây chết.',
      'Vì mạch gỗ nằm ở lớp vỏ ngoài cùng.',
      'Vì cây mất hết lá ngay khi bị gặm vỏ.',
    ],
    c: 1,
    e: 'Khi đứt toàn bộ vòng mạch rây quanh gốc thân chính, bộ rễ bị cắt đứt nguồn cung cấp chất hữu cơ từ lá chuyển xuống. Khi dự trữ ở rễ cạn kiệt, rễ chết vì không có nguyên liệu để hô hấp tế bào, kéo theo cả cây chết.',
  },
  {
    q: 'Tốc độ dòng máu chảy trong các loại mạch máu của hệ tuần hoàn người không giống nhau: ở Động mạch chủ tốc độ máu rất nhanh (~30 – 40 cm/s), ở Tĩnh mạch tốc độ máu trung bình (~15 – 20 cm/s), nhưng khi đi qua mạng lưới Mao mạch thì tốc độ máu chảy chậm nhất (chỉ khoảng 0,05 – 0,1 cm/s). Tại sao việc máu chảy cực chậm qua các mao mạch lại có ý nghĩa sinh học sống còn?',
    o: [
      'Để làm cho tim đỡ phải đập.',
      'Mao mạch có thành rất mỏng (chỉ gồm 1 lớp tế bào) và tổng tiết diện cực lớn; việc máu chảy thật chậm qua mao mạch tạo đủ thời gian để khí O₂ và chất dinh dưỡng khuếch tán từ máu sang tế bào, đồng thời nhận đầy đủ khí CO₂ và chất thải từ tế bào vào máu.',
      'Vì mao mạch không nối với tĩnh mạch.',
      'Để làm máu đông lại trong mao mạch.',
    ],
    c: 1,
    e: 'Sự trao đổi chất giữa máu và các tế bào cơ thể chỉ diễn ra tại mao mạch. Máu chảy chậm (0,5 mm/s) qua thành mao mạch cực mỏng giúp quá trình trao đổi khí và chất dinh dưỡng đạt hiệu suất cao nhất.',
  },
  {
    q: 'Trong một thí nghiệm khảo sát ảnh hưởng của nhiệt độ đến hô hấp ở thực vật (trong khoảng từ 0°C đến 45°C), đồ thị biểu diễn cường độ hô hấp theo nhiệt độ có dạng như thế nào?',
    o: [
      'Cường độ hô hấp giảm dần đều từ 0°C đến 45°C.',
      'Từ 0°C đến khoảng 30–35°C, khi nhiệt độ tăng thì cường độ hô hấp tăng mạnh đạt cực đại; nhưng khi nhiệt độ vượt quá 40–45°C thì cường độ hô hấp lại giảm mạnh xuống do nhiệt độ quá cao làm biến tính và phá hủy các enzyme hô hấp.',
      'Cường độ hô hấp không phụ thuộc vào nhiệt độ.',
      'Cường độ hô hấp tăng mãi đến 100°C.',
    ],
    c: 1,
    e: 'Mọi phản ứng của hô hấp tế bào đều do hệ thống enzyme (bản chất là protein) xúc tác. Nhiệt độ tăng đến ngưỡng tối ưu (~30–35°C) giúp enzyme hoạt động mạnh, nhưng trên 45–50°C protein enzyme bị biến tính mất hoạt tính.',
  },
  {
    q: 'Khi một học sinh ăn một miếng thịt gà luộc (thành phần chính là protein của gà), cơ thể học sinh không thể lấy nguyên vẹn phân tử protein của gà gắn trực tiếp vào cơ bắp của mình, mà phải trải qua hai giai đoạn trong quá trình chuyển hóa các chất là gì?',
    o: [
      'Đưa thẳng protein từ dạ dày lên phổi.',
      'Giai đoạn 1 (Phân giải ở hệ tiêu hóa): các enzyme phân giải protein phức tạp của thịt gà thành các đơn vị nhỏ là các amino acid rồi hấp thụ vào máu; Giai đoạn 2 (Tổng hợp ở tế bào): tế bào dùng các amino acid đó lắp ghép lại thành protein đặc trưng riêng của cơ thể người.',
      'Biến toàn bộ protein thành khí carbon dioxide ngay ở khoang miệng.',
      'Thải toàn bộ protein qua thận.',
    ],
    c: 1,
    e: 'Đây là bản chất của sự chuyển hóa vật chất trong cơ thể: tiêu hóa phân giải đại phân tử trong thức ăn thành các chất đơn giản (amino acid, glucose, acid béo) để hấp thụ vào máu, sau đó tế bào tổng hợp lại thành chất riêng của cơ thể.',
  },
  {
    q: 'Cường độ ánh sáng mà tại đó lượng khí $\\text{CO}_2$ cây hấp thụ vào cho quá trình quang hợp vừa đúng bằng lượng khí $\\text{CO}_2$ cây thải ra do quá trình hô hấp tế bào được các nhà sinh học gọi là "Điểm bù ánh sáng". Để một cây xanh có thể tích lũy thêm chất hữu cơ và lớn lên được theo thời gian, cường độ chiếu sáng trung bình ban ngày phải thỏa mãn điều kiện nào?',
    o: [
      'Luôn thấp hơn điểm bù ánh sáng.',
      'Bằng 0 (trong bóng tối hoàn toàn).',
      'Phải lớn hơn điểm bù ánh sáng (để lượng chất hữu cơ tổng hợp được từ quang hợp lớn hơn lượng chất hữu cơ bị phân giải do hô hấp).',
      'Luôn bằng đúng điểm bù ánh sáng suốt 24 giờ.',
    ],
    c: 2,
    e: 'Nếu ánh sáng chỉ ở mức điểm bù (Quang hợp = Hô hấp vào ban ngày), tính thêm ban đêm cây chỉ hô hấp thì tổng chất hữu cơ của cây sẽ bị hao hụt dần. Do đó ánh sáng ban ngày phải vượt trên điểm bù ánh sáng để cây có tích lũy ròng chất hữu cơ.',
  },
  {
    q: 'Ở người, sau khi máu đi qua hệ thống mao mạch bao quanh ruột non (vừa sau bữa ăn 1 giờ) và sau khi máu đi qua hệ thống mao mạch bao quanh các phế nang ở phổi, thành phần của máu thay đổi khác nhau như thế nào?',
    o: [
      'Máu qua ruột non giàu O₂ hơn, máu qua phổi giàu chất dinh dưỡng hơn.',
      'Máu sau khi đi qua mao mạch ruột non rất giàu các chất dinh dưỡng (nhưng nghèo O₂, giàu CO₂ do tế bào ruột đã hô hấp); còn máu sau khi đi qua mao mạch phổi thì rất giàu khí O₂ và nghèo khí CO₂ (máu đỏ tươi).',
      'Cả hai nơi đều làm máu mất hết chất dinh dưỡng.',
      'Máu qua phổi chứa nhiều tinh bột.',
    ],
    c: 1,
    e: 'Mao mạch ruột non là nơi hấp thụ chất dinh dưỡng vào máu (và tiêu thụ O₂ để hấp thụ chủ động); còn mao mạch phế nang ở phổi là nơi máu nhận O₂ và thải CO₂.',
  },
  {
    q: 'Bệnh xơ vữa động mạch và cao huyết áp ở người thường liên quan mật thiết đến thói quen ăn uống thừa một loại lipid có hại tích tụ tạo mảng bám làm hẹp lòng động mạch. Loại chất đó là:',
    o: [
      'Chất xơ từ rau xanh và vitamin C',
      'Cholesterol xấu và mỡ động vật bão hòa (ăn quá nhiều đồ chiên rán, mỡ động vật, nội tạng và ít vận động)',
      'Nước lọc tinh khiết',
      'Khoáng chất Calcium ở mức hợp lí',
    ],
    c: 1,
    e: 'Cholesterol dư thừa lắng đọng vào thành mạch máu tạo các mảng xơ vữa làm lòng động mạch bị thu hẹp, mất tính đàn hồi, gây tăng huyết áp và nguy cơ nhồi máu cơ tim, đột quỵ.',
  },
  {
    q: 'Khi thiết kế một hệ sinh thái khép kín trên trạm vũ trụ quốc tế (ISS) để phục vụ các nhà du hành vũ trụ làm việc dài ngày, việc trồng các buồng thực vật xanh chiếu sáng bằng đèn LED chuyên dụng mang lại chuỗi lợi ích kép nào về trao đổi chất?',
    o: [
      'Chỉ dùng để trang trí cho đẹp trạm vũ trụ.',
      'Thực vật vừa hấp thụ khí CO₂ do các phi hành gia thở ra, vừa giải phóng khí O₂ cho phi hành gia hít thở, lại vừa tạo ra sinh khối thực phẩm tươi (rau xanh, củ quả) và lọc sạch nước qua quá trình thoát hơi nước ngưng tụ.',
      'Làm tăng trọng lực trên trạm vũ trụ.',
      'Làm giảm tốc độ bay của trạm vũ trụ.',
    ],
    c: 1,
    e: 'Trong hệ thống hỗ trợ sự sống sinh học khép kín trên trạm vũ trụ, thực vật quang hợp thực hiện đồng thời 3 nhiệm vụ: tái tạo khí O₂ từ CO₂, sản xuất lương thực tươi và lọc nước tinh khiết qua hơi nước thoát ra từ lá.',
  },

  // MÀN 80 (Vận dụng nâng cao / Thử thách tổng hợp 91-100): Rừng Sự Sống
  {
    q: 'Một học sinh tiến hành thí nghiệm với 4 ống nghiệm trong suốt A, B, C, D đều chứa dung dịch chất chỉ thị màu BTB (Bromothymol Blue: có màu xanh lam khi môi trường ít CO₂, chuyển sang màu vàng khi môi trường có nhiều khí CO₂ hòa tan): Ống A chỉ có nước và chỉ thị; Ống B thả 1 con ốc nước nhỏ; Ống C thả 1 cành rong đuôi chó tươi; Ống D thả cả 1 con ốc nước nhỏ và 1 cành rong đuôi chó tươi. Cả 4 ống được đậy nút kín và đặt ngoài ánh sáng thích hợp trong 4 giờ. Kết quả màu sắc dung dịch trong ống nào chắc chắn chuyển sang màu VÀNG (do nồng độ CO₂ tăng cao)?',
    o: [
      'Ống C (chỉ có cành rong ngoài sáng)',
      'Ống B (chỉ có con ốc nước: ốc hô hấp thải ra khí CO₂ mà không có cây quang hợp hấp thụ nên CO₂ tích tụ làm dung dịch chuyển sang màu vàng)',
      'Ống A (không có sinh vật)',
      'Ống D (cành rong quang hợp mạnh ngoài sáng hấp thụ hết CO₂ do ốc thải ra)',
    ],
    c: 1,
    e: 'Ở Ống B chỉ có động vật (ốc nước) thực hiện hô hấp tế bào liên tục thải ra khí CO₂ vào nước mà không có thực vật quang hợp tiêu thụ, nên nồng độ CO₂ tăng cao làm chỉ thị chuyển sang màu vàng.',
  },
  {
    q: 'Nếu đem cả 4 ống nghiệm A, B, C, D ở câu trên đặt vào trong một TỦ TỐI hoàn toàn (không có ánh sáng) trong 4 giờ, thì những ống nghiệm nào sẽ có dung dịch chuyển sang màu VÀNG (nhiều khí CO₂)?',
    o: [
      'Chỉ có Ống B.',
      'Cả 3 ống B, C và D đều chuyển sang màu vàng (vì trong bóng tối cành rong không quang hợp được mà chỉ hô hấp thải CO₂ giống như con ốc; đặc biệt Ống D chuyển vàng nhanh nhất vì cả ốc lẫn rong đều thải CO₂!).',
      'Chỉ có Ống C.',
      'Không có ống nào chuyển màu vàng.',
    ],
    c: 1,
    e: 'Trong bóng tối, thực vật (rong đuôi chó) ngừng quang hợp nhưng vẫn hô hấp tế bào thải ra khí CO₂. Do đó cả Ống B (ốc), Ống C (rong) và Ống D (ốc + rong) đều tích tụ CO₂ chuyển sang màu vàng!',
  },
  {
    q: 'Một cây ngô trong suốt một vụ sinh trưởng (100 ngày) đã hút từ đất tổng cộng 200 kg nước. Trong đó, cây chỉ giữ lại 1,5% lượng nước này làm nguyên liệu cho quá trình quang hợp và cấu tạo nên các tế bào tươi của cơ thể cây. Hỏi lượng nước đã thoát ra ngoài không khí dưới dạng hơi nước qua lá của cây ngô này là bao nhiêu kilôgam?',
    o: ['3 kg', '100 kg', '197 kg', '185 kg'],
    c: 2,
    e: 'Lượng nước cây giữ lại = $1,5\\% \\times 200 = 3$ kg. Lượng nước đã thoát ra ngoài qua quá trình thoát hơi nước ở lá = $200 - 3 = 197$ kg (chiếm 98,5% tổng lượng nước hút vào).',
  },
  {
    q: 'Rệp cây (một loài côn trùng nhỏ hại cây trồng) có một chiếc vòi chích hút rất mảnh và dài. Các nhà sinh học quan sát thấy rệp cây luôn cắm sâu đầu vòi chích xuyên qua lớp biểu bì và mô mềm vỏ của thân cành non để tìm đúng vào một loại mạch dẫn có chứa dung dịch giàu đường saccharose và các amino acid với áp suất dương tự chảy vào miệng rệp. Theo em, rệp cây đã cắm vòi vào mạch nào của cây?',
    o: [
      'Mạch gỗ (Xylem) chứa nước và ion khoáng loãng.',
      'Mạch rây (Phloem) chứa dịch chất hữu cơ (đường saccharose, amino acid) được tổng hợp từ lá đang vận chuyển đi nuôi cây.',
      'Tế bào bần đã chết.',
      'Lỗ khí khổng.',
    ],
    c: 1,
    e: 'Dịch mạch rây (Phloem) chứa hàm lượng chất hữu cơ (đặc biệt là đường saccharose) rất cao được vận chuyển từ lá xuống; còn dịch mạch gỗ chỉ chứa nước và muối khoáng vô cơ loãng.',
  },
  {
    q: 'Một vận động viên chạy marathon tiêu thụ trung bình 1,5 lít khí oxygen trong mỗi phút chạy. Biết không khí hít vào chứa 21% thể tích là khí oxygen, còn không khí thở ra chứa 16% thể tích là khí oxygen (tức là cơ thể đã giữ lại $21\\% - 16\\% = 5\\%$ thể tích không khí hít vào làm lượng oxygen tiêu thụ). Vậy trong mỗi phút chạy, tổng thể tích không khí phải lưu thông qua phổi của vận động viên này là bao nhiêu lít?',
    o: ['15 lít/phút', '20 lít/phút', '30 lít/phút', '45 lít/phút'],
    c: 2,
    e: 'Vì mỗi lít không khí hít vào cơ thể chỉ hấp thụ được $21\\% - 16\\% = 5\\% = 0,05$ lít khí $\\text{O}_2$, nên để hấp thụ đủ 1,5 lít $\\text{O}_2$ trong 1 phút, tổng thể tích không khí thông khí qua phổi phải là: $V = 1,5 / 0,05 = 30$ lít/phút.',
  },
  {
    q: 'Tiếp nối bài toán vận động viên chạy marathon ở câu trên (tổng thể tích không khí thông khí qua phổi là 30 lít/phút): nếu trong lúc chạy, mỗi nhịp hít vào của vận động viên đưa được 1,2 lít không khí vào phổi, thì nhịp thở của vận động viên lúc đó là bao nhiêu nhịp/phút?',
    o: ['15 nhịp/phút', '20 nhịp/phút', '25 nhịp/phút', '36 nhịp/phút'],
    c: 2,
    e: 'Nhịp thở (số lần hít thở trong 1 phút) = Tổng thể tích thông khí phút / Thể tích khí 1 nhịp thở = $30 / 1,2 = 25$ nhịp/phút.',
  },
  {
    q: 'Các nhà khoa học làm thí nghiệm chiếu một dải ánh sáng Mặt Trời đã được tách qua lăng kính thành các vùng màu sắc khác nhau (Đỏ, Cam, Vàng, Lục, Lam, Chàm, Tím) có cùng cường độ năng lượng lên một sợi tảo lục nằm trong môi trường nước có chứa các vi khuẩn hiếu khí (loài vi khuẩn luôn bơi tụ tập về nơi có nhiều khí oxygen nhất). Sau 15 phút, người ta thấy vi khuẩn hiếu khí tập trung đông đúc nhất ở vùng tảo được chiếu ánh sáng Đỏ và ánh sáng Xanh tím, nhưng lại hầu như KHÔNG tập trung ở vùng tảo được chiếu ánh sáng màu Lục (xanh lá cây). Tại sao vùng chiếu ánh sáng màu Lục lại tạo ra ít khí oxygen nhất?',
    o: [
      'Vì ánh sáng màu lục làm chết sợi tảo.',
      'Vì chất diệp lục trong lục lạp hấp thụ mạnh ánh sáng vùng màu Đỏ và Xanh tím để quang hợp, nhưng lại phản xạ (không hấp thụ) ánh sáng màu Lục (đó cũng chính là lí do mắt ta nhìn thấy lá cây có màu xanh lục!), nên tại vùng ánh sáng lục cường độ quang hợp rất thấp.',
      'Vì vi khuẩn hiếu khí sợ màu xanh lá cây.',
      'Vì ánh sáng màu lục không truyền qua được nước.',
    ],
    c: 1,
    e: 'Đây là thí nghiệm nổi tiếng của Engelmann: Diệp lục có màu xanh lục vì nó phản xạ hầu hết tia sáng màu lục và chỉ hấp thụ mạnh tia sáng vùng Đỏ và Xanh tím để thực hiện quang hợp giải phóng O₂.',
  },
  {
    q: 'Ở người, máu chảy trong Động mạch thường là máu đỏ tươi (giàu khí $\\text{O}_2$) và máu chảy trong Tĩnh mạch thường là máu đỏ thẫm (nghèo $\\text{O}_2$, giàu $\\text{CO}_2$). Tuy nhiên, có một ngoại lệ duy nhất ở Vòng tuần hoàn nhỏ (vòng tuần hoàn phổi) là gì?',
    o: [
      'Không có ngoại lệ nào cả.',
      'Ở vòng tuần hoàn phổi: Động mạch phổi (dẫn máu từ tâm thất phải lên phổi) lại chứa máu đỏ thẫm giàu $\\text{CO}_2$, còn Tĩnh mạch phổi (dẫn máu từ phổi sau khi đã trao đổi khí về tâm nhĩ trái) lại chứa máu đỏ tươi giàu $\\text{O}_2$!',
      'Tĩnh mạch chủ chứa máu đỏ tươi.',
      'Động mạch chủ chứa máu đỏ thẫm.',
    ],
    c: 1,
    e: 'Định nghĩa Động mạch là mạch dẫn máu đi ra khỏi tim, Tĩnh mạch là mạch dẫn máu trở về tim. Do đó Động mạch phổi mang máu nghèo O₂ từ tim lên phổi để lọc, còn Tĩnh mạch phổi mang máu đã giàu O₂ từ phổi về tim để bơm đi nuôi cơ thể.',
  },
  {
    q: 'Khi phân tích dịch lọc ở đầu ống thận (nước tiểu đầu) và nước tiểu chính thức ở người khỏe mạnh bình thường, các bác sĩ nhận thấy trong nước tiểu đầu vẫn còn nhiều đường glucose và các amino acid, nhưng trong nước tiểu chính thức thì hoàn toàn KHÔNG còn glucose (0%). Nếu xét nghiệm nước tiểu chính thức của một bệnh nhân lại thấy xuất hiện nhiều đường glucose thì đó là dấu hiệu của bệnh lí nào và do quá trình nào bị quá tải?',
    o: [
      'Bệnh đau dạ dày do ruột non không tiêu hóa được đường.',
      'Bệnh tiểu đường (đái tháo đường): nồng độ glucose trong máu quá cao vượt quá ngưỡng tái hấp thụ tối đa của các ống thận, khiến ống thận không hấp thụ lại hết được glucose vào máu nên đường bị thải ra ngoài theo nước tiểu.',
      'Bệnh sỏi thận do uống nhiều nước lọc.',
      'Bệnh viêm phổi.',
    ],
    c: 1,
    e: 'Bình thường khi dịch lọc đi qua ống thận, 100% glucose được tế bào ống thận tái hấp thụ trả lại máu. Khi bị bệnh đái tháo đường, đường huyết quá cao vượt ngưỡng thận nên xuất hiện glucose trong nước tiểu.',
  },
  {
    q: 'Tổng hợp kiến thức Rừng Sự Sống: Phát biểu nào sau đây khái quát CHÍNH XÁC mối liên hệ thống nhất giữa các quá trình trao đổi chất và chuyển hóa năng lượng ở sinh vật?',
    o: [
      'Thực vật chỉ có quang hợp còn động vật chỉ có hô hấp tế bào.',
      'Quang hợp ở thực vật chuyển hóa quang năng thành hóa năng tạo nguồn chất hữu cơ và khí $\\text{O}_2$ cho toàn bộ sinh giới; cả thực vật và động vật đều thực hiện hô hấp tế bào ở ti thể để phân giải chất hữu cơ lấy năng lượng ATP cho hoạt động sống nhờ sự phối hợp nhịp nhàng giữa các hệ cơ quan trao đổi khí, vận chuyển (mạch gỗ/mạch rây hoặc hệ tuần hoàn), tiêu hóa và bài tiết.',
      'Sự thoát hơi nước ở lá cây là một quá trình lãng phí không mang lại lợi ích gì cho cây.',
      'Chuyển hóa năng lượng ở tế bào có thể diễn ra bình thường mà không cần trao đổi chất với môi trường.',
    ],
    c: 1,
    e: 'Phương án B tổng kết trọn vẹn bức tranh toàn cảnh về trao đổi chất và chuyển hóa năng lượng ở thực vật và động vật trong chương trình KHTN 7.',
  },
];

export const WORLD_8_QUESTIONS: Question[] = buildWorldQuestions(
  8,
  'Trao đổi chất và chuyển hóa năng lượng ở sinh vật',
  RAW_W8
);
