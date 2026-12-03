import { Question } from '../../types/game';
import { buildWorldQuestions, RawQ } from './helper';

const RAW_W10: RawQ[] = [
  // Levels 91-93: Nhận biết (30 câu)
  {
    question: 'Sinh sản ở sinh vật là gì?',
    options: [
      'Quá trình tạo ra những cá thể mới đảm bảo sự phát triển liên tục của loài',
      'Quá trình tăng kích thước và khối lượng của cơ thể sinh vật',
      'Quá trình thu nhận chất dinh dưỡng và thải chất cặn bã ra môi trường',
      'Quá trình phản ứng của sinh vật trước các kích thích từ môi trường'
    ],
    correctAnswer: 0,
    explanation: 'Sinh sản là quá trình tạo ra những cá thể mới mang đặc điểm đặc trưng của loài, đảm bảo sự tồn tại và phát triển liên tục của loài.'
  },
  {
    question: 'Có hai hình thức sinh sản chính ở sinh vật là gì?',
    options: [
      'Sinh sản vô tính và sinh sản hữu tính',
      'Sinh sản tự dưỡng và sinh sản dị dưỡng',
      'Sinh sản nguyên phân và sinh sản quang hợp',
      'Sinh sản hô hấp và sinh sản bài tiết'
    ],
    correctAnswer: 0,
    explanation: 'Ở sinh vật có hai hình thức sinh sản cơ bản là sinh sản vô tính (không có sự kết hợp giao tử) và sinh sản hữu tính (có sự kết hợp giao tử đực và cái).'
  },
  {
    question: 'Đặc điểm nào sau đây là của sinh sản vô tính?',
    options: [
      'Không có sự kết hợp giữa giao tử đực và giao tử cái, con sinh ra giống hệt cơ thể mẹ',
      'Có sự kết hợp giữa tinh trùng và trứng tạo thành hợp tử',
      'Con sinh ra có nhiều biến dị tổ hợp khác hoàn toàn bố mẹ',
      'Chỉ xảy ra ở các loài động vật có xương sống bậc cao'
    ],
    correctAnswer: 0,
    explanation: 'Sinh sản vô tính là hình thức sinh sản không có sự kết hợp của giao tử đực và giao tử cái, cơ thể con được hình thành từ một phần cơ thể mẹ nên giống hệt mẹ.'
  },
  {
    question: 'Sinh sản sinh dưỡng ở thực vật là hình thức cơ thể mới được tạo thành từ cơ quan nào?',
    options: [
      'Cơ quan sinh dưỡng của cây như rễ, thân, lá',
      'Hạt được tạo ra sau quá trình thụ tinh của hoa',
      'Nhị và nhụy của hoa lưỡng tính',
      'Hạt phấn bay theo gió sang đầu nhụy'
    ],
    correctAnswer: 0,
    explanation: 'Sinh sản sinh dưỡng là hình thức sinh sản vô tính ở thực vật, trong đó cây con được hình thành từ một phần cơ quan sinh dưỡng (rễ, thân, lá) của cây mẹ.'
  },
  {
    question: 'Cây thuốc bỏng (cây sống đời) thường sinh sản sinh dưỡng tự nhiên từ bộ phận nào?',
    options: ['Lá', 'Rễ củ', 'Thân bò', 'Hoa'],
    correctAnswer: 0,
    explanation: 'Lá cây thuốc bỏng khi rụng xuống đất ẩm sẽ mọc ra các chồi non ở mép lá và phát triển thành cây con hoàn chỉnh.'
  },
  {
    question: 'Cây khoai lang trong tự nhiên thường sinh sản sinh dưỡng bằng bộ phận nào?',
    options: ['Rễ củ và đoạn thân dây', 'Lá già rụng xuống', 'Hoa và quả khô', 'Bào tử dưới mặt lá'],
    correctAnswer: 0,
    explanation: 'Cây khoai lang có thể mọc chồi mới từ rễ củ (củ khoai lang) hoặc mọc rễ và chồi từ các đốt trên đoạn thân bò.'
  },
  {
    question: 'Cây khoai tây sinh sản sinh dưỡng tự nhiên chủ yếu bằng bộ phận nào?',
    options: ['Thân củ', 'Rễ chùm', 'Lá kép', 'Hạt trong quả'],
    correctAnswer: 0,
    explanation: 'Củ khoai tây thực chất là phần thân củ nằm dưới đất; trên vỏ củ có các mắt mang chồi nách có thể mọc thành cây khoai tây mới.'
  },
  {
    question: 'Phương pháp nhân giống vô tính nào thường dùng đoạn cành hoặc thân cắm xuống đất ẩm để ra rễ thành cây mới?',
    options: ['Giâm cành', 'Chiết cành', 'Ghép mắt', 'Thụ phấn nhân tạo'],
    correctAnswer: 0,
    explanation: 'Giâm cành là cắt một đoạn cành/thân bánh tẻ có đủ mắt chồi cắm vào đất ẩm (như sắn, mía, rau ngót, hoa hồng) để cành tự ra rễ và phát triển thành cây mới.'
  },
  {
    question: 'Phương pháp làm cho cành ra rễ ngay trên cây mẹ rồi mới cắt đem trồng gọi là gì?',
    options: ['Chiết cành', 'Giâm cành', 'Ghép cành', 'Gieo hạt'],
    correctAnswer: 0,
    explanation: 'Chiết cành là bóc một khoanh vỏ trên cành của cây mẹ, bó bầu đất ẩm quanh vết cắt để cành ra rễ ngay trên cây rồi mới cắt rời đem trồng.'
  },
  {
    question: 'Loài động vật nào sau đây có khả năng sinh sản vô tính bằng hình thức nảy chồi?',
    options: ['Thủy tức và san hô', 'Chim bồ câu và gà', 'Cá chép và ếch đồng', 'Mèo và thỏ'],
    correctAnswer: 0,
    explanation: 'Thủy tức và san hô là những động vật bậc thấp sinh sản vô tính bằng cách mọc chồi từ cơ thể mẹ.'
  },
  {
    question: 'Hình thức thằn lằn (thạch sùng) mọc lại chiếc đuôi bị đứt có phải là sinh sản vô tính không?',
    options: [
      'Không, vì chiếc đuôi đứt ra không phát triển thành một cơ thể thằn lằn mới',
      'Có, vì từ một con thằn lằn đã tạo ra thêm hai con thằn lằn con',
      'Có, vì đây là hình thức sinh sản hữu tính qua trứng',
      'Không, vì thằn lằn là thực vật hạt kín'
    ],
    correctAnswer: 0,
    explanation: 'Đây chỉ là hiện tượng tái sinh bộ phận bị mất của cơ thể, không tạo ra cá thể mới nên không phải là sinh sản.'
  },
  {
    question: 'Sinh sản hữu tính là hình thức sinh sản có sự tham gia của quá trình nào?',
    options: [
      'Sự kết hợp giữa giao tử đực và giao tử cái tạo thành hợp tử',
      'Sự phân đôi của một tế bào mẹ thành hai tế bào con giống hệt nhau',
      'Sự mọc chồi từ lá hoặc rễ củ của cây mẹ',
      'Sự đứt đoạn thân của giun dẹp'
    ],
    correctAnswer: 0,
    explanation: 'Bản chất của sinh sản hữu tính là có quá trình giảm phân tạo giao tử và thụ tinh kết hợp giao tử đực với giao tử cái tạo thành hợp tử.'
  },
  {
    question: 'Ở thực vật có hoa, cơ quan sinh sản của cây là bộ phận nào?',
    options: ['Hoa, quả và hạt', 'Rễ, thân và lá', 'Lông hút và mạch gỗ', 'Khí khổng và lục lạp'],
    correctAnswer: 0,
    explanation: 'Hoa (sau đó tạo thành quả và hạt) là cơ quan sinh sản hữu tính của thực vật hạt kín (thực vật có hoa).'
  },
  {
    question: 'Bộ phận sinh sản đực của hoa gồm những phần nào?',
    options: [
      'Nhị hoa (gồm chỉ nhị và bao phấn chứa hạt phấn)',
      'Nhụy hoa (gồm đầu nhụy, vòi nhụy và bầu nhụy)',
      'Đài hoa và tràng hoa (cánh hoa)',
      'Cuống hoa và đế hoa'
    ],
    correctAnswer: 0,
    explanation: 'Nhị là cơ quan sinh sản đực của hoa, bao gồm chỉ nhị và bao phấn (bên trong chứa các hạt phấn mang giao tử đực).'
  },
  {
    question: 'Bộ phận sinh sản cái của hoa là nhụy hoa, bao gồm các thành phần nào?',
    options: [
      'Đầu nhụy, vòi nhụy và bầu nhụy (chứa noãn)',
      'Chỉ nhị và bao phấn',
      'Lá đài và cánh hoa',
      'Rễ cọc và thân gỗ'
    ],
    correctAnswer: 0,
    explanation: 'Nhụy hoa gồm đầu nhụy, vòi nhụy và bầu nhụy; bên trong bầu nhụy chứa noãn mang giao tử cái (trứng).'
  },
  {
    question: 'Hoa lưỡng tính là hoa có đặc điểm gì?',
    options: [
      'Trên cùng một bông hoa có cả nhị và nhụy',
      'Trên một bông hoa chỉ có nhị hoặc chỉ có nhụy',
      'Hoa không có cánh hoa và không có đài hoa',
      'Hoa chỉ nở vào ban đêm'
    ],
    correctAnswer: 0,
    explanation: 'Hoa lưỡng tính (như hoa bưởi, hoa cải, hoa dâm bụt) có đồng thời cả bộ phận sinh sản đực (nhị) và bộ phận sinh sản cái (nhụy).'
  },
  {
    question: 'Cây nào sau đây có hoa đơn tính (hoa đực và hoa cái riêng biệt)?',
    options: [
      'Cây bí ngô (hoặc mướp, dưa chuột)',
      'Cây hoa bưởi',
      'Cây hoa hồng',
      'Cây lúa nước'
    ],
    correctAnswer: 0,
    explanation: 'Các cây họ bầu bí (bí ngô, mướp, bầu, dưa chuột) có hoa đơn tính: hoa đực chỉ có nhị, hoa cái chỉ có nhụy (dưới hoa cái có bầu quả nhỏ).'
  },
  {
    question: 'Hiện tượng hạt phấn tiếp xúc với đầu nhụy của hoa được gọi là gì?',
    options: ['Thụ phấn', 'Thụ tinh', 'Nảy mầm', 'Quang hợp'],
    correctAnswer: 0,
    explanation: 'Thụ phấn là hiện tượng hạt phấn từ bao phấn chuyển đến tiếp xúc với đầu nhụy.'
  },
  {
    question: 'Sau khi thụ tinh ở thực vật có hoa, bộ phận nào của hoa sẽ phát triển thành hạt?',
    options: ['Noãn đã thụ tinh', 'Bầu nhụy', 'Cánh hoa', 'Bao phấn'],
    correctAnswer: 0,
    explanation: 'Sau khi thụ tinh, hợp tử phát triển thành phôi, noãn phát triển thành hạt chứa phôi, còn bầu nhụy phát triển thành quả chứa hạt.'
  },
  {
    question: 'Sau khi thụ tinh ở thực vật có hoa, bộ phận nào phát triển thành quả?',
    options: ['Bầu nhụy', 'Hạt phấn', 'Đài hoa', 'Chỉ nhị'],
    correctAnswer: 0,
    explanation: 'Bầu nhụy lớn lên và biến đổi thành quả, có vai trò bảo vệ hạt và giúp phát tán hạt.'
  },
  {
    question: 'Ở động vật sinh sản hữu tính, tế bào sinh dục đực và tế bào sinh dục cái được gọi là gì?',
    options: [
      'Tinh trùng (giao tử đực) và trứng (giao tử cái)',
      'Hạt phấn và noãn cầu',
      'Bào tử và chồi non',
      'Hồng cầu và bạch cầu'
    ],
    correctAnswer: 0,
    explanation: 'Ở động vật, giao tử đực là tinh trùng và giao tử cái là tế bào trứng; khi thụ tinh chúng kết hợp tạo thành hợp tử.'
  },
  {
    question: 'Loài động vật nào sau đây đẻ trứng?',
    options: ['Gà, vịt, chim bồ câu, cá chép', 'Chó, mèo, trâu, bò', 'Thỏ, lợn, cá voi', 'Khỉ, voi, hổ'],
    correctAnswer: 0,
    explanation: 'Các loài chim (gà, vịt, bồ câu), cá chép, ếch đồng sinh sản hữu tính theo hình thức đẻ trứng.'
  },
  {
    question: 'Loài động vật nào sau đây đẻ con và nuôi con bằng sữa mẹ?',
    options: ['Cá voi và mèo', 'Cá chép và cá rô phi', 'Chim cánh cụt và đà điểu', 'Ếch đồng và thằn lằn'],
    correctAnswer: 0,
    explanation: 'Cá voi và mèo đều thuộc lớp Thú (Động vật có vú), phôi phát triển trong tử cung mẹ, đẻ con và nuôi con bằng sữa mẹ.'
  },
  {
    question: 'Yếu tố môi trường nào ảnh hưởng trực tiếp đến sự thụ phấn của các loài hoa thụ phấn nhờ gió và côn trùng?',
    options: [
      'Gió, nhiệt độ, độ ẩm và sự có mặt của côn trùng thụ phấn',
      'Chỉ có độ mặn của nước biển',
      'Chỉ có từ trường của nam châm vĩnh cửu',
      'Chỉ có tần số âm thanh trong phòng kín'
    ],
    correctAnswer: 0,
    explanation: 'Gió, nhiệt độ, mưa, độ ẩm không khí và số lượng côn trùng ảnh hưởng trực tiếp đến hiệu quả thụ phấn và đậu quả ở thực vật.'
  },
  {
    question: 'Trong cơ thể đa bào, vì sao nói cơ thể sinh vật là một khối thống nhất?',
    options: [
      'Vì các tế bào, mô, cơ quan và hệ cơ quan luôn phối hợp hoạt động chặt chẽ với nhau',
      'Vì mỗi cơ quan trong cơ thể hoạt động hoàn toàn độc lập, không liên quan đến nhau',
      'Vì cơ thể sinh vật chỉ được cấu tạo từ một tế bào duy nhất',
      'Vì sinh vật không cần trao đổi chất với môi trường bên ngoài'
    ],
    correctAnswer: 0,
    explanation: 'Cơ thể là một khối thống nhất vì mọi hoạt động sống (trao đổi chất, cảm ứng, sinh trưởng, sinh sản) đều có sự phối hợp nhịp nhàng giữa các cơ quan dưới sự điều khiển của hệ thần kinh và thể dịch.'
  },
  {
    question: '[Tổng hợp Hóa học] Hạt nào trong nguyên tử mang điện tích dương?',
    options: ['Proton', 'Electron', 'Neutron', 'Phân tử nước'],
    correctAnswer: 0,
    explanation: 'Trong nguyên tử, hạt proton trong hạt nhân mang điện tích dương (+1), electron ở vỏ mang điện âm (-1), còn neutron không mang điện.'
  },
  {
    question: '[Tổng hợp Hóa học] Trong bảng tuần hoàn, các nguyên tố trong cùng một chu kì có đặc điểm chung nào?',
    options: [
      'Có cùng số lớp electron trong nguyên tử',
      'Có cùng số hạt neutron trong hạt nhân',
      'Có cùng khối lượng nguyên tử bằng nhau',
      'Đều là các khí hiếm ở điều kiện thường'
    ],
    correctAnswer: 0,
    explanation: 'Số thứ tự của chu kì bằng đúng số lớp electron của nguyên tử các nguyên tố thuộc chu kì đó.'
  },
  {
    question: '[Tổng hợp Vật lý] Công thức tính tốc độ chuyển động của một vật là gì?',
    options: ['v = s / t', 'v = s × t', 'v = t / s', 'v = s + t'],
    correctAnswer: 0,
    explanation: 'Tốc độ chuyển động bằng quãng đường đi được chia cho thời gian đi quãng đường đó: v = s / t.'
  },
  {
    question: '[Tổng hợp Vật lý] Đơn vị đo tần số dao động của nguồn âm là gì?',
    options: ['Héc (Hz)', 'Đêxiben (dB)', 'Mét trên giây (m/s)', 'Độ C (°C)'],
    correctAnswer: 0,
    explanation: 'Số dao động trong 1 giây gọi là tần số, có đơn vị đo là Héc (kí hiệu Hz).'
  },
  {
    question: '[Tổng hợp Vật lý] Theo định luật phản xạ ánh sáng, góc phản xạ có mối quan hệ thế nào với góc tới?',
    options: [
      'Góc phản xạ luôn bằng góc tới (i\' = i)',
      'Góc phản xạ luôn gấp đôi góc tới',
      'Góc phản xạ luôn bằng 0° với mọi tia tới',
      'Góc phản xạ luôn lớn hơn góc tới 45°'
    ],
    correctAnswer: 0,
    explanation: 'Định luật phản xạ ánh sáng khẳng định tia phản xạ nằm trong mặt phẳng tới và góc phản xạ bằng góc tới (i\' = i).'
  },

  // Levels 94-96: Thông hiểu (30 câu)
  {
    question: 'Vì sao các cây con được tạo ra bằng phương pháp chiết cành hoặc giâm cành lại giữ nguyên được các đặc tính tốt của cây mẹ?',
    options: [
      'Vì đây là sinh sản vô tính, cây con phát triển từ tế bào sinh dưỡng của cây mẹ nên có bộ vật chất di truyền giống hệt mẹ',
      'Vì cây con được thụ phấn chéo từ nhiều cây bố khác nhau trong vườn',
      'Vì đất bó bầu chiết làm thay đổi hoàn toàn giống cây ban đầu',
      'Vì cây con không cần quang hợp mà chỉ lấy đường từ bầu đất'
    ],
    correctAnswer: 0,
    explanation: 'Trong sinh sản vô tính (giâm, chiết, nuôi cấy mô), không có sự pha trộn vật chất di truyền qua thụ tinh nên cây con giữ nguyên đặc tính di truyền của cây mẹ.'
  },
  {
    question: 'Phương pháp chiết cành thường có ưu điểm gì nổi bật so với trồng cây ăn quả từ hạt?',
    options: [
      'Cây con giữ nguyên phẩm chất quả ngon của cây mẹ và sớm ra hoa kết quả hơn trồng từ hạt',
      'Cây chiết có bộ rễ cọc ăn sâu hơn cây trồng từ hạt rất nhiều',
      'Một cành chiết có thể tạo ra hàng triệu cây con cùng lúc chỉ trong 1 ngày',
      'Cây chiết không bao giờ cần tưới nước hay bón phân'
    ],
    correctAnswer: 0,
    explanation: 'Trồng cây ăn quả (cam, bưởi, nhãn, vải) bằng cành chiết giúp giữ nguyên đặc tính quả ngon của cây mẹ và rút ngắn thời gian sinh trưởng, nhanh cho thu hoạch.'
  },
  {
    question: 'Trong phương pháp ghép cây (ghép mắt hoặc ghép cành), người ta thường chọn gốc ghép và cành ghép như thế nào?',
    options: [
      'Gốc ghép có bộ rễ khỏe, chống chịu sâu bệnh tốt; cành ghép lấy từ cây có năng suất cao, phẩm chất quả thơm ngon',
      'Gốc ghép là cây thân thảo yếu ớt; cành ghép là cây dại có quả chua chát',
      'Gốc ghép và cành ghép không cần tiếp xúc phần vỏ và tượng tầng với nhau',
      'Cành ghép là một chiếc lá khô đã rụng khỏi cây'
    ],
    correctAnswer: 0,
    explanation: 'Ghép cây kết hợp được ưu thế bộ rễ khỏe, chịu hạn/chịu bệnh tốt của gốc ghép với phẩm chất quả ngon, năng suất cao của cành/mắt ghép.'
  },
  {
    question: 'Phương pháp nuôi cấy tế bào và mô thực vật (nhân giống in vitro) có ưu điểm vượt trội nào?',
    options: [
      'Tạo ra số lượng lớn cây con đồng nhất, sạch bệnh trong thời gian ngắn từ một mẫu mô nhỏ',
      'Tạo ra các cây con mỗi cây có một màu hoa và hình dạng lá khác hẳn nhau',
      'Không cần điều kiện vô trùng và không cần chất dinh dưỡng',
      'Chỉ áp dụng được cho các loài động vật có vú'
    ],
    correctAnswer: 0,
    explanation: 'Nuôi cấy mô thực vật giúp nhân nhanh các giống cây quý hiếm (hoa lan, chuối, khoai tây) với hệ số nhân giống rất cao, cây con đồng đều và sạch bệnh.'
  },
  {
    question: 'So với sinh sản vô tính, sinh sản hữu tính có ưu thế quan trọng nào đối với sự tiến hóa và thích nghi của loài?',
    options: [
      'Tạo ra đời con đa dạng về đặc điểm di truyền, giúp loài dễ thích nghi khi điều kiện môi trường sống thay đổi',
      'Không cần có sự kết hợp giao tử đực và giao tử cái nên tiết kiệm năng lượng tuyệt đối',
      'Tất cả các cá thể con sinh ra đều giống hệt nhau 100% như bản sao',
      'Chỉ cần một cá thể đơn độc cũng luôn đẻ được con trong mọi trường hợp ở thú'
    ],
    correctAnswer: 0,
    explanation: 'Sự kết hợp giao tử của bố và mẹ trong sinh sản hữu tính tạo ra nhiều biến dị tổ hợp, giúp quần thể đa dạng và tăng khả năng thích nghi với môi trường biến đổi.'
  },
  {
    question: 'Sự khác nhau cơ bản giữa tự thụ phấn và thụ phấn chéo (giao phấn) ở thực vật là gì?',
    options: [
      'Tự thụ phấn xảy ra trên cùng một hoa hoặc các hoa cùng một cây; thụ phấn chéo là hạt phấn từ hoa cây này chuyển sang đầu nhụy hoa của cây khác cùng loài',
      'Tự thụ phấn cần côn trùng còn thụ phấn chéo không cần bất kì tác nhân nào',
      'Tự thụ phấn chỉ xảy ra ở hoa đơn tính đực',
      'Thụ phấn chéo là hạt phấn rơi xuống rễ cây để tạo thành củ'
    ],
    correctAnswer: 0,
    explanation: 'Tự thụ phấn là hạt phấn rơi trên đầu nhụy của chính hoa đó (hoặc hoa khác trên cùng cây); giao phấn là hạt phấn từ cây này chuyển sang nhụy hoa của cây khác cùng loài.'
  },
  {
    question: 'Những loài hoa thụ phấn nhờ côn trùng (như hoa bưởi, hoa cam, hoa hồng) thường có đặc điểm thích nghi nào?',
    options: [
      'Tràng hoa có màu sắc sặc sỡ, có hương thơm, có tuyến mật và hạt phấn có gai hoặc chất dính',
      'Hoa không có cánh hoa, không màu, không mùi và hạt phấn cực nhẹ, khô',
      'Hoa chỉ nở dưới đáy biển sâu nơi không có côn trùng',
      'Đầu nhụy nhẵn bóng không có chất dịch dính'
    ],
    correctAnswer: 0,
    explanation: 'Màu sắc sặc sỡ, hương thơm và mật ngọt giúp thu hút ong, bướm; hạt phấn có chất dính dễ bám vào lông côn trùng để truyền sang hoa khác.'
  },
  {
    question: 'Những loài hoa thụ phấn nhờ gió (như hoa ngô, hoa lúa, hoa phi lao) thường có đặc điểm nào?',
    options: [
      'Hoa thường tập trung ở ngọn cây, bao hoa tiêu giảm, hạt phấn rất nhiều, nhỏ, nhẹ và đầu nhụy thường có nhiều lông dính',
      'Cánh hoa rất to, màu đỏ rực và tiết nhiều mật ngọt',
      'Hạt phấn rất to, nặng và dính chặt vào đáy cánh hoa',
      'Hoa nằm sâu dưới mặt đất'
    ],
    correctAnswer: 0,
    explanation: 'Hoa thụ phấn nhờ gió có hạt phấn nhỏ, nhẹ, khô để dễ bay theo gió; đầu nhụy có lông hoặc chất dính để dễ bắt giữ hạt phấn trong không khí.'
  },
  {
    question: 'Phân biệt chính xác giữa quá trình thụ phấn và quá trình thụ tinh ở thực vật có hoa?',
    options: [
      'Thụ phấn là hạt phấn tiếp xúc đầu nhụy; thụ tinh là giao tử đực (trong ống phấn) kết hợp với giao tử cái (trong noãn) tạo thành hợp tử',
      'Thụ phấn xảy ra bên trong bầu nhụy, còn thụ tinh xảy ra ở ngoài không khí',
      'Thụ tinh luôn diễn ra trước khi hạt phấn rơi vào đầu nhụy',
      'Thụ phấn và thụ tinh là hai tên gọi của cùng một hiện tượng hạt nảy mầm'
    ],
    correctAnswer: 0,
    explanation: 'Thụ phấn là bước hạt phấn bám lên đầu nhụy. Sau đó hạt phấn nảy mầm thành ống phấn dẫn giao tử đực vào noãn kết hợp với trứng (thụ tinh) tạo hợp tử.'
  },
  {
    question: 'Vì sao khi trồng ngô hoặc trồng bầu, bí trong những ngày lặng gió hoặc ít côn trùng, người nông dân thường tiến hành thụ phấn bổ sung (thụ phấn nhân tạo)?',
    options: [
      'Để tăng tỉ lệ hoa được thụ phấn và thụ tinh, giúp bắp ngô đầy hạt hoặc cây bầu bí đậu được nhiều quả, tăng năng suất',
      'Để làm cho cây ngô ngừng ra quả và chỉ phát triển lá',
      'Để biến cây bầu bí thành cây thân gỗ lâu năm',
      'Để hạt ngô không còn chứa tinh bột nữa'
    ],
    correctAnswer: 0,
    explanation: 'Thụ phấn nhân tạo giúp chủ động đưa hạt phấn đến đầu nhụy khi điều kiện tự nhiên (gió, côn trùng) không thuận lợi, từ đó nâng cao tỉ lệ đậu quả và hạt.'
  },
  {
    question: 'Trong chăn nuôi cá mè, cá trắm hoặc ếch, người ta tiêm hormone sinh sản (hoặc dịch chiết tuyến yên) cho cá bố mẹ nhằm mục đích gì?',
    options: [
      'Kích thích trứng và tinh trùng chín hàng loạt để chủ động cho cá đẻ và thụ tinh nhân tạo, tăng hiệu quả nhân giống',
      'Làm cho cá ngừng bơi và ngủ đông suốt mùa hè',
      'Làm cho cá chuyển từ hô hấp bằng mang sang hô hấp bằng phổi',
      'Làm cho cá không cần ăn thức ăn mà vẫn lớn nhanh'
    ],
    correctAnswer: 0,
    explanation: 'Hormone sinh sản điều hòa quá trình chín và rụng trứng; tiêm hormone giúp đồng loạt hóa thời điểm sinh sản để thực hiện thụ tinh nhân tạo đạt tỉ lệ nở cao.'
  },
  {
    question: 'Khi bạn học sinh chạy bộ nhanh trên sân trường, nhịp tim và nhịp thở đều tăng lên, đồng thời cơ thể toát mồ hôi. Hiện tượng này chứng minh điều gì?',
    options: [
      'Sự phối hợp thống nhất giữa hệ vận động, hệ tuần hoàn, hệ hô hấp, hệ bài tiết và hệ thần kinh trong cơ thể',
      'Các hệ cơ quan đang hoạt động rối loạn và không liên quan gì đến việc chạy bộ',
      'Chỉ có hệ vận động làm việc, còn tim và phổi đang nghỉ ngơi',
      'Toát mồ hôi là do da tự quang hợp dưới ánh nắng'
    ],
    correctAnswer: 0,
    explanation: 'Khi cơ xương vận động mạnh cần nhiều năng lượng và O2, hệ hô hấp và tuần hoàn phải tăng hoạt động để cung cấp O2, dưỡng chất và thải CO2; hệ bài tiết toát mồ hôi để điều hòa thân nhiệt.'
  },
  {
    question: 'Ở thực vật, hoạt động thoát hơi nước ở lá, hút nước và muối khoáng ở rễ, và quang hợp ở lục lạp có mối quan hệ với nhau như thế nào?',
    options: [
      'Thoát hơi nước ở lá tạo động lực hút nước ở rễ; nước được dẫn lên lá làm nguyên liệu cho quang hợp; chất hữu cơ do quang hợp tạo ra lại nuôi sống rễ',
      'Nếu rễ bị đứt hết lông hút thì lá vẫn quang hợp bình thường suốt nhiều tháng',
      'Thoát hơi nước ở lá chỉ làm hại cây và không liên quan gì đến việc hút nước của rễ',
      'Rễ cây tự tổng hợp được chất hữu cơ nhờ ánh sáng mặt trời dưới lòng đất'
    ],
    correctAnswer: 0,
    explanation: 'Ba quá trình này gắn bó mật thiết với nhau, thể hiện tính thống nhất trong cơ thể thực vật giữa rễ, thân và lá.'
  },
  {
    question: '[Tổng hợp Hóa học] Vì sao nguyên tử ở trạng thái cơ bản luôn trung hòa về điện?',
    options: [
      'Vì số hạt proton mang điện dương trong hạt nhân bằng đúng số hạt electron mang điện âm ở lớp vỏ',
      'Vì số hạt proton bằng số hạt neutron trong hạt nhân',
      'Vì cả ba loại hạt proton, neutron, electron đều không mang điện',
      'Vì electron nằm cố định bên trong hạt nhân nguyên tử'
    ],
    correctAnswer: 0,
    explanation: 'Điện tích của 1 proton là +1, của 1 electron là -1; trong nguyên tử số proton luôn bằng số electron nên tổng điện tích bằng 0.'
  },
  {
    question: '[Tổng hợp Hóa học] Phân biệt đúng đơn chất và hợp chất trong các phát biểu sau:',
    options: [
      'Đơn chất được tạo nên từ 1 nguyên tố hóa học (như O2, Cu), còn hợp chất được tạo nên từ 2 nguyên tố hóa học trở lên (như H2O, CO2)',
      'Đơn chất luôn là chất khí, còn hợp chất luôn là chất rắn',
      'Nước (H2O) là đơn chất vì chỉ có một loại phân tử nước',
      'Khí oxygen (O2) là hợp chất vì có 2 nguyên tử trong một phân tử'
    ],
    correctAnswer: 0,
    explanation: 'Căn cứ phân biệt đơn chất và hợp chất là số nguyên tố hóa học tạo nên chất đó: 1 nguyên tố là đơn chất, từ 2 nguyên tố trở lên là hợp chất.'
  },
  {
    question: '[Tổng hợp Hóa học] Liên kết ion và liên kết cộng hóa trị khác nhau cơ bản ở điểm nào?',
    options: [
      'Liên kết ion hình thành do lực hút tĩnh điện giữa các ion trái dấu (nhường - nhận electron); liên kết cộng hóa trị hình thành bằng sự dùng chung electron',
      'Liên kết ion chỉ có ở các chất khí phi kim như H2, O2',
      'Liên kết cộng hóa trị là sự nhường hẳn proton từ hạt nhân này sang hạt nhân khác',
      'Hai loại liên kết này hoàn toàn giống hệt nhau'
    ],
    correctAnswer: 0,
    explanation: 'Kim loại điển hình kết hợp với phi kim điển hình thường nhường - nhận electron tạo liên kết ion; các phi kim kết hợp với nhau thường góp chung electron tạo liên kết cộng hóa trị.'
  },
  {
    question: '[Tổng hợp Vật lý] Trên đồ thị quãng đường – thời gian (s – t) của chuyển động thẳng, độ dốc của đường biểu diễn cho biết điều gì?',
    options: [
      'Đường biểu diễn càng dốc lên thì tốc độ chuyển động của vật càng lớn; đường nằm ngang song song trục thời gian thì vật đứng yên',
      'Đường biểu diễn nằm ngang cho biết vật đang chuyển động với tốc độ lớn nhất',
      'Đường biểu diễn càng dốc thì vật chuyển động càng chậm',
      'Đồ thị s – t chỉ cho biết khối lượng của vật, không cho biết tốc độ'
    ],
    correctAnswer: 0,
    explanation: 'Vì v = Δs / Δt nên trên đồ thị s – t, độ dốc càng lớn thì trong cùng khoảng thời gian vật đi được quãng đường càng dài (tốc độ càng lớn).'
  },
  {
    question: '[Tổng hợp Vật lý] Hãy phân biệt nguyên nhân làm thay đổi độ cao và độ to của âm thanh?',
    options: [
      'Độ cao của âm phụ thuộc vào tần số dao động (tần số càng lớn âm càng bổng); độ to của âm phụ thuộc vào biên độ dao động (biên độ càng lớn âm càng to)',
      'Độ cao phụ thuộc vào biên độ, còn độ to phụ thuộc vào tần số dao động',
      'Cả độ cao và độ to chỉ phụ thuộc vào nhiệt độ của phòng học',
      'Âm có tần số càng lớn thì truyền đi trong chân không càng nhanh'
    ],
    correctAnswer: 0,
    explanation: 'Tần số quyết định độ cao (bổng/trầm) của âm; biên độ dao động quyết định độ to (to/nhỏ) của âm.'
  },
  {
    question: '[Tổng hợp Vật lý] Ảnh của một vật tạo bởi gương phẳng có những tính chất nào sau đây?',
    options: [
      'Là ảnh ảo không hứng được trên màn chắn, có độ lớn bằng vật và khoảng cách từ ảnh đến gương bằng khoảng cách từ vật đến gương',
      'Là ảnh thật hứng được trên màn chắn và lớn gấp đôi vật',
      'Là ảnh ảo nhỏ hơn vật và nằm ngay trên bề mặt gương',
      'Là ảnh thật nằm phía trước gương cùng phía với vật'
    ],
    correctAnswer: 0,
    explanation: 'Gương phẳng luôn tạo ảnh ảo, bằng vật và đối xứng với vật qua mặt gương.'
  },
  {
    question: '[Tổng hợp Vật lý] Vì sao nam châm điện lại được ứng dụng rộng rãi hơn nam châm vĩnh cửu trong các cần cẩu bốc dỡ sắt thép phế liệu?',
    options: [
      'Vì có thể bật dòng điện để tạo lực từ rất mạnh hút sắt thép và ngắt dòng điện để nam châm mất từ tính, nhả sắt thép ra dễ dàng',
      'Vì nam châm điện không cần dòng điện mà vẫn hút được cả nhựa và gỗ',
      'Vì nam châm vĩnh cửu không thể hút được sắt thép',
      'Vì nam châm điện có khối lượng bằng không'
    ],
    correctAnswer: 0,
    explanation: 'Ưu điểm lớn của nam châm điện là điều khiển được việc có hoặc mất từ tính bằng cách đóng/ngắt dòng điện và thay đổi được độ mạnh từ trường.'
  },
  {
    question: '[Tổng hợp Sinh học] Quang hợp và hô hấp tế bào có mối quan hệ với nhau như thế nào?',
    options: [
      'Là hai quá trình trái ngược nhưng thống nhất: sản phẩm của quang hợp (chất hữu cơ, O2) là nguyên liệu của hô hấp tế bào, và sản phẩm của hô hấp (CO2, H2O) là nguyên liệu của quang hợp',
      'Hai quá trình này hoàn toàn giống hệt nhau về nguyên liệu và sản phẩm',
      'Cây xanh chỉ quang hợp mà không bao giờ hô hấp tế bào',
      'Hô hấp tế bào chỉ xảy ra ở lá cây khi có ánh sáng mặt trời'
    ],
    correctAnswer: 0,
    explanation: 'Quang hợp tích lũy năng lượng ánh sáng vào chất hữu cơ và giải phóng O2; hô hấp tế bào phân giải chất hữu cơ giải phóng năng lượng ATP cho tế bào hoạt động.'
  },
  {
    question: '[Tổng hợp Sinh học] Sự sinh trưởng của thực vật nhờ hoạt động của mô phân sinh đỉnh và mô phân sinh bên khác nhau như thế nào?',
    options: [
      'Mô phân sinh đỉnh giúp thân và rễ dài ra; mô phân sinh bên giúp thân và rễ to (dày) lên theo đường kính',
      'Mô phân sinh đỉnh làm thân cây to ra, còn mô phân sinh bên làm thân cây dài ra',
      'Mô phân sinh chỉ có ở động vật có xương sống, không có ở thực vật',
      'Cây tre và cây lúa có mô phân sinh bên phát triển mạnh hơn cây thân gỗ'
    ],
    correctAnswer: 0,
    explanation: 'Mô phân sinh đỉnh nằm ở ngọn thân và chóp rễ làm tăng chiều dài; mô phân sinh bên nằm ở thân/rễ cây hai lá mầm làm tăng đường kính.'
  },
  {
    question: 'Vì sao các loài động vật đẻ con (như thú) thường đẻ ít con trong một lứa nhưng tỉ lệ sống sót của con non lại cao hơn nhiều so với cá đẻ hàng vạn trứng ngoài nước?',
    options: [
      'Vì ở thú, sự thụ tinh diễn ra bên trong, phôi được bảo vệ và nuôi dưỡng an toàn trong cơ thể mẹ, sau khi đẻ con non được bú sữa và được bố mẹ chăm sóc, bảo vệ',
      'Vì trứng cá không cần tinh trùng cũng nở thành cá con hết 100%',
      'Vì con non của thú vừa đẻ ra đã nặng hàng trăm tấn nên không kẻ thù nào tấn công được',
      'Vì cá mẹ ăn hết toàn bộ trứng của chính mình ngay khi vừa đẻ'
    ],
    correctAnswer: 0,
    explanation: 'Thụ tinh ngoài ở cá chịu nhiều rủi ro từ môi trường và kẻ thù ăn trứng; còn thụ tinh trong, mang thai và nuôi con bằng sữa mẹ ở thú bảo vệ con non rất tốt.'
  },
  {
    question: 'Khi cắt một củ khoai tây thành nhiều miếng nhỏ để đem trồng, điều kiện bắt buộc để mỗi miếng khoai tây có thể phát triển thành một cây mới là gì?',
    options: [
      'Mỗi miếng củ khoai tây phải có ít nhất một mắt (chồi mầm) khỏe mạnh',
      'Miếng khoai tây phải được gọt sạch hết toàn bộ vỏ và mắt củ',
      'Miếng khoai tây phải được luộc chín trước khi vùi xuống đất',
      'Miếng khoai tây phải được ngâm trong nước muối bão hòa'
    ],
    correctAnswer: 0,
    explanation: 'Trên vỏ củ khoai tây có các mắt mang chồi sinh dưỡng; chỉ những mảnh củ có mắt mầm mới có mô phân sinh để mọc thành chồi và rễ mới.'
  },
  {
    question: 'Ở các loài cây ăn quả như sầu riêng, thanh long, bưởi, việc nuôi ong mật trong vườn mang lại lợi ích kép gì cho người nông dân?',
    options: [
      'Vừa thu được mật ong, vừa giúp hoa thụ phấn chéo hiệu quả làm tăng tỉ lệ đậu quả và năng suất vườn cây',
      'Ong mật sẽ ăn hết lá sâu bệnh thay cho thuốc trừ sâu',
      'Ong mật làm cho cây không cần tưới nước suốt mùa khô',
      'Ong mật giúp biến hoa đơn tính thành hoa lưỡng tính'
    ],
    correctAnswer: 0,
    explanation: 'Ong đi kiếm mật và phấn hoa sẽ mang hạt phấn từ hoa này sang đầu nhụy hoa khác, thúc đẩy quá trình giao phấn tự nhiên đạt hiệu quả cao.'
  },
  {
    question: '[Tổng hợp Hóa - Sinh] Nguyên tố hóa học Magnesium (Mg, Z = 12) đóng vai trò là thành phần cấu tạo trung tâm của phân tử diệp lục ở lá cây. Nguyên tố Mg nằm ở vị trí nào trong bảng tuần hoàn?',
    options: [
      'Chu kì 3, nhóm IIA (vì có 3 lớp electron và 2 electron lớp ngoài cùng)',
      'Chu kì 2, nhóm IIIA',
      'Chu kì 1, nhóm VIIIA (khí hiếm)',
      'Chu kì 4, nhóm VIIA (phi kim)'
    ],
    correctAnswer: 0,
    explanation: 'Mg có Z = 12 nên phân bố electron là 2, 8, 2 (3 lớp electron -> chu kì 3; 2 electron lớp ngoài cùng -> kim loại nhóm IIA).'
  },
  {
    question: '[Tổng hợp Lý - Sinh] Dơi phát ra sóng siêu âm có tần số trên 20 000 Hz khi bay ban đêm để săn mồi và tránh vật cản. Cơ chế này dựa trên hiện tượng vật lý và sinh học nào?',
    options: [
      'Hiện tượng phản xạ âm (tiếng vang) trong Vật lý kết hợp với khả năng cảm ứng thính giác nhạy bén trong Sinh học',
      'Hiện tượng phản xạ ánh sáng trên gương phẳng trong đêm tối hoàn toàn',
      'Hiện tượng quang hợp tạo chất hữu cơ bằng sóng âm',
      'Hiện tượng nhiễm từ của sắt thép trong từ trường'
    ],
    correctAnswer: 0,
    explanation: 'Sóng siêu âm phát ra từ dơi gặp con mồi hoặc vách đá sẽ phản xạ lại; tai dơi thu nhận âm phản xạ (cảm ứng) để xác định chính xác vị trí và khoảng cách của vật.'
  },
  {
    question: '[Tổng hợp Hóa - Sinh] Trong quá trình hô hấp tế bào: Glucose + Oxygen -> Carbon dioxide + Nước + Năng lượng (ATP). Trong các chất tham gia và sản phẩm trên, chất nào là đơn chất?',
    options: [
      'Oxygen (O2)',
      'Nước (H2O)',
      'Carbon dioxide (CO2)',
      'Glucose (C6H12O6)'
    ],
    correctAnswer: 0,
    explanation: 'Oxygen (O2) chỉ được tạo nên từ một nguyên tố hóa học duy nhất là O nên là đơn chất; còn C6H12O6, CO2 và H2O đều do từ 2 đến 3 nguyên tố tạo nên (hợp chất).'
  },
  {
    question: '[Tổng hợp Lý - Sinh] Vào mùa đông lạnh giá, khi con người chạy bộ hoặc vận động thể thao thì cơ thể ấm dần lên. Sự chuyển hóa năng lượng nào đã diễn ra?',
    options: [
      'Hô hấp tế bào tăng cường phân giải chất hữu cơ, chuyển hóa hóa năng thành động năng cho cơ co và nhiệt năng làm ấm cơ thể',
      'Quang năng từ ánh đèn đường biến trực tiếp thành tinh bột dưới da người',
      'Cơ thể hấp thụ từ trường Trái Đất để biến thành điện năng',
      'Nhiệt độ không khí lạnh tự truyền nhiệt sang cơ thể nóng hơn'
    ],
    correctAnswer: 0,
    explanation: 'Khi vận động, tốc độ hô hấp tế bào ở cơ xương tăng mạnh để tạo ATP cho hoạt động co cơ, đồng thời giải phóng một lượng lớn nhiệt năng giúp duy trì thân nhiệt.'
  },
  {
    question: 'Tại sao khi giâm cành sắn hoặc cành hoa hồng, người ta thường cắt bỏ bớt một phần lá trên cành giâm?',
    options: [
      'Để giảm sự thoát hơi nước qua lá khi cành giâm chưa kịp mọc rễ mới hút nước, tránh làm cành bị khô héo',
      'Vì lá cây tiết ra chất độc ngăn cản sự hình thành rễ',
      'Để cành giâm không thể thực hiện hô hấp tế bào được nữa',
      'Để tăng diện tích tiếp xúc với gió làm cành lung lay mạnh hơn'
    ],
    correctAnswer: 0,
    explanation: 'Cành mới cắt rời khỏi cây mẹ chưa có rễ để hút nước; nếu để nguyên nhiều lá thì tốc độ thoát hơi nước lớn sẽ làm cành mất nước và héo chết trước khi ra rễ.'
  },

  // Levels 97-99: Vận dụng (30 câu)
  {
    question: 'Một nhà vườn có một cây bưởi cổ thụ có bộ rễ rất khỏe nhưng quả chua và nhiều hạt, bên cạnh có một cây bưởi da xanh cho quả rất ngọt, không hạt. Làm thế nào để nhanh chóng cải tạo cây bưởi quả chua thành cây cho quả bưởi da xanh ngọt?',
    options: [
      'Cắt tỉa cành của cây bưởi quả chua làm gốc ghép, rồi lấy mắt ghép hoặc cành ghép từ cây bưởi da xanh ghép lên gốc đó',
      'Lấy hạt của quả bưởi chua đem gieo xuống dưới gốc cây bưởi da xanh',
      'Tưới thật nhiều nước đường vào gốc cây bưởi quả chua',
      'Bứt hết lá của cây bưởi da xanh đem rải quanh gốc cây bưởi chua'
    ],
    correctAnswer: 0,
    explanation: 'Kĩ thuật ghép cành/ghép mắt cho phép tận dụng bộ rễ khỏe có sẵn của cây bưởi chua (gốc ghép), còn chồi phát triển từ mắt ghép bưởi da xanh sẽ cho quả mang đặc tính ngon ngọt của bưởi da xanh.'
  },
  {
    question: 'Khi trồng dưa hấu hoặc bí đỏ trong nhà lưới kín (ngăn côn trùng gây hại xâm nhập), người nông dân nhận thấy cây ra rất nhiều hoa đực và hoa cái nhưng hầu như không đậu quả. Giải pháp khoa học nào khắc phục được tình trạng này?',
    options: [
      'Thực hiện thụ phấn nhân tạo (lấy phấn từ hoa đực chấm lên đầu nhụy hoa cái vào buổi sáng) hoặc thả ong mật vào trong nhà lưới khi cây nở hoa',
      'Đóng kín toàn bộ cửa thông gió và ngừng tưới nước trong 2 tuần',
      'Cắt bỏ toàn bộ hoa đực ngay khi hoa vừa mới nhú nụ',
      'Phun thuốc diệt nấm lên đầu nhụy của tất cả các hoa cái'
    ],
    correctAnswer: 0,
    explanation: 'Dưa hấu và bí đỏ có hoa đơn tính, thụ phấn nhờ côn trùng. Trong nhà lưới kín không có côn trùng tự nhiên, cần thả ong mật hoặc thụ phấn nhân tạo để quá trình thụ phấn, thụ tinh diễn ra.'
  },
  {
    question: 'Trong một quả đậu Hà Lan có 6 hạt đậu chắc mẩy. Hỏi để hình thành nên quả đậu đó cần tối thiểu bao nhiêu hạt phấn nảy mầm và bao nhiêu noãn trong bầu nhụy được thụ tinh?',
    options: [
      'Cần tối thiểu 6 hạt phấn và 6 noãn được thụ tinh trong 1 bầu nhụy',
      'Cần 1 hạt phấn duy nhất và 1 noãn duy nhất',
      'Cần 6 bầu nhụy của 6 bông hoa khác nhau dính lại',
      'Cần 12 noãn nhưng không cần hạt phấn nào'
    ],
    correctAnswer: 0,
    explanation: 'Mỗi hạt được phát triển từ 1 noãn đã thụ tinh, mà mỗi ống phấn từ 1 hạt phấn chỉ thụ tinh cho 1 noãn. Do đó để tạo 6 hạt trong 1 quả cần ít nhất 6 hạt phấn thụ tinh cho 6 noãn trong bầu nhụy đó.'
  },
  {
    question: 'Vì sao người ta không dùng phương pháp chiết cành hoặc giâm cành để nhân giống cây lúa, cây ngô trong sản xuất nông nghiệp đại trà?',
    options: [
      'Vì lúa và ngô là cây một năm, thân thảo, thời gian sinh trưởng ngắn và đẻ hạt số lượng lớn nên gieo bằng hạt thuận tiện, hiệu quả và kinh tế hơn nhiều',
      'Vì cây lúa và cây ngô không có hoa và không thể tạo hạt',
      'Vì hạt lúa và hạt ngô không bao giờ nảy mầm được trong đất ẩm',
      'Vì lúa và ngô là thực vật sinh sản bằng bào tử như rêu'
    ],
    correctAnswer: 0,
    explanation: 'Cây lương thực ngắn ngày (lúa, ngô, đậu) sinh sản hữu tính tạo lượng hạt lớn, dễ bảo quản và gieo trồng trên diện tích rộng; chiết cành chỉ phù hợp với cây thân gỗ lâu năm.'
  },
  {
    question: 'Vào mùa hoa vải, hoa nhãn nở rộ, nếu gặp thời tiết mưa phùn kéo dài nhiều ngày hoặc rét đậm thì sản lượng vải, nhãn năm đó thường bị sụt giảm nghiêm trọng. Nguyên nhân chính là gì?',
    options: [
      'Mưa làm trôi hạt phấn, làm thối hoa và thời tiết mưa lạnh khiến ong, côn trùng không đi kiếm mật được nên tỉ lệ thụ phấn và đậu quả giảm mạnh',
      'Nước mưa làm biến đổi hoa nhãn thành lá cây',
      'Rét đậm làm cho rễ cây ngừng bám vào đất và cây bị đổ',
      'Mưa phùn làm hạt phấn biến thành hạt giống ngay trên bao phấn'
    ],
    correctAnswer: 0,
    explanation: 'Nhãn và vải thụ phấn chủ yếu nhờ côn trùng (ong). Mưa phùn và giá rét vừa cản trở hoạt động của côn trùng, vừa làm ướt và hỏng hạt phấn, dẫn đến hoa không thụ tinh được và rụng hàng loạt.'
  },
  {
    question: '[Tổng hợp Hóa học] Một nguyên tử của nguyên tố X có tổng số hạt (proton, neutron, electron) là 40, trong đó số hạt không mang điện nhiều hơn số hạt mang điện dương là 1 hạt. Số proton của nguyên tử X là bao nhiêu?',
    options: ['13 proton (Aluminium - Al)', '12 proton (Magnesium - Mg)', '14 proton (Silicon - Si)', '11 proton (Sodium - Na)'],
    correctAnswer: 0,
    explanation: 'Ta có: 2p + n = 40 và n - p = 1 => n = p + 1. Thay vào: 2p + (p + 1) = 40 => 3p = 39 => p = 13 (nguyên tố Aluminium - Al).'
  },
  {
    question: '[Tổng hợp Hóa học] Hợp chất tạo bởi nguyên tố Iron (Fe) có hóa trị III và nhóm nguyên tử Sulfate (SO4) có hóa trị II có công thức hóa học đúng là gì?',
    options: ['Fe2(SO4)3', 'FeSO4', 'Fe3(SO4)2', 'Fe2SO4'],
    correctAnswer: 0,
    explanation: 'Theo quy tắc hóa trị với Fex(SO4)y: x × III = y × II => x/y = 2/3. Vậy công thức hóa học đúng là Fe2(SO4)3.'
  },
  {
    question: '[Tổng hợp Hóa học] Tính khối lượng phân tử của hợp chất Calcium carbonate (CaCO3) và phần trăm khối lượng của nguyên tố Calcium (Ca) trong hợp chất đó? (Biết Ca = 40, C = 12, O = 16)',
    options: [
      'Khối lượng phân tử = 100 amu; %Ca = 40%',
      'Khối lượng phân tử = 68 amu; %Ca = 58,8%',
      'Khối lượng phân tử = 100 amu; %Ca = 12%',
      'Khối lượng phân tử = 84 amu; %Ca = 40%'
    ],
    correctAnswer: 0,
    explanation: 'Khối lượng phân tử CaCO3 = 40 + 12 + 16 × 3 = 100 amu. Phần trăm khối lượng Ca = (40 / 100) × 100% = 40%.'
  },
  {
    question: '[Tổng hợp Hóa - Sinh] Cây xanh hấp thụ khí Carbon dioxide (CO2) và Nước (H2O) để tổng hợp Glucose (C6H12O6) trong quang hợp. Khối lượng phân tử của Glucose (C6H12O6) là bao nhiêu? (Biết C = 12, H = 1, O = 16)',
    options: ['180 amu', '160 amu', '342 amu', '44 amu'],
    correctAnswer: 0,
    explanation: 'Khối lượng phân tử của C6H12O6 = 12 × 6 + 1 × 12 + 16 × 6 = 72 + 12 + 96 = 180 amu.'
  },
  {
    question: '[Tổng hợp Hóa - Sinh] Đạm urea có công thức hóa học là (NH2)2CO được dùng phổ biến để bón thúc giúp cây trồng sinh trưởng nhanh. Phần trăm khối lượng của nguyên tố dinh dưỡng Nitrogen (N) trong urea là bao nhiêu? (Biết N = 14, H = 1, C = 12, O = 16)',
    options: ['46,67%', '23,33%', '28,00%', '60,00%'],
    correctAnswer: 0,
    explanation: 'Khối lượng phân tử (NH2)2CO = (14 + 2) × 2 + 12 + 16 = 60 amu. Có 2 nguyên tử N nên %N = (28 / 60) × 100% ≈ 46,67%.'
  },
  {
    question: '[Tổng hợp Lý - Sinh] Một con ong mật bay từ tổ đến vườn hoa nhãn cách tổ 900 m hết 3 phút để lấy mật và thụ phấn cho hoa. Tốc độ bay trung bình của con ong là bao nhiêu m/s?',
    options: ['5 m/s', '300 m/s', '15 m/s', '3 m/s'],
    correctAnswer: 0,
    explanation: 'Đổi thời gian t = 3 phút = 3 × 60 = 180 s. Tốc độ bay của ong là v = s / t = 900 / 180 = 5 m/s.'
  },
  {
    question: '[Tổng hợp Lý - Sinh] Khi bay đi tìm hoa, cánh của một con ong mật đập 4 400 lần trong 20 giây tạo ra tiếng kêu vo ve. Tần số dao động của cánh ong là bao nhiêu và tai người có nghe được âm này không? (Biết tai người nghe được âm từ 20 Hz đến 20 000 Hz)',
    options: [
      'Tần số là 220 Hz; tai người nghe được rõ tiếng vo ve này',
      'Tần số là 88 000 Hz; đây là siêu âm nên tai người không nghe được',
      'Tần số là 10 Hz; đây là hạ âm nên tai người không nghe được',
      'Tần số là 440 Hz; âm này không truyền được trong không khí'
    ],
    correctAnswer: 0,
    explanation: 'Tần số dao động của cánh ong là f = 4400 / 20 = 220 Hz. Vì 220 Hz nằm trong khoảng từ 20 Hz đến 20 000 Hz nên tai người nghe được âm thanh này.'
  },
  {
    question: '[Tổng hợp Lý - Sinh] Một con cá heo phát ra sóng siêu âm trong nước biển để định vị đàn cá nhỏ. Sau 0,4 giây kể từ lúc phát âm, cá heo thu được âm phản xạ từ đàn cá. Biết tốc độ truyền âm trong nước biển là 1 500 m/s. Đàn cá nhỏ cách cá heo bao nhiêu mét?',
    options: ['300 m', '600 m', '150 m', '750 m'],
    correctAnswer: 0,
    explanation: 'Quãng đường âm truyền đi và phản xạ lại là 2d = v × t = 1500 × 0,4 = 600 m. Vậy khoảng cách từ cá heo đến đàn cá là d = 600 / 2 = 300 m.'
  },
  {
    question: '[Tổng hợp Vật lý] Một tia sáng mặt trời chiếu xiên góc tới mặt một tấm gương phẳng đặt nằm ngang sao cho tia tới hợp với mặt gương một góc 35°. Góc tới và góc phản xạ của tia sáng này lần lượt bằng bao nhiêu?',
    options: [
      'Góc tới bằng 55° và góc phản xạ bằng 55°',
      'Góc tới bằng 35° và góc phản xạ bằng 35°',
      'Góc tới bằng 35° và góc phản xạ bằng 55°',
      'Góc tới bằng 55° và góc phản xạ bằng 35°'
    ],
    correctAnswer: 0,
    explanation: 'Pháp tuyến vuông góc với mặt gương (90°). Vì tia tới hợp với mặt gương góc 35° nên góc tới i = 90° - 35° = 55°. Theo định luật phản xạ ánh sáng, góc phản xạ i\' = i = 55°.'
  },
  {
    question: '[Tổng hợp Lý - Sinh] Trong nhà kính trồng rau sạch công nghệ cao, người ta dùng các tấm gương phẳng phản chiếu ánh sáng mặt trời vào các góc khuất để cây quang hợp tốt hơn. Nếu muốn tia phản xạ hướng thẳng đứng từ trên xuống dưới (góc hợp với phương ngang là 90°) khi tia sáng mặt trời đang chiếu theo phương nằm ngang (0°), thì góc hợp bởi tia tới và tia phản xạ là bao nhiêu độ và góc tới bằng bao nhiêu?',
    options: [
      'Góc giữa tia tới và tia phản xạ là 90°; góc tới i = 45°',
      'Góc giữa tia tới và tia phản xạ là 45°; góc tới i = 90°',
      'Góc giữa tia tới và tia phản xạ là 180°; góc tới i = 30°',
      'Góc giữa tia tới và tia phản xạ là 60°; góc tới i = 60°'
    ],
    correctAnswer: 0,
    explanation: 'Tia tới nằm ngang và tia phản xạ thẳng đứng vuông góc với nhau nên i + i\' = 90°. Vì i = i\' nên góc tới i = 90° / 2 = 45°.'
  },
  {
    question: '[Tổng hợp Vật lý] Một bạn học sinh đứng cách một gương phẳng thẳng đứng 1,2 m để quan sát ảnh của mình trong gương. Nếu bạn đó lùi ra xa gương thêm 0,3 m nữa theo phương vuông góc với gương thì khoảng cách từ bạn đó đến ảnh của mình trong gương lúc này là bao nhiêu?',
    options: ['3,0 m', '1,5 m', '2,4 m', '1,8 m'],
    correctAnswer: 0,
    explanation: 'Khoảng cách mới từ bạn học sinh đến gương là 1,2 + 0,3 = 1,5 m. Vì ảnh đối xứng với vật qua gương nên ảnh cũng cách gương 1,5 m. Khoảng cách từ người đến ảnh là 1,5 × 2 = 3,0 m.'
  },
  {
    question: '[Tổng hợp Lý - Sinh] Chim bồ câu đưa thư có khả năng định hướng đường bay rất chính xác trên quãng đường hàng trăm kilomet nhờ cảm nhận được từ trường Trái Đất. Nếu đặt một kim nam châm tự do tại mặt đất (nơi không có vật nhiễm từ gây nhiễu), cực Bắc (N) của kim nam châm sẽ chỉ về hướng nào?',
    options: [
      'Chỉ về hướng Bắc địa lí (gần cực từ Nam của Trái Đất)',
      'Chỉ về hướng Đông địa lí',
      'Chỉ về hướng Tây địa lí',
      'Xoay tròn liên tục không dừng lại'
    ],
    correctAnswer: 0,
    explanation: 'Cực từ Nam của Trái Đất nằm gần cực Bắc địa lí nên lực từ của Trái Đất hút cực Bắc (N) của kim nam châm làm kim luôn chỉ hướng Bắc – Nam địa lí.'
  },
  {
    question: '[Tổng hợp Lý - Sinh] Trong hệ thống tưới nước tự động cho vườn cây ăn quả, người ta sử dụng một rơle điện từ (bên trong có nam châm điện) để tự động mở van nước khi độ ẩm đất xuống thấp. Muốn tăng lực hút của nam châm điện trong van để mở được van nước lớn hơn, ta có thể làm cách nào?',
    options: [
      'Tăng cường độ dòng điện chạy qua ống dây và tăng số vòng dây của nam châm điện (có lõi sắt non)',
      'Tháo bỏ lõi sắt non ra khỏi lòng ống dây và giảm dòng điện',
      'Đổi chiều dòng điện chạy qua ống dây nhưng giữ nguyên độ lớn',
      'Thay lõi sắt non bằng một thanh nhựa hoặc thanh gỗ khô'
    ],
    correctAnswer: 0,
    explanation: 'Độ mạnh từ trường của nam châm điện tỉ lệ thuận với cường độ dòng điện, số vòng dây và sự có mặt của lõi sắt non bên trong ống dây.'
  },
  {
    question: 'Một người nông dân muốn nhân giống nhanh 10 000 cây hoa phong lan quý hiếm có màu hoa đột biến đẹp mắt từ một cây mẹ duy nhất mà vẫn giữ nguyên 100% màu sắc hoa của cây mẹ. Người đó nên chọn phương pháp nào?',
    options: [
      'Nhân giống vô tính trong ống nghiệm bằng phương pháp nuôi cấy tế bào và mô thực vật',
      'Lấy hạt phong lan sau khi giao phấn tự do với các loài lan dại khác đem gieo ra đất',
      'Đợi cây mẹ tự đẻ nhánh dưới đất trong tự nhiên (mỗi năm đẻ 1–2 nhánh)',
      'Chiết cành như đối với cây bưởi thân gỗ'
    ],
    correctAnswer: 0,
    explanation: 'Nuôi cấy mô thực vật (nhân giống vô tính in vitro) là phương pháp duy nhất vừa tạo được hàng vạn cây con trong thời gian ngắn từ một mẫu mô nhỏ, vừa giữ nguyên đặc tính di truyền của cây mẹ.'
  },
  {
    question: 'Khi bảo quản hạt giống lúa, ngô để gieo trồng cho vụ sau (phục vụ sinh sản hữu tính của cây), người nông dân phải phơi khô hạt đến độ ẩm an toàn (khoảng 12–13%) và cất nơi khô ráo, thoáng mát. Biện pháp này dựa trên cơ sở khoa học nào?',
    options: [
      'Giảm hàm lượng nước trong hạt để ức chế hô hấp tế bào ở mức tối thiểu, giúp hạt không bị nảy mầm sớm, không bị nấm mốc và giữ được chất dinh dưỡng nuôi phôi',
      'Phơi khô để giết chết hoàn toàn phôi bên trong hạt giống',
      'Phơi khô để hạt giống tự quang hợp tạo thêm tinh bột trong kho tối',
      'Phơi khô để hạt giống biến thành phương thức sinh sản vô tính'
    ],
    correctAnswer: 0,
    explanation: 'Hạt khô có cường độ hô hấp rất thấp nên không tiêu hao hết chất dự trữ và không sinh nhiệt, ẩm gây thối mốc, đồng thời phôi vẫn sống tiềm sinh chờ gặp ẩm để nảy mầm ở vụ sau.'
  },
  {
    question: 'Ở cây dâu tây, từ thân cây mẹ mọc ra các nhánh thân bò dài trên mặt đất; tại các mấu của thân bò khi chạm đất ẩm sẽ mọc rễ và chồi phát triển thành cây dâu tây con, đồng thời cây vẫn ra hoa kết quả tạo hạt. Điều này cho thấy đặc điểm sinh sản gì ở cây dâu tây?',
    options: [
      'Cây dâu tây có khả năng thực hiện cả sinh sản vô tính (bằng thân bò) và sinh sản hữu tính (bằng hoa, quả, hạt)',
      'Cây dâu tây chỉ có thể sinh sản vô tính, còn hoa và quả không có chức năng sinh sản',
      'Cây dâu tây là thực vật không có mạch dẫn',
      'Thân bò của cây dâu tây là kết quả của quá trình thụ tinh giữa hai giao tử'
    ],
    correctAnswer: 0,
    explanation: 'Nhiều loài thực vật có hoa (như dâu tây, khoai lang, cỏ gấu) vừa có khả năng sinh sản hữu tính bằng hạt, vừa sinh sản sinh dưỡng (vô tính) bằng thân bò, rễ củ.'
  },
  {
    question: 'Vì sao khi ghép cành hoặc ghép mắt ở thực vật, người thực hiện phải buộc dây nilon thật khít sao cho phần vỏ (tầng phát sinh/tượng tầng) của cành ghép áp sát chặt vào phần tượng tầng của gốc ghép?',
    options: [
      'Để các tế bào mô phân sinh ở hai bộ phận phân chia, liền sẹo và nối thông hệ mạch gỗ, mạch rây giúp nước và chất dinh dưỡng từ gốc ghép nuôi sống cành ghép',
      'Để ngăn không cho nước từ gốc ghép đi lên cành ghép',
      'Để cành ghép tự mọc rễ đâm xuyên qua dây nilon ra ngoài không khí',
      'Để hai bộ phận truyền điện tích từ hạt nhân nguyên tử sang nhau'
    ],
    correctAnswer: 0,
    explanation: 'Sự tiếp xúc khít giữa hai tầng sinh mô (mô phân sinh bên) giúp hình thành mô sẹo nối liền mạch dẫn giữa gốc ghép và cành ghép, đảm bảo cành ghép được cung cấp nước và dinh dưỡng.'
  },
  {
    question: '[Tổng hợp Hóa học] Một hợp chất khí X gồm nguyên tố Carbon (C) và Hydrogen (H), trong đó Carbon chiếm 75% về khối lượng, còn lại là Hydrogen. Biết khối lượng phân tử của X là 16 amu (C = 12, H = 1). Công thức hóa học của khí X và loại liên kết trong phân tử X là gì?',
    options: [
      'CH4 (Methane), có liên kết cộng hóa trị',
      'C2H2, có liên kết ion',
      'CH4, có liên kết ion',
      'C2H4, có liên kết cộng hóa trị'
    ],
    correctAnswer: 0,
    explanation: 'Khối lượng C trong 1 phân tử = 16 × 75% = 12 amu -> có 1 nguyên tử C. Khối lượng H = 16 - 12 = 4 amu -> có 4 nguyên tử H. Công thức là CH4, hình thành giữa 2 phi kim bằng sự góp chung electron nên là liên kết cộng hóa trị.'
  },
  {
    question: '[Tổng hợp Vật lý] Một chiếc xe đạp đi nửa đoạn đường đầu dài 1,2 km trong thời gian 4 phút, sau đó đi tiếp đoạn đường lên dốc dài 0,6 km trong thời gian 6 phút. Tốc độ trung bình của xe đạp trên cả hai đoạn đường là bao nhiêu m/s?',
    options: ['3 m/s', '4,5 m/s', '1,8 m/s', '5 m/s'],
    correctAnswer: 0,
    explanation: 'Tổng quãng đường s = 1,2 + 0,6 = 1,8 km = 1 800 m. Tổng thời gian t = 4 + 6 = 10 phút = 600 s. Tốc độ trung bình v = s / t = 1800 / 600 = 3 m/s.'
  },
  {
    question: '[Tổng hợp Lý - Sinh] Để xua đuổi chim chóc phá hoại mùa màng hoặc chuột phá kho thóc mà không gây tiếng ồn khó chịu cho con người sống xung quanh, người ta chế tạo thiết bị phát ra sóng âm có tần số khoảng 25 000 Hz – 40 000 Hz. Nguyên lí của thiết bị này là gì?',
    options: [
      'Phát ra sóng siêu âm (f > 20 000 Hz) mà tai người không nghe thấy được, nhưng hệ thính giác của chuột và một số loài động vật vẫn cảm nhận được gây khó chịu khiến chúng bỏ đi',
      'Phát ra hạ âm có tần số dưới 5 Hz làm hạt thóc tự bay lên',
      'Phát ra ánh sáng phản xạ qua gương phẳng làm chuột bị mù',
      'Tạo ra từ trường hút chuột như nam châm hút sắt'
    ],
    correctAnswer: 0,
    explanation: 'Tai người chỉ nghe được âm từ 20 Hz đến 20 000 Hz, trong khi loài gặm nhấm như chuột nghe được sóng siêu âm có tần số cao trên 20 000 Hz nên bị kích thích thần kinh và tránh xa khu vực đó.'
  },
  {
    question: '[Tổng hợp Sinh học] Khi một cây xanh bị ngập úng nước lâu ngày, dù xung quanh gốc có rất nhiều nước nhưng lá cây trên ngọn lại bị héo rũ và cây có thể chết. Giải thích nào sau đây thể hiện đúng mối quan hệ thống nhất giữa các quá trình sinh lí trong cây?',
    options: [
      'Đất ngập nước thiếu khí oxygen làm rễ cây không hô hấp tế bào được -> lông hút bị tổn thương và thiếu năng lượng ATP để hút nước -> lá vẫn thoát hơi nước nên cây mất cân bằng nước và héo',
      'Khi ngập nước, lá cây ngừng thoát hơi nước nhưng rễ lại hút quá nhiều nước làm lá nổ tung',
      'Nước làm cho lục lạp trong lá biến thành hạt phấn',
      'Rễ cây chỉ hoạt động được khi đất khô kiệt hoàn toàn 0% độ ẩm'
    ],
    correctAnswer: 0,
    explanation: 'Hô hấp ở rễ cung cấp năng lượng cho sự sinh trưởng của lông hút và hấp thụ khoáng, nước. Khi ngập úng thiếu O2, rễ bị ngạt và thối hỏng nên không hút được nước cung cấp cho lá.'
  },
  {
    question: 'Trong kĩ thuật chiết cành cây cam, khi bóc một khoanh vỏ ở vị trí chiết, người ta phải cạo sạch lớp màng nhầy (tầng phát sinh/mạch rây) trên bề mặt gỗ của vết khoanh vỏ rồi mới bó bầu đất. Nếu không bóc hết mạch rây và tầng phát sinh thì điều gì sẽ xảy ra?',
    options: [
      'Vỏ cây sẽ liền lại như cũ, chất hữu cơ từ lá vẫn chuyển thẳng xuống gốc mà không tích tụ ở mép trên vết cắt nên cành chiết không ra rễ được',
      'Cành chiết sẽ ra rễ nhanh gấp 10 lần bình thường',
      'Cành chiết sẽ lập tức bị gãy đôi vì đứt mạch gỗ',
      'Lá trên cành chiết sẽ chuyển toàn bộ thành hoa'
    ],
    correctAnswer: 0,
    explanation: 'Bóc khoanh vỏ (chứa mạch rây) nhằm chặn dòng chất hữu cơ từ lá trên cành chiết đi xuống thân chính; chất dinh dưỡng ứ đọng ở mép trên vết cắt sẽ kích thích mô phân sinh tạo mô sẹo và mọc rễ bất định vào bầu đất.'
  },
  {
    question: 'So sánh sự phát triển của phôi ở gà (đẻ trứng) và ở thỏ (đẻ con): Nguồn chất dinh dưỡng nuôi phôi phát triển ở hai loài này khác nhau như thế nào?',
    options: [
      'Phôi gà phát triển nhờ chất dinh dưỡng dự trữ sẵn trong lòng đỏ và lòng trắng trứng; còn phôi thỏ phát triển trong tử cung và nhận chất dinh dưỡng trực tiếp từ cơ thể mẹ qua nhau thai',
      'Cả phôi gà và phôi thỏ đều tự kiếm ăn ngoài môi trường ngay từ khi mới là hợp tử',
      'Phôi gà nhận dinh dưỡng qua nhau thai, còn phôi thỏ lấy dinh dưỡng từ vỏ đá vôi',
      'Phôi gà tự quang hợp trong vỏ trứng để tạo chất dinh dưỡng'
    ],
    correctAnswer: 0,
    explanation: 'Ở động vật đẻ trứng, phôi dùng chất dự trữ có sẵn trong trứng (noãn hoàng). Ở động vật có vú (đẻ con), phôi gắn với tử cung mẹ và trao đổi chất dinh dưỡng, khí O2 từ máu mẹ qua nhau thai.'
  },
  {
    question: '[Tổng hợp Hóa - Lý - Sinh] Một học sinh thực hiện thí nghiệm chiếu ánh sáng đèn LED qua một gương phẳng tới chậu cây rong đuôi chó đặt trong nước có hòa tan một ít Sodium hydrogencarbonate (NaHCO3 - cung cấp CO2). Học sinh quan sát thấy nhiều bọt khí thoát ra từ cành rong. Hãy xác định tên chất khí đó và bản chất của quá trình tạo ra nó?',
    options: [
      'Đó là khí Oxygen (O2 - đơn chất), được tạo ra từ quá trình quang hợp của cây rong khi nhận ánh sáng phản xạ từ gương',
      'Đó là khí Carbon dioxide (CO2 - hợp chất), được tạo ra do gương phẳng phát nhiệt làm sôi nước',
      'Đó là khí Nitrogen (N2), được tạo ra từ quá trình thụ tinh của hoa rong',
      'Đó là khí Hydrogen (H2), được tạo ra do từ trường của gương phẳng'
    ],
    correctAnswer: 0,
    explanation: 'Gương phẳng phản xạ ánh sáng chiếu tới cành rong; dưới tác dụng của ánh sáng và nguồn CO2 trong nước, lục lạp của rong thực hiện quang hợp và giải phóng các bọt khí Oxygen (O2).'
  },
  {
    question: '[Tổng hợp Hóa - Sinh] Trong nông nghiệp, vôi sống có công thức hóa học là CaO được bón xuống ruộng chua để khử chua và cung cấp nguyên tố Calcium cho cây trồng. Biết trong CaO, Oxygen có hóa trị II. Hãy xác định hóa trị của Calcium, loại liên kết hóa học trong CaO và khối lượng phân tử của CaO (Ca = 40, O = 16)?',
    options: [
      'Ca có hóa trị II; liên kết trong CaO là liên kết ion (giữa kim loại Ca và phi kim O); khối lượng phân tử bằng 56 amu',
      'Ca có hóa trị I; liên kết cộng hóa trị; khối lượng phân tử bằng 56 amu',
      'Ca có hóa trị II; liên kết cộng hóa trị; khối lượng phân tử bằng 40 amu',
      'Ca có hóa trị IV; liên kết ion; khối lượng phân tử bằng 72 amu'
    ],
    correctAnswer: 0,
    explanation: 'Trong CaO (tỉ lệ 1:1), vì O hóa trị II nên Ca có hóa trị II. Ca là kim loại điển hình (nhóm IIA) liên kết với phi kim O (nhóm VIA) bằng lực hút tĩnh điện giữa ion Ca2+ và O2- (liên kết ion). Khối lượng phân tử = 40 + 16 = 56 amu.'
  },

  // Level 100: Thử thách tổng hợp toàn chương trình KHTN 7 (10 câu)
  {
    question: 'Trong chương trình cải tạo giống cây ăn quả tại địa phương, các kĩ sư nông nghiệp kết hợp: (1) Thụ phấn chéo giữa hai giống bưởi khác nhau để thu hạt tạo cây lai mới có đặc tính quý; sau đó (2) Chiết cành hoặc ghép mắt từ cây lai ưu tú nhất để nhân ra hàng nghìn cây giống cung cấp cho nông dân. Tại sao các kĩ sư lại kết hợp cả hai hình thức sinh sản này theo thứ tự như vậy?',
    options: [
      'Bước (1) dùng sinh sản hữu tính để tạo biến dị tổ hợp chọn ra giống mới ưu việt; bước (2) dùng sinh sản vô tính để nhân nhanh và giữ nguyên 100% đặc tính quý của cây lai đã chọn mà không bị phân li tính trạng',
      'Bước (1) là sinh sản vô tính để giữ nguyên giống cũ; bước (2) là sinh sản hữu tính để tạo ra thật nhiều giống khác nhau trên cùng một vườn',
      'Vì cây bưởi lai không thể ra rễ nếu không được ghép lên cây lúa',
      'Vì thụ phấn chéo làm cho cây mất hoàn toàn khả năng quang hợp và hô hấp'
    ],
    correctAnswer: 0,
    explanation: 'Đây là quy trình chuẩn trong chọn giống thực vật: Sinh sản hữu tính (giao phấn) tạo ra nguồn biến dị phong phú để chọn lọc cá thể vượt trội; sau khi có cá thể ưu tú, dùng nhân giống vô tính (chiết, ghép, nuôi cấy mô) để cố định và nhân nhanh kiểu gen quý đó.'
  },
  {
    question: '[Thử thách Hóa học tổng hợp] Nguyên tố X nằm ở chu kì 3, nhóm VIA trong bảng tuần hoàn. Nguyên tố X tạo với Oxygen một hợp chất khí Y trong đó X có hóa trị VI (Oxygen có hóa trị II). Hãy xác định tên nguyên tố X, số proton của X, công thức hóa học của Y và phần trăm khối lượng của X trong Y (biết khối lượng nguyên tử của X là 32 amu, O = 16 amu)?',
    options: [
      'X là Sulfur (S, Z = 16); công thức của Y là SO3; phần trăm khối lượng của S trong SO3 là 40%',
      'X là Phosphorus (P, Z = 15); công thức của Y là P2O5; phần trăm khối lượng của P là 43,66%',
      'X là Sulfur (S, Z = 16); công thức của Y là SO2; phần trăm khối lượng của S trong SO2 là 50%',
      'X là Chlorine (Cl, Z = 17); công thức của Y là Cl2O7; phần trăm khối lượng của Cl là 38,8%'
    ],
    correctAnswer: 0,
    explanation: 'Chu kì 3 (3 lớp e), nhóm VIA (6e lớp ngoài cùng) -> cấu hình e là 2, 8, 6 -> Z = 16 (Sulfur - S). Trong hợp chất với O (hóa trị II), S có hóa trị VI -> theo quy tắc hóa trị: 1 × VI = y × II => y = 3 -> công thức là SO3. Khối lượng phân tử SO3 = 32 + 16 × 3 = 80 amu. %S = (32 / 80) × 100% = 40%.'
  },
  {
    question: '[Thử thách Vật lý tổng hợp] Một tàu khảo sát sinh vật biển chuyển động thẳng đều với tốc độ 10 m/s đi về phía một vách núi đá ngầm dựng đứng. Khi tàu ở vị trí A, tàu phát ra một xung sóng siêu âm về phía vách đá và sau 2 giây thì thu được âm phản xạ tại vị trí B (tàu vẫn đang tiến về phía vách đá trong suốt 2 giây đó). Biết tốc độ truyền siêu âm trong nước biển là 1 500 m/s. Khoảng cách từ tàu đến vách đá tại thời điểm bắt đầu phát âm (vị trí A) là bao nhiêu?',
    options: [
      '1 510 m',
      '1 500 m',
      '3 000 m',
      '1 490 m'
    ],
    correctAnswer: 0,
    explanation: 'Trong t = 2 s: quãng đường tàu tiến lại gần vách đá là s_tàu = 10 × 2 = 20 m; tổng quãng đường sóng siêu âm đi được là s_âm = 1500 × 2 = 3 000 m. Gọi d là khoảng cách ban đầu từ A đến vách đá, sóng âm đi từ A tới vách đá (d) rồi quay lại gặp tàu tại B (d - 20). Ta có: d + (d - 20) = 3000 => 2d = 3020 => d = 1 510 m.'
  },
  {
    question: '[Thử thách Quang - Từ tổng hợp] Trong phòng thí nghiệm KHTN 7, một tia sáng chiếu tới gương phẳng với góc tới 30°. Nếu giữ nguyên tia tới và quay gương phẳng một góc 10° quanh điểm tới (trong mặt phẳng tới) sao cho góc tới tăng lên, thì tia phản xạ sẽ quay đi một góc bao nhiêu độ so với tia phản xạ ban đầu?',
    options: [
      'Tia phản xạ quay đi một góc 20°',
      'Tia phản xạ quay đi một góc 10°',
      'Tia phản xạ quay đi một góc 40°',
      'Tia phản xạ không thay đổi phương'
    ],
    correctAnswer: 0,
    explanation: 'Ban đầu góc tới i1 = 30°, góc giữa tia tới và tia phản xạ là 2 × i1 = 60°. Khi quay gương 10° làm góc tới tăng lên thì pháp tuyến cũng quay 10° -> góc tới mới i2 = 30° + 10° = 40°. Góc giữa tia tới và tia phản xạ mới là 2 × i2 = 80°. Vì tia tới cố định nên tia phản xạ đã quay đi một góc 80° - 60° = 20°.'
  },
  {
    question: '[Thử thách Sinh học tổng hợp] Một nhà vườn trồng hoa cúc (cây ngày ngắn - ra hoa vào mùa thu đông khi đêm dài) và cây thanh long (cây ngày dài - ra hoa vào mùa hè khi ngày dài). Để điều khiển cây thanh long ra hoa trái vụ vào mùa đông và ngăn cây hoa cúc ra hoa sớm để cây vươn cao hơn, nhà vườn đã thắp đèn LED chiếu sáng ban đêm. Giải thích nào sau đây đúng với cơ sở khoa học của biện pháp trên?',
    options: [
      'Thắp đèn ban đêm làm rút ngắn thời gian tối (tạo điều kiện ngày dài nhân tạo), từ đó kích thích sự cảm ứng ra hoa (sinh sản hữu tính) ở cây ngày dài như thanh long và ức chế ra hoa sớm để kéo dài giai đoạn sinh trưởng thân lá ở cây ngày ngắn như hoa cúc',
      'Ánh đèn ban đêm chỉ dùng để sưởi ấm cho đất chứ không ảnh hưởng đến sự ra hoa của cả hai loài cây',
      'Thắp đèn ban đêm làm cây thanh long chuyển sang sinh sản vô tính bằng bào tử',
      'Ánh đèn ban đêm làm hoa cúc ngừng hô hấp tế bào hoàn toàn'
    ],
    correctAnswer: 0,
    explanation: 'Sự ra hoa của nhiều loài thực vật phụ thuộc vào tương quan độ dài ngày và đêm (quang chu kì - một hình thức cảm ứng và điều hòa sinh trưởng, sinh sản). Chiếu sáng ban đêm biến đêm dài mùa đông thành đêm ngắn, giúp kích thích thanh long ra hoa trái vụ và kìm hãm hoa cúc nở sớm để thân cúc mọc cao đẹp hơn.'
  },
  {
    question: '[Thử thách Liên môn Hóa - Sinh] Trong một nhà kính kín trồng dâu tây có diện tích lớn, để tăng năng suất quả, hệ thống tự động vừa bổ sung khí CO2 vào buổi sáng, vừa thả ong mật vào khi cây nở hoa, vừa tưới dung dịch dinh dưỡng chứa muối Potassium nitrate (KNO3). Hãy cho biết vai trò phối hợp của 3 yếu tố trên đối với cây dâu tây?',
    options: [
      'Khí CO2 là nguyên liệu tăng cường quang hợp tổng hợp đường; muối KNO3 cung cấp nước và ion khoáng cho trao đổi chất và sinh trưởng; ong mật giúp thụ phấn cho hoa để quá trình thụ tinh tạo quả và hạt đạt năng suất cao',
      'Khí CO2 dùng để cây hô hấp tạo ra O2; muối KNO3 dùng để ong mật ăn; ong mật giúp rễ cây hút nước',
      'Cả 3 yếu tố trên chỉ phục vụ cho quá trình sinh sản vô tính bằng thân bò của dâu tây',
      'Muối KNO3 là đơn chất giúp lá cây phản xạ toàn bộ ánh sáng mặt trời'
    ],
    correctAnswer: 0,
    explanation: 'Câu hỏi kết hợp toàn diện kiến thức KHTN 7: CO2 thúc đẩy quang hợp tạo chất hữu cơ; KNO3 (hợp chất ion) hòa tan cung cấp khoáng N, K qua rễ phục vụ trao đổi chất và tích lũy dinh dưỡng vào quả; ong mật thực hiện thụ phấn trong sinh sản hữu tính để hoa kết thành quả dâu tây đều và đẹp.'
  },
  {
    question: '[Thử thách Liên môn Lý - Sinh] Một vận động viên chạy cự li 1 500 m trên sân vận động trong thời gian 5 phút. Khi đang chạy, cơ thể vận động viên diễn ra hàng loạt biến đổi sinh lí để đáp ứng tốc độ chuyển động đó. Nhận định nào sau đây là ĐÚNG về cả thông số Vật lý và cơ chế Sinh học?',
    options: [
      'Tốc độ trung bình của vận động viên là 5 m/s; trong lúc chạy, hô hấp tế bào tại cơ xương tăng mạnh để chuyển hóa hóa năng (trong glucose) thành động năng và nhiệt năng, đồng thời hệ tuần hoàn, hô hấp và bài tiết mồ hôi tăng hoạt động để duy trì sự thống nhất của cơ thể',
      'Tốc độ trung bình của vận động viên là 300 m/s; trong lúc chạy, nhịp tim và nhịp thở giảm xuống mức thấp nhất để tiết kiệm năng lượng',
      'Tốc độ trung bình của vận động viên là 5 m/s; cơ thể vận động viên tự tổng hợp glucose từ khí CO2 nhờ ánh nắng trên sân',
      'Tốc độ trung bình của vận động viên là 15 m/s; toàn bộ năng lượng lấy từ từ trường của Trái Đất'
    ],
    correctAnswer: 0,
    explanation: 'Về Vật lý: t = 5 phút = 300 s -> tốc độ v = s / t = 1500 / 300 = 5 m/s. Về Sinh học: vận động cường độ cao đòi hỏi hô hấp tế bào tăng mạnh để tạo ATP (chuyển hóa hóa năng thành cơ năng và nhiệt năng), kéo theo nhịp thở, nhịp tim tăng để cung cấp O2 và bài tiết mồ hôi để điều hòa thân nhiệt.'
  },
  {
    question: '[Thử thách Liên môn Hóa - Lý] Một dây dẫn bằng đồng (Copper - Cu) được quấn quanh một lõi sắt non (Iron - Fe) để chế tạo nam châm điện dùng trong chuông báo động. Phát biểu nào sau đây đúng khi nói về đặc điểm Hóa học và Vật lý của các vật liệu trong thiết bị này?',
    options: [
      'Cu và Fe đều là các đơn chất kim loại được cấu tạo từ các nguyên tử; khi có dòng điện chạy qua dây đồng, cuộn dây có lõi sắt non tạo ra từ trường mạnh hút miếng sắt làm búa gõ vào chuông phát ra âm thanh nhờ sự dao động của chuông',
      'Cu và Fe là hai hợp chất cộng hóa trị; khi ngắt dòng điện thì lõi sắt non vẫn giữ nguyên từ trường vĩnh viễn và chuông tự phát ra âm thanh mà không cần dao động',
      'Cu là phi kim dẫn điện tốt, còn Fe là khí hiếm nằm ở nhóm VIIIA',
      'Âm thanh của chuông báo động truyền đi nhanh nhất trong môi trường chân không tuyệt đối'
    ],
    correctAnswer: 0,
    explanation: 'Đồng (Cu) và Sắt (Fe) đều là đơn chất kim loại. Dòng điện chạy qua ống dây đồng có lõi sắt non tạo thành nam châm điện hút thanh sắt làm búa đập vào chuông; chuông bị gõ sẽ dao động (nguồn âm) phát ra sóng âm truyền qua không khí đến tai người.'
  },
  {
    question: '[Thử thách Sinh trưởng & Sinh sản] Quan sát vòng đời của loài bướm cải (Sâu bướm -> Nhộng -> Bướm trưởng thành -> Trứng) hại rau cải trong vườn. Để bảo vệ vườn rau cải một cách hiệu quả và thân thiện với môi trường, biện pháp tổng hợp nào sau đây vận dụng đúng kiến thức về tập tính cảm ứng, sinh trưởng phát triển và sinh sản của côn trùng?',
    options: [
      'Dùng bẫy đèn hoặc bẫy mùi thu hút bướm trưởng thành (lợi dụng tính hướng sáng/hóa ứng động) để ngăn bướm giao phối và đẻ trứng, kết hợp bắt sâu non hoặc thiên địch để cắt đứt vòng đời sinh trưởng và sinh sản của chúng',
      'Phun nước muối đậm đặc lên lá rau cải để lá rau ngừng quang hợp và sâu không ăn được',
      'Chiếu sóng hạ âm vào hạt cải để hạt cải biến thành cây thân gỗ',
      'Chỉ cần cắt bỏ rễ của cây rau cải để sâu không bò lên lá được'
    ],
    correctAnswer: 0,
    explanation: 'Bướm trưởng thành là giai đoạn sinh sản hữu tính (đẻ trứng nở thành sâu non ăn lá). Vận dụng tập tính hướng sáng hoặc bẫy pheromone (cảm ứng ở động vật) để bắt bướm trưởng thành sẽ ngăn chặn quá trình đẻ trứng, cắt đứt chu kì sinh trưởng và phát triển qua biến thái của sâu hại.'
  },
  {
    question: '[Thử thách Tổng kết EduQuest] Một trạm nghiên cứu sinh thái thông minh sử dụng tấm pin mặt trời để nạp điện cho hệ thống đèn chiếu sáng, cảm biến từ trường đóng ngắt van tưới nước (H2O) và hệ thống phát nhạc tần số phù hợp trong khu vườn thực nghiệm. Hãy chỉ ra nhận định tổng hợp ĐÚNG NHẤT về các quy luật Khoa học tự nhiên lớp 7 vận hành trong trạm nghiên cứu này?',
    options: [
      'Ánh sáng truyền thẳng và phản xạ cung cấp năng lượng cho cây quang hợp chuyển hóa CO2 và H2O (các hợp chất cộng hóa trị) thành chất hữu cơ và đơn chất O2; nam châm điện trong van tưới hoạt động nhờ tác dụng từ của dòng điện; cây trồng thực hiện trao đổi chất, cảm ứng, sinh trưởng và sinh sản trong một cơ thể thống nhất gắn liền với môi trường',
      'Nước (H2O) và khí CO2 trong trạm là các đơn chất kim loại; ánh sáng mặt trời truyền theo đường cong gấp khúc trong không khí đồng tính',
      'Nam châm điện trong van tưới nước vẫn hút được nắp van bằng sắt ngay cả khi đã ngắt hoàn toàn dòng điện và tháo bỏ cuộn dây',
      'Cây xanh trong trạm chỉ thực hiện quang hợp mà không có quá trình hô hấp tế bào, thoát hơi nước hay phân chia tế bào tại mô phân sinh'
    ],
    correctAnswer: 0,
    explanation: 'Nhận định đầu tiên tổng hợp chính xác các trụ cột của Khoa học tự nhiên 7: Cấu tạo chất & Liên kết hóa học (CO2, H2O là hợp chất cộng hóa trị; O2 là đơn chất), Vật lý (sự truyền ánh sáng, từ trường của nam châm điện) và Sinh học (quang hợp, hô hấp, cảm ứng, sinh trưởng, sinh sản và tính thống nhất của cơ thể sinh vật với môi trường).'
  }
];

export const WORLD_10_QUESTIONS: Question[] = buildWorldQuestions(
  10,
  'Sinh sản ở sinh vật và thử thách tổng hợp kiến thức',
  RAW_W10
);
