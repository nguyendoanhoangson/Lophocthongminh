import { Question } from '../../types/game';
import { buildWorldQuestions, RawQ } from './helper';

const RAW_W3: RawQ[] = [
  // MÀN 21 (Nhận biết 1-10): Phân tử, Đơn chất, Hợp chất, Khối lượng phân tử
  {
    q: 'Hạt đại diện cho chất, gồm một số nguyên tử liên kết với nhau và thể hiện đầy đủ tính chất hóa học của chất được gọi là gì?',
    o: ['Hạt nhân', 'Phân tử', 'Hạt neutron', 'Lớp vỏ electron'],
    c: 1,
    e: 'Phân tử là hạt đại diện cho chất, gồm một số nguyên tử kết hợp với nhau và thể hiện đầy đủ tính chất hóa học của chất.',
  },
  {
    q: 'Chất được tạo nên từ một nguyên tố hóa học duy nhất được gọi là:',
    o: ['Hợp chất', 'Đơn chất', 'Hỗn hợp', 'Dung dịch'],
    c: 1,
    e: 'Đơn chất là những chất được tạo nên từ một nguyên tố hóa học (ví dụ: O₂, H₂, Fe, Cu, C).',
  },
  {
    q: 'Chất được tạo nên từ hai hay nhiều nguyên tố hóa học trở lên được gọi là:',
    o: ['Đơn chất', 'Hợp chất', 'Nguyên tử', 'Khí hiếm'],
    c: 1,
    e: 'Hợp chất là những chất được tạo nên từ hai hay nhiều nguyên tố hóa học kết hợp với nhau (ví dụ: H₂O, NaCl, CO₂).',
  },
  {
    q: 'Khối lượng phân tử của một chất bằng:',
    o: [
      'Khối lượng của nguyên tử nặng nhất trong phân tử đó.',
      'Tổng khối lượng của các nguyên tử có trong phân tử chất đó (tính theo đơn vị amu).',
      'Hiệu khối lượng giữa các nguyên tử trong phân tử.',
      'Tổng số lớp electron của các nguyên tử trong phân tử.',
    ],
    c: 1,
    e: 'Khối lượng phân tử bằng tổng khối lượng của tất cả các nguyên tử có trong phân tử chất đó, đơn vị là amu.',
  },
  {
    q: 'Chất nào sau đây là ĐƠN CHẤT?',
    o: [
      'Nước (H₂O)',
      'Khí oxygen (O₂)',
      'Muối ăn (NaCl)',
      'Khí carbon dioxide (CO₂)',
    ],
    c: 1,
    e: 'Khí oxygen (O₂) chỉ được tạo nên từ 1 nguyên tố hóa học duy nhất là Oxygen nên là đơn chất.',
  },
  {
    q: 'Chất nào sau đây là HỢP CHẤT?',
    o: [
      'Khí hydrogen (H₂)',
      'Kim loại đồng (Cu)',
      'Khí methane (CH₄)',
      'Khí nitrogen (N₂)',
    ],
    c: 2,
    e: 'Khí methane (CH₄) được tạo nên từ 2 nguyên tố hóa học là Carbon (C) và Hydrogen (H) nên là hợp chất.',
  },
  {
    q: 'Đối với các nguyên tố khí hiếm (như He, Ne, Ar), hạt đại diện cho chất là:',
    o: [
      'Phân tử gồm 2 nguyên tử liên kết với nhau.',
      'Các nguyên tử riêng rẽ (đơn nguyên tử).',
      'Phân tử gồm 8 nguyên tử.',
      'Các ion mang điện tích dương.',
    ],
    c: 1,
    e: 'Vì vỏ nguyên tử khí hiếm đã bão hòa bền vững nên ở điều kiện thường chúng tồn tại dưới dạng các nguyên tử độc lập (đơn nguyên tử).',
  },
  {
    q: 'Biết khối lượng nguyên tử của H = 1 amu và O = 16 amu. Khối lượng phân tử của nước (H₂O) là:',
    o: ['17 amu', '18 amu', '32 amu', '34 amu'],
    c: 1,
    e: 'Khối lượng phân tử H₂O = 2 × 1 + 16 = 18 amu.',
  },
  {
    q: 'Một phân tử khí carbon dioxide (CO₂) được cấu tạo bởi bao nhiêu nguyên tử?',
    o: [
      '1 nguyên tử Carbon và 1 nguyên tử Oxygen (tổng 2 nguyên tử)',
      '1 nguyên tử Carbon và 2 nguyên tử Oxygen (tổng 3 nguyên tử)',
      '2 nguyên tử Carbon và 1 nguyên tử Oxygen (tổng 3 nguyên tử)',
      '2 nguyên tử Carbon và 2 nguyên tử Oxygen (tổng 4 nguyên tử)',
    ],
    c: 1,
    e: 'Theo công thức CO₂, mỗi phân tử gồm 1 nguyên tử C liên kết với 2 nguyên tử O (tổng cộng 3 nguyên tử).',
  },
  {
    q: 'Đơn chất nào sau đây được dùng để duy trì sự hô hấp của con người và sự cháy?',
    o: ['Khí nitrogen (N₂)', 'Khí oxygen (O₂)', 'Khí hydrogen (H₂)', 'Than chì (C)'],
    c: 1,
    e: 'Khí oxygen (O₂) là đơn chất phi kim duy trì sự sống (hô hấp) và sự cháy.',
  },

  // MÀN 22 (Nhận biết 11-20): Liên kết ion và Liên kết cộng hóa trị
  {
    q: 'Khi tham gia hình thành liên kết hóa học, các nguyên tử có xu hướng nhường, nhận hoặc góp chung electron để đạt được lớp vỏ bền vững giống với:',
    o: [
      'Nguyên tử kim loại kiềm',
      'Nguyên tử khí hiếm (thường có 8 electron ở lớp ngoài cùng, hoặc 2e như Helium)',
      'Nguyên tử Carbon',
      'Nguyên tử Iron',
    ],
    c: 1,
    e: 'Các nguyên tử liên kết với nhau để đạt cấu hình electron bão hòa bền vững của khí hiếm gần nhất (quy tắc octet - 8e ngoài cùng, hoặc 2e đối với H, Li, Be).',
  },
  {
    q: 'Khi một nguyên tử kim loại NHƯỜNG electron ở lớp ngoài cùng, nó sẽ trở thành:',
    o: [
      'Ion dương',
      'Ion âm',
      'Nguyên tử khí hiếm',
      'Hạt neutron',
    ],
    c: 0,
    e: 'Khi nguyên tử kim loại nhường đi electron (mang điện âm), số proton dương nhiều hơn số electron còn lại nên tạo thành ion dương.',
  },
  {
    q: 'Khi một nguyên tử phi kim NHẬN thêm electron vào lớp ngoài cùng, nó sẽ trở thành:',
    o: [
      'Ion dương',
      'Ion âm',
      'Hạt proton',
      'Đơn chất kim loại',
    ],
    c: 1,
    e: 'Khi nguyên tử phi kim nhận thêm electron (mang điện âm), số electron nhiều hơn số proton nên tạo thành ion âm.',
  },
  {
    q: 'Liên kết được hình thành bởi lực hút tĩnh điện giữa các ion mang điện tích trái dấu (ion dương và ion âm) được gọi là:',
    o: [
      'Liên kết cộng hóa trị',
      'Liên kết ion',
      'Liên kết kim loại',
      'Liên kết hạt nhân',
    ],
    c: 1,
    e: 'Liên kết ion là liên kết được tạo thành bởi lực hút tĩnh điện giữa ion dương (thường của kim loại) và ion âm (thường của phi kim).',
  },
  {
    q: 'Liên kết được hình thành giữa hai nguyên tử bằng một hay nhiều cặp electron dùng chung được gọi là:',
    o: [
      'Liên kết ion',
      'Liên kết cộng hóa trị',
      'Liên kết tĩnh điện',
      'Liên kết vật lí',
    ],
    c: 1,
    e: 'Liên kết cộng hóa trị là liên kết được tạo nên giữa hai nguyên tử bằng một hay nhiều cặp electron dùng chung (thường giữa các nguyên tử phi kim với nhau).',
  },
  {
    q: 'Liên kết hóa học trong phân tử muối ăn (sodium chloride - NaCl) thuộc loại liên kết nào?',
    o: ['Liên kết cộng hóa trị', 'Liên kết ion', 'Liên kết hydrogen', 'Không có liên kết'],
    c: 1,
    e: 'Trong NaCl, nguyên tử kim loại Na nhường 1e cho phi kim Cl tạo thành ion Na⁺ và Cl⁻ hút nhau bằng liên kết ion.',
  },
  {
    q: 'Liên kết hóa học trong phân tử nước (H₂O) và phân tử khí hydrogen (H₂) thuộc loại liên kết nào?',
    o: ['Liên kết ion', 'Liên kết cộng hóa trị', 'Liên kết kim loại', 'Liên kết hạt nhân'],
    c: 1,
    e: 'Trong H₂ và H₂O, các nguyên tử phi kim (H và O) liên kết với nhau bằng cách góp chung electron nên là liên kết cộng hóa trị.',
  },
  {
    q: 'Ở điều kiện thường, các hợp chất ion (như NaCl, MgO, CaCl₂) thường tồn tại ở trạng thái nào?',
    o: [
      'Thể khí, nhiệt độ sôi rất thấp',
      'Thể rắn (tinh thể), có nhiệt độ nóng chảy và nhiệt độ sôi cao',
      'Thể lỏng, dễ bay hơi',
      'Không tan trong bất kỳ dung môi nào và bay hơi ngay ở 0°C',
    ],
    c: 1,
    e: 'Do lực hút tĩnh điện giữa các ion trái dấu rất mạnh nên hợp chất ion luôn là chất rắn ở điều kiện thường, khó nóng chảy và khó bay hơi.',
  },
  {
    q: 'Khi hòa tan hợp chất ion như muối ăn (NaCl) vào nước, dung dịch thu được có tính chất đặc trưng nào?',
    o: [
      'Không dẫn điện.',
      'Dẫn được dòng điện.',
      'Đông đặc ngay ở nhiệt độ phòng.',
      'Biến thành kim loại Sodium nguyên chất.',
    ],
    c: 1,
    e: 'Các hợp chất ion khi tan trong nước phân li thành các ion tự do chuyển động nên dung dịch dẫn được điện.',
  },
  {
    q: 'Trong phân tử khí hydrogen (H₂), mỗi nguyên tử Hydrogen góp bao nhiêu electron để tạo thành cặp electron dùng chung?',
    o: ['1 electron', '2 electron', '4 electron', '8 electron'],
    c: 0,
    e: 'Mỗi nguyên tử H có 1e ở lớp ngoài cùng, hai nguyên tử H mỗi bên góp 1e tạo thành 1 cặp electron dùng chung để cả hai cùng đạt 2e giống khí hiếm Helium.',
  },

  // MÀN 23 (Nhận biết 21-30): Hóa trị và Công thức hóa học
  {
    q: 'Con số biểu thị khả năng liên kết của nguyên tử nguyên tố này với nguyên tử nguyên tố khác được gọi là gì?',
    o: ['Số hiệu nguyên tử', 'Hóa trị', 'Khối lượng phân tử', 'Số chu kì'],
    c: 1,
    e: 'Hóa trị là con số biểu thị khả năng liên kết của nguyên tử nguyên tố này với nguyên tử nguyên tố khác, được biểu diễn bằng số La Mã (I, II, III, IV...).',
  },
  {
    q: 'Khi xác định hóa trị của các nguyên tố trong hợp chất cộng hóa trị, người ta quy ước nguyên tố Hydrogen (H) luôn có hóa trị bằng bao nhiêu?',
    o: ['Hóa trị I', 'Hóa trị II', 'Hóa trị III', 'Hóa trị IV'],
    c: 0,
    e: 'Theo quy ước, nguyên tố Hydrogen (H) luôn có hóa trị I trong các hợp chất.',
  },
  {
    q: 'Trong hầu hết các hợp chất, nguyên tố Oxygen (O) có hóa trị bằng bao nhiêu?',
    o: ['Hóa trị I', 'Hóa trị II', 'Hóa trị III', 'Hóa trị IV'],
    c: 1,
    e: 'Nguyên tố Oxygen (O) được quy ước có hóa trị II trong hầu hết các hợp chất.',
  },
  {
    q: 'Trong hợp chất, nguyên tố kim loại Aluminium (Al) luôn có hóa trị bằng bao nhiêu?',
    o: ['Hóa trị I', 'Hóa trị II', 'Hóa trị III', 'Hóa trị IV'],
    c: 2,
    e: 'Aluminium (Nhôm - Al) luôn thể hiện hóa trị III trong các hợp chất.',
  },
  {
    q: 'Với hợp chất có công thức chung là AₓBᵧ (trong đó a, b lần lượt là hóa trị của A và B), biểu thức đúng của Quy tắc hóa trị là:',
    o: [
      'x + a = y + b',
      'x × a = y × b',
      'x × b = y × a',
      'x / a = y / b',
    ],
    c: 1,
    e: 'Quy tắc hóa trị: Trong công thức hóa học của hợp chất hai nguyên tố, tích của chỉ số và hóa trị của nguyên tố này bằng tích của chỉ số và hóa trị của nguyên tố kia (x × a = y × b).',
  },
  {
    q: 'Công thức hóa học của đơn chất kim loại (ví dụ: sắt, đồng, nhôm) được biểu diễn như thế nào?',
    o: [
      'Gồm kí hiệu hóa học của nguyên tố kèm chỉ số 2 ở chân (Fe₂, Cu₂, Al₂).',
      'Chính là kí hiệu hóa học của nguyên tố đó (Fe, Cu, Al).',
      'Gồm kí hiệu hóa học kèm theo nguyên tử Oxygen.',
      'Luôn có chỉ số 3 ở chân.',
    ],
    c: 1,
    e: 'Đối với đơn chất kim loại, hạt hợp thành là các nguyên tử nên công thức hóa học trùng với kí hiệu hóa học của nguyên tố (Fe, Cu, Al, Mg, Na...).',
  },
  {
    q: 'Công thức hóa học của nhiều đơn chất phi kim ở thể khí như hydrogen, oxygen, nitrogen, chlorine được viết dưới dạng:',
    o: [
      'H, O, N, Cl',
      'H₂, O₂, N₂, Cl₂',
      'H₃, O₃, N₃, Cl₃',
      'HO, NO, ClO',
    ],
    c: 1,
    e: 'Nhiều đơn chất phi kim khí có phân tử gồm 2 nguyên tử liên kết với nhau nên công thức hóa học là H₂, O₂, N₂, Cl₂, F₂.',
  },
  {
    q: 'Trong công thức hóa học H₂SO₄ (sulfuric acid), tỷ lệ số nguyên tử H : S : O là:',
    o: ['1 : 1 : 4', '2 : 1 : 4', '2 : 4 : 1', '1 : 2 : 4'],
    c: 1,
    e: 'Trong một phân tử H₂SO₄ có 2 nguyên tử H, 1 nguyên tử S và 4 nguyên tử O nên tỉ lệ số nguyên tử H : S : O là 2 : 1 : 4.',
  },
  {
    q: 'Nhóm nguyên tử (OH) (nhóm hydroxide) và nhóm (NO₃) (nhóm nitrate) đều có hóa trị bằng bao nhiêu?',
    o: ['Hóa trị I', 'Hóa trị II', 'Hóa trị III', 'Hóa trị IV'],
    c: 0,
    e: 'Nhóm (OH) và nhóm (NO₃) đều có hóa trị I (ví dụ trong NaOH, HNO₃).',
  },
  {
    q: 'Nhóm nguyên tử (SO₄) (nhóm sulfate) và nhóm (CO₃) (nhóm carbonate) đều có hóa trị bằng bao nhiêu?',
    o: ['Hóa trị I', 'Hóa trị II', 'Hóa trị III', 'Hóa trị IV'],
    c: 1,
    e: 'Nhóm (SO₄) và nhóm (CO₃) đều có hóa trị II (ví dụ trong H₂SO₄, H₂CO₃, CaCO₃).',
  },

  // MÀN 24 (Thông hiểu 31-40): Phân biệt đơn chất/hợp chất & Tính khối lượng phân tử
  {
    q: 'Khí ozone có công thức hóa học là O₃ (mỗi phân tử gồm 3 nguyên tử Oxygen liên kết với nhau). Khí ozone thuộc loại chất gì?',
    o: [
      'Hợp chất vì có 3 nguyên tử.',
      'Đơn chất vì chỉ được tạo nên từ một nguyên tố hóa học duy nhất là Oxygen.',
      'Hỗn hợp gồm 3 chất khí khác nhau.',
      'Hợp chất ion.',
    ],
    c: 1,
    e: 'Dù phân tử O₃ có 3 nguyên tử nhưng tất cả đều thuộc cùng một nguyên tố Oxygen, nên ozone (O₃) là đơn chất.',
  },
  {
    q: 'Cho các chất sau: (1) Khí ammonia (NH₃), (2) Kim cương (C), (3) Nước vôi trong, (4) Khí chlorine (Cl₂), (5) Đá vôi tinh khiết (CaCO₃). Các chất là ĐƠN CHẤT gồm:',
    o: ['(1) và (5)', '(2) và (4)', '(1), (2) và (4)', '(3) và (5)'],
    c: 1,
    e: 'Kim cương (C) chỉ tạo từ nguyên tố Carbon và khí chlorine (Cl₂) chỉ tạo từ nguyên tố Chlorine nên (2) và (4) là đơn chất. NH₃ và CaCO₃ là hợp chất.',
  },
  {
    q: 'Biết khối lượng nguyên tử: C = 12 amu, O = 16 amu. Khối lượng phân tử của khí carbon dioxide (CO₂) là:',
    o: ['28 amu', '40 amu', '44 amu', '56 amu'],
    c: 2,
    e: 'Khối lượng phân tử CO₂ = 12 + 2 × 16 = 44 amu.',
  },
  {
    q: 'Biết khối lượng nguyên tử: Ca = 40 amu, C = 12 amu, O = 16 amu. Khối lượng phân tử của calcium carbonate (CaCO₃ - thành phần chính của đá vôi) là:',
    o: ['68 amu', '84 amu', '100 amu', '116 amu'],
    c: 2,
    e: 'Khối lượng phân tử CaCO₃ = 40 + 12 + 3 × 16 = 100 amu.',
  },
  {
    q: 'Khi hình thành phân tử magnesium oxide (MgO) từ nguyên tử Mg (2, 8, 2) và nguyên tử O (2, 6), quá trình nhường - nhận electron diễn ra như thế nào?',
    o: [
      'Nguyên tử Mg nhường 2 electron cho nguyên tử O tạo thành ion Mg²⁺ và ion O²⁻ hút nhau.',
      'Nguyên tử O nhường 2 electron cho nguyên tử Mg.',
      'Nguyên tử Mg nhường 1 electron cho nguyên tử O.',
      'Hai nguyên tử không trao đổi electron nào.',
    ],
    c: 0,
    e: 'Mg có 2e lớp ngoài cùng nên nhường 2e tạo thành ion Mg²⁺ (vỏ 2,8 bền vững); O có 6e lớp ngoài cùng nhận 2e tạo thành ion O²⁻ (vỏ 2,8 bền vững).',
  },
  {
    q: 'Trong phân tử khí oxygen (O₂), mỗi nguyên tử Oxygen (có 6 electron lớp ngoài cùng) cần góp chung bao nhiêu electron để cả hai nguyên tử đều đạt lớp vỏ 8 electron bền vững?',
    o: [
      'Mỗi nguyên tử góp 1 electron (tạo 1 cặp electron dùng chung).',
      'Mỗi nguyên tử góp 2 electron (tạo 2 cặp electron dùng chung).',
      'Mỗi nguyên tử góp 3 electron (tạo 3 cặp electron dùng chung).',
      'Mỗi nguyên tử góp 6 electron.',
    ],
    c: 1,
    e: 'Mỗi nguyên tử O có 6e lớp ngoài cùng, thiếu 2e để đủ 8e. Do đó mỗi nguyên tử O đưa ra 2e để tạo thành 2 cặp electron dùng chung.',
  },
  {
    q: 'Trong phân tử khí nitrogen (N₂), mỗi nguyên tử Nitrogen (có 5 electron lớp ngoài cùng) góp chung bao nhiêu electron với nguyên tử Nitrogen kia?',
    o: [
      '1 electron',
      '2 electron',
      '3 electron (tạo 3 cặp electron dùng chung)',
      '5 electron',
    ],
    c: 2,
    e: 'Mỗi nguyên tử N có 5e lớp ngoài cùng, thiếu 3e để đủ 8e giống khí hiếm Neon. Do đó mỗi nguyên tử N góp 3e tạo thành 3 cặp electron dùng chung.',
  },
  {
    q: 'Trong phân tử nước (H₂O), nguyên tử Oxygen liên kết cộng hóa trị với 2 nguyên tử Hydrogen. Tổng số cặp electron dùng chung trong một phân tử H₂O là:',
    o: ['1 cặp', '2 cặp', '3 cặp', '4 cặp'],
    c: 1,
    e: 'Nguyên tử O góp chung 1e với nguyên tử H thứ nhất (tạo 1 cặp) và góp chung 1e với nguyên tử H thứ hai (tạo 1 cặp). Tổng cộng có 2 cặp electron dùng chung.',
  },
  {
    q: 'Cho các chất: NaCl, H₂O, MgO, CO₂, CaCl₂, NH₃. Các chất có liên kết CỘNG HÓA TRỊ trong phân tử là:',
    o: [
      'NaCl, MgO, CaCl₂',
      'H₂O, CO₂, NH₃',
      'NaCl, H₂O, CO₂',
      'MgO, CO₂, NH₃',
    ],
    c: 1,
    e: 'H₂O, CO₂, NH₃ được tạo thành giữa các nguyên tử phi kim (H, C, N, O) bằng các cặp electron dùng chung nên là hợp chất cộng hóa trị. NaCl, MgO, CaCl₂ tạo từ kim loại và phi kim nên là hợp chất ion.',
  },
  {
    q: 'Vì sao đường ăn (glucose / saccharose - chất cộng hóa trị) dễ nóng chảy và dễ bị cháy đen khi đun nóng trên bếp, trong khi muối ăn (NaCl - chất ion) đun trên bếp gas gia đình lại không bị nóng chảy?',
    o: [
      'Vì muối ăn nhẹ hơn đường ăn.',
      'Vì hợp chất ion như NaCl có lực liên kết tĩnh điện rất bền vững nên nhiệt độ nóng chảy rất cao (801°C), cao hơn nhiều so với chất cộng hóa trị như đường.',
      'Vì đường ăn là kim loại.',
      'Vì muối ăn là chất khí ở nhiệt độ cao.',
    ],
    c: 1,
    e: 'Hợp chất ion có cấu trúc tinh thể bền vững nên nhiệt độ nóng chảy cao (NaCl nóng chảy ở 801°C), còn hợp chất cộng hóa trị thường có nhiệt độ nóng chảy thấp hơn nhiều.',
  },

  // MÀN 25 (Thông hiểu 41-50): Xác định hóa trị và lập công thức hóa học
  {
    q: 'Trong hợp chất SO₂ (sulfur dioxide), biết Oxygen có hóa trị II. Hóa trị của nguyên tố Sulfur (S) trong hợp chất này là:',
    o: ['Hóa trị II', 'Hóa trị IV', 'Hóa trị VI', 'Hóa trị I'],
    c: 1,
    e: 'Theo quy tắc hóa trị cho SO₂: 1 × a = 2 × II ⇒ a = IV. Vậy S có hóa trị IV trong SO₂.',
  },
  {
    q: 'Trong hợp chất SO₃ (sulfur trioxide), biết Oxygen có hóa trị II. Hóa trị của nguyên tố Sulfur (S) trong hợp chất này là:',
    o: ['Hóa trị II', 'Hóa trị IV', 'Hóa trị VI', 'Hóa trị III'],
    c: 2,
    e: 'Theo quy tắc hóa trị cho SO₃: 1 × a = 3 × II ⇒ a = VI. Vậy S có hóa trị VI trong SO₃.',
  },
  {
    q: 'Trong hợp chất NH₃ (ammonia) với Hydrogen hóa trị I, hóa trị của Nitrogen (N) là:',
    o: ['Hóa trị I', 'Hóa trị II', 'Hóa trị III', 'Hóa trị V'],
    c: 2,
    e: 'Áp dụng quy tắc hóa trị cho NH₃: 1 × a = 3 × I ⇒ a = III. Vậy N có hóa trị III.',
  },
  {
    q: 'Trong hợp chất Fe₂O₃ (iron(III) oxide), biết Oxygen có hóa trị II. Hóa trị của Iron (Fe) là:',
    o: ['Hóa trị I', 'Hóa trị II', 'Hóa trị III', 'Hóa trị IV'],
    c: 2,
    e: 'Áp dụng quy tắc hóa trị cho Fe₂O₃: 2 × a = 3 × II = 6 ⇒ a = 6 / 2 = III.',
  },
  {
    q: 'Công thức hóa học của hợp chất tạo bởi Aluminium (Al có hóa trị III) và Oxygen (O có hóa trị II) là:',
    o: ['AlO', 'Al₂O₃', 'Al₃O₂', 'AlO₃'],
    c: 1,
    e: 'Gọi công thức là AlₓOᵧ. Theo quy tắc hóa trị: x × III = y × II ⇒ x/y = 2/3. Vậy công thức là Al₂O₃.',
  },
  {
    q: 'Công thức hóa học của hợp chất tạo bởi Carbon (hóa trị IV) và Hydrogen (hóa trị I) là:',
    o: ['CH', 'CH₂', 'CH₄', 'C₄H'],
    c: 2,
    e: 'Gọi công thức là CₓHᵧ: x × IV = y × I ⇒ x/y = 1/4. Vậy công thức là CH₄ (khí methane).',
  },
  {
    q: 'Công thức hóa học của hợp chất tạo bởi Calcium (Ca có hóa trị II) và nhóm hydroxide (OH có hóa trị I) là:',
    o: ['CaOH', 'Ca(OH)₂', 'Ca₂OH', 'Ca₂(OH)₂'],
    c: 1,
    e: 'Vì Ca hóa trị II và nhóm (OH) hóa trị I nên tỉ lệ là 1 : 2. Nhóm nguyên tử có chỉ số lớn hơn 1 phải đặt trong dấu ngoặc đơn: Ca(OH)₂.',
  },
  {
    q: 'Công thức hóa học của hợp chất tạo bởi Sodium (Na có hóa trị I) và nhóm sulfate (SO₄ có hóa trị II) là:',
    o: ['NaSO₄', 'Na₂SO₄', 'Na(SO₄)₂', 'Na₂(SO₄)₂'],
    c: 1,
    e: 'Gọi công thức là Naₓ(SO₄)ᵧ: x × I = y × II ⇒ x/y = 2/1. Vì chỉ có 1 nhóm SO₄ nên không cần dấu ngoặc: Na₂SO₄.',
  },
  {
    q: 'Công thức hóa học nào sau đây viết SAI theo quy tắc hóa trị? (Biết Na(I), Mg(II), Al(III), O(II), Cl(I))',
    o: ['Na₂O', 'MgCl₂', 'AlCl₂', 'Al₂O₃'],
    c: 2,
    e: 'Aluminium (Al) có hóa trị III còn Chlorine (Cl) có hóa trị I nên công thức đúng phải là AlCl₃, không phải AlCl₂.',
  },
  {
    q: 'Ý nghĩa nào sau đây KHÔNG được suy ra từ công thức hóa học của nước là H₂O?',
    o: [
      'Nước do hai nguyên tố Hydrogen và Oxygen tạo nên.',
      'Trong một phân tử nước có 2 nguyên tử H và 1 nguyên tử O.',
      'Khối lượng phân tử của nước là 18 amu.',
      'Nước đang ở nhiệt độ 100°C.',
    ],
    c: 3,
    e: 'Công thức hóa học cho biết nguyên tố tạo nên chất, số nguyên tử mỗi nguyên tố trong 1 phân tử và khối lượng phân tử, chứ không cho biết nhiệt độ hiện tại của mẫu chất.',
  },

  // MÀN 26 (Thông hiểu 51-60): Tính phần trăm khối lượng và phân tích công thức
  {
    q: 'Biết khối lượng nguyên tử C = 12 amu, H = 1 amu. Phần trăm khối lượng của nguyên tố Carbon trong hợp chất methane (CH₄) là:',
    o: ['25%', '50%', '75%', '80%'],
    c: 2,
    e: 'Khối lượng phân tử CH₄ = 12 + 4 × 1 = 16 amu. Phần trăm khối lượng của C = (12 / 16) × 100% = 75%.',
  },
  {
    q: 'Biết khối lượng nguyên tử Ca = 40 amu, O = 16 amu. Phần trăm khối lượng của Calcium (Ca) trong hợp chất vôi sống (CaO) là khoảng:',
    o: ['40,0%', '50,0%', '71,4%', '28,6%'],
    c: 2,
    e: 'Khối lượng phân tử CaO = 40 + 16 = 56 amu. Phần trăm khối lượng Ca = (40 / 56) × 100% ≈ 71,4%.',
  },
  {
    q: 'Biết khối lượng nguyên tử Cu = 64 amu, S = 32 amu, O = 16 amu. Khối lượng phân tử của copper(II) sulfate (CuSO₄) là:',
    o: ['112 amu', '144 amu', '160 amu', '192 amu'],
    c: 2,
    e: 'Khối lượng phân tử CuSO₄ = 64 + 32 + 4 × 16 = 64 + 32 + 64 = 160 amu.',
  },
  {
    q: 'Khi تشکیل hợp chất calcium chloride (CaCl₂) từ nguyên tử Ca (2, 8, 8, 2) và hai nguyên tử Cl (2, 8, 7), câu mô tả nào sau đây là ĐÚNG?',
    o: [
      '1 nguyên tử Ca nhường 2 electron cho 2 nguyên tử Cl (mỗi nguyên tử Cl nhận 1 electron) tạo thành ion Ca²⁺ và 2 ion Cl⁻.',
      '2 nguyên tử Cl nhường 2 electron cho 1 nguyên tử Ca.',
      'Nguyên tử Ca và Cl dùng chung 4 cặp electron.',
      'Không có sự dịch chuyển electron nào giữa Ca và Cl.',
    ],
    c: 0,
    e: 'Nguyên tử Ca có 2e lớp ngoài cùng nhường cho 2 nguyên tử Cl (mỗi Cl nhận 1e để đủ 8e) tạo thành ion Ca²⁺ và 2 ion Cl⁻ liên kết ion với nhau.',
  },
  {
    q: 'Trong phân tử khí carbon dioxide (CO₂), biết C có 4e lớp ngoài cùng và mỗi nguyên tử O có 6e lớp ngoài cùng. Nguyên tử C đã góp chung bao nhiêu electron với hai nguyên tử O?',
    o: [
      'Góp chung 1 electron.',
      'Góp chung 2 electron.',
      'Góp chung cả 4 electron lớp ngoài cùng (với mỗi nguyên tử O là 2 electron).',
      'Không góp chung electron mà nhường hẳn 4 electron.',
    ],
    c: 2,
    e: 'Trong CO₂, mỗi nguyên tử O góp 2e và nguyên tử C ở giữa góp 2e cho mỗi bên (tổng cộng C góp 4e), tạo thành 4 cặp electron dùng chung để cả C và 2 nguyên tử O đều đạt 8e ngoài cùng.',
  },
  {
    q: 'Trong hợp chất H₃PO₄ (phosphoric acid), biết H có hóa trị I. Hóa trị của nhóm phosphate (PO₄) là:',
    o: ['Hóa trị I', 'Hóa trị II', 'Hóa trị III', 'Hóa trị IV'],
    c: 2,
    e: 'Vì 1 nhóm (PO₄) liên kết với 3 nguyên tử H (hóa trị I) nên theo quy tắc hóa trị: 3 × I = 1 × b ⇒ b = III.',
  },
  {
    q: 'Hợp chất tạo bởi Iron (Fe có hóa trị III) và nhóm sulfate (SO₄ có hóa trị II) có công thức hóa học đúng là:',
    o: ['FeSO₄', 'Fe₂(SO₄)₃', 'Fe₃(SO₄)₂', 'Fe₂SO₄'],
    c: 1,
    e: 'Gọi công thức là Feₓ(SO₄)ᵧ: x × III = y × II ⇒ x/y = 2/3. Vậy công thức hóa học đúng là Fe₂(SO₄)₃.',
  },
  {
    q: 'Biết khối lượng nguyên tử N = 14 amu, H = 1 amu, O = 16 amu. Phân tử nào sau đây có khối lượng phân tử bằng 17 amu?',
    o: ['H₂O', 'NH₃', 'CH₄', 'CO'],
    c: 1,
    e: 'Khối lượng phân tử NH₃ = 14 + 3 × 1 = 17 amu (H₂O là 18 amu, CH₄ là 16 amu, CO là 28 amu).',
  },
  {
    q: 'Phân tử khí nitrogen (N₂) và phân tử khí carbon monoxide (CO) có đặc điểm nào giống nhau? (Biết N = 14, C = 12, O = 16)',
    o: [
      'Đều là đơn chất.',
      'Đều là hợp chất.',
      'Đều có khối lượng phân tử bằng 28 amu và đều có liên kết cộng hóa trị.',
      'Đều là hợp chất ion ở thể rắn.',
    ],
    c: 2,
    e: 'Khối lượng phân tử N₂ = 14 × 2 = 28 amu; khối lượng phân tử CO = 12 + 16 = 28 amu. Cả hai đều có liên kết cộng hóa trị trong phân tử.',
  },
  {
    q: 'Trong hợp chất P₂O₅ (diphosphorus pentoxide), hóa trị của Phosphorus (P) là bao nhiêu? (Biết O hóa trị II)',
    o: ['Hóa trị II', 'Hóa trị III', 'Hóa trị IV', 'Hóa trị V'],
    c: 3,
    e: 'Theo quy tắc hóa trị: 2 × a = 5 × II = 10 ⇒ a = 10 / 2 = V.',
  },

  // MÀN 27 (Vận dụng 61-70): Bài toán xác định nguyên tố và lập CTHH từ khối lượng phân tử
  {
    q: 'Một hợp chất có công thức hóa học là XO₂, biết khối lượng phân tử của hợp chất là 64 amu và khối lượng nguyên tử O = 16 amu. Nguyên tố X là:',
    o: [
      'Carbon (12 amu)',
      'Nitrogen (14 amu)',
      'Sulfur (32 amu)',
      'Silicon (28 amu)',
    ],
    c: 2,
    e: 'Ta có: MX + 2 × 16 = 64 ⇒ MX = 64 - 32 = 32 amu. Nguyên tố có khối lượng nguyên tử 32 amu là Sulfur (S). Hợp chất là SO₂.',
  },
  {
    q: 'Hợp chất tạo bởi kim loại M (hóa trị III) và Oxygen (hóa trị II) có công thức M₂O₃ và khối lượng phân tử bằng 102 amu. Biết O = 16 amu. Kim loại M là:',
    o: [
      'Iron (Fe = 56 amu)',
      'Aluminium (Al = 27 amu)',
      'Chromium (Cr = 52 amu)',
      'Copper (Cu = 64 amu)',
    ],
    c: 1,
    e: 'Ta có: 2 × MM + 3 × 16 = 102 ⇒ 2 × MM = 102 - 48 = 54 ⇒ MM = 27 amu. Nguyên tố có khối lượng nguyên tử 27 amu là Aluminium (Al).',
  },
  {
    q: 'Một hợp chất gồm 2 nguyên tố là Carbon và Oxygen. Biết trong hợp chất này, nguyên tố Carbon chiếm 42,86% về khối lượng, còn lại là Oxygen; khối lượng phân tử của hợp chất là 28 amu (C = 12, O = 16). Công thức hóa học của hợp chất là:',
    o: ['CO', 'CO₂', 'C₂O', 'C₂O₃'],
    c: 0,
    e: 'Khối lượng của C trong 1 phân tử = (42,86 × 28) / 100 ≈ 12 amu ⇒ có 1 nguyên tử C. Khối lượng O = 28 - 12 = 16 amu ⇒ có 1 nguyên tử O. Vậy công thức là CO.',
  },
  {
    q: 'Hợp chất copper(II) oxide có công thức là CuO (biết Cu = 64 amu, O = 16 amu). Phần trăm khối lượng của nguyên tố Copper (Cu) trong CuO là:',
    o: ['20%', '50%', '75%', '80%'],
    c: 3,
    e: 'Khối lượng phân tử CuO = 64 + 16 = 80 amu. Phần trăm khối lượng của Cu = (64 / 80) × 100% = 80%.',
  },
  {
    q: 'Một loại phân đạm quan trọng trong nông nghiệp là urea có công thức hóa học CO(NH₂)₂. Biết C = 12, O = 16, N = 14, H = 1. Khối lượng phân tử của urea là:',
    o: ['44 amu', '58 amu', '60 amu', '62 amu'],
    c: 2,
    e: 'Trong CO(NH₂)₂ có 1C, 1O, 2N và 4H. Khối lượng phân tử = 12 + 16 + 2 × (14 + 2 × 1) = 28 + 32 = 60 amu.',
  },
  {
    q: 'Tính phần trăm khối lượng của nguyên tố Nitrogen (N = 14) trong phân đạm urea CO(NH₂)₂ (có khối lượng phân tử 60 amu):',
    o: ['23,33%', '46,67%', '50,00%', '35,00%'],
    c: 1,
    e: 'Trong 1 phân tử CO(NH₂)₂ có 2 nguyên tử N (khối lượng 2 × 14 = 28 amu). Phần trăm khối lượng của N = (28 / 60) × 100% ≈ 46,67%.',
  },
  {
    q: 'Hợp chất X được tạo bởi nguyên tố Iron (Fe = 56) và Oxygen (O = 16), trong đó Iron chiếm 70% về khối lượng và khối lượng phân tử của X là 160 amu. Công thức hóa học của X là:',
    o: ['FeO', 'Fe₂O₃', 'Fe₃O₄', 'FeO₂'],
    c: 1,
    e: 'Khối lượng Fe trong 1 phân tử = 70% × 160 = 112 amu ⇒ số nguyên tử Fe = 112 / 56 = 2. Khối lượng O = 160 - 112 = 48 amu ⇒ số nguyên tử O = 48 / 16 = 3. Công thức là Fe₂O₃.',
  },
  {
    q: 'Biết trong hợp chất X₂SO₄, nhóm (SO₄) có hóa trị II và khối lượng phân tử của X₂SO₄ là 142 amu (S = 32, O = 16). Nguyên tố kim loại X là:',
    o: [
      'Lithium (Li = 7 amu)',
      'Sodium (Na = 23 amu)',
      'Potassium (K = 39 amu)',
      'Copper (Cu = 64 amu)',
    ],
    c: 1,
    e: 'Khối lượng nhóm SO₄ = 32 + 4 × 16 = 96 amu. Ta có 2 × MX + 96 = 142 ⇒ 2 × MX = 46 ⇒ MX = 23 amu (Sodium - Na).',
  },
  {
    q: 'Một nguyên tố X có hóa trị III khi liên kết với Oxygen (hóa trị II). Nếu nguyên tố X (giữ nguyên hóa trị III) liên kết với Chlorine (hóa trị I) thì công thức hóa học của hợp chất tạo thành là:',
    o: ['XCl', 'XCl₂', 'XCl₃', 'X₂Cl₃'],
    c: 2,
    e: 'Vì X có hóa trị III và Cl có hóa trị I nên theo quy tắc hóa trị: 1 × III = 3 × I, công thức hợp chất là XCl₃.',
  },
  {
    q: 'Phân tử glucose (đường nho, cung cấp năng lượng cho cơ thể) có công thức hóa học là C₆H₁₂O₆. Biết C = 12, H = 1, O = 16. Khối lượng phân tử của glucose là:',
    o: ['160 amu', '180 amu', '192 amu', '342 amu'],
    c: 1,
    e: 'Khối lượng phân tử C₆H₁₂O₆ = 6 × 12 + 12 × 1 + 6 × 16 = 72 + 12 + 96 = 180 amu.',
  },

  // MÀN 28 (Vận dụng 71-80): Vận dụng thực tế & Bài toán lập công thức từ % khối lượng
  {
    q: 'Một hợp chất khí X gây hiệu ứng nhà kính được tạo bởi Carbon (C = 12) và Hydrogen (H = 1), trong đó% khối lượng của Carbon là 75% và % khối lượng của Hydrogen là 25%. Biết khối lượng phân tử của X là 16 amu. Công thức hóa học của X là:',
    o: ['CH₄', 'C₂H₄', 'C₂H₆', 'CH₂'],
    c: 0,
    e: 'Số nguyên tử C = (75% × 16) / 12 = 12 / 12 = 1. Số nguyên tử H = (25% × 16) / 1 = 4 / 1 = 4. Vậy công thức hóa học của X là CH₄ (methane).',
  },
  {
    q: 'Khi làm thí nghiệm kiểm tra tính dẫn điện của: (1) Nước cất tinh khiết, (2) Dung dịch nước đường, (3) Dung dịch nước muối ăn (NaCl). Bóng đèn ở bình chứa dung dịch nào sẽ phát sáng?',
    o: [
      'Cả 3 bình đều sáng.',
      'Chỉ có bình (3) chứa dung dịch nước muối ăn (NaCl) làm đèn sáng.',
      'Bình (1) và bình (2) làm đèn sáng.',
      'Không có bình nào làm đèn sáng.',
    ],
    c: 1,
    e: 'Nước cất và đường là hợp chất cộng hóa trị không phân li thành ion tự do; chỉ có muối ăn (NaCl) là hợp chất ion khi tan trong nước tạo ra các ion Na⁺ và Cl⁻ dẫn điện làm đèn sáng.',
  },
  {
    q: 'Một oxit của nguyên tố Phosphorus có phần trăm khối lượng của Phosphorus là 43,66% và của Oxygen là 56,34%. Biết khối lượng phân tử của oxit này là 142 amu (P = 31, O = 16). Công thức hóa học của oxit đó là:',
    o: ['PO₂', 'P₂O₃', 'P₂O₅', 'PO₃'],
    c: 2,
    e: 'Khối lượng P trong 1 phân tử = (43,66 × 142) / 100 ≈ 62 amu ⇒ số nguyên tử P = 62 / 31 = 2. Khối lượng O = 142 - 62 = 80 amu ⇒ số nguyên tử O = 80 / 16 = 5. Vậy công thức là P₂O₅.',
  },
  {
    q: 'Khí hydrogen chloride (HCl) được tạo bởi 1 nguyên tử H (1e lớp ngoài cùng) và 1 nguyên tử Cl (7e lớp ngoài cùng). Sau khi hình thành 1 cặp electron dùng chung, số electron ở lớp ngoài cùng của H và Cl lần lượt đạt:',
    o: [
      '1 electron và 7 electron',
      '2 electron (giống He) và 8 electron (giống Ar)',
      '8 electron và 8 electron',
      '2 electron và 2 electron',
    ],
    c: 1,
    e: 'Nhờ 1 cặp electron dùng chung, nguyên tử H có 2e lớp ngoài cùng bền vững giống khí hiếm Helium, còn nguyên tử Cl có 8e lớp ngoài cùng bền vững giống khí hiếm Argon.',
  },
  {
    q: 'Một bác nông dân muốn chọn loại phân đạm cung cấp hàm lượng phần trăm nguyên tố Nitrogen (N = 14) cao hơn giữa hai loại: Ammonium nitrate (NH₄NO₃, khối lượng phân tử 80 amu) và Ammonium sulfate ((NH₄)₂SO₄, khối lượng phân tử 132 amu). Nhận xét nào sau đây đúng?',
    o: [
      'Cả hai loại đều có %N bằng 21,21%.',
      'NH₄NO₃ có hàm lượng %N cao hơn (35% so với 21,21% của (NH₄)₂SO₄).',
      '(NH₄)₂SO₄ có hàm lượng %N cao hơn.',
      'Trong NH₄NO₃ chỉ có 1 nguyên tử N.',
    ],
    c: 1,
    e: 'Cả hai phân tử đều có 2 nguyên tử N (khối lượng N = 28 amu). Trong NH₄NO₃: %N = (28/80)×100% = 35%. Trong (NH₄)₂SO₄: %N = (28/132)×100% ≈ 21,21%. Vậy NH₄NO₃ giàu đạm hơn.',
  },
  {
    q: 'Phân tử hợp chất A gồm 1 nguyên tử nguyên tố X liên kết với 4 nguyên tử Hydrogen và nặng bằng phân tử nguyên tố Oxygen (O = 16 amu). Biết H = 1 amu. Nguyên tố X là:',
    o: [
      'Carbon (12 amu)',
      'Nitrogen (14 amu)',
      'Silicon (28 amu)',
      'Boron (11 amu)',
    ],
    c: 0,
    e: 'Chú ý: "nặng bằng nguyên tử Oxygen" (16 amu) ⇒ MX + 4 × 1 = 16 ⇒ MX = 12 amu (Carbon). Phân tử A là CH₄.',
  },
  {
    q: 'Hợp chất aluminium sulfate được tạo bởi nguyên tố Al (hóa trị III) và nhóm (SO₄) (hóa trị II), có công thức là Al₂(SO₄)₃. Biết Al = 27, S = 32, O = 16. Khối lượng phân tử của Al₂(SO₄)₃ là:',
    o: ['150 amu', '246 amu', '342 amu', '315 amu'],
    c: 2,
    e: 'Khối lượng nhóm SO₄ = 32 + 4 × 16 = 96 amu. Khối lượng phân tử Al₂(SO₄)₃ = 2 × 27 + 3 × 96 = 54 + 288 = 342 amu.',
  },
  {
    q: 'Trong công thức Al₂(SO₄)₃, tổng số nguyên tử của tất cả các nguyên tố trong một phân tử là bao nhiêu?',
    o: ['5 nguyên tử', '9 nguyên tử', '15 nguyên tử', '17 nguyên tử'],
    c: 3,
    e: 'Trong 1 phân tử Al₂(SO₄)₃ có: 2 nguyên tử Al + 3 × 1 nguyên tử S + 3 × 4 nguyên tử O = 2 + 3 + 12 = 17 nguyên tử.',
  },
  {
    q: 'Hai nguyên tố M (có 2 electron lớp ngoài cùng, thuộc chu kì 3) và X (có 7 electron lớp ngoài cùng, thuộc chu kì 3) kết hợp với nhau tạo thành hợp chất. Loại liên kết và công thức hóa học của hợp chất là:',
    o: [
      'Liên kết cộng hóa trị, công thức MX',
      'Liên kết ion, công thức MX₂ (cụ thể là MgCl₂)',
      'Liên kết ion, công thức M₂X',
      'Liên kết cộng hóa trị, công thức M₂X₇',
    ],
    c: 1,
    e: 'M ở chu kì 3 có 2e ngoài cùng là kim loại Mg (hóa trị II, tạo ion Mg²⁺); X ở chu kì 3 có 7e ngoài cùng là phi kim Cl (hóa trị I, tạo ion Cl⁻). Chúng liên kết ion theo tỉ lệ 1 : 2 tạo thành MgCl₂.',
  },
  {
    q: 'Trong bốn oxit của sắt và đồng sau đây: FeO, Fe₂O₃, CuO, Cu₂O (biết Fe = 56, Cu = 64, O = 16), oxit nào có phần trăm khối lượng của Oxygen lớn nhất?',
    o: ['Fe₂O₃ (30% O)', 'FeO (22,2% O)', 'CuO (20% O)', 'Cu₂O (11,1% O)'],
    c: 0,
    e: 'Trong Fe₂O₃ (M = 160): %O = (48/160)×100% = 30%. Trong FeO (M = 72): %O = (16/72)×100% ≈ 22,2%. Trong CuO (M = 80): %O = (16/80)×100% = 20%. Trong Cu₂O (M = 144): %O = (16/144)×100% ≈ 11,1%. Vậy Fe₂O₃ có %O lớn nhất.',
  },

  // MÀN 29 (Vận dụng 81-90): Vận dụng kết hợp cấu tạo nguyên tử và liên kết hóa học
  {
    q: 'Một hợp chất ion XY được tạo bởi ion dương X⁺ và ion âm Y⁻. Biết cả hai ion X⁺ và Y⁻ đều có cấu hình electron là (2, 8) giống nguyên tử khí hiếm Neon (10e). Hai nguyên tố X và Y lần lượt là:',
    o: [
      'Lithium (Li) và Fluorine (F)',
      'Sodium (Na) và Fluorine (F)',
      'Potassium (K) và Chlorine (Cl)',
      'Magnesium (Mg) và Oxygen (O)',
    ],
    c: 1,
    e: 'Nguyên tử X nhường 1e tạo X⁺ có 10e ⇒ nguyên tử X ban đầu có 10 + 1 = 11e (Sodium - Na). Nguyên tử Y nhận 1e tạo Y⁻ có 10e ⇒ nguyên tử Y ban đầu có 10 - 1 = 9e (Fluorine - F).',
  },
  {
    q: 'Baking soda (muối nở dùng trong làm bánh và y tế) có công thức hóa học là NaHCO₃. Biết Na = 23, H = 1, C = 12, O = 16. Khối lượng phân tử và phần trăm khối lượng của nguyên tố Oxygen trong NaHCO₃ lần lượt là:',
    o: [
      '84 amu và 57,14%',
      '84 amu và 19,05%',
      '106 amu và 45,28%',
      '68 amu và 70,59%',
    ],
    c: 0,
    e: 'Khối lượng phân tử NaHCO₃ = 23 + 1 + 12 + 3 × 16 = 84 amu. Phần trăm khối lượng của O = (48 / 84) × 100% ≈ 57,14%.',
  },
  {
    q: 'Một hợp chất tạo bởi Carbon và Hydrogen có tỉ lệ khối lượng mC : mH = 3 : 1. Biết khối lượng phân tử của hợp chất này nhỏ hơn 20 amu (C = 12, H = 1). Công thức hóa học của hợp chất là:',
    o: ['CH₂', 'CH₄', 'C₂H₆', 'C₃H₈'],
    c: 1,
    e: 'Gọi công thức là CₓHᵧ. Ta có (12x) / (1y) = 3 / 1 ⇒ x / y = 3 / 12 = 1 / 4. Vì khối lượng phân tử < 20 amu nên x = 1, y = 4 ⇒ CH₄ (M = 16 amu).',
  },
  {
    q: 'Trong hợp chất FeₓOᵧ có khối lượng phân tử là 232 amu, nguyên tố Iron (Fe = 56) chiếm 72,41% về khối lượng, còn lại là Oxygen (O = 16). Công thức hóa học của oxit sắt từ này là:',
    o: ['FeO', 'Fe₂O₃', 'Fe₃O₄', 'Fe₂O₄'],
    c: 2,
    e: 'Khối lượng Fe trong 1 phân tử = (72,41 × 232) / 100 ≈ 168 amu ⇒ x = 168 / 56 = 3. Khối lượng O = 232 - 168 = 64 amu ⇒ y = 64 / 16 = 4. Công thức là Fe₃O₄.',
  },
  {
    q: 'Cho biết công thức hóa học của hợp chất tạo bởi nguyên tố X với nhóm (SO₄) (hóa trị II) là X₂(SO₄)₃, và hợp chất của nhóm nguyên tử Y với Hydrogen (hóa trị I) là H₂Y. Công thức hóa học của hợp chất tạo bởi X và Y là:',
    o: ['XY', 'X₂Y₃', 'X₃Y₂', 'XY₂'],
    c: 1,
    e: 'Trong X₂(SO₄)₃, vì nhóm SO₄ hóa trị II nên X có hóa trị III. Trong H₂Y, vì H hóa trị I nên Y có hóa trị II. Khi X (hóa trị III) kết hợp với Y (hóa trị II) sẽ tạo ra hợp chất có công thức X₂Y₃.',
  },
  {
    q: 'Một học sinh viết công thức hóa học của 4 hợp chất như sau: (1) CaCl₂, (2) Na₂CO₃, (3) Mg(OH)₂, (4) AlSO₄. Biết Ca(II), Na(I), Mg(II), Al(III), Cl(I), CO₃(II), OH(I), SO₄(II). Công thức nào đã viết SAI?',
    o: ['Công thức (1)', 'Công thức (2)', 'Công thức (3)', 'Công thức (4)'],
    c: 3,
    e: 'Trong công thức (4), Al có hóa trị III còn nhóm SO₄ có hóa trị II nên công thức đúng phải là Al₂(SO₄)₃ chứ không phải AlSO₄.',
  },
  {
    q: 'Trong một phân tử hợp chất cộng hóa trị XH₃, nguyên tử X có 5 electron ở lớp ngoài cùng (thuộc chu kì 2). Số electron ở lớp ngoài cùng của nguyên tử X KHÔNG tham gia vào cặp electron dùng chung với 3 nguyên tử H là:',
    o: ['0 electron', '2 electron (1 cặp electron riêng)', '3 electron', '5 electron'],
    c: 1,
    e: 'Nguyên tử X có 5e lớp ngoài cùng, đã đem 3e để góp chung với 3 nguyên tử H. Do đó trên nguyên tử X còn lại 5 - 3 = 2 electron không tham gia liên kết.',
  },
  {
    q: 'Một viên đá vôi chứa 100 gam CaCO₃ tinh khiết. Biết phần trăm khối lượng của Calcium trong CaCO₃ là 40%. Khối lượng nguyên tố Calcium có trong 100 gam CaCO₃ đó là:',
    o: ['12 gam', '40 gam', '48 gam', '60 gam'],
    c: 1,
    e: 'Vì Calcium chiếm 40% khối lượng CaCO₃ nên trong 100 gam CaCO₃ có đúng 40 gam nguyên tố Calcium.',
  },
  {
    q: 'Khí ethene (ethylene - chất kích thích quả mau chín) có phân tử gồm 2 nguyên tử Carbon và 4 nguyên tử Hydrogen (C₂H₄). Biết C = 12, H = 1. Tỉ lệ phần trăm khối lượng của Carbon trong C₂H₄ là:',
    o: ['75,00%', '85,71%', '80,00%', '50,00%'],
    c: 1,
    e: 'Khối lượng phân tử C₂H₄ = 2 × 12 + 4 × 1 = 28 amu. Phần trăm khối lượng của C = (24 / 28) × 100% ≈ 85,71%.',
  },
  {
    q: 'Một hợp chất tạo bởi kim loại M (hóa trị II) và nhóm carbonate (CO₃ có hóa trị II) có khối lượng phân tử bằng 84 amu. Biết C = 12, O = 16. Kim loại M là:',
    o: [
      'Calcium (Ca = 40 amu)',
      'Magnesium (Mg = 24 amu)',
      'Iron (Fe = 56 amu)',
      'Zinc (Zn = 65 amu)',
    ],
    c: 1,
    e: 'Vì M và nhóm CO₃ đều có hóa trị II nên công thức là MCO₃. Khối lượng nhóm CO₃ = 12 + 3 × 16 = 60 amu. Suy ra MM = 84 - 60 = 24 amu (Magnesium - Mg).',
  },

  // MÀN 30 (Vận dụng nâng cao / Thử thách tổng hợp 91-100): Vương Quốc Phân Tử
  {
    q: 'Hợp chất A được tạo bởi hai nguyên tố X và Y có công thức X₂Y₃. Tổng số hạt (p, n, e) trong một phân tử X₂Y₃ là 152, trong đó số hạt mang điện nhiều hơn số hạt không mang điện là 48. Biết nguyên tố Y nằm ở chu kì 2, nhóm VIA và trong nguyên tử Y có số proton bằng số neutron. Công thức hóa học của X₂Y₃ là:',
    o: ['Al₂O₃', 'Fe₂O₃', 'N₂O₃', 'P₂O₃'],
    c: 0,
    e: 'Y ở chu kì 2, nhóm VIA là Oxygen (pY = nY = 8). Gọi tổng số proton của phân tử X₂Y₃ là P, tổng số neutron là N. Ta có 2P + N = 152 và 2P - N = 48 ⇒ 4P = 200 ⇒ P = 50. Mặt khác P = 2pX + 3pY ⇒ 2pX + 3×8 = 50 ⇒ 2pX = 26 ⇒ pX = 13 (Aluminium - Al). Vậy hợp chất là Al₂O₃.',
  },
  {
    q: 'Một oxit của kim loại M có công thức M₂Oₓ, có khối lượng phân tử là 160 amu và phần trăm khối lượng của kim loại M là 70%. Biết O = 16 amu. Hóa trị của kim loại M và tên kim loại M là:',
    o: [
      'Hóa trị II, Copper (Cu = 64)',
      'Hóa trị III, Iron (Fe = 56)',
      'Hóa trị III, Aluminium (Al = 27)',
      'Hóa trị II, Iron (Fe = 56)',
    ],
    c: 1,
    e: 'Trong 1 phân tử M₂Oₓ (160 amu): khối lượng của 2 nguyên tử M = 70% × 160 = 112 amu ⇒ MM = 112 / 2 = 56 amu (Iron - Fe). Khối lượng O = 160 - 112 = 48 amu ⇒ x = 48 / 16 = 3. Công thức là Fe₂O₃ nên Fe có hóa trị III.',
  },
  {
    q: 'Phân tử hợp chất ion MX₂ có tổng số hạt proton là 38. Khi hình thành liên kết ion trong MX₂, nguyên tử M nhường 2 electron để tạo ion M²⁺ có 18 electron, còn mỗi nguyên tử X nhận 1 electron để tạo ion X⁻ có 10 electron. Công thức hóa học của MX₂ là:',
    o: ['CaF₂', 'MgCl₂', 'CaCl₂', 'MgF₂'],
    c: 0,
    e: 'Ion M²⁺ có 18e ⇒ nguyên tử M có 18 + 2 = 20 proton (Calcium - Ca). Ion X⁻ có 10e ⇒ nguyên tử X có 10 - 1 = 9 proton (Fluorine - F). Kiểm tra tổng số proton trong CaF₂: 20 + 2×9 = 38 (đúng). Vậy hợp chất là CaF₂.',
  },
  {
    q: 'Hai hợp chất khí A và B đều được tạo bởi hai nguyên tố Nitrogen (N = 14) và Oxygen (O = 16). Trong hợp chất A, phần trăm khối lượng của N là 63,64% và khối lượng phân tử của A là 44 amu. Trong hợp chất B, phần trăm khối lượng của N là 30,43% và khối lượng phân tử của B là 46 amu. Hóa trị của N trong A và B lần lượt là:',
    o: [
      'Hóa trị I (trong N₂O) và hóa trị IV (trong NO₂)',
      'Hóa trị II (trong NO) và hóa trị IV (trong NO₂)',
      'Hóa trị I (trong N₂O) và hóa trị V (trong N₂O₅)',
      'Hóa trị III (trong N₂O₃) và hóa trị IV (trong NO₂)',
    ],
    c: 0,
    e: 'Trong A (M = 44): mN = 63,64% × 44 ≈ 28 ⇒ 2 nguyên tử N; mO = 44 - 28 = 16 ⇒ 1 nguyên tử O ⇒ A là N₂O (N có hóa trị I). Trong B (M = 46): mN = 30,43% × 46 ≈ 14 ⇒ 1 nguyên tử N; mO = 46 - 14 = 32 ⇒ 2 nguyên tử O ⇒ B là NO₂ (N có hóa trị IV).',
  },
  {
    q: 'Tinh thể copper(II) sulfate ngậm nước (phèn xanh) có công thức CuSO₄·5H₂O (tức là mỗi đơn vị công thức gồm 1 phân tử CuSO₄ gắn với 5 phân tử H₂O). Biết Cu = 64, S = 32, O = 16, H = 1. Phần trăm khối lượng của nguyên tố Oxygen trong toàn bộ phân tử CuSO₄·5H₂O là:',
    o: ['25,6%', '36,0%', '57,6%', '64,0%'],
    c: 2,
    e: 'Khối lượng phân tử CuSO₄·5H₂O = 160 + 5 × 18 = 250 amu. Tổng số nguyên tử Oxygen trong CuSO₄·5H₂O là 4 + 5 × 1 = 9 nguyên tử O (khối lượng = 9 × 16 = 144 amu). Phần trăm khối lượng của O = (144 / 250) × 100% = 57,6%.',
  },
  {
    q: 'Một hợp chất hữu cơ X có thành phần gồm Carbon, Hydrogen và Oxygen. Trong đó %mC = 40%, %mH = 6,67%, còn lại là Oxygen. Biết khối lượng phân tử của X nặng gấp 3,75 lần khối lượng phân tử khí methane (CH₄ = 16 amu). Công thức hóa học của X là:',
    o: [
      'CH₂O (30 amu)',
      'C₂H₄O₂ (60 amu - acetic acid trong giấm ăn)',
      'C₃H₆O₃ (90 amu)',
      'C₂H₆O (46 amu)',
    ],
    c: 1,
    e: 'Khối lượng phân tử của X = 3,75 × 16 = 60 amu. Phần trăm O = 100% - (40% + 6,67%) = 53,33%. Số nguyên tử C = (40% × 60)/12 = 2. Số nguyên tử H = (6,67% × 60)/1 = 4. Số nguyên tử O = (53,33% × 60)/16 = 2. Vậy công thức là C₂H₄O₂.',
  },
  {
    q: 'Cho các phân tử cộng hóa trị sau: H₂, O₂, N₂, H₂O, CO₂, CH₄. Nếu sắp xếp các phân tử theo tổng số cặp electron dùng chung trong một phân tử tăng dần thì khẳng định nào sau đây là ĐÚNG?',
    o: [
      'Phân tử H₂ có 1 cặp, O₂ có 2 cặp, N₂ có 3 cặp, còn CO₂ và CH₄ đều có 4 cặp electron dùng chung.',
      'Tất cả các phân tử trên đều chỉ có đúng 1 cặp electron dùng chung.',
      'Phân tử CH₄ có ít cặp electron dùng chung hơn phân tử H₂.',
      'Phân tử H₂O có 4 cặp electron dùng chung.',
    ],
    c: 0,
    e: 'Trong H₂ có 1 cặp e chung; trong O₂ (và H₂O) có 2 cặp e chung; trong N₂ có 3 cặp e chung; trong CO₂ (C góp 4e với 2O) và CH₄ (C góp 4e với 4H) đều có 4 cặp electron dùng chung.',
  },
  {
    q: 'Một loại quặng sắt chứa 80% là Fe₂O₃ tinh khiết, phần còn lại (20%) là tạp chất không chứa sắt. Biết Fe = 56, O = 16. Từ 1 tấn (1000 kg) quặng sắt này có thể tách ra được tối đa bao nhiêu kilôgam sắt (Fe) nguyên chất?',
    o: ['560 kg', '700 kg', '800 kg', '448 kg'],
    c: 0,
    e: 'Khối lượng Fe₂O₃ trong 1000 kg quặng = 80% × 1000 = 800 kg. Trong Fe₂O₃ (M = 160), phần trăm khối lượng của Fe = (2×56 / 160)×100% = 70%. Vậy khối lượng Fe tối đa thu được = 70% × 800 = 560 kg.',
  },
  {
    q: 'Hợp chất tạo bởi nguyên tố R (thuộc nhóm VA) với Oxygen, trong đó R đạt hóa trị cao nhất là V. Biết trong hợp chất này, Oxygen chiếm 56,34% về khối lượng (O = 16 amu). Khối lượng nguyên tử và tên nguyên tố R là:',
    o: [
      '14 amu (Nitrogen)',
      '31 amu (Phosphorus)',
      '75 amu (Arsenic)',
      '32 amu (Sulfur)',
    ],
    c: 1,
    e: 'R có hóa trị V còn O có hóa trị II nên công thức oxit là R₂O₅. Trong R₂O₅, khối lượng của 5 nguyên tử O là 5 × 16 = 80 amu, chiếm 56,34%. Vậy khối lượng phân tử R₂O₅ = 80 / 0,5634 ≈ 142 amu ⇒ 2 × MR = 142 - 80 = 62 ⇒ MR = 31 amu (Phosphorus - P).',
  },
  {
    q: 'Cho ba hợp chất: (A) Sodium oxide, (B) Calcium phosphate, (C) Iron(III) hydroxide. Biết Na(I), Ca(II), Fe(III), O(II), nhóm PO₄(III), nhóm OH(I). Bộ công thức hóa học viết ĐÚNG cho cả ba hợp chất (A), (B), (C) lần lượt là:',
    o: [
      'Na₂O, Ca₃(PO₄)₂, Fe(OH)₃',
      'NaO, CaPO₄, Fe(OH)₃',
      'Na₂O, Ca₂(PO₄)₃, Fe₃OH',
      'NaO₂, Ca₃(PO₄)₂, Fe(OH)₂',
    ],
    c: 0,
    e: '(A) Na(I) và O(II) ⇒ Na₂O; (B) Ca(II) và PO₄(III) ⇒ Ca₃(PO₄)₂; (C) Fe(III) và OH(I) ⇒ Fe(OH)₃.',
  },
];

export const WORLD_3_QUESTIONS: Question[] = buildWorldQuestions(
  3,
  'Phân tử, đơn chất, hợp chất, liên kết hóa học và hóa trị',
  RAW_W3
);
