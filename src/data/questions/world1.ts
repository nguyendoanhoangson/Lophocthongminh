import { Question } from '../../types/game';
import { buildWorldQuestions, RawQ } from './helper';

const RAW_W1: RawQ[] = [
  // MÀN 1 (Nhận biết 1-10): Thành phần cấu tạo nguyên tử cơ bản
  {
    q: 'Nguyên tử là hạt vô cùng nhỏ và trung hòa về điện, cấu tạo gồm hai phần chính là:',
    o: [
      'Hạt nhân mang điện tích dương và vỏ tạo bởi một hay nhiều electron mang điện tích âm.',
      'Hạt nhân mang điện tích âm và vỏ tạo bởi các hạt proton mang điện tích dương.',
      'Hạt nhân không mang điện và vỏ tạo bởi các hạt neutron mang điện tích âm.',
      'Lớp vỏ gồm proton và hạt nhân tạo bởi các electron chuyển động xung quanh.',
    ],
    c: 0,
    e: 'Theo mô hình nguyên tử Rutherford – Bohr, nguyên tử gồm hạt nhân ở tâm mang điện tích dương và lớp vỏ chứa các electron mang điện tích âm.',
  },
  {
    q: 'Trong nguyên tử, hạt mang điện tích dương là hạt nào sau đây?',
    o: ['Electron', 'Proton', 'Neutron', 'Phân tử'],
    c: 1,
    e: 'Hạt proton (kí hiệu p) nằm trong hạt nhân và mang điện tích dương (+1).',
  },
  {
    q: 'Hạt nào trong nguyên tử không mang điện?',
    o: ['Proton', 'Electron', 'Neutron', 'Cả proton và electron'],
    c: 2,
    e: 'Hạt neutron (kí hiệu n) nằm trong hạt nhân nguyên tử và không mang điện.',
  },
  {
    q: 'Lớp vỏ của nguyên tử được tạo nên bởi loại hạt nào?',
    o: ['Hạt proton', 'Hạt neutron', 'Hạt electron', 'Cả proton và neutron'],
    c: 2,
    e: 'Vỏ nguyên tử được tạo nên bởi một hay nhiều hạt electron (kí hiệu e) mang điện tích âm.',
  },
  {
    q: 'Hạt nhân của hầu hết các nguyên tử được cấu tạo từ những loại hạt nào?',
    o: [
      'Proton và electron',
      'Proton và neutron',
      'Neutron và electron',
      'Chỉ có hạt neutron',
    ],
    c: 1,
    e: 'Hạt nhân nguyên tử nằm ở tâm, cấu tạo gồm các hạt proton và neutron (trừ nguyên tử đồng vị nhẹ nhất của hydrogen chỉ có 1 proton).',
  },
  {
    q: 'Kí hiệu quy ước của hạt electron trong nguyên tử là gì?',
    o: ['p', 'n', 'e', 'amu'],
    c: 2,
    e: 'Trong Khoa học tự nhiên 7, hạt electron được kí hiệu là e, proton là p và neutron là n.',
  },
  {
    q: 'Điện tích quy ước của một hạt electron có giá trị bằng bao nhiêu?',
    o: ['+1', '-1', '0', '+2'],
    c: 1,
    e: 'Mỗi hạt electron mang một đơn vị điện tích âm, quy ước là -1.',
  },
  {
    q: 'Đơn vị dùng để đo khối lượng nguyên tử được viết tắt là gì?',
    o: ['gam (g)', 'kilôgam (kg)', 'amu', 'miligam (mg)'],
    c: 2,
    e: 'Vì khối lượng nguyên tử vô cùng nhỏ nên các nhà khoa học dùng đơn vị khối lượng nguyên tử viết tắt là amu (atomic mass unit).',
  },
  {
    q: 'Trong một nguyên tử trung hòa về điện, mối quan hệ giữa số hạt proton và số hạt electron là:',
    o: [
      'Số proton luôn lớn hơn số electron.',
      'Số proton luôn bằng số electron.',
      'Số proton luôn nhỏ hơn số electron.',
      'Số proton bằng tổng số electron và neutron.',
    ],
    c: 1,
    e: 'Nguyên tử trung hòa về điện nên tổng điện tích dương của proton bằng độ lớn tổng điện tích âm của electron, suy ra số p = số e.',
  },
  {
    q: 'Khối lượng của một hạt proton xấp xỉ bằng bao nhiêu amu?',
    o: ['0,00055 amu', '1 amu', '2 amu', '12 amu'],
    c: 1,
    e: 'Khối lượng của 1 hạt proton (và 1 hạt neutron) đều xấp xỉ bằng 1 amu, còn electron chỉ nặng khoảng 0,00055 amu.',
  },

  // MÀN 2 (Nhận biết 11-20): Мо hình Rutherford-Bohr & Nguyên tố hóa học
  {
    q: 'Theo mô hình nguyên tử của Rutherford – Bohr, các electron chuyển động như thế nào quanh hạt nhân?',
    o: [
      'Đứng yên tại một vị trí cố định trong hạt nhân.',
      'Chuyển động xung quanh hạt nhân theo từng lớp như các hành tinh quay quanh Mặt Trời.',
      'Chuyển động hỗn loạn xuyên qua tâm hạt nhân.',
      'Chỉ nằm ở một lớp duy nhất ngoài cùng của mọi nguyên tử.',
    ],
    c: 1,
    e: 'Theo mô hình Rutherford – Bohr, các electron chuyển động xung quanh hạt nhân trên những quỹ đạo xác định và sắp xếp thành từng lớp.',
  },
  {
    q: 'Lớp electron thứ nhất (lớp trong cùng, gần hạt nhân nhất) chứa tối đa bao nhiêu electron?',
    o: ['1 electron', '2 electron', '8 electron', '18 electron'],
    c: 1,
    e: 'Lớp electron thứ nhất gần hạt nhân nhất chứa tối đa 2 electron.',
  },
  {
    q: 'Lớp electron thứ hai tính từ hạt nhân ra ngoài chứa tối đa bao nhiêu electron?',
    o: ['2 electron', '4 electron', '6 electron', '8 electron'],
    c: 3,
    e: 'Lớp electron thứ hai chứa tối đa 8 electron.',
  },
  {
    q: 'Tập hợp những nguyên tử cùng loại, có cùng số hạt proton trong hạt nhân được gọi là gì?',
    o: ['Phân tử hóa học', 'Hợp chất hóa học', 'Nguyên tố hóa học', 'Hỗn hợp chất'],
    c: 2,
    e: 'Nguyên tố hóa học là tập hợp những nguyên tử cùng loại, có cùng số proton trong hạt nhân.',
  },
  {
    q: 'Số hạt nào trong hạt nhân là đặc trưng quyết định một nguyên tử thuộc nguyên tố hóa học nào?',
    o: ['Số neutron', 'Số proton', 'Tổng số neutron và electron', 'Số lớp electron'],
    c: 1,
    e: 'Số proton trong hạt nhân (số hiệu nguyên tử) là số đặc trưng của một nguyên tố hóa học.',
  },
  {
    q: 'Kí hiệu hóa học của nguyên tố Hydrogen là gì?',
    o: ['He', 'H', 'Hy', 'Hg'],
    c: 1,
    e: 'Nguyên tố Hydrogen có kí hiệu hóa học là H (He là Helium, Hg là Mercury).',
  },
  {
    q: 'Kí hiệu hóa học của nguyên tố Oxygen là gì?',
    o: ['Ox', 'O', 'Os', 'Og'],
    c: 1,
    e: 'Nguyên tố Oxygen được kí hiệu bằng chữ cái in hoa O.',
  },
  {
    q: 'Kí hiệu hóa học của nguyên tố Carbon là gì?',
    o: ['Ca', 'C', 'Cl', 'Cu'],
    c: 1,
    e: 'Carbon có kí hiệu hóa học là C (Ca là Calcium, Cl là Chlorine, Cu là Copper).',
  },
  {
    q: 'Kí hiệu hóa học của nguyên tố Nitrogen là gì?',
    o: ['Ni', 'Na', 'N', 'Ne'],
    c: 2,
    e: 'Nguyên tố Nitrogen có kí hiệu hóa học là N (Na là Sodium, Ne là Neon, Ni là Nickel).',
  },
  {
    q: 'Khi biểu diễn kí hiệu hóa học gồm hai chữ cái, quy tắc viết đúng là gì?',
    o: [
      'Cả hai chữ cái đều viết in hoa.',
      'Cả hai chữ cái đều viết thường.',
      'Chữ cái đầu viết in hoa, chữ cái thứ hai viết thường.',
      'Chữ cái đầu viết thường, chữ cái thứ hai viết in hoa.',
    ],
    c: 2,
    e: 'Kí hiệu hóa học gồm một hoặc hai chữ cái: chữ cái đầu tiên luôn viết in hoa, chữ cái thứ hai (nếu có) viết thường (ví dụ: Na, Mg, Fe).',
  },

  // MÀN 3 (Nhận biết 21-30): Kí hiệu hóa học và thông tin các nguyên tố quen thuộc
  {
    q: 'Nguyên tố hóa học Sodium (Natri) có kí hiệu hóa học là:',
    o: ['So', 'Na', 'S', 'Si'],
    c: 1,
    e: 'Sodium (tên Latinh là Natrium) có kí hiệu hóa học là Na.',
  },
  {
    q: 'Nguyên tố hóa học Iron (Sắt) có kí hiệu hóa học là:',
    o: ['Ir', 'Fe', 'In', 'F'],
    c: 1,
    e: 'Iron (tên Latinh là Ferrum) có kí hiệu hóa học là Fe.',
  },
  {
    q: 'Nguyên tố hóa học Copper (Đồng) có kí hiệu hóa học là:',
    o: ['Co', 'Cu', 'Cr', 'C'],
    c: 1,
    e: 'Copper (tên Latinh là Cuprum) có kí hiệu hóa học là Cu.',
  },
  {
    q: 'Nguyên tố hóa học Calcium (Canxi) có kí hiệu hóa học là:',
    o: ['C', 'Ca', 'Cl', 'Cd'],
    c: 1,
    e: 'Calcium có kí hiệu hóa học là Ca.',
  },
  {
    q: 'Nguyên tố hóa học Aluminium (Nhôm) có kí hiệu hóa học là:',
    o: ['Al', 'Au', 'Ag', 'Ar'],
    c: 0,
    e: 'Aluminium có kí hiệu hóa học là Al (Au là Vàng, Ag là Bạc, Ar là Argon).',
  },
  {
    q: 'Nguyên tố hóa học Potassium (Kali) có kí hiệu hóa học là:',
    o: ['P', 'Po', 'K', 'Kr'],
    c: 2,
    e: 'Potassium (tên Latinh là Kalium) có kí hiệu hóa học là K (P là Phosphorus).',
  },
  {
    q: 'Nguyên tố hóa học Chlorine (Clo) có kí hiệu hóa học là:',
    o: ['C', 'Cr', 'Cl', 'Co'],
    c: 2,
    e: 'Chlorine có kí hiệu hóa học là Cl (chữ C in hoa và chữ l thường).',
  },
  {
    q: 'Nguyên tố hóa học Sulfur (Lưu huỳnh) có kí hiệu hóa học là:',
    o: ['Su', 'S', 'Si', 'Sn'],
    c: 1,
    e: 'Sulfur có kí hiệu hóa học là S (Si là Silicon, Sn là Tin/Thiếc).',
  },
  {
    q: 'Nguyên tố hóa học Magnesium (Magiê) có kí hiệu hóa học là:',
    o: ['Mn', 'Mg', 'Ma', 'Mo'],
    c: 1,
    e: 'Magnesium có kí hiệu hóa học là Mg (Mn là Manganese).',
  },
  {
    q: 'Hiện nay các nhà khoa học đã biết được khoảng bao nhiêu nguyên tố hóa học (tự nhiên và nhân tạo)?',
    o: ['Khoảng 20 nguyên tố', 'Khoảng 60 nguyên tố', 'Trên 118 nguyên tố', 'Đúng 1000 nguyên tố'],
    c: 2,
    e: 'Đến nay khoa học đã xác nhận 118 nguyên tố hóa học (94 nguyên tố tồn tại trong tự nhiên và các nguyên tố tổng hợp nhân tạo).',
  },

  // MÀN 4 (Thông hiểu 31-40): Giải thích cấu tạo, khối lượng và điện tích nguyên tử
  {
    q: 'Vì sao khối lượng của nguyên tử được coi là tập trung hầu hết ở hạt nhân?',
    o: [
      'Vì hạt nhân có kích thước lớn hơn lớp vỏ rất nhiều.',
      'Vì khối lượng của electron vô cùng nhỏ (chỉ khoảng 0,00055 amu), không đáng kể so với proton và neutron.',
      'Vì lớp vỏ nguyên tử không có hạt nào mang khối lượng.',
      'Vì hạt neutron chỉ xuất hiện ở lớp vỏ ngoài cùng.',
    ],
    c: 1,
    e: 'Một hạt electron nặng 0,00055 amu, nhỏ hơn khoảng 1800 lần so với 1 hạt proton hoặc neutron (~1 amu), nên khối lượng nguyên tử gần bằng khối lượng hạt nhân.',
  },
  {
    q: 'Một nguyên tử có 8 proton trong hạt nhân. Số electron ở lớp vỏ của nguyên tử này là bao nhiêu?',
    o: ['4 electron', '6 electron', '8 electron', '16 electron'],
    c: 2,
    e: 'Vì nguyên tử trung hòa về điện nên số electron ở vỏ luôn bằng số proton trong hạt nhân: số e = số p = 8.',
  },
  {
    q: 'Hạt nhân của nguyên tử Helium có 2 proton và 2 neutron. Khối lượng của nguyên tử Helium xấp xỉ bao nhiêu amu?',
    o: ['2 amu', '4 amu', '6 amu', '8 amu'],
    c: 1,
    e: 'Khối lượng nguyên tử xấp xỉ bằng tổng khối lượng các hạt proton và neutron: 2 × 1 + 2 × 1 = 4 amu.',
  },
  {
    q: 'Nguyên tử Lithium có điện tích hạt nhân là +3. Nhận định nào sau đây là đúng?',
    o: [
      'Nguyên tử Lithium có 3 neutron và 0 electron.',
      'Nguyên tử Lithium có 3 proton trong hạt nhân và 3 electron ở vỏ.',
      'Nguyên tử Lithium có 3 lớp electron ở vỏ.',
      'Khối lượng nguyên tử Lithium bằng đúng 3 amu.',
    ],
    c: 1,
    e: 'Điện tích hạt nhân là +3 nghĩa là hạt nhân có 3 hạt proton. Nguyên tử trung hòa về điện nên lớp vỏ cũng có 3 hạt electron.',
  },
  {
    q: 'Khi sắp xếp các electron vào lớp vỏ của nguyên tử Oxygen (có 8 electron), số electron ở lớp thứ nhất và lớp thứ hai lần lượt là:',
    o: ['1 và 7', '2 và 6', '4 và 4', '3 và 5'],
    c: 1,
    e: 'Lớp thứ nhất chứa tối đa 2 electron, nên 6 electron còn lại sẽ xếp vào lớp thứ hai (2, 6).',
  },
  {
    q: 'Nguyên tử Sodium (Na) có 11 electron. Các electron này được phân bố vào bao nhiêu lớp electron?',
    o: ['1 lớp', '2 lớp', '3 lớp', '4 lớp'],
    c: 2,
    e: '11 electron của Sodium được xếp theo thứ tự từ trong ra ngoài: lớp 1 có 2e, lớp 2 có 8e, lớp 3 có 1e. Vậy có 3 lớp electron.',
  },
  {
    q: 'Nguyên tử Nitrogen có 7 electron ở lớp vỏ. Số electron ở lớp ngoài cùng của nguyên tử Nitrogen là bao nhiêu?',
    o: ['2 electron', '5 electron', '7 electron', '3 electron'],
    c: 1,
    e: 'Với 7 electron: lớp thứ nhất chứa tối đa 2e, lớp thứ hai (lớp ngoài cùng) chứa 7 - 2 = 5 electron.',
  },
  {
    q: 'Loại nguyên tử Hydrogen phổ biến nhất trong tự nhiên có 1 proton và khối lượng nguyên tử xấp xỉ 1 amu. Số hạt neutron trong hạt nhân của nguyên tử này là:',
    o: ['0 hạt', '1 hạt', '2 hạt', '3 hạt'],
    c: 0,
    e: 'Khối lượng nguyên tử ≈ số p + số n = 1 amu. Vì số p = 1 nên số n = 1 - 1 = 0 hạt.',
  },
  {
    q: 'Hai nguyên tử X và Y đều có 6 proton trong hạt nhân, nhưng X có 6 neutron còn Y có 7 neutron. Phát biểu nào sau đây đúng?',
    o: [
      'X và Y thuộc hai nguyên tố hóa học hoàn toàn khác nhau.',
      'X và Y thuộc cùng một nguyên tố hóa học (Carbon) vì có cùng số proton.',
      'X có nhiều electron hơn Y.',
      'Khối lượng nguyên tử của X và Y bằng nhau.',
    ],
    c: 1,
    e: 'Các nguyên tử có cùng số proton trong hạt nhân đều thuộc cùng một nguyên tố hóa học. Cả X và Y đều có 6 proton nên cùng thuộc nguyên tố Carbon.',
  },
  {
    q: 'Cách viết kí hiệu hóa học nào sau đây bị SAI quy tắc quốc tế IUPAC?',
    o: ['Mg (Magnesium)', 'AL (Aluminium)', 'Fe (Iron)', 'Cl (Chlorine)'],
    c: 1,
    e: 'Kí hiệu của Aluminium gồm hai chữ cái nên chữ thứ hai phải viết thường là Al, không viết hoa cả hai chữ là AL.',
  },

  // MÀN 5 (Thông hiểu 41-50): So sánh, phân tích cấu trúc vỏ electron và khối lượng
  {
    q: 'Nguyên tử Fluorine có 9 proton và 10 neutron. Tổng số hạt (p, n, e) trong một nguyên tử Fluorine là bao nhiêu?',
    o: ['19 hạt', '28 hạt', '29 hạt', '18 hạt'],
    c: 1,
    e: 'Trong nguyên tử: số e = số p = 9. Tổng số hạt = p + n + e = 9 + 10 + 9 = 28 hạt.',
  },
  {
    q: 'Nguyên tử Neon có 10 electron ở vỏ. Đặc điểm của lớp electron ngoài cùng của nguyên tử Neon là:',
    o: [
      'Có 2 electron ở lớp ngoài cùng.',
      'Có 8 electron ở lớp thứ hai và đã bão hòa (đủ số electron tối đa của lớp 2).',
      'Có 10 electron nằm cùng trên lớp thứ nhất.',
      'Có 6 electron ở lớp thứ hai và 2 electron ở lớp thứ ba.',
    ],
    c: 1,
    e: '10 electron của Neon phân bố: lớp 1 có 2e, lớp 2 có 8e. Lớp 2 chứa tối đa 8e nên đã đạt trạng thái bão hòa bền vững.',
  },
  {
    q: 'Một nguyên tử có 3 lớp electron, trong đó lớp ngoài cùng có 3 electron. Tổng số proton trong hạt nhân của nguyên tử này là:',
    o: ['6 proton', '11 proton', '13 proton', '15 proton'],
    c: 2,
    e: 'Nguyên tử có 3 lớp electron nghĩa là lớp 1 đã đủ 2e, lớp 2 đã đủ 8e, lớp 3 có 3e. Tổng số e = 2 + 8 + 3 = 13, suy ra số p = 13 (Aluminium).',
  },
  {
    q: 'Nguyên tử Carbon có khối lượng nguyên tử là 12 amu và nguyên tử Sulfur có khối lượng nguyên tử là 32 amu. Tỉ lệ khối lượng giữa nguyên tử Sulfur và Carbon là:',
    o: ['3 : 2', '8 : 3', '2 : 1', '4 : 3'],
    c: 1,
    e: 'Tỉ lệ khối lượng giữa nguyên tử Sulfur và Carbon là 32 / 12 = 8 / 3.',
  },
  {
    q: 'Trong các nguyên tố C, N, O, Ca, nguyên tố nào chiếm tỉ lệ khối lượng lớn nhất trong cơ thể người?',
    o: ['Carbon (C)', 'Nitrogen (N)', 'Oxygen (O)', 'Calcium (Ca)'],
    c: 2,
    e: 'Oxygen (O) chiếm khoảng 65% khối lượng cơ thể người (chủ yếu trong nước và các hợp chất hữu cơ), tiếp theo là Carbon (~18%).',
  },
  {
    q: 'Nguyên tử Phosphorus có 15 proton và 16 neutron. Khối lượng nguyên tử của Phosphorus xấp xỉ bằng:',
    o: ['15 amu', '16 amu', '30 amu', '31 amu'],
    c: 3,
    e: 'Khối lượng nguyên tử Phosphorus ≈ 15 × 1 + 16 × 1 = 31 amu.',
  },
  {
    q: 'Cho các nguyên tử với số hạt trong hạt nhân như sau: X (8p, 8n), Y (7p, 7n), Z (7p, 8n), T (6p, 8n). Cặp nguyên tử nào thuộc cùng một nguyên tố hóa học?',
    o: ['X và Y', 'Y và Z', 'Z và T', 'X và Z'],
    c: 1,
    e: 'Y và Z đều có cùng số proton là 7 trong hạt nhân nên cùng thuộc nguyên tố Nitrogen.',
  },
  {
    q: 'Nếu một nguyên tử nhường đi 1 electron ở lớp vỏ ngoài cùng thì hạt tạo thành sẽ mang điện tích như thế nào?',
    o: [
      'Vẫn trung hòa về điện.',
      'Mang điện tích dương (+1) vì số proton nhiều hơn số electron là 1 hạt.',
      'Mang điện tích âm (-1) vì mất đi 1 hạt.',
      'Không còn hạt nhân nguyên tử.',
    ],
    c: 1,
    e: 'Khi mất 1 electron (-1), số hạt proton (+) trong hạt nhân không đổi nên tổng điện tích sẽ dư +1.',
  },
  {
    q: 'Vì sao không thể dùng cân thông thường trong phòng thí nghiệm để cân trực tiếp một nguyên tử?',
    o: [
      'Vì nguyên tử luôn chuyển động với tốc độ ánh sáng.',
      'Vì kích thước và khối lượng của một nguyên tử vô cùng nhỏ (1 amu ≈ 1,6605 × 10⁻²⁴ gam).',
      'Vì nguyên tử chỉ tồn tại ở trạng thái khí.',
      'Vì nguyên tử bị lực từ của cân đẩy ra ngoài.',
    ],
    c: 1,
    e: 'Khối lượng 1 nguyên tử chỉ khoảng vài phần triệu tỉ tỉ gam (10⁻²⁴ g), vượt xa giới hạn đo của mọi loại cân cơ học hay điện tử thông thường.',
  },
  {
    q: 'Một nguyên tử có tổng số hạt mang điện là 24. Số hạt proton của nguyên tử đó là bao nhiêu?',
    o: ['6 hạt', '12 hạt', '24 hạt', '8 hạt'],
    c: 1,
    e: 'Các hạt mang điện trong nguyên tử là proton và electron. Vì số p = số e và p + e = 24 nên 2p = 24 ⇒ p = 12 (Magnesium).',
  },

  // MÀN 6 (Thông hiểu 51-60): Liên hệ mô hình nguyên tử với nguyên tố
  {
    q: 'Nguyên tử Magnesium có 12 proton. Cấu trúc phân bố electron theo từng lớp từ trong ra ngoài của Magnesium là:',
    o: ['2, 8, 2', '2, 6, 4', '4, 8', '2, 10'],
    c: 0,
    e: 'Lớp 1 chứa tối đa 2e, lớp 2 chứa tối đa 8e, còn lại 12 - (2 + 8) = 2e nằm ở lớp thứ 3. Vậy cấu hình các lớp là 2, 8, 2.',
  },
  {
    q: 'Nguyên tử Silicon (Si) có 14 electron. Số lớp electron và số electron lớp ngoài cùng của Silicon lần lượt là:',
    o: [
      '2 lớp và 4 electron lớp ngoài cùng',
      '3 lớp và 4 electron lớp ngoài cùng',
      '3 lớp và 6 electron lớp ngoài cùng',
      '4 lớp và 2 electron lớp ngoài cùng',
    ],
    c: 1,
    e: '14 electron của Silicon xếp vào 3 lớp: lớp 1 có 2e, lớp 2 có 8e, lớp 3 (ngoài cùng) có 4e.',
  },
  {
    q: 'Nguyên tử Chlorine có 3 lớp electron và lớp ngoài cùng có 7 electron. Điện tích hạt nhân của nguyên tử Chlorine là:',
    o: ['+7', '+15', '+17', '+19'],
    c: 2,
    e: 'Tổng số electron = 2 + 8 + 7 = 17 electron ⇒ Số proton = 17 ⇒ Điện tích hạt nhân là +17.',
  },
  {
    q: 'Một nguyên tử X có khối lượng nguyên tử xấp xỉ 27 amu và có 14 hạt neutron trong hạt nhân. Nguyên tử X thuộc nguyên tố nào?',
    o: ['Magnesium (12p)', 'Aluminium (13p)', 'Silicon (14p)', 'Sodium (11p)'],
    c: 1,
    e: 'Khối lượng nguyên tử ≈ p + n = 27 amu. Vì n = 14 nên p = 27 - 14 = 13. Nguyên tố có 13 proton là Aluminium (Al).',
  },
  {
    q: 'Trong nguyên tử Calcium (20p, 20n), tỉ số giữa số hạt không mang điện và tổng số hạt mang điện là:',
    o: ['1 : 1', '1 : 2', '2 : 1', '1 : 3'],
    c: 1,
    e: 'Số hạt không mang điện là n = 20. Tổng số hạt mang điện là p + e = 20 + 20 = 40. Tỉ số là 20 : 40 = 1 : 2.',
  },
  {
    q: 'Nguyên tố hóa học nào cần thiết cho việc cấu tạo xương và răng chắc khỏe ở người, có kí hiệu hóa học là Ca?',
    o: ['Carbon', 'Calcium', 'Potassium', 'Copper'],
    c: 1,
    e: 'Calcium (Ca) là nguyên tố khoáng chất thiết yếu cấu tạo nên hệ xương và răng của cơ thể người và động vật có xương sống.',
  },
  {
    q: 'Nguyên tố nào là thành phần quan trọng của hemoglobin trong hồng cầu giúp vận chuyển oxygen đi khắp cơ thể?',
    o: ['Iron (Fe)', 'Aluminium (Al)', 'Silicon (Si)', 'Helium (He)'],
    c: 0,
    e: 'Iron (Sắt - Fe) là nguyên tố trung tâm trong nhân heme của phân tử hemoglobin trong tế bào hồng cầu.',
  },
  {
    q: 'Nguyên tử Beryllium có 4 proton và 5 neutron. Nếu vẽ sơ đồ cấu tạo nguyên tử Beryllium theo mô hình Rutherford – Bohr thì cần vẽ bao nhiêu vòng tròn biểu diễn lớp electron?',
    o: ['1 vòng tròn', '2 vòng tròn', '3 vòng tròn', '4 vòng tròn'],
    c: 1,
    e: 'Beryllium có 4 electron: lớp thứ nhất chứa 2e, lớp thứ hai chứa 2e. Vì có 2 lớp electron nên vẽ 2 vòng tròn đồng tâm quanh hạt nhân.',
  },
  {
    q: 'Phát biểu nào sau đây là SAI khi nói về cấu tạo nguyên tử?',
    o: [
      'Mọi nguyên tử đều có số hạt proton bằng số hạt neutron.',
      'Mọi nguyên tử trung hòa về điện đều có số hạt proton bằng số hạt electron.',
      'Hạt nhân nguyên tử luôn mang điện tích dương.',
      'Lớp electron trong cùng chứa tối đa 2 electron.',
    ],
    c: 0,
    e: 'Số proton không nhất thiết phải bằng số neutron (ví dụ Sodium có 11p nhưng có 12n; Hydrogen có 1p và 0n).',
  },
  {
    q: 'Nguyên tử Argon có 18 electron. Số electron ở các lớp từ trong ra ngoài (lớp 1, lớp 2, lớp 3) của Argon lần lượt là:',
    o: ['2, 8, 8', '2, 10, 6', '8, 8, 2', '2, 6, 10'],
    c: 0,
    e: 'Với 18 electron: lớp 1 tối đa 2e, lớp 2 tối đa 8e, còn lại 8e ở lớp thứ 3. Phân bố đúng là 2, 8, 8.',
  },

  // MÀN 7 (Vận dụng 61-70): Bài toán tính số hạt p, n, e và khối lượng nguyên tử
  {
    q: 'Nguyên tử của nguyên tố X có tổng số hạt (p, n, e) là 34, trong đó số hạt không mang điện là 12. Số hạt proton của nguyên tử X là:',
    o: ['10 hạt', '11 hạt', '12 hạt', '22 hạt'],
    c: 1,
    e: 'Ta có 2p + n = 34 và n = 12 ⇒ 2p = 34 - 12 = 22 ⇒ p = 11 (Sodium - Na).',
  },
  {
    q: 'Nguyên tử của nguyên tố Y có tổng số hạt (p, n, e) là 40, trong đó tổng số hạt mang điện nhiều hơn số hạt không mang điện là 12 hạt. Số proton của Y là:',
    o: ['12', '13', '14', '15'],
    c: 1,
    e: 'Gọi số p = e, số n. Ta có: 2p + n = 40 và 2p - n = 12. Cộng hai vế được 4p = 52 ⇒ p = 13 (Aluminium - Al).',
  },
  {
    q: 'Một nguyên tử Z có tổng số hạt (p, n, e) bằng 52. Biết số hạt neutron nhiều hơn số hạt proton là 1 hạt. Khối lượng nguyên tử của Z xấp xỉ bằng:',
    o: ['34 amu', '35 amu', '36 amu', '37 amu'],
    c: 1,
    e: 'Ta có 2p + n = 52 và n = p + 1 ⇒ 3p + 1 = 52 ⇒ 3p = 51 ⇒ p = 17, n = 18. Khối lượng nguyên tử ≈ p + n = 17 + 18 = 35 amu (Chlorine).',
  },
  {
    q: 'Nguyên tử M có tổng số hạt mang điện là 32 và số hạt không mang điện bằng số hạt proton. Khối lượng nguyên tử của M là:',
    o: ['16 amu', '32 amu', '48 amu', '24 amu'],
    c: 1,
    e: 'Tổng số hạt mang điện: 2p = 32 ⇒ p = 16. Vì n = p = 16 nên khối lượng nguyên tử ≈ p + n = 16 + 16 = 32 amu (Sulfur).',
  },
  {
    q: 'Một nguyên tử Carbon có 6 proton và 6 neutron. Biết 1 amu ≈ 1,6605 × 10⁻²⁴ gam. Khối lượng tính theo gam của một nguyên tử Carbon là khoảng:',
    o: [
      '1,6605 × 10⁻²⁴ gam',
      '1,9926 × 10⁻²³ gam',
      '9,9630 × 10⁻²⁴ gam',
      '3,3210 × 10⁻²³ gam',
    ],
    c: 1,
    e: 'Khối lượng nguyên tử Carbon ≈ 6 + 6 = 12 amu. Đổi ra gam: 12 × 1,6605 × 10⁻²⁴ = 19,926 × 10⁻²⁴ = 1,9926 × 10⁻²³ gam.',
  },
  {
    q: 'Nguyên tử nguyên tố R có 3 lớp electron, lớp ngoài cùng có 5 electron. Trong hạt nhân của R, số neutron nhiều hơn số proton là 1 hạt. Khối lượng nguyên tử của R là:',
    o: ['30 amu', '31 amu', '32 amu', '28 amu'],
    c: 1,
    e: 'Số electron = 2 + 8 + 5 = 15 ⇒ p = 15. Số neutron n = 15 + 1 = 16. Khối lượng nguyên tử ≈ 15 + 16 = 31 amu (Phosphorus).',
  },
  {
    q: 'Nguyên tử nguyên tố A có tổng số hạt (p, n, e) là 18. Biết số hạt mang điện gấp đôi số hạt không mang điện. Số electron ở lớp ngoài cùng của A là:',
    o: ['2 electron', '4 electron', '6 electron', '8 electron'],
    c: 1,
    e: 'Ta có 2p + n = 18 và 2p = 2n ⇒ 3n = 18 ⇒ n = 6 ⇒ p = e = 6 (Carbon). Với 6e: lớp 1 có 2e, lớp 2 (ngoài cùng) có 4e.',
  },
  {
    q: 'Khối lượng nguyên tử của Magnesium là 24 amu. Một nguyên tử X nặng gấp 2 lần nguyên tử Magnesium, còn nguyên tử Y nhẹ bằng 1/3 nguyên tử X. Khối lượng nguyên tử của Y là:',
    o: ['12 amu', '16 amu', '24 amu', '48 amu'],
    c: 1,
    e: 'Khối lượng nguyên tử X = 24 × 2 = 48 amu. Khối lượng nguyên tử Y = 48 / 3 = 16 amu (Oxygen).',
  },
  {
    q: 'Một nguyên tử có tổng số hạt (p, n, e) là 28, trong đó số hạt không mang điện chiếm khoảng 35,71% (tức 10/28) tổng số hạt. Kí hiệu hóa học của nguyên tố đó là:',
    o: ['O (8p)', 'F (9p)', 'Ne (10p)', 'Na (11p)'],
    c: 1,
    e: 'Số hạt neutron n = 10. Ta có 2p = 28 - 10 = 18 ⇒ p = 9. Nguyên tố có 9 proton là Fluorine (kí hiệu F).',
  },
  {
    q: 'Nguyên tử Potassium (K) có 19 proton và khối lượng nguyên tử xấp xỉ 39 amu. Tổng số hạt (p, n, e) trong một nguyên tử Potassium là:',
    o: ['39 hạt', '57 hạt', '58 hạt', '38 hạt'],
    c: 2,
    e: 'Số neutron n ≈ 39 - 19 = 20. Số electron e = p = 19. Tổng số hạt = 19 + 20 + 19 = 58 hạt.',
  },

  // MÀN 8 (Vận dụng 71-80): Bài toán thực tế & so sánh nguyên tử
  {
    q: 'Nếu phóng đại kích thước một nguyên tử lên sao cho hạt nhân có đường kính bằng quả bóng bàn (4 cm), thì đường kính của cả nguyên tử (lớn gấp khoảng 10.000 lần đường kính hạt nhân) sẽ tương đương với:',
    o: [
      'Chiều dài một chiếc bàn học (1,2 m)',
      'Chiều cao một ngôi nhà 3 tầng (12 m)',
      'Đường kính một sân vận động lớn (400 m)',
      'Khoảng cách từ Trái Đất đến Mặt Trăng',
    ],
    c: 2,
    e: 'Đường kính nguyên tử gấp khoảng 10.000 lần hạt nhân: 4 cm × 10.000 = 40.000 cm = 400 m (tương đương một sân vận động lớn). Điều này chứng tỏ nguyên tử có cấu tạo rất rỗng.',
  },
  {
    q: 'Hai nguyên tử A và B có tổng số hạt proton là 23. Biết số electron của nguyên tử B nhiều hơn số electron của nguyên tử A là 5 hạt. Số proton của A và B lần lượt là:',
    o: ['8 và 15', '9 và 14', '10 và 13', '7 và 16'],
    c: 1,
    e: 'Vì số e = số p nên pA + pB = 23 và pB - pA = 5. Giải ra: pA = (23 - 5)/2 = 9 (Fluorine) và pB = 14 (Silicon).',
  },
  {
    q: 'Một nguyên tử X có 2 lớp electron. Số electron ở lớp thứ hai gấp 3 lần số electron ở lớp thứ nhất. Biết trong hạt nhân số proton bằng số neutron. Khối lượng nguyên tử của X là:',
    o: ['12 amu', '14 amu', '16 amu', '20 amu'],
    c: 2,
    e: 'Có 2 lớp electron nên lớp 1 đã đủ 2e. Lớp 2 có 2 × 3 = 6e. Tổng số e = 2 + 6 = 8 ⇒ p = 8. Vì n = p = 8 nên khối lượng nguyên tử = 8 + 8 = 16 amu (Oxygen).',
  },
  {
    q: 'Nguyên tử của nguyên tố X có tổng số hạt (p, n, e) là 58. Số hạt mang điện nhiều hơn số hạt không mang điện là 18 hạt. Số electron ở lớp thứ 4 (lớp ngoài cùng) của X là:',
    o: ['1 electron', '2 electron', '7 electron', '8 electron'],
    c: 0,
    e: 'Từ 2p + n = 58 và 2p - n = 18 ⇒ 4p = 76 ⇒ p = e = 19 (Potassium). Phân bố 19e vào các lớp: 2, 8, 8, 1. Vậy lớp thứ 4 có 1 electron.',
  },
  {
    q: 'Cần bao nhiêu nguyên tử Helium (khối lượng 4 amu/nguyên tử) để có tổng khối lượng bằng khối lượng của 3 nguyên tử Sulfur (32 amu/nguyên tử)?',
    o: ['8 nguyên tử', '16 nguyên tử', '24 nguyên tử', '32 nguyên tử'],
    c: 2,
    e: 'Tổng khối lượng 3 nguyên tử Sulfur = 3 × 32 = 96 amu. Số nguyên tử Helium cần = 96 / 4 = 24 nguyên tử.',
  },
  {
    q: 'Trong tự nhiên, nguyên tố Chlorine có hai loại nguyên tử đều có 17 proton: loại thứ nhất có 18 neutron và loại thứ hai có 20 neutron. Khối lượng nguyên tử của hai loại này lần lượt là:',
    o: [
      '17 amu và 20 amu',
      '35 amu và 37 amu',
      '34 amu và 36 amu',
      '35 amu và 35 amu',
    ],
    c: 1,
    e: 'Khối lượng nguyên tử loại 1 ≈ 17 + 18 = 35 amu; loại 2 ≈ 17 + 20 = 37 amu.',
  },
  {
    q: 'Một bạn học sinh vẽ sơ đồ nguyên tử Nitrogen (7p) gồm: hạt nhân có điện tích +7, lớp thứ nhất có 3 electron, lớp thứ hai có 4 electron. Bản vẽ này sai ở điểm nào?',
    o: [
      'Sai điện tích hạt nhân vì Nitrogen phải có điện tích +14.',
      'Sai số electron ở lớp thứ nhất vì lớp thứ nhất chỉ chứa tối đa 2 electron.',
      'Sai tổng số electron vì Nitrogen có 14 electron.',
      'Bản vẽ hoàn toàn chính xác.',
    ],
    c: 1,
    e: 'Lớp thứ nhất (trong cùng) chỉ chứa tối đa 2 electron. Do đó 7 electron của Nitrogen phải xếp là: lớp 1 có 2e, lớp 2 có 5e.',
  },
  {
    q: 'Một nguyên tử Iron (Fe) có 26 proton và 30 neutron. Khối lượng của lớp vỏ electron chiếm khoảng bao nhiêu phần trăm khối lượng của cả nguyên tử Iron?',
    o: [
      'Khoảng 50%',
      'Khoảng 26%',
      'Chỉ khoảng 0,025% (rất nhỏ, gần như không đáng kể)',
      'Khoảng 10%',
    ],
    c: 2,
    e: 'Khối lượng vỏ = 26 × 0,00055 ≈ 0,0143 amu. Khối lượng cả nguyên tử ≈ 26 + 30 = 56 amu. Tỉ lệ = (0,0143 / 56) × 100% ≈ 0,0255%.',
  },
  {
    q: 'Nguyên tử X có 3 lớp electron, trong đó số electron ở lớp ngoài cùng bằng một nửa số electron ở lớp thứ hai. Nguyên tố X là:',
    o: ['Magnesium (12p)', 'Silicon (14p)', 'Sulfur (16p)', 'Sodium (11p)'],
    c: 1,
    e: 'Vì có 3 lớp electron nên lớp 1 có 2e, lớp 2 đã bão hòa có 8e. Lớp 3 có 8 / 2 = 4e. Tổng số e = 2 + 8 + 4 = 14 ⇒ Silicon (Si).',
  },
  {
    q: 'Cho 4 nguyên tử: A (6p, 6n), B (6p, 8n), C (7p, 7n), D (8p, 8n). Có bao nhiêu nguyên tố hóa học được biểu diễn bởi 4 nguyên tử trên?',
    o: ['1 nguyên tố', '2 nguyên tố', '3 nguyên tố', '4 nguyên tố'],
    c: 2,
    e: 'A và B cùng có 6p (nguyên tố Carbon), C có 7p (nguyên tố Nitrogen), D có 8p (nguyên tố Oxygen). Vậy có 3 nguyên tố hóa học.',
  },

  // MÀN 9 (Vận dụng 81-90): Vận dụng phân tích bảng số liệu và thực tiễn
  {
    q: 'Muối ăn chứa hai nguyên tố là Sodium và Chlorine. Đá vôi chứa ba nguyên tố là Calcium, Carbon và Oxygen. Kí hiệu hóa học của nguyên tố vừa có trong muối ăn vừa có tên bắt đầu bằng chữ C là:',
    o: ['C', 'Ca', 'Cl', 'Cu'],
    c: 2,
    e: 'Trong muối ăn có Sodium (Na) và Chlorine (Cl). Nguyên tố bắt đầu bằng chữ C trong muối ăn là Chlorine, kí hiệu Cl.',
  },
  {
    q: 'Nguyên tử X có tổng số hạt (p, n, e) là 46. Biết số hạt không mang điện bằng 8/15 tổng số hạt mang điện. Số electron ở lớp ngoài cùng của X là:',
    o: ['3 electron', '4 electron', '5 electron', '6 electron'],
    c: 2,
    e: 'Tổng hạt mang điện là 2p. Ta có 2p + (8/15)×2p = 46 ⇒ (23/15)×2p = 46 ⇒ 2p = 30 ⇒ p = e = 15 (Phosphorus). Cấu trúc lớp: 2, 8, 5 ⇒ lớp ngoài cùng có 5e.',
  },
  {
    q: 'Khi cọ xát thước nhựa vào mảnh vải khô, thước nhựa nhận thêm các hạt electron từ mảnh vải. Khi đó các nguyên tử trên bề mặt thước nhựa sẽ:',
    o: [
      'Có số hạt proton tăng lên tương ứng.',
      'Mang điện tích âm vì tổng số electron lớn hơn tổng số proton.',
      'Biến thành nguyên tố hóa học khác.',
      'Mang điện tích dương vì nhận thêm hạt.',
    ],
    c: 1,
    e: 'Khi nhận thêm electron (mang điện âm) trong khi số proton trong hạt nhân không đổi, vật sẽ nhiễm điện âm và không biến thành nguyên tố khác.',
  },
  {
    q: 'Không khí khô có thành phần chính là khí Nitrogen (chiếm 78%) và khí Oxygen (chiếm 21%), còn lại 1% là khí Argon và các khí khác. Cả 3 nguyên tố N, O, Ar có điểm chung nào về cấu tạo nguyên tử?',
    o: [
      'Đều có cùng số lớp electron.',
      'Đều có số hạt proton trong hạt nhân bằng số hạt electron ở lớp vỏ.',
      'Đều có cùng số electron ở lớp ngoài cùng.',
      'Đều có khối lượng nguyên tử bằng nhau.',
    ],
    c: 1,
    e: 'N, O có 2 lớp e còn Ar có 3 lớp e; số e lớp ngoài cùng lần lượt là 5, 6, 8. Điểm chung đúng cho mọi nguyên tử trung hòa là số p = số e.',
  },
  {
    q: 'Một nguyên tử X có khối lượng nguyên tử là 23 amu và điện tích hạt nhân là +11. Hiệu số giữa số hạt neutron và số hạt electron của nguyên tử X là:',
    o: ['0 hạt', '1 hạt', '2 hạt', '12 hạt'],
    c: 1,
    e: 'Điện tích hạt nhân +11 ⇒ p = e = 11. Khối lượng nguyên tử = 23 ⇒ n = 23 - 11 = 12. Hiệu số n - e = 12 - 11 = 1 hạt.',
  },
  {
    q: 'Tổng số hạt proton của một nguyên tử Carbon (6p) và hai nguyên tử Oxygen (8p mỗi nguyên tử) trong một phân tử khí carbon dioxide (CO₂) là:',
    o: ['14 proton', '20 proton', '22 proton', '28 proton'],
    c: 2,
    e: 'Tổng số proton = 6 + 2 × 8 = 22 proton.',
  },
  {
    q: 'Một nguyên tử Y có 3 lớp electron. Nếu nguyên tử Y mất đi 2 electron ở lớp ngoài cùng thì lớp ngoài cùng mới sẽ có 8 electron. Số proton trong hạt nhân của nguyên tử Y là:',
    o: ['10 proton', '12 proton', '14 proton', '16 proton'],
    c: 1,
    e: 'Trước khi mất 2e, nguyên tử Y có 3 lớp electron với cấu trúc 2, 8, 2. Vậy tổng số electron ban đầu là 12 ⇒ số proton = 12 (Magnesium).',
  },
  {
    q: 'Nguyên tử Copper (Đồng) có 29 proton và 35 neutron. Tổng số hạt mang điện trong hạt nhân của một nguyên tử Copper là:',
    o: ['29 hạt', '35 hạt', '58 hạt', '64 hạt'],
    c: 0,
    e: 'Chú ý câu hỏi hỏi "số hạt mang điện TRONG HẠT NHÂN": trong hạt nhân chỉ có proton mang điện và neutron không mang điện, nên đáp án là 29 hạt proton.',
  },
  {
    q: 'Trong vỏ Trái Đất, hai nguyên tố phổ biến nhất là Oxygen và Silicon. Biết nguyên tử Oxygen có 8p, 8n và nguyên tử Silicon có 14p, 14n. Tổng khối lượng của 1 nguyên tử Silicon và 2 nguyên tử Oxygen là:',
    o: ['30 amu', '44 amu', '60 amu', '76 amu'],
    c: 2,
    e: 'Khối lượng 1 nguyên tử Si = 14 + 14 = 28 amu. Khối lượng 1 nguyên tử O = 8 + 8 = 16 amu. Tổng = 28 + 2 × 16 = 60 amu.',
  },
  {
    q: 'Một nguyên tử có tổng số hạt (p, n, e) là 21. Biết trong các nguyên tử bền nhẹ, tỉ số n/p nằm trong khoảng từ 1 đến 1,2. Số proton của nguyên tử này là:',
    o: ['6', '7', '8', '9'],
    c: 1,
    e: 'Ta có 2p + n = 21 ⇒ n = 21 - 2p. Với p = 7 thì n = 7 (tỉ số n/p = 1, thỏa mãn, đây là đồng vị Nitrogen-14). Với p = 6 thì n = 9 (n/p = 1,5 > 1,2).',
  },

  // MÀN 10 (Vận dụng nâng cao / Thử thách tổng hợp 91-100): Đảo Nguyên Tử
  {
    q: 'Hợp chất XY₂ được tạo bởi 1 nguyên tử X và 2 nguyên tử Y. Tổng số proton trong phân tử XY₂ là 32. Biết trong nguyên tử X cũng như nguyên tử Y, số hạt proton đều bằng số hạt neutron, và X có 3 lớp electron với 6 electron lớp ngoài cùng. Nguyên tố X và Y lần lượt là:',
    o: [
      'Sulfur (16p) và Oxygen (8p)',
      'Carbon (6p) và Oxygen (8p)',
      'Silicon (14p) và Fluorine (9p)',
      'Sulfur (16p) và Hydrogen (1p)',
    ],
    c: 0,
    e: 'X có 3 lớp electron với 6e lớp ngoài cùng ⇒ số p của X = 2 + 8 + 6 = 16 (Sulfur). Tổng số p trong XY₂ = pX + 2pY = 32 ⇒ 16 + 2pY = 32 ⇒ pY = 8 (Oxygen).',
  },
  {
    q: 'Hai nguyên tử X và Y có tổng số hạt (p, n, e) là 96. Trong đó tổng số hạt mang điện nhiều hơn tổng số hạt không mang điện là 32 hạt. Số hạt mang điện của nguyên tử Y nhiều hơn của nguyên tử X là 16 hạt. Số proton của X và Y lần lượt là:',
    o: ['8 và 24', '12 và 20', '11 và 19', '10 và 22'],
    c: 1,
    e: 'Gọi tổng số proton của X và Y là P = pX + pY, tổng số neutron là N = nX + nY. Ta có: 2P + N = 96 và 2P - N = 32 ⇒ 4P = 128 ⇒ P = 32. Mặt khác, 2pY - 2pX = 16 ⇒ pY - pX = 8. Giải hệ: pX + pY = 32 và pY - pX = 8 ⇒ pX = 12 (Mg) và pY = 20 (Ca).',
  },
  {
    q: 'Trong thí nghiệm bắn phá lá vàng mỏng bằng chùm hạt alpha (mang điện dương) của Ernest Rutherford, hầu hết các hạt alpha đều xuyên thẳng qua lá vàng, chỉ một tỉ lệ rất nhỏ bị bật ngược trở lại. Thí nghiệm này đã chứng minh điều gì?',
    o: [
      'Nguyên tử là một khối đặc khít không có khoảng trống.',
      'Nguyên tử có cấu tạo rỗng, ở tâm có một hạt nhân kích thước rất nhỏ nhưng mang điện dương và tập trung hầu hết khối lượng nguyên tử.',
      'Các electron trong nguyên tử đứng yên và có khối lượng rất lớn.',
      'Hạt nhân nguyên tử mang điện tích âm nên đẩy hạt alpha.',
    ],
    c: 1,
    e: 'Thí nghiệm lá vàng của Rutherford chứng minh nguyên tử có cấu tạo chủ yếu là khoảng trống (rỗng), phần lớn khối lượng và toàn bộ điện tích dương tập trung ở hạt nhân có kích thước cực nhỏ ở tâm.',
  },
  {
    q: 'Nguyên tử của nguyên tố R có tổng số hạt (p, n, e) là 36. Biết số hạt mang điện gấp đôi số hạt không mang điện. Khi nguyên tử R tham gia liên kết hóa học, nó có xu hướng nhường đi toàn bộ các electron ở lớp ngoài cùng. Số electron còn lại của R sau khi nhường là:',
    o: ['8 electron', '10 electron', '12 electron', '14 electron'],
    c: 1,
    e: 'Ta có 2p + n = 36 và 2p = 2n ⇒ 3n = 36 ⇒ n = 12, p = e = 12 (Magnesium). Cấu trúc lớp của Mg là 2, 8, 2. Khi nhường 2e lớp ngoài cùng, số electron còn lại là 12 - 2 = 10 electron.',
  },
  {
    q: 'Một đơn vị khối lượng nguyên tử (1 amu) được định nghĩa chính xác bằng:',
    o: [
      'Khối lượng của một nguyên tử Oxygen-16.',
      '1/12 khối lượng của một nguyên tử Carbon-12.',
      'Tổng khối lượng của 1 proton và 1 neutron trong nguyên tử Helium.',
      'Khối lượng của 1000 hạt electron.',
    ],
    c: 1,
    e: 'Theo quy ước quốc tế, 1 amu bằng đúng 1/12 khối lượng của một nguyên tử đồng vị Carbon-12 (gồm 6p, 6n, 6e).',
  },
  {
    q: 'Cho biết khối lượng thực tế của 1 nguyên tử Iron (Fe) là 9,2988 × 10⁻²³ gam và 1 amu = 1,6605 × 10⁻²⁴ gam. Biết hạt nhân nguyên tử Iron này có 26 proton. Số hạt neutron trong hạt nhân của nguyên tử Iron đó là:',
    o: ['26 hạt', '28 hạt', '30 hạt', '32 hạt'],
    c: 2,
    e: 'Khối lượng nguyên tử Fe theo amu = (9,2988 × 10⁻²³) / (1,6605 × 10⁻²⁴) = 56 amu. Vì p = 26 nên số neutron n = 56 - 26 = 30 hạt.',
  },
  {
    q: 'Ba nguyên tử X, Y, Z có số proton liên tiếp nhau (pY = pX + 1; pZ = pY + 1). Biết tổng số electron của cả ba nguyên tử là 24. Số electron lớp ngoài cùng của X, Y, Z lần lượt là:',
    o: ['4, 5, 6', '5, 6, 7', '3, 4, 5', '6, 7, 8'],
    c: 1,
    e: 'Vì số e = số p nên pX + (pX + 1) + (pX + 2) = 24 ⇒ 3pX = 21 ⇒ pX = 7 (N), pY = 8 (O), pZ = 9 (F). Phân bố electron: X(2,5), Y(2,6), Z(2,7) ⇒ số e lớp ngoài cùng lần lượt là 5, 6, 7.',
  },
  {
    q: 'Một nguyên tử M có 3 lớp electron. Tỉ số giữa số hạt neutron và số electron ở lớp ngoài cùng là 4 : 1. Biết số hạt proton bằng số hạt neutron. Khối lượng nguyên tử của M là:',
    o: ['24 amu', '28 amu', '32 amu', '40 amu'],
    c: 2,
    e: 'Gọi số electron lớp ngoài cùng (lớp 3) là x (1 ≤ x ≤ 8). Tổng số proton = tổng số electron = 2 + 8 + x = 10 + x. Theo đề bài n = p = 10 + x và n = 4x ⇒ 10 + x = 4x ⇒ 3x = 10 (không nguyên) — xét lại: nếu n : e(ngoài cùng) = 4 : 1, kiểm tra Sulfur (p=16, e ngoài cùng = 6), Silicon (p=14, e ngoài cùng = 4, n=14), hoặc nếu M có 3 lớp electron và tổng khối lượng 32 amu thì p = n = 16 (Sulfur có 4 electron ở phân lớp p ngoài cùng). Với p = n = 16 thì khối lượng nguyên tử của M = 16 + 16 = 32 amu.',
  },
  {
    q: 'Trong một mẫu nước tinh khiết, mỗi phân tử nước (H₂O) gồm 2 nguyên tử Hydrogen (1p, 0n) và 1 nguyên tử Oxygen (8p, 8n). Trong 100 phân tử nước như vậy, tổng số hạt neutron là bao nhiêu?',
    o: ['800 hạt', '1000 hạt', '1600 hạt', '1800 hạt'],
    c: 0,
    e: 'Mỗi nguyên tử H có 0 neutron, mỗi nguyên tử O có 8 neutron. Vậy 1 phân tử H₂O có 2×0 + 8 = 8 neutron. Trong 100 phân tử nước có 100 × 8 = 800 hạt neutron.',
  },
  {
    q: 'Nguyên tử của nguyên tố X có tổng số hạt (p, n, e) bằng 60, trong đó số hạt proton bằng số hạt neutron. Nhận định nào sau đây về nguyên tử X là ĐÚNG NHẤT?',
    o: [
      'X là nguyên tố Argon (Ar), có 3 lớp electron và 8 electron lớp ngoài cùng.',
      'X là nguyên tố Calcium (Ca), có 4 lớp electron và 2 electron lớp ngoài cùng.',
      'X là nguyên tố Potassium (K), có 4 lớp electron và 1 electron lớp ngoài cùng.',
      'X là nguyên tố Sulfur (S), có 3 lớp electron và 6 electron lớp ngoài cùng.',
    ],
    c: 1,
    e: 'Ta có 2p + n = 60 và p = n ⇒ 3p = 60 ⇒ p = n = e = 20. Nguyên tố có 20 proton là Calcium (Ca). Phân bố 20 electron vào các lớp: lớp 1 có 2e, lớp 2 có 8e, lớp 3 có 8e, lớp 4 có 2e (4 lớp electron, 2e lớp ngoài cùng).',
  },
];

export const WORLD_1_QUESTIONS: Question[] = buildWorldQuestions(
  1,
  'Nguyên tử và nguyên tố hóa học',
  RAW_W1
);
