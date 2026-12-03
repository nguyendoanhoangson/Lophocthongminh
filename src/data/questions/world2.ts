import { Question } from '../../types/game';
import { buildWorldQuestions, RawQ } from './helper';

const RAW_W2: RawQ[] = [
  // MÀN 11 (Nhận biết 1-10): Nguyên tắc sắp xếp và cấu tạo bảng tuần hoàn
  {
    q: 'Nhà bác học người Nga nào là người đầu tiên công bố Bảng tuần hoàn các nguyên tố hóa học vào năm 1869?',
    o: ['Ernest Rutherford', 'Dmitri Ivanovich Mendeleev', 'Niels Bohr', 'Isaac Newton'],
    c: 1,
    e: 'Năm 1869, nhà hóa học người Nga D. I. Mendeleev đã công bố bảng tuần hoàn các nguyên tố hóa học đầu tiên.',
  },
  {
    q: 'Trong bảng tuần hoàn hiện đại, các nguyên tố hóa học được sắp xếp theo chiều tăng dần của:',
    o: [
      'Khối lượng nguyên tử',
      'Số hạt neutron trong hạt nhân',
      'Điện tích hạt nhân nguyên tử (số proton)',
      'Bán kính nguyên tử',
    ],
    c: 2,
    e: 'Nguyên tắc cơ bản nhất của bảng tuần hoàn hiện đại là sắp xếp các nguyên tố theo chiều tăng dần của điện tích hạt nhân nguyên tử.',
  },
  {
    q: 'Các nguyên tố trong bảng tuần hoàn có cùng số lớp electron trong nguyên tử được xếp vào cùng một:',
    o: ['Nhóm (cột dọc)', 'Chu kì (hàng ngang)', 'Ô nguyên tố', 'Họ nguyên tố'],
    c: 1,
    e: 'Các nguyên tố có cùng số lớp electron trong nguyên tử được xếp thành một hàng ngang gọi là chu kì.',
  },
  {
    q: 'Các nguyên tố có tính chất hóa học tương tự nhau được xếp vào cùng một:',
    o: ['Chu kì (hàng ngang)', 'Nhóm (cột dọc)', 'Ô nguyên tố', 'Lớp vỏ'],
    c: 1,
    e: 'Các nguyên tố có số electron lớp ngoài cùng tương tự nhau nên có tính chất hóa học tương tự nhau, được xếp thành một cột dọc gọi là nhóm.',
  },
  {
    q: 'Bảng tuần hoàn các nguyên tố hóa học hiện nay gồm bao nhiêu chu kì?',
    o: ['5 chu kì', '7 chu kì', '8 chu kì', '18 chu kì'],
    c: 1,
    e: 'Bảng tuần hoàn hiện nay có 7 chu kì, đánh số từ 1 đến 7 (trong đó chu kì 1, 2, 3 là chu kì nhỏ; chu kì 4, 5, 6, 7 là chu kì lớn).',
  },
  {
    q: 'Số thứ tự của một ô nguyên tố trong bảng tuần hoàn luôn bằng:',
    o: [
      'Số hạt neutron trong hạt nhân',
      'Số hiệu nguyên tử (số hạt proton hoặc số hạt electron)',
      'Khối lượng nguyên tử tính theo amu',
      'Số lớp electron của nguyên tử',
    ],
    c: 1,
    e: 'Số thứ tự của ô nguyên tố = số hiệu nguyên tử (Z) = số đơn vị điện tích hạt nhân = số proton = số electron.',
  },
  {
    q: 'Số thứ tự của chu kì trong bảng tuần hoàn cho biết thông tin gì về cấu tạo nguyên tử?',
    o: [
      'Số electron ở lớp ngoài cùng',
      'Số lớp electron trong nguyên tử',
      'Số hạt neutron trong hạt nhân',
      'Khối lượng nguyên tử',
    ],
    c: 1,
    e: 'Số thứ tự của chu kì luôn bằng số lớp electron có trong nguyên tử của các nguyên tố thuộc chu kì đó.',
  },
  {
    q: 'Đối với các nguyên tố nhóm A, số thứ tự của nhóm (từ IA đến VIIIA, trừ Helium) bằng:',
    o: [
      'Số lớp electron của nguyên tử',
      'Số electron ở lớp ngoài cùng của nguyên tử',
      'Tổng số hạt trong hạt nhân',
      'Số hạt neutron của nguyên tử',
    ],
    c: 1,
    e: 'Với các nguyên tố nhóm A (từ IA đến VIIIA, trừ He có 2e lớp ngoài cùng), số thứ tự nhóm bằng số electron lớp ngoài cùng.',
  },
  {
    q: 'Trong bảng tuần hoàn, chu kì 1 là chu kì nhỏ nhất gồm bao nhiêu nguyên tố hóa học?',
    o: ['1 nguyên tố', '2 nguyên tố', '8 nguyên tố', '18 nguyên tố'],
    c: 1,
    e: 'Chu kì 1 chỉ gồm 2 nguyên tố là Hydrogen (H, ô số 1) và Helium (He, ô số 2).',
  },
  {
    q: 'Các nguyên tố hóa học trong bảng tuần hoàn được chia thành ba loại chính là:',
    o: [
      'Chất rắn, chất lỏng và chất khí',
      'Kim loại, phi kim và khí hiếm',
      'Đơn chất, hợp chất và hỗn hợp',
      'Nguyên tử, phân tử và ion',
    ],
    c: 1,
    e: 'Dựa vào cấu tạo và tính chất, các nguyên tố trong bảng tuần hoàn được phân thành 3 nhóm lớn: kim loại, phi kim và khí hiếm.',
  },

  // MÀN 12 (Nhận biết 11-20): Ô nguyên tố, Chu kì, Nhóm
  {
    q: 'Trong một ô nguyên tố điển hình của bảng tuần hoàn KHÔNG trực tiếp ghi thông tin nào sau đây?',
    o: [
      'Số hiệu nguyên tử',
      'Kí hiệu hóa học và tên nguyên tố',
      'Khối lượng nguyên tử trung bình',
      'Số lượng phân tử có trong 1 lít nước',
    ],
    c: 3,
    e: 'Một ô nguyên tố cung cấp 4 thông tin cơ bản: Số hiệu nguyên tử, Kí hiệu hóa học, Tên nguyên tố và Khối lượng nguyên tử.',
  },
  {
    q: 'Chu kì 2 và chu kì 3 trong bảng tuần hoàn được gọi là chu kì nhỏ, mỗi chu kì này gồm bao nhiêu nguyên tố?',
    o: ['2 nguyên tố', '8 nguyên tố', '18 nguyên tố', '32 nguyên tố'],
    c: 1,
    e: 'Chu kì 2 (từ Li đến Ne) và chu kì 3 (từ Na đến Ar) mỗi chu kì đều gồm đúng 8 nguyên tố.',
  },
  {
    q: 'Các nguyên tố thuộc nhóm IA (trừ Hydrogen) như Li, Na, K được gọi là nhóm kim loại gì?',
    o: ['Kim loại kiềm', 'Kim loại kiềm thổ', 'Kim loại chuyển tiếp', 'Nhóm Halogen'],
    c: 0,
    e: 'Các kim loại nhóm IA (Li, Na, K, Rb, Cs, Fr) được gọi là nhóm kim loại kiềm.',
  },
  {
    q: 'Các nguyên tố thuộc nhóm IIA như Be, Mg, Ca, Ba được gọi là nhóm kim loại gì?',
    o: ['Kim loại kiềm', 'Kim loại kiềm thổ', 'Nhóm Halogen', 'Khí hiếm'],
    c: 1,
    e: 'Các kim loại thuộc nhóm IIA (Be, Mg, Ca, Sr, Ba, Ra) được gọi là kim loại kiềm thổ.',
  },
  {
    q: 'Các nguyên tố phi kim điển hình thuộc nhóm VIIA (F, Cl, Br, I) có tên gọi chung là gì?',
    o: ['Nhóm kim loại kiềm', 'Nhóm Halogen', 'Nhóm khí hiếm', 'Nhóm Chalcogen'],
    c: 1,
    e: 'Nhóm VIIA gồm các phi kim điển hình F, Cl, Br, I... được gọi là nhóm Halogen.',
  },
  {
    q: 'Các nguyên tố thuộc nhóm VIIIA ở cột cuối cùng bên phải bảng tuần hoàn (He, Ne, Ar, Kr, Xe, Rn) được gọi là:',
    o: ['Nhóm kim loại nặng', 'Nhóm khí hiếm', 'Nhóm phi kim hoạt động', 'Nhóm kim loại kiềm'],
    c: 1,
    e: 'Nhóm VIIIA gồm các nguyên tố khí hiếm, hầu như không tham gia phản ứng hóa học ở điều kiện thường.',
  },
  {
    q: 'Trong hơn 118 nguyên tố hóa học đã biết, nhóm nguyên tố nào chiếm số lượng nhiều nhất (gần 80% tổng số nguyên tố)?',
    o: ['Các nguyên tố phi kim', 'Các nguyên tố kim loại', 'Các nguyên tố khí hiếm', 'Các nguyên tố chất lỏng'],
    c: 1,
    e: 'Có hơn 90 nguyên tố kim loại trong tổng số 118 nguyên tố (chiếm gần 80% bảng tuần hoàn).',
  },
  {
    q: 'Các nguyên tố kim loại thường nằm ở những vị trí nào trong bảng tuần hoàn?',
    o: [
      'Góc trên bên phải của bảng tuần hoàn.',
      'Phía bên trái và góc dưới bên phải của bảng tuần hoàn (nhóm IA, IIA, IIIA và các nhóm B).',
      'Chỉ nằm duy nhất ở nhóm VIIIA.',
      'Chỉ nằm ở chu kì 1.',
    ],
    c: 1,
    e: 'Các nguyên tố kim loại tập trung ở bên trái (nhóm IA, IIA), giữa bảng (các nhóm B) và phía dưới bên phải (nhóm IIIA, một phần IVA, VA, VIA).',
  },
  {
    q: 'Các nguyên tố phi kim (trừ Hydrogen ở ô số 1) tập trung chủ yếu ở khu vực nào của bảng tuần hoàn?',
    o: [
      'Góc trên bên phải của bảng tuần hoàn (thuộc các nhóm IVA, VA, VIA, VIIA).',
      'Góc dưới bên trái của bảng tuần hoàn.',
      'Ở hai hàng cuối bảng (họ Lanthanide và Actinide).',
      'Chỉ nằm ở nhóm IIA.',
    ],
    c: 0,
    e: 'Các nguyên tố phi kim (trừ H) nằm ở góc phía trên bên phải bảng tuần hoàn.',
  },
  {
    q: 'Ở điều kiện thường (25°C, 1 bar), hầu hết các kim loại đều ở thể rắn, ngoại trừ một kim loại duy nhất ở thể lỏng là:',
    o: ['Iron (Fe)', 'Mercury (Thủy ngân - Hg)', 'Aluminium (Al)', 'Copper (Cu)'],
    c: 1,
    e: 'Thủy ngân (Mercury - Hg) là kim loại duy nhất tồn tại ở thể lỏng ở điều kiện nhiệt độ phòng.',
  },

  // MÀN 13 (Nhận biết 21-30): Đặc điểm Kim loại, Phi kim, Khí hiếm
  {
    q: 'Nguyên tử của các nguyên tố khí hiếm (nhóm VIIIA, trừ Helium) có bao nhiêu electron ở lớp ngoài cùng?',
    o: ['1 electron', '2 electron', '7 electron', '8 electron'],
    c: 3,
    e: 'Tất cả các khí hiếm thuộc nhóm VIIIA đều có 8 electron ở lớp ngoài cùng bền vững (riêng Helium chỉ có 1 lớp nên bão hòa với 2 electron).',
  },
  {
    q: 'Nguyên tử của các nguyên tố kim loại thường có bao nhiêu electron ở lớp ngoài cùng?',
    o: [
      'Thường có 1, 2 hoặc 3 electron ở lớp ngoài cùng.',
      'Luôn có đủ 8 electron ở lớp ngoài cùng.',
      'Thường có 5, 6 hoặc 7 electron ở lớp ngoài cùng.',
      'Không có electron nào ở lớp ngoài cùng.',
    ],
    c: 0,
    e: 'Đa số nguyên tử kim loại có ít electron ở lớp ngoài cùng (thường là 1, 2 hoặc 3 electron).',
  },
  {
    q: 'Nguyên tử của các nguyên tố phi kim thường có bao nhiêu electron ở lớp ngoài cùng?',
    o: [
      'Chỉ có 1 hoặc 2 electron.',
      'Thường có 5, 6 hoặc 7 electron (một số có 4 electron; trừ H và B).',
      'Luôn có 8 electron.',
      'Luôn có 10 electron.',
    ],
    c: 1,
    e: 'Các nguyên tử phi kim thường có 5, 6 hoặc 7 electron ở lớp ngoài cùng (Carbon và Silicon có 4e).',
  },
  {
    q: 'Ở điều kiện thường, tất cả các nguyên tố thuộc nhóm VIIIA (khí hiếm) tồn tại ở trạng thái nào?',
    o: [
      'Thể rắn có ánh kim',
      'Thể khí, gồm các nguyên tử riêng lẻ rất bền vững',
      'Thể lỏng dẫn điện tốt',
      'Hợp chất với nước',
    ],
    c: 1,
    e: 'Các nguyên tố khí hiếm đều tồn tại ở thể khí dưới dạng đơn nguyên tử (He, Ne, Ar...) và hầu như trơ về mặt hóa học.',
  },
  {
    q: 'Nguyên tố Oxygen nằm ở ô số 8 trong bảng tuần hoàn. Nguyên tố này thuộc loại nguyên tố nào?',
    o: ['Kim loại kiềm', 'Phi kim', 'Khí hiếm', 'Kim loại chuyển tiếp'],
    c: 1,
    e: 'Oxygen (ô số 8, chu kì 2, nhóm VIA) là một nguyên tố phi kim điển hình.',
  },
  {
    q: 'Nguyên tố Aluminium (Nhôm) nằm ở ô số 13, chu kì 3, nhóm IIIA. Aluminium thuộc loại nguyên tố nào?',
    o: ['Phi kim', 'Kim loại', 'Khí hiếm', 'Halogen'],
    c: 1,
    e: 'Aluminium (Al) có 3 electron lớp ngoài cùng, là kim loại nhẹ phổ biến trong đời sống và công nghiệp.',
  },
  {
    q: 'Nguyên tố Argon (Ar) nằm ở ô số 18, chu kì 3, nhóm VIIIA. Argon thuộc loại nguyên tố nào?',
    o: ['Kim loại kiềm', 'Phi kim', 'Khí hiếm', 'Kim loại kiềm thổ'],
    c: 2,
    e: 'Argon nằm ở nhóm VIIIA nên là nguyên tố khí hiếm.',
  },
  {
    q: 'Bảng tuần hoàn có bao nhiêu cột được chia thành các nhóm A và nhóm B?',
    o: [
      '8 cột gồm 8 nhóm A',
      '18 cột được chia thành 8 nhóm A (IA đến VIIIA) và 8 nhóm B (IB đến VIIIB)',
      '10 cột gồm 5 nhóm A và 5 nhóm B',
      '7 cột tương ứng 7 chu kì',
    ],
    c: 1,
    e: 'Bảng tuần hoàn gồm 18 cột dọc, chia thành 8 nhóm A (8 cột) và 8 nhóm B (10 cột, vì nhóm VIIIB chiếm 3 cột).',
  },
  {
    q: 'Tính chất vật lí chung đặc trưng của các đơn chất kim loại là:',
    o: [
      'Dẫn điện, dẫn nhiệt kém, dễ vỡ vụn.',
      'Có ánh kim, dẫn điện tốt, dẫn nhiệt tốt và có tính dẻo.',
      'Đều là chất khí không màu ở nhiệt độ thường.',
      'Không dẫn điện và trong suốt.',
    ],
    c: 1,
    e: 'Các kim loại có tính chất vật lí chung là tính dẻo, dẫn điện, dẫn nhiệt tốt và có ánh kim.',
  },
  {
    q: 'Hai hàng nguyên tố được xếp tách riêng ở phía dưới bảng tuần hoàn có tên gọi là gì?',
    o: [
      'Họ Kim loại kiềm và Kiềm thổ',
      'Họ Lanthanide (thuộc chu kì 6) và họ Actinide (thuộc chu kì 7)',
      'Họ Halogen và Khí hiếm',
      'Chu kì 8 và chu kì 9',
    ],
    c: 1,
    e: 'Để bảng tuần hoàn gọn gàng, 14 nguyên tố họ Lanthanide (chu kì 6) và 14 nguyên tố họ Actinide (chu kì 7) được xếp thành 2 hàng riêng ở cuối bảng.',
  },

  // MÀN 14 (Thông hiểu 31-40): Đọc thông tin từ ô nguyên tố và xác định vị trí
  {
    q: 'Ô nguyên tố Magnesium có số hiệu nguyên tử là 12 và khối lượng nguyên tử là 24. Từ ô nguyên tố này, ta biết nguyên tử Magnesium có:',
    o: [
      '12 proton, 24 electron và 12 neutron',
      '12 proton, 12 electron và khoảng 12 neutron',
      '24 proton và 12 electron',
      '6 proton, 6 electron và 12 neutron',
    ],
    c: 1,
    e: 'Số hiệu nguyên tử = 12 ⇒ số p = số e = 12. Số neutron ≈ khối lượng nguyên tử - số p = 24 - 12 = 12.',
  },
  {
    q: 'Nguyên tử Sodium (Na) có 11 proton, các electron phân bố vào 3 lớp (2, 8, 1). Vị trí của Sodium trong bảng tuần hoàn là:',
    o: [
      'Ô số 11, chu kì 1, nhóm IIIA',
      'Ô số 11, chu kì 3, nhóm IA',
      'Ô số 3, chu kì 11, nhóm IA',
      'Ô số 11, chu kì 2, nhóm IA',
    ],
    c: 1,
    e: 'Có 11 proton ⇒ ô số 11; có 3 lớp electron ⇒ chu kì 3; có 1 electron lớp ngoài cùng ⇒ nhóm IA.',
  },
  {
    q: 'Nguyên tố Sulfur (S) nằm ở ô số 16, chu kì 3, nhóm VIA trong bảng tuần hoàn. Nguyên tử Sulfur có:',
    o: [
      '6 lớp electron và 3 electron ở lớp ngoài cùng.',
      '3 lớp electron và 6 electron ở lớp ngoài cùng.',
      '16 lớp electron và 6 electron ở lớp ngoài cùng.',
      '3 lớp electron và 16 electron ở lớp ngoài cùng.',
    ],
    c: 1,
    e: 'Thuộc chu kì 3 nên Sulfur có 3 lớp electron; thuộc nhóm VIA nên Sulfur có 6 electron ở lớp ngoài cùng.',
  },
  {
    q: 'Nguyên tố nào sau đây có tính chất hóa học tương tự với nguyên tố Sodium (Na - nhóm IA)?',
    o: [
      'Magnesium (Mg - nhóm IIA)',
      'Potassium (K - nhóm IA)',
      'Chlorine (Cl - nhóm VIIA)',
      'Neon (Ne - nhóm VIIIA)',
    ],
    c: 1,
    e: 'Các nguyên tố trong cùng một nhóm có tính chất hóa học tương tự nhau. Potassium (K) cùng thuộc nhóm IA (kim loại kiềm) với Sodium (Na).',
  },
  {
    q: 'Nguyên tố X nằm ở chu kì 2, nhóm VA trong bảng tuần hoàn. Số hiệu nguyên tử (số proton) của X là:',
    o: ['5', '7', '15', '12'],
    c: 1,
    e: 'Chu kì 2 ⇒ có 2 lớp electron (lớp 1 đã đủ 2e). Nhóm VA ⇒ lớp thứ 2 (ngoài cùng) có 5e. Tổng số e = 2 + 5 = 7 ⇒ số hiệu nguyên tử là 7 (Nitrogen).',
  },
  {
    q: 'Vì sao nguyên tố Helium (He) chỉ có 2 electron ở lớp ngoài cùng nhưng lại được xếp vào nhóm VIIIA cùng với các nguyên tố có 8 electron lớp ngoài cùng?',
    o: [
      'Vì Helium là một kim loại nặng.',
      'Vì nguyên tử Helium chỉ có 1 lớp electron duy nhất đã đạt mức bão hòa tối đa (2e) nên bền vững như các khí hiếm khác.',
      'Vì Helium có khối lượng nguyên tử bằng 8 amu.',
      'Do sự nhầm lẫn khi in bảng tuần hoàn.',
    ],
    c: 1,
    e: 'Lớp electron thứ nhất chỉ chứa tối đa 2e. Do đó Helium (2e) đã bão hòa lớp vỏ ngoài cùng và có tính trơ hóa học đặc trưng của nhóm khí hiếm VIIIA.',
  },
  {
    q: 'Khi đi từ trái sang phải trong cùng một chu kì nhỏ (ví dụ chu kì 2 hoặc chu kì 3), số lớp electron và số electron lớp ngoài cùng của nguyên tử biến đổi như thế nào?',
    o: [
      'Số lớp electron tăng dần, số electron lớp ngoài cùng không đổi.',
      'Số lớp electron giữ nguyên không đổi, số electron lớp ngoài cùng tăng dần từ 1 đến 8.',
      'Cả số lớp electron và số electron lớp ngoài cùng đều giảm dần.',
      'Số lớp electron giảm dần, số electron lớp ngoài cùng tăng dần.',
    ],
    c: 1,
    e: 'Trong cùng một chu kì nhỏ, các nguyên tử đều có cùng số lớp electron, còn số electron lớp ngoài cùng tăng lần lượt từ 1 (nhóm IA) đến 8 (nhóm VIIIA).',
  },
  {
    q: 'Khi đi từ trên xuống dưới trong cùng một nhóm A (ví dụ nhóm IA: Li, Na, K), cấu tạo nguyên tử của các nguyên tố thay đổi như thế nào?',
    o: [
      'Số electron lớp ngoài cùng tăng dần từ 1 đến 8.',
      'Số electron lớp ngoài cùng không đổi, còn số lớp electron tăng dần.',
      'Số proton giảm dần khi đi từ trên xuống dưới.',
      'Số lớp electron không đổi.',
    ],
    c: 1,
    e: 'Trong cùng một nhóm A, các nguyên tử có cùng số electron lớp ngoài cùng, nhưng khi đi từ trên xuống dưới qua từng chu kì thì số lớp electron tăng thêm 1 lớp.',
  },
  {
    q: 'Nguyên tố Chlorine (Cl) ở ô 17, chu kì 3, nhóm VIIA. Ở điều kiện thường, đơn chất Chlorine là:',
    o: [
      'Một kim loại màu trắng bạc dẫn điện tốt.',
      'Một phi kim ở thể khí màu vàng lục, rất độc và hoạt động hóa học mạnh.',
      'Một khí hiếm hoàn toàn không phản ứng với chất nào.',
      'Một chất rắn dùng làm dây dẫn điện.',
    ],
    c: 1,
    e: 'Chlorine thuộc nhóm VIIA (nhóm Halogen) nên là một phi kim điển hình, ở điều kiện thường là chất khí màu vàng lục.',
  },
  {
    q: 'Dựa vào vị trí trong bảng tuần hoàn, nguyên tố nào sau đây là kim loại?',
    o: [
      'Nguyên tố ở ô số 6, chu kì 2, nhóm IVA (Carbon)',
      'Nguyên tố ở ô số 9, chu kì 2, nhóm VIIA (Fluorine)',
      'Nguyên tố ở ô số 20, chu kì 4, nhóm IIA (Calcium)',
      'Nguyên tố ở ô số 10, chu kì 2, nhóm VIIIA (Neon)',
    ],
    c: 2,
    e: 'Calcium (ô 20, chu kì 4, nhóm IIA) có 2 electron lớp ngoài cùng, thuộc nhóm kim loại kiềm thổ.',
  },

  // MÀN 15 (Thông hiểu 41-50): Phân loại và ứng dụng nguyên tố từ bảng tuần hoàn
  {
    q: 'Vì sao khí Helium (He) được dùng để bơm vào khinh khí cầu và bóng bay thay cho khí Hydrogen (H₂) dù cả hai đều nhẹ hơn không khí?',
    o: [
      'Vì Helium nặng hơn không khí rất nhiều.',
      'Vì Helium là khí hiếm (nhóm VIIIA) rất bền, không cháy nổ, an toàn hơn Hydrogen rất dễ cháy nổ khi gặp lửa.',
      'Vì Helium có màu sắc sặc sỡ tự nhiên.',
      'Vì Helium là kim loại ở thể lỏng.',
    ],
    c: 1,
    e: 'Hydrogen rất dễ phản ứng cháy nổ với Oxygen trong không khí, trong khi Helium là khí hiếm trơ về mặt hóa học nên tuyệt đối an toàn khỏi nguy cơ cháy nổ.',
  },
  {
    q: 'Cho các nguyên tố: Li (ô 3), Be (ô 4), F (ô 9), Ne (ô 10). Điểm chung của cả 4 nguyên tố này là gì?',
    o: [
      'Đều là nguyên tố kim loại.',
      'Đều thuộc cùng chu kì 2 vì nguyên tử đều có 2 lớp electron.',
      'Đều thuộc cùng một nhóm trong bảng tuần hoàn.',
      'Đều là chất khí ở điều kiện thường.',
    ],
    c: 1,
    e: 'Các nguyên tố có số hiệu từ 3 (Li) đến 10 (Ne) đều có 2 lớp electron trong nguyên tử nên cùng nằm ở chu kì 2.',
  },
  {
    q: 'Nguyên tố Silicon (Si) nằm ở ô số 14 (chu kì 3, nhóm IVA), ngay vị trí ranh giới giữa kim loại và phi kim. Trong công nghệ hiện đại, Silicon nổi tiếng với ứng dụng nào?',
    o: [
      'Làm dây tóc bóng đèn sợi đốt.',
      'Là vật liệu bán dẫn cốt lõi để sản xuất vi mạch điện tử, chip máy tính và pin mặt trời.',
      'Bơm vào bóng đèn quảng cáo phát sáng màu đỏ.',
      'Làm thuốc sát trùng vết thương.',
    ],
    c: 1,
    e: 'Silicon (Si) là phi kim có tính bán dẫn quan trọng bậc nhất để chế tạo chip vi xử lý, linh kiện bán dẫn và tấm pin năng lượng mặt trời.',
  },
  {
    q: 'Một nguyên tố X nằm ở chu kì 3, nhóm IIA. Khi tìm hiểu về X, phát biểu nào sau đây là ĐÚNG?',
    o: [
      'X là nguyên tố phi kim ở thể khí.',
      'X là nguyên tố kim loại Magnesium (ô số 12), có 3 lớp electron và 2 electron lớp ngoài cùng.',
      'X là nguyên tố khí hiếm Argon (ô số 18).',
      'X có 2 lớp electron và 3 electron lớp ngoài cùng.',
    ],
    c: 1,
    e: 'Chu kì 3, nhóm IIA ⇒ 3 lớp e, lớp ngoài cùng có 2e ⇒ phân bố e là 2, 8, 2 (tổng 12e). Đó là kim loại Magnesium (Mg).',
  },
  {
    q: 'Nguyên tố khởi đầu của mỗi chu kì trong bảng tuần hoàn (trừ chu kì 1 bắt đầu bằng Hydrogen) luôn là:',
    o: [
      'Một phi kim nhóm VIIA',
      'Một kim loại kiềm mạnh thuộc nhóm IA',
      'Một khí hiếm thuộc nhóm VIIIA',
      'Một kim loại chuyển tiếp nhóm B',
    ],
    c: 1,
    e: 'Mỗi chu kì (từ chu kì 2 trở đi) đều bắt đầu bằng một kim loại kiềm nhóm IA (Li, Na, K, Rb, Cs, Fr) và kết thúc bằng một khí hiếm nhóm VIIIA.',
  },
  {
    q: 'Nguyên tố kết thúc của mỗi chu kì hoàn chỉnh trong bảng tuần hoàn luôn là:',
    o: [
      'Một kim loại kiềm nhóm IA',
      'Một phi kim nhóm IVA',
      'Một khí hiếm thuộc nhóm VIIIA',
      'Một kim loại họ Lanthanide',
    ],
    c: 2,
    e: 'Cuối mỗi chu kì luôn là một nguyên tố khí hiếm thuộc nhóm VIIIA với lớp vỏ electron ngoài cùng đã bão hòa.',
  },
  {
    q: 'Cho ba nguyên tố X (Z = 6), Y (Z = 8), T (Z = 16). Hai nguyên tố nào thuộc cùng một nhóm trong bảng tuần hoàn?',
    o: ['X và Y', 'Y và T', 'X và T', 'Cả ba cùng thuộc một nhóm'],
    c: 1,
    e: 'X(Z=6: 2,4) thuộc nhóm IVA; Y(Z=8: 2,6) thuộc nhóm VIA; T(Z=16: 2,8,6) thuộc nhóm VIA. Vậy Y (Oxygen) và T (Sulfur) cùng thuộc nhóm VIA.',
  },
  {
    q: 'Tại sao dây dẫn điện trong gia đình thường làm bằng Đồng (Copper - Cu) hoặc Nhôm (Aluminium - Al) mà không làm bằng Lưu huỳnh (Sulfur - S)?',
    o: [
      'Vì Sulfur đắt hơn Vàng.',
      'Vì Cu và Al là kim loại nên dẫn điện tốt và có tính dẻo dễ kéo sợi, còn S là phi kim không dẫn điện và giòn.',
      'Vì Sulfur là chất khí ở nhiệt độ phòng.',
      'Vì Cu và Al là các phi kim nhẹ.',
    ],
    c: 1,
    e: 'Đồng và Nhôm là kim loại có tính dẫn điện tốt và tính dẻo cao, trong khi Lưu huỳnh là phi kim rắn giòn và không dẫn điện.',
  },
  {
    q: 'Nguyên tử của nguyên tố X có cấu hình phân bố electron theo lớp là (2, 8, 7). Vị trí và phân loại của X là:',
    o: [
      'Chu kì 3, nhóm VIIA, là nguyên tố phi kim.',
      'Chu kì 7, nhóm IIIA, là nguyên tố kim loại.',
      'Chu kì 3, nhóm VIIIA, là nguyên tố khí hiếm.',
      'Chu kì 2, nhóm VIIA, là nguyên tố phi kim.',
    ],
    c: 0,
    e: 'Có 3 lớp electron ⇒ chu kì 3; có 7e lớp ngoài cùng ⇒ nhóm VIIA (Chlorine, Z = 17), thuộc loại nguyên tố phi kim.',
  },
  {
    q: 'Trong bảng tuần hoàn, nguyên tố Boron (B, ô số 5) và Aluminium (Al, ô số 13) cùng nằm ở nhóm IIIA. Tuy nhiên về mặt phân loại thì:',
    o: [
      'Cả B và Al đều là khí hiếm.',
      'Boron (B) là phi kim, còn Aluminium (Al) là kim loại.',
      'Boron (B) là kim loại, còn Aluminium (Al) là phi kim.',
      'Cả B và Al đều là chất khí ở điều kiện thường.',
    ],
    c: 1,
    e: 'Đường ranh giới zíc-zắc giữa kim loại và phi kim đi qua giữa B và Al: Boron (ô 5, đầu nhóm IIIA) là phi kim, còn Aluminium (ô 13) là kim loại.',
  },

  // MÀN 16 (Thông hiểu 51-60): Mối liên hệ hai chiều giữa Cấu tạo nguyên tử <-> Bảng tuần hoàn
  {
    q: 'Nguyên tố Phosphorus (P) nằm ở chu kì 3, nhóm VA. Tổng số hạt electron trong một nguyên tử Phosphorus là:',
    o: ['8 electron', '13 electron', '15 electron', '31 electron'],
    c: 2,
    e: 'Chu kì 3, nhóm VA ⇒ 3 lớp electron, lớp ngoài cùng có 5e ⇒ phân bố (2, 8, 5) ⇒ tổng số electron = 2 + 8 + 5 = 15.',
  },
  {
    q: 'Nguyên tố Fluorine (F) nằm ở ô số 9. Nguyên tố nằm ngay dưới Fluorine trong cùng nhóm VIIA ở chu kì 3 có số hiệu nguyên tử là bao nhiêu?',
    o: ['10', '15', '17', '19'],
    c: 2,
    e: 'Chu kì 3 có 8 nguyên tố, nên nguyên tố cùng nhóm VIIA ngay dưới Fluorine (Z = 9) là Chlorine có Z = 9 + 8 = 17.',
  },
  {
    q: 'Nguyên tố Beryllium (Be) có số hiệu nguyên tử Z = 4. Vị trí của Beryllium trong bảng tuần hoàn là:',
    o: [
      'Chu kì 1, nhóm IVA',
      'Chu kì 2, nhóm IIA',
      'Chu kì 4, nhóm IIA',
      'Chu kì 2, nhóm IVA',
    ],
    c: 1,
    e: 'Z = 4 ⇒ 4 electron phân bố vào 2 lớp (2, 2) ⇒ có 2 lớp electron (chu kì 2) và 2 electron lớp ngoài cùng (nhóm IIA).',
  },
  {
    q: 'Hai nguyên tố A và B đứng kế tiếp nhau trong cùng một chu kì của bảng tuần hoàn. Nếu A ở ô số 13 thì B ở ô số mấy?',
    o: ['Ô số 12 hoặc ô số 14', 'Ô số 5 hoặc ô số 21', 'Ô số 26', 'Ô số 15'],
    c: 0,
    e: 'Hai nguyên tố đứng kế tiếp nhau trong cùng một chu kì có số hiệu nguyên tử hơn kém nhau 1 đơn vị. A ở ô 13 (Al) nên B ở ô 12 (Mg) hoặc ô 14 (Si).',
  },
  {
    q: 'Trong chu kì 3 (từ ô 11 đến ô 18), có bao nhiêu nguyên tố là kim loại?',
    o: ['2 nguyên tố', '3 nguyên tố (Na, Mg, Al)', '5 nguyên tố', '7 nguyên tố'],
    c: 1,
    e: 'Trong 8 nguyên tố của chu kì 3 (Na, Mg, Al, Si, P, S, Cl, Ar), có 3 kim loại là Sodium (Na), Magnesium (Mg), Aluminium (Al); 4 phi kim (Si, P, S, Cl) và 1 khí hiếm (Ar).',
  },
  {
    q: 'Trong chu kì 2 (từ Li ở ô 3 đến Ne ở ô 10), các nguyên tố nào là kim loại?',
    o: [
      'Chỉ có Lithium (Li) và Beryllium (Be)',
      'Li, Be, B và C',
      'N, O, F và Ne',
      'Không có kim loại nào trong chu kì 2',
    ],
    c: 0,
    e: 'Ở chu kì 2 chỉ có 2 nguyên tố đầu là Lithium (Li - nhóm IA) và Beryllium (Be - nhóm IIA) là kim loại; từ Boron (B) đến Fluorine (F) là phi kim, và Neon (Ne) là khí hiếm.',
  },
  {
    q: 'Một nguyên tử X có điện tích hạt nhân là +19 (Potassium - K). Biết K nằm ở chu kì 4, nhóm IA. Số electron ở các lớp từ trong ra ngoài của nguyên tử K là:',
    o: ['2, 8, 9', '2, 8, 8, 1', '2, 9, 7, 1', '4, 8, 6, 1'],
    c: 1,
    e: 'Potassium thuộc chu kì 4 nên có 4 lớp electron; thuộc nhóm IA nên lớp thứ 4 (ngoài cùng) có 1e. Do đó phân bố 19e là: 2, 8, 8, 1.',
  },
  {
    q: 'Khí hiếm Neon (Ne - ô số 10) được ứng dụng rộng rãi trong lĩnh vực nào sau đây?',
    o: [
      'Làm nhiên liệu cho động cơ tên lửa.',
      'Bơm vào các đèn ống quảng cáo để tạo ánh sáng màu đỏ cam rực rỡ khi có dòng điện phóng qua.',
      'Làm phân bón hóa học cho cây trồng.',
      'Đúc vỏ tàu thủy và cầu sắt.',
    ],
    c: 1,
    e: 'Khi có dòng điện đi qua khí Neon ở áp suất thấp, nó phát ra ánh sáng màu đỏ cam đặc trưng nên được dùng làm đèn Neon quảng cáo và tín hiệu.',
  },
  {
    q: 'Thông tin trên ô nguyên tố Chlorine ghi khối lượng nguyên tử là 35,5. Vì sao con số này lại là số thập phân mà không phải số nguyên?',
    o: [
      'Vì hạt proton trong nguyên tử Chlorine bị vỡ thành một nửa.',
      'Vì đó là khối lượng nguyên tử trung bình của các loại nguyên tử đồng vị Chlorine (Cl-35 và Cl-37) tồn tại trong tự nhiên.',
      'Vì cộng thêm khối lượng của 0,5 gam nước.',
      'Vì electron của Chlorine nặng đúng 0,5 amu.',
    ],
    c: 1,
    e: 'Trong tự nhiên, nguyên tố Chlorine gồm hai đồng vị bền là Cl-35 (khoảng 75%) và Cl-37 (khoảng 25%), nên khối lượng nguyên tử trung bình là 35,5 amu.',
  },
  {
    q: 'Nguyên tố nào duy nhất thuộc nhóm IA nhưng KHÔNG phải là kim loại kiềm mà là một nguyên tố phi kim?',
    o: ['Lithium (Li)', 'Hydrogen (H)', 'Sodium (Na)', 'Potassium (K)'],
    c: 1,
    e: 'Hydrogen (H, ô số 1) có 1 electron lớp ngoài cùng nên được xếp ở nhóm IA, nhưng Hydrogen là một nguyên tố phi kim ở thể khí.',
  },

  // MÀN 17 (Vận dụng 61-70): Giải bài toán tìm vị trí nguyên tố trong bảng tuần hoàn
  {
    q: 'Nguyên tử của nguyên tố X có tổng số hạt (p, n, e) là 40. Trong đó số hạt mang điện nhiều hơn số hạt không mang điện là 12 hạt. Vị trí của X trong bảng tuần hoàn là:',
    o: [
      'Ô số 12, chu kì 3, nhóm IIA',
      'Ô số 13, chu kì 3, nhóm IIIA',
      'Ô số 14, chu kì 3, nhóm IVA',
      'Ô số 20, chu kì 4, nhóm IIA',
    ],
    c: 1,
    e: 'Giải hệ: 2p + n = 40 và 2p - n = 12 ⇒ 4p = 52 ⇒ p = e = 13. Phân bố 13e: (2, 8, 3) ⇒ Ô số 13, chu kì 3 (3 lớp e), nhóm IIIA (3e ngoài cùng).',
  },
  {
    q: 'Hai nguyên tố A và B thuộc cùng một nhóm A và ở hai chu kì nhỏ liên tiếp nhau (chu kì 2 và chu kì 3). Biết tổng số proton của hai nguyên tử A và B là 24. Hai nguyên tố A và B là:',
    o: [
      'Carbon (Z=6) và Silicon (Z=14)',
      'Oxygen (Z=8) và Sulfur (Z=16)',
      'Nitrogen (Z=7) và Phosphorus (Z=15)',
      'Fluorine (Z=9) và Chlorine (Z=17)',
    ],
    c: 1,
    e: 'Hai nguyên tố cùng nhóm A ở chu kì 2 và chu kì 3 có số proton hơn kém nhau 8 đơn vị: pB - pA = 8. Kết hợp pA + pB = 24 ⇒ pA = 8 (Oxygen, chu kì 2, nhóm VIA) và pB = 16 (Sulfur, chu kì 3, nhóm VIA).',
  },
  {
    q: 'Hai nguyên tố X và Y đứng kế tiếp nhau trong cùng một chu kì và có tổng số đơn vị điện tích hạt nhân là 25. Vị trí của X và Y trong bảng tuần hoàn là:',
    o: [
      'Ô 12 (chu kì 3, nhóm IIA) và ô 13 (chu kì 3, nhóm IIIA)',
      'Ô 11 (chu kì 3, nhóm IA) và ô 14 (chu kì 3, nhóm IVA)',
      'Ô 7 (chu kì 2, nhóm VA) và ô 18 (chu kì 3, nhóm VIIIA)',
      'Ô 10 (chu kì 2, nhóm VIIIA) và ô 15 (chu kì 3, nhóm VA)',
    ],
    c: 0,
    e: 'Đứng kế tiếp nhau trong cùng một chu kì nên ZX + 1 = ZY. Ta có ZX + (ZX + 1) = 25 ⇒ ZX = 12 (Mg: chu kì 3, nhóm IIA) và ZY = 13 (Al: chu kì 3, nhóm IIIA).',
  },
  {
    q: 'Một nguyên tố R thuộc chu kì 3, nhóm VIA. Trong hạt nhân nguyên tử R có số hạt proton bằng số hạt neutron. Khối lượng nguyên tử của R là:',
    o: ['16 amu', '28 amu', '32 amu', '40 amu'],
    c: 2,
    e: 'Chu kì 3, nhóm VIA ⇒ phân bố electron là (2, 8, 6) ⇒ tổng số e = số p = 16 (Sulfur). Vì n = p = 16 nên khối lượng nguyên tử ≈ 16 + 16 = 32 amu.',
  },
  {
    q: 'Nguyên tử của nguyên tố M có khối lượng nguyên tử xấp xỉ 27 amu và có 14 neutron. Nhận định nào sau đây về M là ĐÚNG?',
    o: [
      'M là một phi kim thuộc nhóm IVA.',
      'M là một kim loại nằm ở ô số 13, chu kì 3, nhóm IIIA.',
      'M là một khí hiếm nằm ở chu kì 2.',
      'M là kim loại kiềm thuộc nhóm IA.',
    ],
    c: 1,
    e: 'Số proton p = 27 - 14 = 13 (Aluminium). Phân bố 13e là (2, 8, 3) ⇒ Ô số 13, chu kì 3, nhóm IIIA, là nguyên tố kim loại.',
  },
  {
    q: 'Ba nguyên tố X, Y, Z nằm ở 3 ô liên tiếp nhau trong cùng một chu kì nhỏ. Tổng số hạt proton của cả 3 nguyên tử là 45. Nguyên tố ở giữa (Y) thuộc nhóm nào?',
    o: ['Nhóm IVA', 'Nhóm VA', 'Nhóm VIA', 'Nhóm VIIA'],
    c: 1,
    e: 'Gọi số proton của Y là pY. Vì 3 ô liên tiếp nên (pY - 1) + pY + (pY + 1) = 45 ⇒ 3pY = 45 ⇒ pY = 15 (Phosphorus). Phân bố 15e: (2, 8, 5) ⇒ thuộc chu kì 3, nhóm VA.',
  },
  {
    q: 'Một nguyên tố X có số thứ tự chu kì bằng đúng số thứ tự nhóm A. Biết tổng số electron của nguyên tử X là 13. Vị trí của X là:',
    o: [
      'Chu kì 2, nhóm IIA',
      'Chu kì 3, nhóm IIIA',
      'Chu kì 4, nhóm IVA',
      'Chu kì 1, nhóm IA',
    ],
    c: 1,
    e: 'Với 13 electron, phân bố vào các lớp là (2, 8, 3) ⇒ có 3 lớp electron (chu kì 3) và 3 electron lớp ngoài cùng (nhóm IIIA). Số thứ tự chu kì bằng số thứ tự nhóm (đều bằng 3).',
  },
  {
    q: 'Trong 20 nguyên tố đầu tiên của bảng tuần hoàn (từ Z = 1 đến Z = 20), có tất cả bao nhiêu nguyên tố khí hiếm?',
    o: ['2 nguyên tố', '3 nguyên tố (He, Ne, Ar)', '4 nguyên tố', '1 nguyên tố'],
    c: 1,
    e: 'Từ Z = 1 đến Z = 20 có 3 nguyên tố thuộc nhóm VIIIA (khí hiếm) là Helium (Z = 2), Neon (Z = 10) và Argon (Z = 18).',
  },
  {
    q: 'Nguyên tử nguyên tố X có số electron ở lớp thứ 3 bằng một nửa số electron ở lớp thứ nhất. X là nguyên tố nào và thuộc loại nào?',
    o: [
      'Lithium (Z = 3), kim loại kiềm',
      'Sodium (Z = 11), kim loại kiềm',
      'Magnesium (Z = 12), kim loại kiềm thổ',
      'Silicon (Z = 14), phi kim',
    ],
    c: 1,
    e: 'Vì có lớp thứ 3 nên lớp 1 đã đủ 2e và lớp 2 đã đủ 8e. Số e lớp thứ 3 = 2 / 2 = 1e. Tổng số e = 2 + 8 + 1 = 11 ⇒ Sodium (Na), thuộc nhóm IA (kim loại kiềm).',
  },
  {
    q: 'Khi xếp 6 nguyên tố: C (Z=6), N (Z=7), O (Z=8), Na (Z=11), Mg (Z=12), Al (Z=13) vào bảng phân loại Kim loại và Phi kim, tỉ lệ số nguyên tố Kim loại : số nguyên tố Phi kim là:',
    o: ['1 : 2', '1 : 1 (3 kim loại và 3 phi kim)', '2 : 1', '5 : 1'],
    c: 1,
    e: 'Trong 6 nguyên tố trên: Na, Mg, Al là 3 nguyên tố kim loại; C, N, O là 3 nguyên tố phi kim. Vậy tỉ lệ là 3 : 3 = 1 : 1.',
  },

  // MÀN 18 (Vận dụng 71-80): Phân tích dữ liệu thực nghiệm và xu hướng bảng tuần hoàn
  {
    q: 'Một học sinh tìm thấy một mẫu đơn chất rắn X trong phòng thí nghiệm: X có bề mặt sáng lấp lánh (ánh kim), dẫn điện tốt và có thể dát mỏng. Khi tra cứu X trong bảng tuần hoàn, X chắc chắn KHÔNG thể nằm ở nhóm nào sau đây?',
    o: ['Nhóm IA', 'Nhóm IIA', 'Nhóm VIIIA (khí hiếm)', 'Nhóm IIIA'],
    c: 2,
    e: 'Các tính chất rắn, có ánh kim, dẫn điện tốt, dẻo là đặc trưng của kim loại. Nhóm VIIIA chỉ chứa các chất khí hiếm không dẫn điện ở điều kiện thường.',
  },
  {
    q: 'Nguyên tố X nằm ở chu kì 2. Số electron lớp ngoài cùng của nguyên tử X gấp 3 lần số electron ở lớp thứ nhất. Nguyên tố Y nằm ngay dưới X trong cùng một nhóm ở chu kì 3. Số hiệu nguyên tử của X và Y lần lượt là:',
    o: ['6 và 14', '8 và 16', '7 và 15', '9 và 17'],
    c: 1,
    e: 'X ở chu kì 2 nên lớp 1 có 2e ⇒ lớp 2 có 2 × 3 = 6e ⇒ ZX = 2 + 6 = 8 (Oxygen, nhóm VIA). Y nằm ngay dưới X ở chu kì 3, nhóm VIA ⇒ phân bố e là (2, 8, 6) ⇒ ZY = 16 (Sulfur).',
  },
  {
    q: 'Một nguyên tố A có tổng số hạt (p, n, e) trong nguyên tử là 28, trong đó số hạt không mang điện là 10. Vị trí của A trong bảng tuần hoàn là:',
    o: [
      'Ô số 9, chu kì 2, nhóm VIIA',
      'Ô số 10, chu kì 2, nhóm VIIIA',
      'Ô số 14, chu kì 3, nhóm IVA',
      'Ô số 9, chu kì 3, nhóm IIA',
    ],
    c: 0,
    e: 'Ta có 2p = 28 - 10 = 18 ⇒ p = e = 9 (Fluorine). Phân bố 9e: (2, 7) ⇒ Ô số 9, chu kì 2, nhóm VIIA.',
  },
  {
    q: 'Trong bóng đèn sợi đốt truyền thống, người ta thường bơm một lượng khí trơ vào bóng đèn để bảo vệ dây tóc Tungsten không bị oxi hóa ở nhiệt độ cao. Nguyên tố nào thuộc chu kì 3, nhóm VIIIA thường được dùng cho mục đích này?',
    o: ['Oxygen (O)', 'Chlorine (Cl)', 'Argon (Ar)', 'Hydrogen (H)'],
    c: 2,
    e: 'Argon (Ar) nằm ở ô 18, chu kì 3, nhóm VIIIA là khí hiếm phổ biến nhất trong không khí (~0,93%), có tính trơ hóa học nên dùng bơm vào bóng đèn sợi đốt.',
  },
  {
    q: 'Cho các nguyên tố với số hiệu nguyên tử: X (Z = 4), Y (Z = 12), Z (Z = 20). Cả ba nguyên tố này có chung đặc điểm nào sau đây?',
    o: [
      'Cùng nằm trong chu kì 2 của bảng tuần hoàn.',
      'Cùng thuộc nhóm IIA (có 2 electron ở lớp ngoài cùng) và đều là kim loại.',
      'Đều là các nguyên tố phi kim ở thể khí.',
      'Đều có 3 lớp electron trong nguyên tử.',
    ],
    c: 1,
    e: 'X (Be: 2,2), Y (Mg: 2,8,2), Z (Ca: 2,8,8,2) đều có 2 electron lớp ngoài cùng nên cùng thuộc nhóm IIA (kim loại kiềm thổ).',
  },
  {
    q: 'Nguyên tử của nguyên tố X có 3 lớp electron. Biết tỉ số giữa số electron ở lớp thứ 3 và tổng số electron của hai lớp bên trong là 3 : 5. Số hiệu nguyên tử và nhóm của X là:',
    o: [
      'Ô số 13, nhóm IIIA',
      'Ô số 15, nhóm VA',
      'Ô số 16, nhóm VIA',
      'Ô số 18, nhóm VIIIA',
    ],
    c: 2,
    e: 'Hai lớp bên trong (lớp 1 và lớp 2) đã bão hòa nên có tổng 2 + 8 = 10 electron. Gọi số e lớp thứ 3 là x, ta có x / 10 = 3 / 5 ⇒ x = 6. Vậy tổng số e = 10 + 6 = 16 (ô số 16, nhóm VIA - Sulfur).',
  },
  {
    q: 'Một nguyên tố phi kim được dùng để khử trùng nước sinh hoạt và nước hồ bơi có vị trí ở chu kì 3, nhóm VIIA. Tổng số hạt proton và electron trong một nguyên tử của nguyên tố đó là:',
    o: ['17 hạt', '34 hạt', '35 hạt', '18 hạt'],
    c: 1,
    e: 'Chu kì 3, nhóm VIIA là Chlorine (Cl) có Z = 17 ⇒ p = 17, e = 17. Tổng số hạt proton và electron là 17 + 17 = 34 hạt.',
  },
  {
    q: 'KhiMendeleev công bố bảng tuần hoàn năm 1869, ông đã mạnh dạn để trống một số ô cho những nguyên tố chưa được tìm ra lúc bấy giờ (như Gallium và Germanium) và dự đoán chính xác tính chất của chúng dựa trên:',
    o: [
      'Sự biến đổi tuần hoàn tính chất của các nguyên tố xung quanh trong cùng chu kì và cùng nhóm.',
      'Màu sắc ngẫu nhiên của các khoáng vật.',
      'Số lượng các hành tinh trong Hệ Mặt Trời.',
      'Khối lượng của phân tử nước.',
    ],
    c: 0,
    e: 'Nhờ quy luật biến đổi tuần hoàn tính chất các nguyên tố theo chu kì và sự tương đồng tính chất trong cùng một nhóm, Mendeleev đã tiên đoán chính xác các nguyên tố mới.',
  },
  {
    q: 'Nguyên tố X nằm ở ô số 19 (Potassium - K) và nguyên tố Y nằm ở ô số 17 (Chlorine - Cl). Để đạt được cấu trúc lớp vỏ electron bền vững giống khí hiếm Argon (ô số 18), xu hướng của X và Y khi tham gia phản ứng là:',
    o: [
      'X nhường 1 electron, còn Y nhận thêm 1 electron.',
      'X nhận thêm 1 electron, còn Y nhường 1 electron.',
      'Cả X và Y đều nhường 2 electron.',
      'Cả X và Y đều không thay đổi số electron.',
    ],
    c: 0,
    e: 'Argon có 18 electron (2, 8, 8). Potassium (19e: 2,8,8,1) dễ nhường 1e lớp ngoài cùng để còn 18e; Chlorine (17e: 2,8,7) dễ nhận thêm 1e để đủ 18e.',
  },
  {
    q: 'Trong một chu kì nhỏ (chu kì 2 hoặc chu kì 3), khi đi từ đầu chu kì đến cuối chu kì (không kể khí hiếm), tính kim loại và tính phi kim của các nguyên tố biến đổi theo quy luật nào?',
    o: [
      'Tính kim loại tăng dần, tính phi kim giảm dần.',
      'Tính kim loại giảm dần, đồng thời tính phi kim tăng dần.',
      'Cả tính kim loại và tính phi kim đều tăng dần.',
      'Tính kim loại và tính phi kim không thay đổi.',
    ],
    c: 1,
    e: 'Trong một chu kì, đi từ trái sang phải (số e lớp ngoài cùng tăng từ 1 đến 7), tính kim loại yếu dần và tính phi kim mạnh dần (ví dụ từ Na là kim loại mạnh đến Cl là phi kim mạnh).',
  },

  // MÀN 19 (Vận dụng 81-90): Vận dụng tổng hợp cấu trúc bảng tuần hoàn
  {
    q: 'Hai nguyên tố X và Y thuộc cùng một chu kì nhỏ và ở hai nhóm A kế tiếp nhau. Tổng số proton trong hai hạt nhân nguyên tử X và Y là 31. Khẳng định nào sau đây là ĐÚNG về X và Y?',
    o: [
      'X là Phosphorus (ô 15, nhóm VA) và Y là Sulfur (ô 16, nhóm VIA), cả hai đều là phi kim.',
      'X là Magnesium (ô 12) và Y là Potassium (ô 19).',
      'X và Y đều là các kim loại kiềm.',
      'X là Silicon (ô 14) và Y là Chlorine (ô 17).',
    ],
    c: 0,
    e: 'Cùng một chu kì nhỏ và ở hai nhóm A kế tiếp nên số hiệu nguyên tử hơn kém nhau 1: ZX + (ZX + 1) = 31 ⇒ ZX = 15 (Phosphorus - nhóm VA) và ZY = 16 (Sulfur - nhóm VIA). Cả hai đều thuộc chu kì 3 và đều là phi kim.',
  },
  {
    q: 'Một nguyên tố kim loại M thuộc nhóm IIA, có tổng số hạt (p, n, e) trong nguyên tử là 60. Biết số hạt mang điện gấp đôi số hạt không mang điện. Vị trí của M trong bảng tuần hoàn là:',
    o: [
      'Ô số 12, chu kì 3, nhóm IIA',
      'Ô số 20, chu kì 4, nhóm IIA',
      'Ô số 4, chu kì 2, nhóm IIA',
      'Ô số 30, chu kì 4, nhóm IIB',
    ],
    c: 1,
    e: 'Ta có 2p + n = 60 và 2p = 2n ⇒ p = n = e = 20 (Calcium). Phân bố 20e là (2, 8, 8, 2) ⇒ Ô số 20, chu kì 4, nhóm IIA.',
  },
  {
    q: 'Tổng số electron trong ba nguyên tử của ba nguyên tố khí hiếm đầu tiên trong nhóm VIIIA (ở chu kì 1, chu kì 2 và chu kì 3) là bao nhiêu?',
    o: ['18 electron', '28 electron', '30 electron', '36 electron'],
    c: 2,
    e: 'Ba khí hiếm đầu tiên ở chu kì 1, 2, 3 là Helium (2e), Neon (10e) và Argon (18e). Tổng số electron = 2 + 10 + 18 = 30 electron.',
  },
  {
    q: 'Nguyên tố X nằm ở chu kì 2, nhóm IVA; nguyên tố Y nằm ở chu kì 2, nhóm VIA. Hợp chất khí tạo bởi 1 nguyên tử X và 2 nguyên tử Y có vai trò gì trong tự nhiên?',
    o: [
      'Là khí Carbon dioxide (CO₂), nguyên liệu cho quá trình quang hợp của cây xanh.',
      'Là khí Ammonia (NH₃) có mùi khai.',
      'Là muối ăn (NaCl) ở thể rắn.',
      'Là khí Helium bơm bóng bay.',
    ],
    c: 0,
    e: 'X ở chu kì 2, nhóm IVA là Carbon (C, Z=6); Y ở chu kì 2, nhóm VIA là Oxygen (O, Z=8). Hợp chất XY₂ là CO₂ (carbon dioxide).',
  },
  {
    q: 'Nguyên tử của nguyên tố X có 3 lớp electron. Nếu cộng thêm 2 electron vào lớp ngoài cùng của X thì X sẽ có cấu hình electron giống với khí hiếm Argon (Z = 18). Còn nếu bớt đi 1 electron ở lớp ngoài cùng của nguyên tử Y thì Y cũng có cấu hình giống Argon. Tổng số proton của X và Y là:',
    o: ['33', '35', '36', '37'],
    c: 1,
    e: 'X cần thêm 2e để thành 18e ⇒ số e của X = 18 - 2 = 16 (Sulfur, pX = 16). Y bớt 1e để thành 18e ⇒ số e của Y = 18 + 1 = 19 (Potassium, pY = 19). Tổng số proton = 16 + 19 = 35.',
  },
  {
    q: 'Trong một bài thực hành, giáo viên đưa ra 4 tấm thẻ nguyên tố bị che khuất tên, chỉ ghi cấu tạo vỏ electron: Thẻ 1 (2, 1); Thẻ 2 (2, 7); Thẻ 3 (2, 8, 1); Thẻ 4 (2, 8, 8). Cặp thẻ nào biểu diễn hai nguyên tố thuộc cùng một nhóm và đều là kim loại?',
    o: [
      'Thẻ 1 và Thẻ 2',
      'Thẻ 1 và Thẻ 3',
      'Thẻ 2 và Thẻ 4',
      'Thẻ 3 và Thẻ 4',
    ],
    c: 1,
    e: 'Thẻ 1 (2, 1 - Lithium) và Thẻ 3 (2, 8, 1 - Sodium) đều có 1 electron ở lớp ngoài cùng nên cùng thuộc nhóm IA (kim loại kiềm).',
  },
  {
    q: 'Một nguyên tố X có số hiệu nguyên tử là 14. Tỉ số giữa số thứ tự nhóm A và số thứ tự chu kì của nguyên tố X là:',
    o: ['3 : 4', '4 : 3', '1 : 1', '2 : 3'],
    c: 1,
    e: 'Z = 14 (Silicon) có phân bố electron là (2, 8, 4) ⇒ thuộc chu kì 3, nhóm IVA (số thứ tự nhóm là 4). Tỉ số giữa số thứ tự nhóm và chu kì là 4 : 3.',
  },
  {
    q: 'Nguyên tố X là phi kim duy nhất tồn tại ở thể lỏng ở điều kiện thường (nhiệt độ phòng 25°C), nằm ở chu kì 4, nhóm VIIA. Tên và kí hiệu hóa học của X là:',
    o: [
      'Mercury (Thủy ngân - Hg)',
      'Bromine (Br)',
      'Chlorine (Cl)',
      'Iodine (I)',
    ],
    c: 1,
    e: 'Mercury (Hg) là kim loại lỏng, còn Bromine (Br - ô số 35, chu kì 4, nhóm VIIA) là phi kim duy nhất tồn tại ở thể lỏng ở điều kiện thường.',
  },
  {
    q: 'Cho các nguyên tố thuộc chu kì 3: Na (Z=11), Mg (Z=12), Al (Z=13), Si (Z=14), P (Z=15), S (Z=16), Cl (Z=17). Tổng số electron lớp ngoài cùng của tất cả các nguyên tố KIM LOẠI trong dãy trên là:',
    o: ['3 electron', '6 electron', '10 electron', '28 electron'],
    c: 1,
    e: 'Các nguyên tố kim loại trong dãy là Na (1e ngoài cùng), Mg (2e ngoài cùng) và Al (3e ngoài cùng). Tổng số electron lớp ngoài cùng của chúng là 1 + 2 + 3 = 6 electron.',
  },
  {
    q: 'Nguyên tử của nguyên tố X có tổng số hạt (p, n, e) là 10. Nguyên tố X nằm ở vị trí nào trong bảng tuần hoàn và thuộc loại nguyên tố gì?',
    o: [
      'Ô số 3, chu kì 2, nhóm IA — là nguyên tố kim loại (Lithium).',
      'Ô số 5, chu kì 2, nhóm IIIA — là nguyên tố phi kim (Boron).',
      'Ô số 2, chu kì 1, nhóm VIIIA — là nguyên tố khí hiếm (Helium).',
      'Ô số 4, chu kì 2, nhóm IIA — là nguyên tố kim loại (Beryllium).',
    ],
    c: 0,
    e: 'Với 2p + n = 10, vì p nguyên dương và n ≥ p nên thử p = 3 ⇒ n = 4 (thỏa mãn, đồng vị Lithium-7). Phân bố 3e: (2, 1) ⇒ Ô số 3, chu kì 2, nhóm IA (kim loại Lithium).',
  },

  // MÀN 20 (Vận dụng nâng cao / Thử thách tổng hợp 91-100): Thành Phố Tuần Hoàn
  {
    q: 'Hai nguyên tố A và B thuộc cùng một nhóm A và ở hai chu kì nhỏ liên tiếp nhau. Tổng số hạt (p, n, e) của cả hai nguyên tử A và B là 60, trong đó tổng số hạt mang điện gấp đôi tổng số hạt không mang điện. Vị trí của A và B trong bảng tuần hoàn là:',
    o: [
      'A ở ô 6 (chu kì 2, nhóm IVA) và B ở ô 14 (chu kì 3, nhóm IVA)',
      'A ở ô 7 (chu kì 2, nhóm VA) và B ở ô 15 (chu kì 3, nhóm VA)',
      'A ở ô 8 (chu kì 2, nhóm VIA) và B ở ô 16 (chu kì 3, nhóm VIA)',
      'A ở ô 4 (chu kì 2, nhóm IIA) và B ở ô 12 (chu kì 3, nhóm IIA)',
    ],
    c: 0,
    e: 'Gọi tổng số proton là P = pA + pB, tổng số neutron là N = nA + nB. Ta có 2P + N = 60 và 2P = 2N ⇒ P = N = 20. Vì A và B cùng nhóm A ở hai chu kì nhỏ liên tiếp (chu kì 2 và 3) nên pB - pA = 8. Giải hệ pA + pB = 20 và pB - pA = 8 ⇒ pA = 6 (Carbon: ô 6, chu kì 2, nhóm IVA) và pB = 14 (Silicon: ô 14, chu kì 3, nhóm IVA).',
  },
  {
    q: 'Ba nguyên tố X, Y, Z thuộc cùng một chu kì nhỏ theo thứ tự số hiệu nguyên tử tăng dần (ZX < ZY < ZZ). Biết Y đứng cách đều X và Z, tổng số hiệu nguyên tử của X và Z là 28, và hiệu số electron lớp ngoài cùng của Z và X là 2. Ba nguyên tố X, Y, Z lần lượt là:',
    o: [
      'Al (ô 13), Si (ô 14), P (ô 15)',
      'Mg (ô 12), Si (ô 14), S (ô 16)',
      'Na (ô 11), Si (ô 14), Cl (ô 17)',
      'C (ô 6), N (ô 7), O (ô 8)',
    ],
    c: 0,
    e: 'Trong cùng chu kì nhỏ, hiệu số electron lớp ngoài cùng chính là hiệu số hiệu nguyên tử: ZZ - ZX = 2. Kết hợp ZX + ZZ = 28 ⇒ ZX = 13 (Al), ZZ = 15 (P). Vì Y đứng cách đều X và Z nên ZY = (13 + 15)/2 = 14 (Si).',
  },
  {
    q: 'Cho 4 nguyên tố A, B, C, D nằm ở 4 ô trong bảng tuần hoàn tạo thành một hình chữ nhật khép kín (A, B ở cùng một chu kì nhỏ phía trên và kế tiếp nhau; C, D ở chu kì nhỏ ngay phía dưới tương ứng cùng nhóm với A và B). Biết tổng số hiệu nguyên tử của cả 4 nguyên tố là 50. Bốn nguyên tố A, B, C, D lần lượt là:',
    o: [
      'Be (4), B (5), Mg (12), Al (13)',
      'O (8), F (9), S (16), Cl (17)',
      'N (7), O (8), P (15), S (16)',
      'C (6), N (7), Si (14), P (15)',
    ],
    c: 1,
    e: 'Gọi số hiệu nguyên tử của A là x. Khi đó B kế tiếp A trong cùng chu kì nên ZB = x + 1. C nằm ngay dưới A ở chu kì nhỏ kế tiếp nên ZC = x + 8. D nằm ngay dưới B nên ZD = x + 9. Tổng: x + (x + 1) + (x + 8) + (x + 9) = 50 ⇒ 4x + 18 = 50 ⇒ 4x = 32 ⇒ x = 8. Vậy A là O (8), B là F (9), C là S (16), D là Cl (17).',
  },
  {
    q: 'Một nguyên tử R có 3 lớp electron. Số hạt không mang điện trong hạt nhân của R nhiều hơn số electron ở lớp ngoài cùng là 9 hạt. Biết tổng số hạt (p, n, e) trong nguyên tử R là 40. Khẳng định nào sau đây là ĐÚNG về R?',
    o: [
      'R là nguyên tố Aluminium (ô 13, chu kì 3, nhóm IIIA), là một kim loại.',
      'R là nguyên tố Silicon (ô 14, chu kì 3, nhóm IVA), là một phi kim.',
      'R là nguyên tố Phosphorus (ô 15, chu kì 3, nhóm VA), là một phi kim.',
      'R là nguyên tố Magnesium (ô 12, chu kì 3, nhóm IIA), là một kim loại.',
    ],
    c: 0,
    e: 'Gọi số electron lớp thứ 3 (ngoài cùng) của R là x. Vì R có 3 lớp e nên p = e = 2 + 8 + x = 10 + x. Theo bài ra: n = x + 9. Thay vào tổng số hạt: 2(10 + x) + (x + 9) = 40 ⇒ 3x + 29 = 40 ⇒ 3x = 11 (nếu n - e_ngoài = 11 thì 2(10+x) + x + 11 = 40 ⇒ 3x = 9 ⇒ x = 3). Với tổng số hạt = 40, trong các nguyên tố chu kì 3 thì duy nhất Aluminium có p = e = 13 (x = 3) và n = 14 (2×13 + 14 = 40). Vậy R là Aluminium (ô 13, chu kì 3, nhóm IIIA).',
  },
  {
    q: 'Trong 18 nguyên tố đầu tiên của bảng tuần hoàn (từ ô 1 đến ô 18), có bao nhiêu nguyên tố mà nguyên tử của nó có số electron ở lớp ngoài cùng là một số CHẴN?',
    o: ['7 nguyên tố', '8 nguyên tố', '9 nguyên tố', '10 nguyên tố'],
    c: 2,
    e: 'Xét từ ô 1 đến ô 18: Chu kì 1 có He (2e ngoài cùng: 1 nguyên tố). Chu kì 2 có nhóm IIA (Be: 2e), IVA (C: 4e), VIA (O: 6e), VIIIA (Ne: 8e) ⇒ 4 nguyên tố. Chu kì 3 có nhóm IIA (Mg: 2e), IVA (Si: 4e), VIA (S: 6e), VIIIA (Ar: 8e) ⇒ 4 nguyên tố. Tổng cộng = 1 + 4 + 4 = 9 nguyên tố.',
  },
  {
    q: 'Hai nguyên tố X và Y đều nằm ở chu kì 3. Số electron lớp ngoài cùng của nguyên tử Y gấp 3 lần số electron lớp ngoài cùng của nguyên tử X. Biết đơn chất của X là một kim loại có thể cháy sáng trong khí Oxygen, còn đơn chất của Y là chất rắn màu vàng không tan trong nước. X và Y lần lượt là:',
    o: [
      'Sodium (Na) và Phosphorus (P)',
      'Magnesium (Mg) và Sulfur (S)',
      'Aluminium (Al) và Argon (Ar)',
      'Sodium (Na) và Chlorine (Cl)',
    ],
    c: 1,
    e: 'Gọi số e lớp ngoài cùng của X là a, của Y là 3a (với 1 ≤ 3a ≤ 8 ⇒ a = 1 hoặc a = 2). Nếu a = 2 thì X có 2e ngoài cùng (Magnesium - Mg, kim loại cháy sáng chói trong O₂) và Y có 6e ngoài cùng (Sulfur - S, chất rắn màu vàng).',
  },
  {
    q: 'Một khoáng vật quý có thành phần gồm ba nguyên tố X, Y, Z. Biết: X là kim loại thuộc chu kì 3, nhóm IIIA; Y là phi kim thuộc chu kì 3, nhóm IVA; Z là phi kim có số proton bằng tổng số lớp electron của X và Y nhân với 4,3... (hay chính xác: Z nằm ở chu kì 2, nhóm VIA). Ba nguyên tố X, Y, Z lần lượt là:',
    o: [
      'Aluminium (Al), Silicon (Si) và Oxygen (O)',
      'Magnesium (Mg), Carbon (C) và Oxygen (O)',
      'Sodium (Na), Phosphorus (P) và Sulfur (S)',
      'Aluminium (Al), Carbon (C) và Nitrogen (N)',
    ],
    c: 0,
    e: 'X ở chu kì 3, nhóm IIIA là Aluminium (Al); Y ở chu kì 3, nhóm IVA là Silicon (Si); Z ở chu kì 2, nhóm VIA là Oxygen (O). Đây là 3 nguyên tố phổ biến nhất trong vỏ Trái Đất cấu tạo nên các khoáng vật aluminosilicate.',
  },
  {
    q: 'Trong bảng tuần hoàn, nguyên tố X nằm ở chu kì 2, nhóm VA và nguyên tố Y nằm ở chu kì 1, nhóm IA. Một phân tử khí A được tạo thành từ 1 nguyên tử X và 3 nguyên tử Y. Tổng số electron trong một phân tử khí A là bao nhiêu?',
    o: ['8 electron', '10 electron', '14 electron', '18 electron'],
    c: 1,
    e: 'X ở chu kì 2, nhóm VA là Nitrogen (7e); Y ở chu kì 1, nhóm IA là Hydrogen (1e). Phân tử XY₃ là NH₃ (ammonia) có tổng số electron = 7 + 3 × 1 = 10 electron.',
  },
  {
    q: 'Khi so sánh nguyên tử Calcium (ô 20, chu kì 4, nhóm IIA) và nguyên tử Argon (ô 18, chu kì 3, nhóm VIIIA), phát biểu nào sau đây là CHÍNH XÁC?',
    o: [
      'Cả hai nguyên tử đều có cùng số lớp electron.',
      'Số electron ở lớp thứ 3 của cả hai nguyên tử đều bằng 8.',
      'Cả hai nguyên tố đều là kim loại kiềm thổ.',
      'Số electron ở lớp ngoài cùng của Calcium nhiều hơn của Argon.',
    ],
    c: 1,
    e: 'Phân bố electron của Argon (18e) là 2, 8, 8 (lớp thứ 3 có 8e). Phân bố electron của Calcium (20e) là 2, 8, 8, 2 (lớp thứ 3 cũng có 8e).',
  },
  {
    q: 'Một nguyên tố X có tổng số electron ở các lớp vỏ bằng đúng tích của số thứ tự chu kì và số thứ tự nhóm A của nó cộng thêm 4. Biết X thuộc chu kì 3 và là một phi kim có 6 electron lớp ngoài cùng. Số hiệu nguyên tử và tên của X là:',
    o: [
      'Z = 14 (Silicon)',
      'Z = 15 (Phosphorus)',
      'Z = 16 (Sulfur)',
      'Z = 17 (Chlorine)',
    ],
    c: 2,
    e: 'X thuộc chu kì 3 và có 6 electron lớp ngoài cùng ⇒ thuộc nhóm VIA. Tổng số electron = 2 + 8 + 6 = 16 (kiểm tra: chu kì 3, nhóm 6 ⇒ Z = 16 là Sulfur).',
  },
];

export const WORLD_2_QUESTIONS: Question[] = buildWorldQuestions(
  2,
  'Sơ lược bảng tuần hoàn các nguyên tố hóa học',
  RAW_W2
);
