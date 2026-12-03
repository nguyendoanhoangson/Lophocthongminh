import { Question } from '../../types/game';
import { buildWorldQuestions, RawQ } from './helper';

const RAW_W7: RawQ[] = [
  // MÀN 61 (Nhận biết 1-10): Nam châm, cực từ và tương tác từ
  {
    q: 'Nam châm là những vật có đặc tính hút được các vật làm bằng vật liệu nào sau đây?',
    o: [
      'Nhôm, đồng và nhựa',
      'Sắt, thép, nickel, cobalt (các vật liệu từ)',
      'Gỗ, giấy và cao su',
      'Vàng, bạc và thủy tinh',
    ],
    c: 1,
    e: 'Nam châm có tính chất từ nên hút được các vật làm bằng vật liệu từ như sắt (iron), thép, nickel, cobalt... và không hút đồng, nhôm, gỗ, nhựa.',
  },
  {
    q: 'Mọi nam châm luôn có bao nhiêu cực từ?',
    o: [
      '1 cực từ duy nhất',
      '2 cực từ: cực Bắc (N) và cực Nam (S)',
      '3 cực từ: Bắc, Trung, Nam',
      '4 cực từ',
    ],
    c: 1,
    e: 'Bất kì thanh nam châm nào cũng luôn có 2 cực từ: cực Bắc (kí hiệu N - North) và cực Nam (kí hiệu S - South).',
  },
  {
    q: 'Trên các thanh nam châm trong phòng thí nghiệm, cực Bắc và cực Nam thường được kí hiệu bằng hai chữ cái in hoa nào?',
    o: ['B và N', 'N (cực Bắc) và S (cực Nam)', 'A và B', 'Đ và T'],
    c: 1,
    e: 'Cực Bắc kí hiệu là chữ N (viết tắt của từ tiếng Anh North - thường sơn màu đỏ) và cực Nam kí hiệu là chữ S (South - thường sơn màu xanh hoặc trắng).',
  },
  {
    q: 'Khi đưa hai cực từ CÙNG TÊN của hai nam châm lại gần nhau (ví dụ cực Bắc N lại gần cực Bắc N, hoặc cực Nam S lại gần cực Nam S) thì chúng sẽ:',
    o: [
      'Hút nhau rất mạnh.',
      'Đẩy nhau ra xa.',
      'Không có tác dụng lực nào lên nhau.',
      'Làm mất hoàn toàn từ tính của nhau.',
    ],
    c: 1,
    e: 'Hai cực từ cùng tên (N với N hoặc S với S) khi đặt gần nhau sẽ đẩy nhau.',
  },
  {
    q: 'Khi đưa hai cực từ KHÁC TÊN của hai nam châm lại gần nhau (cực Bắc N lại gần cực Nam S) thì chúng sẽ:',
    o: [
      'Đẩy nhau ra xa.',
      'Hút nhau.',
      'Đứng yên không tương tác.',
      'Phát ra tia lửa điện.',
    ],
    c: 1,
    e: 'Hai cực từ khác tên (N và S) khi đưa lại gần nhau sẽ hút nhau.',
  },
  {
    q: 'Khi treo một thanh nam châm thẳng bằng sợi dây mềm ở chính giữa để nó có thể quay tự do theo phương nằm ngang (và đặt xa các nam châm hay vật bằng sắt khác), khi đứng yên cân bằng thanh nam châm luôn định hướng theo phương nào?',
    o: [
      'Phương Đông – Tây',
      'Phương Bắc – Nam địa lí',
      'Phương thẳng đứng vuông góc với mặt đất',
      'Bất kì phương nào tùy ý',
    ],
    c: 1,
    e: 'Dưới tác dụng của từ trường Trái Đất, kim nam châm hay thanh nam châm tự do khi cân bằng luôn chỉ theo phương Bắc – Nam.',
  },
  {
    q: 'Trên một thanh nam châm thẳng, lực hút các vụn sắt (mạt sắt) mạnh nhất ở vị trí nào?',
    o: [
      'Ở chính giữa thanh nam châm.',
      'Ở hai đầu (hai cực từ) của thanh nam châm.',
      'Mạnh đều như nhau ở mọi điểm trên thanh.',
      'Ở mặt dưới của thanh nam châm.',
    ],
    c: 1,
    e: 'Từ tính tập trung mạnh nhất ở hai đầu (hai cực từ N và S) của thanh nam châm, còn phần chính giữa thanh nam châm (vùng trung hòa) hầu như không hút mạt sắt.',
  },
  {
    q: 'Loại nam châm giữ được từ tính lâu dài theo thời gian mà không cần dòng điện chạy qua được gọi là:',
    o: ['Nam châm điện', 'Nam châm vĩnh cửu', 'Cuộn dây đồng', 'Pin điện hóa'],
    c: 1,
    e: 'Nam châm vĩnh cửu (làm từ hợp kim thép đặc biệt, ferrite, neodymium...) có khả năng giữ từ tính trong thời gian rất dài.',
  },
  {
    q: 'Vật nào sau đây KHÔNG bị nam châm hút?',
    o: [
      'Chiếc đinh sắt',
      'Chiếc kẹp giấy bằng thép',
      'Đồng xu làm bằng đồng nguyên chất hoặc chiếc thước nhôm',
      'Mảnh kim loại nickel',
    ],
    c: 2,
    e: 'Đồng (Cu) và Nhôm (Al) không phải là vật liệu từ nên không bị nam châm hút.',
  },
  {
    q: 'Dụng cụ dùng để xác định phương hướng trên mặt đất, có bộ phận chính là một kim nam châm quay tự do trên trục nhọn gọi là gì?',
    o: ['Nhiệt kế', 'La bàn', 'Lực kế', 'Tốc kế'],
    c: 1,
    e: 'La bàn là dụng cụ định hướng sử dụng kim nam châm luôn chỉ hướng Bắc – Nam trong từ trường Trái Đất.',
  },

  // MÀN 62 (Nhận biết 11-20): Từ trường, Từ phổ và Đường sức từ
  {
    q: 'Khoảng không gian bao quanh một nam châm hoặc bao quanh một dây dẫn có dòng điện chạy qua, nơi mà có lực từ tác dụng lên kim nam châm đặt trong đó được gọi là gì?',
    o: ['Trọng trường', 'Từ trường', 'Môi trường chân không', 'Vùng bóng tối'],
    c: 1,
    e: 'Không gian xung quanh nam châm và xung quanh dòng điện tồn tại từ trường; từ trường tác dụng lực từ lên kim nam châm đặt trong nó.',
  },
  {
    q: 'Để nhận biết xem tại một vị trí trong không gian có từ trường hay không, dụng cụ đơn giản và trực tiếp nhất mà ta dùng là:',
    o: [
      'Nhiệt kế thủy ngân',
      'Kim nam châm thử (kim nam châm nhỏ quay tự do trên trục nhọn)',
      'Thước kẻ nhựa',
      'Đồng hồ bấm giây',
    ],
    c: 1,
    e: 'Để phát hiện từ trường, người ta đặt một kim nam châm thử vào vùng không gian đó: nếu kim nam châm bị lệch khỏi hướng Bắc – Nam thông thường thì nơi đó có từ trường.',
  },
  {
    q: 'Hình ảnh các đường tạo thành bởi các mạt sắt khi rắc đều lên tấm nhựa phẳng đặt trên một thanh nam châm rồi gõ nhẹ được gọi là gì?',
    o: ['Đồ thị quãng đường', 'Từ phổ', 'Chùm tia sáng', 'Sóng siêu âm'],
    c: 1,
    e: 'Hình ảnh trực quan của các đường mạt sắt sắp xếp trong từ trường xung quanh nam châm được gọi là từ phổ.',
  },
  {
    q: 'Trong hình ảnh từ phổ của một nam châm, nơi nào các mạt sắt tập trung dày đặc (mau) thì từ trường ở nơi đó như thế nào?',
    o: [
      'Từ trường ở nơi đó yếu.',
      'Từ trường ở nơi đó mạnh.',
      'Nơi đó không có từ trường.',
      'Từ trường luôn bằng nhau ở mọi nơi.',
    ],
    c: 1,
    e: 'Từ phổ cho biết độ mạnh yếu của từ trường: nơi nào mạt sắt sắp xếp dày (gần hai cực nam châm) thì từ trường mạnh; nơi nào mạt sắt thưa (xa nam châm) thì từ trường yếu.',
  },
  {
    q: 'Các đường vẽ trong không gian có từ trường sao cho tiếp tuyến tại mỗi điểm trùng với trục của kim nam châm nhỏ đặt cân bằng tại điểm đó được gọi là:',
    o: ['Tia sáng', 'Đường sức từ', 'Đường truyền âm', 'Đường xích đạo'],
    c: 1,
    e: 'Các đường biểu diễn hình dạng và chiều của từ trường trong không gian được gọi là đường sức từ.',
  },
  {
    q: 'Theo quy ước quốc tế, ở bên ngoài một thanh nam châm, các đường sức từ luôn có chiều đi như thế nào?',
    o: [
      'Đi ra từ cực Nam (S) và đi vào cực Bắc (N).',
      'Đi ra từ cực Bắc (N) và đi vào cực Nam (S) của nam châm.',
      'Đi từ giữa thanh nam châm ra hai đầu.',
      'Không có chiều xác định.',
    ],
    c: 1,
    e: 'Quy ước chiều đường sức từ: Ở bên ngoài thanh nam châm, đường sức từ là những đường cong có chiều đi ra từ cực Bắc (N) và đi vào cực Nam (S).',
  },
  {
    q: 'Ở khoảng giữa hai nhánh của một nam châm hình chữ U (nam châm móng ngựa), các đường sức từ nối giữa cực Bắc và cực Nam có hình dạng gần giống như:',
    o: [
      'Những đường tròn đồng tâm.',
      'Những đường thẳng gần như song song và cách đều nhau.',
      'Những đường gấp khúc.',
      'Không có đường sức từ nào ở giữa hai nhánh.',
    ],
    c: 1,
    e: 'Trong lòng giữa hai cực đối diện của nam châm chữ U, các đường sức từ gần như là những đường thẳng song song cách đều nhau, đi từ cực Bắc (N) sang cực Nam (S).',
  },
  {
    q: 'Khi đặt một kim nam châm nhỏ nằm cân bằng trên một đường sức từ, cực Bắc (N) và cực Nam (S) của kim nam châm sẽ định hướng theo chiều đường sức từ như thế nào?',
    o: [
      'Đầu cực Nam (S) hướng theo chiều mũi tên đường sức từ.',
      'Đầu cực Bắc (N) hướng theo chiều mũi tên đường sức từ (tức chiều đường sức từ tại một điểm hướng từ cực Nam sang cực Bắc của kim nam châm thử cân bằng tại điểm đó).',
      'Kim nam châm luôn nằm vuông góc với đường sức từ.',
      'Kim nam châm quay tròn liên tục.',
    ],
    c: 1,
    e: 'Chiều của đường sức từ tại một điểm là chiều từ cực Nam (S) đến cực Bắc (N) của kim nam châm nhỏ nằm cân bằng tại điểm đó (tức mũi tên đường sức từ trùng với hướng chỉ của cực Bắc kim nam châm thử).',
  },
  {
    q: 'Nơi các đường sức từ được vẽ mau (dày, sát nhau) biểu thị từ trường ở đó như thế nào so với nơi các đường sức từ được vẽ thưa?',
    o: [
      'Nơi đường sức từ mau thì từ trường mạnh, nơi đường sức từ thưa thì từ trường yếu.',
      'Nơi đường sức từ mau thì từ trường yếu.',
      'Độ mau thưa của đường sức từ không liên quan đến độ mạnh yếu của từ trường.',
      'Nơi đường sức từ thưa là nơi có cực từ của nam châm.',
    ],
    c: 0,
    e: 'Các đường sức từ càng dày (mau) ở gần hai cực thì từ trường càng mạnh; càng ra xa các đường sức từ càng thưa thì từ trường càng yếu.',
  },
  {
    q: 'Năm 1820, nhà bác học người Đan Mạch Hans Christian Oersted (Ơ-xtét) đã làm thí nghiệm cho dòng điện chạy qua một dây dẫn thẳng đặt song song phía trên một kim nam châm và thấy kim nam châm bị quay lệch đi. Thí nghiệm này chứng minh điều gì?',
    o: [
      'Dây dẫn đồng biến thành nam châm vĩnh cửu.',
      'Xung quanh dây dẫn có dòng điện chạy qua cũng tồn tại từ trường.',
      'Kim nam châm tự phát ra dòng điện.',
      'Trái Đất mất từ trường khi bật công tắc điện.',
    ],
    c: 1,
    e: 'Thí nghiệm lịch sử của Oersted chứng minh dòng điện sinh ra từ trường ở không gian xung quanh dây dẫn và tác dụng lực từ lên kim nam châm.',
  },

  // MÀN 63 (Nhận biết 21-30): Từ trường Trái Đất, La bàn và Nam châm điện
  {
    q: 'Trái Đất của chúng ta là một nam châm khổng lồ vì xung quanh Trái Đất luôn tồn tại:',
    o: ['Từ trường Trái Đất', 'Chân không tuyệt đối', 'Ánh sáng phản xạ', 'Sóng âm thanh'],
    c: 0,
    e: 'Trái Đất giống như một thanh nam châm khổng lồ sản sinh ra từ trường bao quanh hành tinh.',
  },
  {
    q: 'Các đường sức từ của từ trường Trái Đất ở bên ngoài Trái Đất có chiều đi từ đâu đến đâu theo hướng địa lí?',
    o: [
      'Đi từ vùng gần cực Nam địa lí (cực Bắc từ) đến vùng gần cực Bắc địa lí (cực Nam từ).',
      'Đi từ vùng xích đạo về tâm Trái Đất.',
      'Đi từ Đông sang Tây dọc theo đường xích đạo.',
      'Chỉ nằm ở Bắc Bán Cầu.',
    ],
    c: 0,
    e: 'Vì cực Bắc (N) của kim la bàn luôn bị hút về hướng Bắc địa lí nên gần cực Bắc địa lí là cực từ Nam (S) của nam châm Trái Đất, và gần cực Nam địa lí là cực từ Bắc (N). Do đó đường sức từ Trái Đất đi ra từ vùng cực Nam địa lí và đi vào vùng cực Bắc địa lí.',
  },
  {
    q: 'Hai bộ phận chính cấu tạo nên một chiếc la bàn thông thường là:',
    o: [
      'Một kim nam châm quay tự do trên trục nhọn và một mặt chia độ (có ghi các hướng Bắc N, Đông E, Nam S, Tây W) đặt trong vỏ hộp không nhiễm từ.',
      'Một cuộn dây đồng và một viên pin.',
      'Một chiếc gương phẳng và một thấu kính.',
      'Một lò xo thép và một quả nặng.',
    ],
    c: 0,
    e: 'La bàn gồm kim nam châm đặt trên trụ nhọn và mặt chia độ (360° kèm các hướng N, NE, E, SE, S, SW, W, NW) đặt trong vỏ hộp làm bằng nhựa, đồng hoặc nhôm (vật liệu không từ tính).',
  },
  {
    q: 'Một nam châm điện đơn giản trong phòng thí nghiệm có cấu tạo gồm những bộ phận nào?',
    o: [
      'Một thanh nhựa quấn dây chỉ.',
      'Một ống dây dẫn điện (quấn bằng dây đồng có vỏ cách điện) bên trong có đặt một lõi sắt non, nối với nguồn điện.',
      'Một thanh nam châm vĩnh cửu đặt trong hộp giấy.',
      'Một thanh nhôm nối với bóng đèn.',
    ],
    c: 1,
    e: 'Nam châm điện gồm một ống dây dẫn có dòng điện chạy qua và có một lõi sắt non đặt bên trong lòng ống dây.',
  },
  {
    q: 'Khi ngắt dòng điện chạy qua ống dây của nam châm điện (có lõi sắt non), hiện tượng gì xảy ra với lõi sắt non?',
    o: [
      'Lõi sắt non vẫn giữ nguyên từ tính mãi mãi.',
      'Lõi sắt non mất gần như hoàn toàn từ tính và không còn hút các đinh sắt nữa.',
      'Lõi sắt non bị nóng chảy ngay lập tức.',
      'Từ tính của lõi sắt non tăng lên gấp đôi.',
    ],
    c: 1,
    e: 'Sắt non có đặc điểm là nhiễm từ rất mạnh khi có dòng điện chạy qua ống dây, nhưng khi ngắt dòng điện thì sắt non mất từ tính ngay lập tức.',
  },
  {
    q: 'Để làm TĂNG lực từ (độ mạnh của từ trường) của một nam châm điện, ta có thể thực hiện cách nào sau đây?',
    o: [
      'Giảm số vòng dây của ống dây.',
      'Tăng cường độ dòng điện chạy qua ống dây (tăng số pin/hiệu điện thế) hoặc tăng số vòng dây của ống dây.',
      'Rút lõi sắt non ra khỏi ống dây.',
      'Đổi chiều dòng điện chạy qua ống dây.',
    ],
    c: 1,
    e: 'Lực từ của nam châm điện tăng lên khi tăng cường độ dòng điện chạy qua các vòng dây hoặc tăng số vòng dây của ống dây (và có lõi sắt non bên trong).',
  },
  {
    q: 'Khi ta đổi chiều dòng điện chạy qua ống dây của nam châm điện (đổi hai đầu dây nối với hai cực của nguồn pin) thì điều gì sẽ xảy ra?',
    o: [
      'Nam châm điện mất hết từ tính.',
      'Hai cực từ (cực Bắc N và cực Nam S) ở hai đầu nam châm điện sẽ đổi chỗ cho nhau.',
      'Lực từ của nam châm điện tăng lên gấp 4 lần.',
      'Nam châm điện không còn hút được sắt nữa.',
    ],
    c: 1,
    e: 'Chiều của từ trường trong ống dây phụ thuộc vào chiều dòng điện; khi đổi chiều dòng điện thì cực Bắc và cực Nam của nam châm điện đổi vị trí cho nhau.',
  },
  {
    q: 'Trên mặt số của la bàn, các kí hiệu chữ cái N, S, E, W lần lượt chỉ các hướng địa lí nào?',
    o: [
      'Đông, Tây, Nam, Bắc',
      'Bắc (North), Nam (South), Đông (East), Tây (West)',
      'Bắc, Đông, Nam, Tây',
      'Nam, Bắc, Tây, Đông',
    ],
    c: 1,
    e: 'Theo ký hiệu quốc tế trên la bàn: N là hướng Bắc (North), S là hướng Nam (South), E là hướng Đông (East), W là hướng Tây (West).',
  },
  {
    q: 'Trục từ của Trái Đất (đường nối hai cực từ) và trục quay địa lí của Trái Đất (đường nối hai cực địa lí Bắc – Nam) có trùng khít hoàn toàn với nhau không?',
    o: [
      'Trùng khít tuyệt đối với nhau.',
      'Không trùng khít hoàn toàn mà lệch nhau một góc nhỏ (cực từ nằm gần cực địa lí nhưng không trùng đúng một điểm).',
      'Vuông góc (90°) với nhau.',
      'Song song và cách nhau 10.000 km.',
    ],
    c: 1,
    e: 'Cực từ của Trái Đất và cực địa lí không trùng khít nhau (trục từ lệch một góc khoảng 11° so với trục quay địa lí, gây ra độ từ thiên).',
  },
  {
    q: 'Từ trường Trái Đất có vai trò bảo vệ sự sống trên Trái Đất vô cùng quan trọng vì nó giúp:',
    o: [
      'Giữ cho nước biển luôn ấm.',
      'Làm chệch hướng và ngăn chặn dòng các hạt mang điện năng lượng cao (bức xạ gió Mặt Trời và tia vũ trụ) lao xuống bề mặt Trái Đất.',
      'Tạo ra trọng lực hút mọi vật xuống đất.',
      'Ngăn cản ánh sáng Mặt Trời chiếu xuống.',
    ],
    c: 1,
    e: 'Từ quyển (từ trường Trái Đất) đóng vai trò là lá chắn vô hình làm lệch hướng các hạt mang điện độc hại từ gió Mặt Trời, bảo vệ bầu khí quyển và sinh vật trên Trái Đất (đồng thời tạo ra hiện tượng cực quang ở hai vùng cực).',
  },

  // MÀN 64 (Thông hiểu 31-40): Phân tích tương tác từ và xác định cực từ
  {
    q: 'Nếu một thanh nam châm thẳng bị gãy ở chính giữa thành hai nửa riêng biệt, thì hai nửa đó sẽ có cực từ như thế nào?',
    o: [
      'Một nửa chỉ có cực Bắc (N) và nửa kia chỉ có cực Nam (S).',
      'Cả hai nửa đều mất hết từ tính.',
      'Mỗi nửa đều trở thành một nam châm mới hoàn chỉnh có đủ cả hai cực Bắc (N) và cực Nam (S).',
      'Cả hai nửa đều chỉ còn cực Bắc (N).',
    ],
    c: 2,
    e: 'Không thể tách riêng một cực từ độc lập: khi cắt đôi một thanh nam châm, tại vết gãy sẽ xuất hiện các cực từ mới trái dấu sao cho mỗi mảnh đều là một nam châm hoàn chỉnh có đủ 2 cực N và S.',
  },
  {
    q: 'Có hai thanh kim loại A và B bề ngoài giống hệt nhau, trong đó một thanh là nam châm vĩnh cửu và thanh kia là thanh sắt thường (chưa nhiễm từ). Làm thế nào để phân biệt thanh nào là nam châm mà KHÔNG dùng thêm bất kì dụng cụ nào khác?',
    o: [
      'Đem cân hai thanh xem thanh nào nặng hơn.',
      'Đưa một đầu của thanh A chạm vào vùng CHÍNH GIỮA của thanh B: nếu chúng hút nhau mạnh thì A là nam châm (vì đầu thanh A có từ tính mạnh); nếu không hút nhau (hoặc hút rất yếu) thì B là nam châm (vì vùng chính giữa nam châm hầu như không có từ tính).',
      'Chạm hai đầu của hai thanh vào nhau xem có hút không.',
      'Ngâm hai thanh vào nước.',
    ],
    c: 1,
    e: 'Phần chính giữa của thanh nam châm là vùng trung hòa từ (hầu như không hút sắt). Do đó dùng đầu thanh A chạm vào chính giữa thanh B sẽ biết ngay thanh nào là nam châm.',
  },
  {
    q: 'Đưa cực Bắc (N) của một thanh nam châm lại gần một đầu X của một thanh kim loại được treo tự do bằng sợi chỉ, ta thấy đầu X bị hút về phía cực Bắc của nam châm. Ta có thể kết luận chắc chắn điều gì về thanh kim loại đó?',
    o: [
      'Thanh kim loại đó chắc chắn là một nam châm và đầu X là cực Nam (S).',
      'Thanh kim loại đó có thể là một nam châm (với đầu X là cực Nam S), nhưng cũng có thể chỉ là một thanh sắt/thép chưa nhiễm từ (vì sắt bị cả hai cực của nam châm hút).',
      'Thanh kim loại đó làm bằng đồng.',
      'Đầu X là cực Bắc (N) của nam châm.',
    ],
    c: 1,
    e: 'Hiện tượng hút nhau xảy ra trong 2 trường hợp: (1) Hai cực khác tên của hai nam châm, hoặc (2) Nam châm hút thanh sắt thường. Chỉ khi thấy hiện tượng ĐẨY NHAU mới kết luận chắc chắn thanh kia là nam châm!',
  },
  {
    q: 'Ngược lại với câu trên, nếu khi đưa cực Bắc (N) của thanh nam châm lại gần đầu Y của một thanh kim loại treo tự do mà thấy đầu Y bị ĐẨY ra xa, thì ta kết luận chắc chắn được điều gì?',
    o: [
      'Thanh kim loại chỉ là một thanh sắt thường.',
      'Thanh kim loại chắc chắn là một nam châm và đầu Y là cực Bắc (N).',
      'Thanh kim loại là một nam châm và đầu Y là cực Nam (S).',
      'Thanh kim loại làm bằng nhôm.',
    ],
    c: 1,
    e: 'Chỉ có hai cực từ cùng tên của hai nam châm mới đẩy nhau. Vì cực Bắc (N) đẩy đầu Y nên thanh đó chắc chắn là nam châm và đầu Y mang cực Bắc (N).',
  },
  {
    q: 'Quan sát hình vẽ đường sức từ của một thanh nam châm thẳng có hai đầu A và B: các đường sức từ có mũi tên đi ra từ đầu A, vòng qua không gian bên ngoài rồi đi vào đầu B. Vậy tên các cực từ ở đầu A và đầu B lần lượt là:',
    o: [
      'A là cực Nam (S), B là cực Bắc (N).',
      'A là cực Bắc (N), B là cực Nam (S).',
      'Cả A và B đều là cực Bắc (N).',
      'Cả A và B đều là cực Nam (S).',
    ],
    c: 1,
    e: 'Ở bên ngoài nam châm, đường sức từ luôn có chiều đi ra từ cực Bắc (N) và đi vào cực Nam (S). Vì mũi tên đi ra từ A và đi vào B nên A là cực Bắc (N), B là cực Nam (S).',
  },
  {
    q: 'Hai đầu của hai thanh nam châm đặt đối diện và gần nhau. Khi rắc mạt sắt để tạo từ phổ ở khoảng giữa hai đầu đó, ta thấy các đường sức từ nối liền trực tiếp từ đầu nam châm thứ nhất sang đầu nam châm thứ hai. Điều đó chứng tỏ hai đầu nam châm đặt đối diện nhau là:',
    o: [
      'Hai cực từ cùng tên (cùng là cực Bắc hoặc cùng là cực Nam).',
      'Hai cực từ khác tên (một đầu là cực Bắc N và đầu kia là cực Nam S).',
      'Hai thanh sắt không có từ tính.',
      'Không có từ trường giữa hai đầu.',
    ],
    c: 1,
    e: 'Các đường sức từ đi ra từ cực Bắc (N) và đi vào cực Nam (S); khi hai đầu đối diện khác tên (N và S), các đường sức từ sẽ nối liền trực tiếp từ cực N của thanh này sang cực S của thanh kia.',
  },
  {
    q: 'Nếu hai đầu của hai thanh nam châm đặt đối diện gần nhau mà hình ảnh từ phổ cho thấy các đường sức từ từ mỗi đầu đều bị uốn cong toạc ra hai bên, đẩy dạt nhau ra và ở chính giữa có một vùng trống không có mạt sắt nối qua, thì hai đầu đối diện đó là:',
    o: [
      'Hai cực từ khác tên (N và S).',
      'Hai cực từ cùng tên (N đối diện N, hoặc S đối diện S).',
      'Một đầu nam châm và một đầu gỗ.',
      'Vùng từ trường mạnh nhất ở chính giữa.',
    ],
    c: 1,
    e: 'Khi hai cực từ cùng tên (N – N hoặc S – S) đặt đối diện nhau, các đường sức từ cùng đi ra (hoặc cùng đi vào) sẽ đẩy dạt nhau sang hai bên, không nối liền qua nhau.',
  },
  {
    q: 'Vì sao vỏ hộp đựng la bàn thường được làm bằng nhôm, đồng hoặc nhựa cứng mà tuyệt đối KHÔNG được làm bằng sắt hay thép?',
    o: [
      'Vì sắt và thép đắt tiền hơn đồng và nhôm.',
      'Vì sắt và thép là vật liệu từ sẽ bị kim nam châm hút và làm nhiễu từ trường, khiến kim la bàn bị kẹt hoặc chỉ sai hướng Bắc – Nam của Trái Đất.',
      'Vì sắt không trong suốt.',
      'Vì vỏ sắt làm kim la bàn bị tan chảy.',
    ],
    c: 1,
    e: 'Nếu vỏ la bàn làm bằng vật liệu từ (sắt, thép), kim nam châm sẽ tương tác hút trực tiếp với thành vỏ hộp thay vì tự do xoay theo từ trường Trái Đất.',
  },
  {
    q: 'Khi sử dụng la bàn để xác định phương hướng ngoài thực địa, thao tác nào sau đây sẽ làm la bàn chỉ SAI hướng?',
    o: [
      'Đặt la bàn trên mặt phẳng nằm ngang.',
      'Đặt la bàn sát cạnh một thanh nam châm khác, cạnh điện thoại di động, loa đài hoặc vật lớn bằng sắt thép.',
      'Chờ cho kim la bàn đứng yên hoàn toàn mới đọc kết quả.',
      'Xoay hộp la bàn cho vạch chữ N trùng với đầu cực Bắc của kim.',
    ],
    c: 1,
    e: 'Đặt la bàn gần nam châm, dòng điện hoặc vật lớn bằng sắt thép sẽ làm từ trường cục bộ của chúng lấn át từ trường Trái Đất, khiến kim la bàn lệch hướng.',
  },
  {
    q: 'Tại sao lõi của nam châm điện trong cần cẩu điện công nghiệp lại được làm bằng SẮT NON (sắt nguyên chất mềm) mà không làm bằng THÉP?',
    o: [
      'Vì thép không bị nhiễm từ khi có dòng điện.',
      'Vì sắt non nhiễm từ rất mạnh khi đóng điện và mất hết từ tính ngay khi ngắt điện (giúp nhả hàng hóa bằng sắt xuống dễ dàng); còn thép khi ngắt điện vẫn giữ lại từ tính (trở thành nam châm vĩnh cửu) nên không nhả vật sắt ra được.',
      'Vì sắt non nhẹ hơn nhựa.',
      'Vì thép dẫn điện làm nổ cuộn dây.',
    ],
    c: 1,
    e: 'Cần cẩu điện cần hút sắt vụn khi bật điện và phải thả sắt vụn rơi xuống ngay khi tắt điện. Sắt non khử từ tức thời khi ngắt điện, trong khi thép bị nhiễm từ dư lâu dài.',
  },

  // MÀN 65 (Thông hiểu 41-50): Quy trình sử dụng la bàn và thí nghiệm nam châm điện
  {
    q: 'Các bước đúng theo thứ tự để xác định hướng địa lí bằng la bàn là: (1) Đặt la bàn nằm ngang trên mặt phẳng, xa các vật có từ tính và chờ kim nam châm đứng yên; (2) Xác định đầu cực Bắc của kim nam châm (thường sơn màu đỏ/đậm); (3) Xoay nhẹ vỏ la bàn sao cho vạch chữ N (0°) trên mặt chia độ trùng khít với đầu cực Bắc của kim nam châm; (4) Đọc hướng của đối tượng cần tìm trên mặt chia độ. Thứ tự chuẩn là:',
    o: [
      '(1) → (2) → (3) → (4)',
      '(3) → (1) → (2) → (4)',
      '(4) → (3) → (2) → (1)',
      '(2) → (4) → (1) → (3)',
    ],
    c: 0,
    e: 'Trình tự chuẩn khi dùng la bàn là: Đặt la bàn nằm ngang xa vật từ tính chờ kim đứng yên (1) → Nhận diện cực Bắc của kim (2) → Xoay mặt số cho chữ N trùng cực Bắc của kim (3) → Đọc hướng cần tìm (4).',
  },
  {
    q: 'Sau khi đã xoay mặt chia độ của la bàn cho vạch chữ N trùng khít với đầu cực Bắc của kim nam châm, nếu cổng trường học nằm ở phía vạch ghi kí hiệu "SE" (135°) trên mặt la bàn thì cổng trường quay về hướng nào?',
    o: [
      'Hướng Đông Bắc (NE)',
      'Hướng Đông Nam (SE - South East)',
      'Hướng Tây Nam (SW)',
      'Hướng Tây Bắc (NW)',
    ],
    c: 1,
    e: 'Trên mặt la bàn: S là Nam (South), E là Đông (East), nên SE (South-East) là hướng Đông Nam.',
  },
  {
    q: 'Một học sinh chế tạo bốn nam châm điện A, B, C, D cùng dùng chung một loại lõi sắt non như sau: Nam châm A (100 vòng dây, dòng điện 1 A); Nam châm B (100 vòng dây, dòng điện 2 A); Nam châm C (200 vòng dây, dòng điện 1 A); Nam châm D (200 vòng dây, dòng điện 2 A). Nam châm điện nào có lực từ mạnh nhất (hút được nhiều ghim sắt nhất)?',
    o: ['Nam châm A', 'Nam châm B', 'Nam châm C', 'Nam châm D'],
    c: 3,
    e: 'Nam châm D có cả số vòng dây lớn nhất (200 vòng) lẫn cường độ dòng điện lớn nhất (2 A) nên từ trường và lực từ mạnh nhất.',
  },
  {
    q: 'Trong thí nghiệm với 4 nam châm điện A, B, C, D ở câu trên, nếu học sinh muốn làm thí nghiệm để kiểm chứng giả thuyết: "Khi giữ nguyên số vòng dây, nếu tăng cường độ dòng điện thì lực từ của nam châm điện mạnh lên", thì học sinh cần so sánh kết quả hút ghim sắt của cặp nam châm điện nào?',
    o: [
      'Cặp A (100 vòng, 1 A) và B (100 vòng, 2 A) (hoặc cặp C và D).',
      'Cặp A (100 vòng, 1 A) và C (200 vòng, 1 A).',
      'Cặp A (100 vòng, 1 A) và D (200 vòng, 2 A).',
      'Cặp B (100 vòng, 2 A) và C (200 vòng, 1 A).',
    ],
    c: 0,
    e: 'Theo phương pháp kiểm soát biến số trong KHTN: muốn khảo sát sự phụ thuộc vào cường độ dòng điện thì phải giữ nguyên số vòng dây (so sánh A với B cùng 100 vòng, hoặc C với D cùng 200 vòng).',
  },
  {
    q: 'Ngược lại, muốn kiểm chứng giả thuyết: "Khi giữ nguyên cường độ dòng điện, nếu tăng số vòng dây thì lực từ của nam châm điện mạnh lên", học sinh cần so sánh cặp nam châm điện nào trong 4 nam châm A (100 vòng, 1 A), B (100 vòng, 2 A), C (200 vòng, 1 A), D (200 vòng, 2 A)?',
    o: [
      'Cặp A và B',
      'Cặp A (100 vòng, 1 A) và C (200 vòng, 1 A) (hoặc cặp B và D cùng 2 A).',
      'Cặp B và C',
      'Cặp A và D',
    ],
    c: 1,
    e: 'Để khảo sát sự phụ thuộc vào số vòng dây, ta phải giữ nguyên cường độ dòng điện (so sánh A và C cùng 1 A, hoặc B và D cùng 2 A).',
  },
  {
    q: 'Đặt một kim nam châm nhỏ ngay ở phía ngoài đầu bên phải B của một ống dây có dòng điện chạy qua. Khi đóng công tắc điện, ta thấy cực Nam (S) của kim nam châm bị hút quay thẳng về phía đầu B của ống dây, còn cực Bắc (N) của kim nam châm bị đẩy quay ra xa đầu B. Khi đó đầu B của ống dây là cực từ nào của nam châm điện?',
    o: [
      'Đầu B là cực Nam (S).',
      'Đầu B là cực Bắc (N) (vì nó hút cực Nam S và đẩy cực Bắc N của kim nam châm thử).',
      'Đầu B không có cực từ.',
      'Đầu B vừa là cực Bắc vừa là cực Nam.',
    ],
    c: 1,
    e: 'Đầu B của ống dây hút cực Nam (S) và đẩy cực Bắc (N) của kim nam châm thử ⇒ Đầu B chính là cực Bắc (N) của nam châm điện, và đầu A bên kia là cực Nam (S).',
  },
  {
    q: 'Trong tình huống ở câu trên (khi dòng điện chạy theo chiều ban đầu thì đầu B của nam châm điện là cực Bắc N và hút cực Nam S của kim nam châm thử), nếu ta giữ nguyên vị trí kim nam châm thử ở gần đầu B nhưng ĐỔI CHIỀU dòng điện chạy qua ống dây (đổi cực nguồn pin), hiện tượng gì sẽ xảy ra với kim nam châm thử?',
    o: [
      'Kim nam châm thử vẫn đứng yên như cũ.',
      'Kim nam châm thử quay 180°, đưa cực Bắc (N) quay lại hút về phía đầu B (vì lúc này đầu B đã đổi thành cực Nam S).',
      'Kim nam châm thử biến mất.',
      'Kim nam châm thử quay vuông góc với trục ống dây.',
    ],
    c: 1,
    e: 'Khi đổi chiều dòng điện, hai cực từ của nam châm điện đổi chỗ cho nhau: đầu B chuyển từ cực Bắc (N) sang cực Nam (S) nên sẽ đẩy cực Nam và hút cực Bắc (N) của kim nam châm thử, làm kim quay 180°.',
  },
  {
    q: 'Khi đưa một cực của thanh nam châm lại gần một chiếc đinh sắt chưa nhiễm từ, chiếc đinh sắt bị nam châm hút dính vào. Lúc đang dính vào đầu thanh nam châm, đầu ngoài của chiếc đinh sắt đó lại có thể hút thêm được một chiếc ghim sắt thứ hai nữa. Hiện tượng đó được giải thích là do:',
    o: [
      'Chiếc đinh sắt tiết ra chất keo dính.',
      'Khi nằm trong từ trường mạnh của thanh nam châm, chiếc đinh sắt bị nhiễm từ và tạm thời trở thành một nam châm nên đầu kia của đinh sắt hút được ghim sắt.',
      'Ghim sắt thứ hai là nam châm vĩnh cửu.',
      'Do lực hút tĩnh điện của nhựa.',
    ],
    c: 1,
    e: 'Hiện tượng đó gọi là sự nhiễm từ (hưởng ứng từ): khi đặt trong từ trường của nam châm, đinh sắt bị nhiễm từ và hai đầu đinh sắt xuất hiện hai cực từ, nên đầu ngoài của đinh hút tiếp được ghim sắt khác.',
  },
  {
    q: 'Loài chim bồ câu đưa thư, rùa biển và cá hồi có thể di cư hàng nghìn kilômét qua đại dương hoặc bầu trời mà không bị lạc đường ngay cả khi trời nhiều mây không nhìn thấy Mặt Trời hay các vì sao. Khả năng định hướng kì diệu này có sự đóng góp quan trọng của yếu tố vật lí nào?',
    o: [
      'Chúng đọc được biển báo giao thông.',
      'Cơ thể chúng có các tế bào thụ cảm từ tính đặc biệt (chứa các hạt magnetite siêu nhỏ) giúp cảm nhận được hướng và độ nghiêng của các đường sức từ trường Trái Đất như một la bàn sinh học.',
      'Chúng chỉ bay theo chiều gió.',
      'Chúng phát ra tia laser.',
    ],
    c: 1,
    e: 'Nhiều loài động vật di cư (chim bồ câu, rùa biển, cá hồi, ong mật) sở hữu "la bàn sinh học" có khả năng cảm nhận đường sức từ trường Trái Đất để định hướng.',
  },
  {
    q: 'Vì sao khi một thanh nam châm vĩnh cửu bị nung nóng đỏ trên ngọn lửa hoặc bị dùng búa đập mạnh nhiều lần, từ tính của thanh nam châm lại bị yếu đi hoặc mất hẳn?',
    o: [
      'Vì thanh nam châm biến thành gỗ.',
      'Vì nhiệt độ cao hoặc va đập cơ học mạnh làm phá vỡ sự sắp xếp có trật tự theo một hướng của các miền từ vi mô bên trong nam châm.',
      'Vì các hạt proton bay ra khỏi thanh nam châm.',
      'Vì không khí hút hết từ trường.',
    ],
    c: 1,
    e: 'Bên trong nam châm có các miền từ nhỏ sắp xếp cùng hướng tạo nên từ tính. Khi nung nóng quá nhiệt độ Curie hoặc đập mạnh, chuyển động nhiệt hỗn loạn làm các miền từ sắp xếp lộn xộn trở lại nên mất từ tính.',
  },

  // MÀN 66 (Thông hiểu 51-60): Từ phổ, đường sức từ và ứng dụng nam châm
  {
    q: 'Trong thí nghiệm tạo từ phổ của thanh nam châm, tại sao người ta phải đặt một tấm nhựa cứng (hoặc tấm bìa cứng, tấm kính phẳng) lên trên thanh nam châm rồi mới rắc mạt sắt lên tấm nhựa và gõ nhẹ, chứ không rắc trực tiếp mạt sắt vào thanh nam châm?',
    o: [
      'Vì tấm nhựa làm tăng từ trường của nam châm lên 10 lần.',
      'Vì từ trường xuyên qua được tấm nhựa, tấm nhựa giữ cho mạt sắt nằm trên một mặt phẳng ngang, và khi gõ nhẹ sẽ giảm ma sát giúp mạt sắt dễ dàng xoay và sắp xếp thành các đường cong từ phổ rõ nét mà không bị hút vón cục cả đống vào hai đầu nam châm.',
      'Vì tấm nhựa ngăn không cho từ trường đi qua.',
      'Để mạt sắt không làm xước sơn bàn học.',
    ],
    c: 1,
    e: 'Tấm nhựa phẳng tạo một mặt phẳng quan sát; khi gõ nhẹ, các hạt mạt sắt nảy nhẹ lên vượt qua lực ma sát với mặt nhựa để tự sắp xếp dọc theo các đường sức từ.',
  },
  {
    q: 'Hai đường sức từ bất kì trong cùng một từ trường có thể cắt nhau tại một điểm trong không gian được không? Vì sao?',
    o: [
      'Có thể cắt nhau ở bất kì đâu.',
      'Không bao giờ cắt nhau, vì tại mỗi điểm trong từ trường kim nam châm thử chỉ định hướng theo một chiều xác định duy nhất (chỉ có một tiếp tuyến duy nhất).',
      'Luôn cắt nhau vuông góc ở giữa thanh nam châm.',
      'Chỉ cắt nhau ở trong chân không.',
    ],
    c: 1,
    e: 'Tại mỗi điểm trong từ trường, lực từ chỉ hướng kim nam châm thử theo một chiều duy nhất. Nếu hai đường sức từ cắt nhau thì tại giao điểm sẽ có hai hướng từ trường khác nhau, điều này vô lí.',
  },
  {
    q: 'Xung quanh một thanh nam châm thẳng đặt nằm ngang trên bàn, ta đặt 4 kim nam châm nhỏ ở 4 vị trí: Vị trí 1 ở ngay trước cực Bắc (N) dọc theo trục nam châm; Vị trí 2 ở ngay trước cực Nam (S) dọc theo trục nam châm; Vị trí 3 và 4 nằm ở hai bên sườn ngang với chính giữa thanh nam châm. Hướng của cực Bắc (N) của kim nam châm nhỏ ở Vị trí 3 (bên sườn thanh nam châm) sẽ chỉ về phía nào?',
    o: [
      'Chỉ thẳng về phía cực Bắc (N) của thanh nam châm lớn.',
      'Chỉ song song với trục thanh nam châm lớn nhưng hướng về phía cực Nam (S) của thanh nam châm lớn (vì đường sức từ ở bên sườn vòng từ cực N về phía cực S).',
      'Chỉ vuông góc thẳng vào giữa thanh nam châm lớn.',
      'Chỉ thẳng đứng lên trần nhà.',
    ],
    c: 1,
    e: 'Ở hai bên sườn ngang với chính giữa thanh nam châm, đường sức từ chạy song song với thanh theo chiều từ cực Bắc (N) vòng về cực Nam (S) của thanh nam châm lớn. Do đó cực Bắc của kim nam châm thử ở bên sườn sẽ hướng về phía đầu cực Nam (S) của thanh nam châm lớn.',
  },
  {
    q: 'Thiết bị nào sau đây trong gia đình và công nghiệp KHÔNG ứng dụng nam châm (nam châm vĩnh cửu hoặc nam châm điện)?',
    o: [
      'Loa điện động, chuông điện và động cơ điện (quạt điện, máy giặt)',
      'Rơ-le điện từ và tàu đệm từ cao tốc (Maglev)',
      'Ấm đun nước bằng nhôm đun trên bếp củi',
      'Cần cẩu bốc dỡ sắt thép phế liệu tại cảng',
    ],
    c: 2,
    e: 'Loa điện, chuông điện, động cơ điện, rơ-le, tàu đệm từ và cần cẩu từ đều hoạt động dựa trên lực từ của nam châm vĩnh cửu hoặc nam châm điện. Ấm nhôm đun bếp củi chỉ là truyền nhiệt thông thường.',
  },
  {
    q: 'Một bạn học sinh muốn dùng một chiếc đinh sắt lớn, một đoạn dây đồng trần (không có lớp sơn hay vỏ nhựa cách điện) và một viên pin để chế tạo nam châm điện. Khi quấn dây đồng trần trực tiếp nhiều vòng sát nhau quanh chiếc đinh sắt rồi nối vào hai cực của pin, nam châm điện này hầu như KHÔNG hút được ghim sắt và viên pin rất nhanh bị nóng lên. Nguyên nhân của thất bại này là gì?',
    o: [
      'Vì dây đồng không dẫn được dòng điện.',
      'Vì dây đồng không có vỏ cách điện nên khi quấn lên đinh sắt (cũng dẫn điện), dòng điện truyền thẳng tắt qua thân đinh sắt và các vòng dây chạm nhau (đoản mạch) chứ không chạy vòng quanh các vòng dây để sinh ra từ trường của ống dây.',
      'Vì đinh sắt là vật liệu không nhiễm từ.',
      'Vì viên pin không có dòng điện.',
    ],
    c: 1,
    e: 'Để tạo nam châm điện, dây dẫn quấn quanh lõi sắt bắt buộc phải có lớp vỏ cách điện (hoặc lớp sơn ê-may cách điện) để dòng điện buộc phải chạy tuần tự qua từng vòng dây quanh lõi sắt.',
  },
  {
    q: 'Khi đứng ở chính giữa Bắc Cực địa lí của Trái Đất, một chiếc kim nam châm có thể quay tự do theo mọi hướng trong không gian 3 chiều (không bị giới hạn chỉ quay trong mặt phẳng ngang) sẽ chỉ theo hướng nào?',
    o: [
      'Nằm ngang song song với mặt băng.',
      'Đầu cực Bắc (N) của kim nam châm sẽ chúc thẳng đứng xuống dưới mặt đất (vì cực từ Nam S của nam châm Trái Đất nằm ở sâu dưới lòng đất gần Bắc Cực địa lí).',
      'Đầu cực Bắc (N) của kim chỉ thẳng đứng lên bầu trời.',
      'Kim nam châm mất hoàn toàn từ tính.',
    ],
    c: 1,
    e: 'Tại vùng gần Bắc Cực địa lí (nơi có cực từ Nam của Trái Đất ở dưới lòng đất), các đường sức từ trường Trái Đất cắm gần như thẳng đứng từ trên không trung xuống mặt đất, nên cực Bắc của kim nam châm 3 chiều sẽ chúc thẳng xuống đất.',
  },
  {
    q: 'Trong dây chuyền chế biến nông sản (như xay xát gạo, sản xuất bột mì hoặc thức ăn chăn nuôi), để loại bỏ hoàn toàn các mảnh vụn sắt, đinh sắt hoặc mạt thép lẫn vào trong nguyên liệu nhằm bảo vệ máy nghiền và người tiêu dùng, người ta lắp đặt bộ phận gì trên băng chuyền?',
    o: [
      'Một chiếc gương phẳng lớn.',
      'Một hệ thống nam châm vĩnh cửu mạnh hoặc trống từ nam châm điện đặt ngay phía trên băng chuyền để hút sạch mọi tạp chất sắt thép.',
      'Một chiếc loa phát sóng âm.',
      'Một chiếc la bàn.',
    ],
    c: 1,
    e: 'Khi nông sản chạy qua băng chuyền dưới nam châm mạnh, các hạt ngũ cốc (không có từ tính) đi tiếp bình thường, còn mọi đinh sắt, mạt sắt bị nam châm hút tách riêng ra.',
  },
  {
    q: 'Hiện tượng Cực quang (Aurora) rực rỡ màu xanh lục và tím trên bầu trời đêm ở các vùng gần cực Bắc và cực Nam của Trái Đất có mối liên hệ như thế nào với từ trường Trái Đất?',
    o: [
      'Do băng tuyết ở hai cực phản xạ ánh sáng đèn thành phố.',
      'Các đường sức từ của Trái Đất dẫn hướng một phần các hạt mang điện từ gió Mặt Trời đi vào tầng khí quyển cao ở hai vùng cực, va chạm với các nguyên tử khí Oxygen và Nitrogen làm chúng phát sáng.',
      'Do núi lửa phun trào ở hai cực.',
      'Do hiện tượng nguyệt thực ở hai cực.',
    ],
    c: 1,
    e: 'Ở hai vùng địa cực là nơi các đường sức từ trường Trái Đất đi vào và đi ra khỏi bề mặt hành tinh; các hạt mang điện từ Mặt Trời xoắn dọc theo đường sức từ đi vào tầng khí quyển hai cực gây phát sáng tạo nên cực quang.',
  },
  {
    q: 'Một chiếc kim khâu bằng thép lúc đầu chưa có từ tính (không hút được vụn sắt). Nếu ta cầm một cực của thanh nam châm vĩnh cửu cọ xát (vuốt nhẹ) dọc theo chiều dài chiếc kim khâu nhiều lần theo MỘT CHIỀU duy nhất từ đuôi kim đến mũi kim, thì sau đó chiếc kim khâu sẽ như thế nào?',
    o: [
      'Chiếc kim khâu bị gãy làm đôi.',
      'Chiếc kim khâu bằng thép bị nhiễm từ và trở thành một kim nam châm giữ được từ tính lâu dài (có thể dùng đặt lên miếng xốp thả nổi trên mặt nước để làm la bàn tự chế).',
      'Chiếc kim khâu không có gì thay đổi.',
      'Thanh nam châm vĩnh cửu bị mất hết từ tính.',
    ],
    c: 1,
    e: 'Thép khi được cọ xát một chiều bằng cực nam châm sẽ bị từ hóa và giữ được từ tính lâu dài. Đây chính là cách đơn giản để học sinh tự chế tạo kim la bàn nổi trên mặt nước.',
  },
  {
    q: 'Trong thí nghiệm tự chế la bàn bằng cách từ hóa chiếc kim khâu thép rồi đặt lên một miếng xốp nhỏ thả nổi trên bát nước ở câu trên: tại sao lại phải đặt chiếc kim lên miếng xốp thả nổi trên mặt nước?',
    o: [
      'Để nước làm nguội chiếc kim.',
      'Để giảm tối đa lực ma sát, giúp chiếc kim nam châm có thể xoay hoàn toàn tự do trên mặt nước và dễ dàng định hướng theo phương Bắc – Nam của từ trường Trái Đất.',
      'Vì nước là một nam châm mạnh.',
      'Để chiếc kim chìm xuống đáy bát.',
    ],
    c: 1,
    e: 'Từ trường Trái Đất khá yếu, nên đặt kim trên miếng xốp nổi trên mặt nước giúp lực cản ma sát gần như bằng 0, kim dễ dàng xoay theo phương Bắc – Nam.',
  },

  // MÀN 67 (Vận dụng 61-70): Bài toán suy luận cực từ, chuỗi nam châm và thiết kế mạch nam châm điện
  {
    q: 'Cho 4 thanh nam châm có các đầu được đánh số: Thanh 1 (đầu A₁, B₁); Thanh 2 (đầu A₂, B₂); Thanh 3 (đầu A₃, B₃); Thanh 4 (đầu A₄, B₄). Thực hiện thí nghiệm đưa các đầu lại gần nhau ta thấy: Đầu A₁ hút đầu A₂; Đầu B₂ đẩy đầu A₃; Đầu B₃ hút đầu A₄. Biết đầu A₁ là cực Bắc (N). Hỏi đầu B₄ của Thanh 4 là cực từ gì?',
    o: ['Cực Bắc (N)', 'Cực Nam (S)', 'Không có cực từ', 'Chưa đủ dữ kiện để xác định'],
    c: 0,
    e: 'Suy luận từng bước: A₁ là cực N. Vì A₁ hút A₂ nên A₂ là cực S ⇒ đầu kia B₂ là cực N. Vì B₂ (N) đẩy A₃ nên A₃ là cực N ⇒ đầu kia B₃ là cực S. Vì B₃ (S) hút A₄ nên A₄ là cực N ⇒ đầu kia B₄ là cực Nam (S). Kiểm tra lại: A₁(N) → A₂(S), B₂(N) → đẩy A₃(N), B₃(S) → hút A₄(N) ⇒ B₄ là cực Nam (S).',
  },
  {
    q: 'Hai thanh nam châm giống hệt nhau: Thanh 1 có cực Bắc (N₁) ở bên trái, cực Nam (S₁) ở bên phải; Thanh 2 có cực Bắc (N₂) ở bên trái, cực Nam (S₂) ở bên phải. Nếu ta ghép sát đầu S₁ của Thanh 1 dính chặt vào đầu N₂ của Thanh 2 thành một thanh dài thẳng hàng [N₁ — S₁][N₂ — S₂], thì tại chỗ tiếp giáp ở chính giữa [S₁][N₂], khả năng hút mạt sắt sẽ thay đổi như thế nào so với lúc hai thanh để rời nhau?',
    o: [
      'Chỗ tiếp giáp ở giữa hút mạt sắt mạnh gấp đôi.',
      'Chỗ tiếp giáp [S₁][N₂] ở chính giữa hầu như không còn hút mạt sắt nữa (trở thành vùng trung hòa ở giữa của một thanh nam châm dài có hai cực từ nằm ở hai đầu ngoài cùng N₁ và S₂).',
      'Cả hai thanh mất hết từ tính ở mọi nơi.',
      'Hai đầu ngoài cùng N₁ và S₂ mất từ tính.',
    ],
    c: 1,
    e: 'Khi ghép nối tiếp hai cực trái dấu [S₁] và [N₂] sát vào nhau, các đường sức từ đi trực tiếp từ N₂ sang S₁ ở bên trong khối kim loại, làm hai thanh hợp thành một thanh nam châm dài duy nhất có hai cực ở hai đầu ngoài cùng (N₁ và S₂), còn chỗ nối ở giữa trở thành vùng trung hòa!',
  },
  {
    q: 'Có ba thanh kim loại bề ngoài giống hệt nhau gồm: một thanh nam châm vĩnh cửu, một thanh sắt non (chưa nhiễm từ) và một thanh đồng. Chỉ bằng cách dùng chính ba thanh này thử tương tác với nhau (không dùng thêm bất kì vật nào khác), khẳng định nào sau đây là ĐÚNG?',
    o: [
      'Không thể phân biệt được thanh nào là đồng.',
      'Ta hoàn toàn xác định được cả 3 thanh: Bước 1 tìm thanh Đồng (là thanh duy nhất không hề có lực hút với bất kì thanh nào trong hai thanh còn lại); Bước 2 dùng phương pháp chạm đầu thanh này vào chính giữa thanh kia đối với hai thanh còn lại để phân biệt thanh Nam châm và thanh Sắt.',
      'Chỉ tìm được thanh Đồng, không thể phân biệt thanh Nam châm và thanh Sắt.',
      'Cả 3 thanh đều hút nhau.',
    ],
    c: 1,
    e: 'Thanh Đồng không tương tác từ với cả Nam châm lẫn Sắt nên cặp (Nam châm – Sắt) là cặp duy nhất hút nhau, còn thanh thứ 3 đứng ngoài không hút thanh nào chính là thanh Đồng. Sau đó giữa Nam châm và Sắt, thanh nào dùng đầu của nó hút được phần chính giữa của thanh kia thì đó là Nam châm.',
  },
  {
    q: 'Trong sơ đồ cấu tạo của một chiếc chuông điện đơn giản gồm: nguồn điện, công tắc bấm, một nam châm điện đặt đối diện với một lá thép đàn hồi có gắn búa gõ chuông và một vít tiếp điện chạm vào lá thép. Khi nhấn giữ công tắc, chuông điện kêu "reng... reng..." liên tục là nhờ cơ chế nào?',
    o: [
      'Do nguồn pin tự bật tắt 100 lần mỗi giây.',
      'Khi có dòng điện, nam châm điện hút lá thép làm búa gõ vào chuông; đồng thời lá thép rời khỏi vít tiếp điện làm mạch điện bị ngắt → nam châm điện mất từ tính → lá thép đàn hồi bật trở lại chạm vào vít tiếp điện đóng mạch lại, quá trình tự động lặp đi lặp lại liên tục.',
      'Do chuông làm bằng nam châm vĩnh cửu.',
      'Do dây dẫn tự dao động.',
    ],
    c: 1,
    e: 'Chuông điện ứng dụng tính chất đóng/ngắt từ tính cực nhanh của nam châm điện lõi sắt non kết hợp với tiếp điểm tự ngắt trên lá thép đàn hồi.',
  },
  {
    q: 'Tàu đệm từ cao tốc (Maglev - Magnetic Levitation) có thể đạt tốc độ trên 500 km/h mà bánh tàu không hề chạm vào đường ray. Hệ thống nam châm điện siêu dẫn cực mạnh trên tàu và dưới đường ray đã đóng vai trò gì?',
    o: [
      'Chỉ dùng để chiếu sáng đường ray.',
      'Sử dụng lực đẩy (hoặc lực hút điều khiển tự động) giữa các cực từ để nâng bổng cả đoàn tàu lơ lửng cách mặt ray vài xentimét nhằm triệt tiêu lực ma sát lăn/trượt với đường ray, đồng thời đổi cực từ liên tục dọc đường ray để kéo và đẩy tàu tiến về phía trước.',
      'Làm cho đoàn tàu biến thành chất khí.',
      'Dùng từ trường Trái Đất để nâng tàu.',
    ],
    c: 1,
    e: 'Tàu Maglev dùng lực tương tác từ của các nam châm điện cực mạnh vừa để nâng tàu nổi trên đệm từ (không có ma sát với đường ray), vừa tạo lực từ biến thiên dọc đường ray để đẩy tàu chạy với tốc độ rất cao.',
  },
  {
    q: 'Một học sinh đi dã ngoại dùng la bàn để tìm đường về trạm trại. Trên bản đồ địa hình, trạm trại nằm ở hướng Tây Bắc (NW - góc 315°) so với vị trí hiện tại của học sinh. Khi học sinh đặt la bàn nằm ngang và xoay hộp la bàn sao cho vạch Bắc (N - 0°) trùng khít với đầu cực Bắc của kim nam châm, học sinh cần đi theo hướng vạch kí hiệu nào trên mặt la bàn?',
    o: [
      'Đi theo hướng vạch NE (45° - nằm giữa N và E)',
      'Đi theo hướng vạch NW (315° - nằm chính giữa hướng Bắc N và hướng Tây W)',
      'Đi theo hướng vạch SW (225° - nằm giữa S và W)',
      'Đi theo hướng vạch SE (135° - nằm giữa S và E)',
    ],
    c: 1,
    e: 'Hướng Tây Bắc trong tiếng Anh là North-West, kí hiệu trên mặt la bàn là NW (ứng với góc phương vị 315°, nằm chính giữa chữ N và chữ W).',
  },
  {
    q: 'Hai kim nam châm nhỏ được đặt tự do trên một đường sức từ của một thanh nam châm lớn: Kim 1 đặt ở điểm M cách cực Bắc của thanh nam châm 3 cm; Kim 2 đặt ở điểm P cách cực Bắc của thanh nam châm 12 cm. Nếu dùng tay拨 nhẹ cho cả hai kim lệch khỏi vị trí cân bằng rồi buông tay cùng lúc, kim nào sẽ dao động nhanh hơn và nhanh chóng quay trở về vị trí cân bằng hơn?',
    o: [
      'Kim 2 (ở điểm P cách 12 cm) vì ở xa hơn.',
      'Kim 1 (ở điểm M cách 3 cm) vì tại M gần cực nam châm hơn, các đường sức từ dày hơn nên từ trường mạnh hơn và tác dụng lực từ quay kim mạnh hơn.',
      'Cả hai kim quay về vị trí cân bằng giống hệt nhau.',
      'Không kim nào quay về vị trí cũ.',
    ],
    c: 1,
    e: 'Điểm M ở gần cực từ hơn (3 cm so với 12 cm) nên từ trường tại M mạnh hơn nhiều so với tại P. Do đó lực từ tác dụng lên kim nam châm tại M lớn hơn, kéo kim về vị trí cân bằng nhanh hơn.',
  },
  {
    q: 'Trong thí nghiệm khảo sát nam châm điện, một nhóm học sinh dùng một ống dây có 150 vòng dây quấn quanh một ống nhựa rỗng nối với nguồn điện 3 V. Trường hợp 1: Để ống nhựa rỗng thì đầu ống dây chỉ hút được 2 chiếc ghim sắt nhỏ. Trường hợp 2: Giữ nguyên nguồn điện 3 V và 150 vòng dây nhưng luồn một lõi sắt non vừa khít vào trong lòng ống nhựa thì đầu ống dây hút được tới 18 chiếc ghim sắt. Thí nghiệm này chứng minh vai trò gì của lõi sắt non?',
    o: [
      'Lõi sắt non làm tăng cường độ dòng điện trong dây đồng.',
      'Khi đặt trong từ trường của ống dây có dòng điện, lõi sắt non bị nhiễm từ mạnh và trở thành một nam châm, làm tăng độ mạnh từ trường (lực từ) của nam châm điện lên gấp nhiều lần.',
      'Ống dây không có lõi sắt thì hoàn toàn không có từ trường.',
      'Lõi sắt non tự phát ra điện.',
    ],
    c: 1,
    e: 'Bản thân ống dây có dòng điện đã có từ trường (hút được 2 ghim), nhưng khi có lõi sắt non bên trong, lõi sắt non bị từ hóa mạnh cộng hưởng với từ trường ống dây làm lực từ của nam châm điện tăng vọt.',
  },
  {
    q: 'Rơ-le điện từ là một thiết bị tự động dùng dòng điện nhỏ (an toàn cho người bấm công tắc) để đóng/ngắt một mạch điện động lực có dòng điện rất lớn của các máy móc công nghiệp. Bộ phận cốt lõi thực hiện việc hút thanh tiếp điểm để đóng mạch điện lớn trong rơ-le điện từ là gì?',
    o: [
      'Một thanh nam châm vĩnh cửu.',
      'Một nam châm điện (khi có dòng điện nhỏ đi qua cuộn dây, nam châm điện sinh ra lực từ hút thanh sắt gắn tiếp điểm để đóng mạch điện lớn; khi ngắt dòng điện nhỏ, lò xo kéo thanh sắt nhả ra ngắt mạch lớn).',
      'Một chiếc la bàn.',
      'Một tấm gương phẳng.',
    ],
    c: 1,
    e: 'Rơ-le điện từ dùng một nam châm điện ở mạch điều khiển để đóng hoặc ngắt tiếp điểm của mạch công suất lớn một cách an toàn và tự động.',
  },
  {
    q: 'Khi treo hai chiếc đinh sắt nhỏ gần nhau ở ngay dưới một cực Bắc (N) của một thanh nam châm thẳng đặt thẳng đứng, hai đầu trên của hai chiếc đinh cùng dính vào cực Bắc của nam châm, còn hai đầu dưới của hai chiếc đinh sắt không nằm sát nhau mà lại tự tách choãi ra xa nhau. Giải thích nào sau đây là ĐÚNG?',
    o: [
      'Do gió trong phòng thổi hai đầu đinh tách ra.',
      'Khi hai chiếc đinh sắt cùng tiếp xúc với cực Bắc (N) của nam châm, chúng bị nhiễm từ giống hệt nhau: hai đầu trên đều trở thành cực Nam (S), còn hai đầu dưới tự do của hai chiếc đinh đều trở thành cực Bắc (N) cùng tên nên đẩy nhau choãi ra.',
      'Vì một chiếc đinh biến thành đồng.',
      'Vì hai đầu dưới của hai đinh có cực từ khác tên.',
    ],
    c: 1,
    e: 'Do cả hai chiếc đinh sắt cùng bị nhiễm từ từ cực Bắc (N) của nam châm theo cùng một chiều, nên hai đầu dưới cùng của hai chiếc đinh đều mang cực Bắc (N) (hai cực cùng tên) và đẩy nhau tách ra.',
  },

  // MÀN 68 (Vận dụng 71-80): Bài toán thực tiễn & Phân tích từ trường tổng hợp
  {
    q: 'Một chiếc tàu thám hiểm đang đi ở Bắc Bán Cầu nhìn vào la bàn từ thấy mũi tàu đang hướng thẳng theo chiều cực Bắc của kim la bàn. Tuy nhiên, tại vùng biển đó các nhà địa chất đo được "độ từ thiên" là 10° về phía Tây (nghĩa là cực từ Nam của Trái Đất nằm lệch 10° về phía Tây so với Bắc Cực địa lí thật). Để mũi tàu đi đúng hướng chính Bắc địa lí thật, thuyền trưởng phải điều chỉnh mũi tàu như thế nào so với hướng chỉ của kim la bàn?',
    o: [
      'Xoay mũi tàu lệch thêm 10° về phía Tây so với kim la bàn.',
      'Xoay mũi tàu lệch 10° về phía Đông (bên phải) so với hướng chỉ của cực Bắc kim la bàn.',
      'Quay ngược mũi tàu 180° về hướng Nam.',
      'Giữ nguyên hướng theo kim la bàn.',
    ],
    c: 1,
    e: 'Vì kim la bàn đang chỉ hướng Bắc từ (lệch 10° về phía Tây so với Bắc địa lí thật), nên muốn đi đúng hướng Bắc địa lí thật, thuyền trưởng phải xoay mũi tàu sang phía Đông một góc 10° so với kim la bàn.',
  },
  {
    q: 'Trong một loa điện động (loa thùng nghe nhạc), màng loa được gắn với một ống dây đồng nhẹ đặt lồng vào trong khe từ của một nam châm vĩnh cửu hình trụ đứng yên. Khi dòng điện âm tần (dòng điện có cường độ và chiều biến đổi liên tục theo tần số âm nhạc) chạy qua ống dây, tại sao màng loa lại dao động phát ra âm thanh?',
    o: [
      'Vì dòng điện làm nam châm vĩnh cửu nóng chảy.',
      'Vì khi dòng điện biến đổi chạy qua ống dây, ống dây trở thành một nam châm điện có cực từ và độ mạnh biến đổi liên tục, bị nam châm vĩnh cửu lúc hút vào lúc đẩy ra theo đúng tần số dòng điện, kéo theo màng loa dao động phát ra âm thanh.',
      'Vì dây đồng tự phát ra tiếng hát.',
      'Vì không khí trong loa biến thành chân không.',
    ],
    c: 1,
    e: 'Loa điện động là ứng dụng kết hợp tuyệt vời của chương Âm học và chương Từ học: dòng điện âm tần biến ống dây thành nam châm điện tương tác hút/đẩy với nam châm vĩnh cửu, làm màng loa dao động với đúng tần số và biên độ của tín hiệu âm thanh.',
  },
  {
    q: 'Một học sinh vẽ 4 sơ đồ đường sức từ của một thanh nam châm thẳng có cực Bắc (N) bên trái và cực Nam (S) bên phải: Sơ đồ 1 có mũi tên đi từ N sang S ở bên ngoài nam châm và các đường vẽ dày ở hai đầu, thưa ở xa; Sơ đồ 2 có mũi tên đi từ S sang N ở bên ngoài nam châm; Sơ đồ 3 có các đường sức từ cắt chéo nhau ở hai đầu; Sơ đồ 4 có các đường sức từ vẽ thưa ở hai đầu và dày đặc ở rất xa nam châm. Sơ đồ nào được vẽ ĐÚNG?',
    o: ['Sơ đồ 1', 'Sơ đồ 2', 'Sơ đồ 3', 'Sơ đồ 4'],
    c: 0,
    e: 'Sơ đồ 1 tuân thủ đầy đủ cả 3 quy tắc của đường sức từ: (1) Ở bên ngoài nam châm đi ra từ cực Bắc N và đi vào cực Nam S; (2) Các đường sức từ không cắt nhau; (3) Dày ở gần hai cực (từ trường mạnh) và thưa dần ở xa (từ trường yếu).',
  },
  {
    q: 'Hai vòng nam châm hình nhẫn (nam châm hình vành khăn có lỗ tròn ở tâm, hai cực Bắc N và Nam S nằm ở hai mặt phẳng trên và dưới của mỗi chiếc nhẫn) được luồn vào một chiếc cọc gỗ thẳng đứng. Khi thả chiếc nhẫn nam châm thứ hai từ trên xuống, ta thấy chiếc nhẫn thứ hai không rơi chạm vào chiếc nhẫn thứ nhất ở dưới mà nằm LƠ LỬNG cách chiếc nhẫn thứ nhất một khoảng 3 cm. Nếu biết mặt trên của chiếc nhẫn thứ nhất (ở dưới) là cực Bắc (N), thì mặt dưới và mặt trên của chiếc nhẫn thứ hai (đang lơ lửng ở trên) lần lượt là cực gì?',
    o: [
      'Mặt dưới là cực Nam (S), mặt trên là cực Bắc (N).',
      'Mặt dưới là cực Bắc (N), mặt trên là cực Nam (S) (vì hai mặt đối diện cùng là cực Bắc N đẩy nhau tạo lực từ cân bằng với trọng lực của chiếc nhẫn trên).',
      'Cả hai mặt đều là cực Bắc (N).',
      'Chiếc nhẫn trên không có cực từ.',
    ],
    c: 1,
    e: 'Để chiếc nhẫn trên lơ lửng không chạm vào chiếc nhẫn dưới, lực từ giữa hai mặt đối diện phải là lực đẩy (cân bằng với trọng lượng chiếc nhẫn trên). Vì mặt trên của nhẫn dưới là cực Bắc (N) nên mặt dưới của nhẫn trên cũng phải là cực Bắc (N) và mặt trên của nó là cực Nam (S).',
  },
  {
    q: 'Trong thí nghiệm hai chiếc nhẫn nam châm lơ lửng trên cọc gỗ ở câu trên, nếu ta ấn nhẹ chiếc nhẫn ở trên xuống một chút rồi buông tay hoặc đặt thêm một đồng xu nhựa nhỏ lên trên chiếc nhẫn thứ hai, thì khoảng cách 3 cm giữa hai chiếc nhẫn sẽ thay đổi như thế nào?',
    o: [
      'Khoảng cách tăng lên thành 6 cm.',
      'Khoảng cách giảm xuống nhỏ hơn 3 cm (vì càng lại gần nhau, từ trường càng mạnh nên lực đẩy từ tăng lên để cân bằng với tổng trọng lượng mới lớn hơn).',
      'Hai chiếc nhẫn hút dính chặt vào nhau.',
      'Khoảng cách vẫn giữ nguyên đúng 3 cm.',
    ],
    c: 1,
    e: 'Khi đặt thêm vật nặng lên nhẫn trên, chiếc nhẫn hạ thấp xuống gần nhẫn dưới hơn; ở khoảng cách gần hơn, từ trường mạnh hơn nên lực đẩy từ tăng lên cho đến khi cân bằng với trọng lượng mới.',
  },
  {
    q: 'Một học sinh làm thí nghiệm quấn một đoạn dây đồng có vỏ cách điện gồm 120 vòng quanh một chiếc đinh sắt để làm nam châm điện: học sinh quấn 60 vòng đầu tiên theo chiều kim đồng hồ, rồi tại chỗ đó lại quấn ngược 60 vòng tiếp theo ngược chiều kim đồng hồ chồng lên và nối hai đầu dây vào viên pin. Khi đóng điện, chiếc nam châm điện này có hút được ghim sắt không? Vì sao?',
    o: [
      'Hút rất mạnh như nam châm điện 120 vòng thông thường.',
      'Hầu như KHÔNG hút được ghim sắt nào, vì 60 vòng quấn thuận chiều và 60 vòng quấn ngược chiều có dòng điện chạy ngược chiều nhau nên sinh ra hai từ trường có chiều ngược nhau, tự triệt tiêu lẫn nhau!',
      'Làm viên pin nổ tung.',
      'Chỉ hút được đồng và nhôm.',
    ],
    c: 1,
    e: 'Chiều từ trường của ống dây phụ thuộc vào chiều dòng điện chạy quanh lõi sắt. Khi quấn 60 vòng thuận và 60 vòng ngược chiều nhau với cùng dòng điện, hai nửa cuộn dây tạo ra hai từ trường có độ lớn bằng nhau nhưng ngược chiều nhau nên triệt tiêu nhau hoàn toàn!',
  },
  {
    q: 'Một thợ cơ khí vô tình làm rơi một chiếc ốc vít nhỏ bằng thép xuống một khe hẹp sâu trong máy móc mà ngón tay hay kìm không luồn vào gắp ra được. Trong hộp đồ nghề chỉ có một chiếc tua-vít dài bằng thép (chưa có từ tính) và một viên nam châm vĩnh cửu hình tròn khá to không lọt vừa khe hẹp. Cách thông minh nhất để lấy chiếc ốc vít ra là gì?',
    o: [
      'Tháo rời toàn bộ cỗ máy ra.',
      'Đặt viên nam châm vĩnh cửu dính vào phần thân kim loại phía trên của chiếc tua-vít (hoặc quẹt nam châm để từ hóa đầu tua-vít), làm mũi tua-vít trở thành một cực nam châm rồi đưa mũi tua-vít xuống khe hẹp hút chiếc ốc vít lên.',
      'Đổ nước đầy vào máy cho ốc vít nổi lên.',
      'Dùng gương phẳng chiếu ánh sáng vào ốc vít để hút nó lên.',
    ],
    c: 1,
    e: 'Ứng dụng hiện tượng nhiễm từ của thép: khi gắn viên nam châm vào thân tua-vít thép (hoặc cọ xát từ hóa mũi tua-vít), từ trường truyền dọc theo thân thép làm mũi tua-vít có từ tính mạnh, dễ dàng hút chiếc ốc vít từ khe sâu lên.',
  },
  {
    q: 'Khi khảo sát từ trường của một nam châm hình chữ U có cực Bắc (N) ở nhánh bên trái và cực Nam (S) ở nhánh bên phải: nếu đặt một kim nam châm thử ở chính giữa khoảng không gian giữa hai nhánh chữ U đó, thì kim nam châm thử sẽ nằm cân bằng ở tư thế nào?',
    o: [
      'Nằm ngang, cực Bắc (N) của kim chỉ sang nhánh bên trái và cực Nam (S) chỉ sang nhánh bên phải.',
      'Nằm ngang, cực Nam (S) của kim hướng về phía cực Bắc (N) ở nhánh trái và cực Bắc (N) của kim hướng về phía cực Nam (S) ở nhánh phải (tức chỉ theo chiều đường sức từ từ nhánh trái sang nhánh phải).',
      'Nằm thẳng đứng vuông góc với đường nối hai nhánh.',
      'Quay tròn không dừng lại.',
    ],
    c: 1,
    e: 'Giữa hai nhánh của nam châm chữ U, đường sức từ hướng từ cực Bắc (nhánh trái) sang cực Nam (nhánh phải). Kim nam châm thử nằm dọc theo đường sức từ: cực Nam (S) của kim bị cực Bắc (nhánh trái) hút, cực Bắc (N) của kim hướng về cực Nam (nhánh phải).',
  },
  {
    q: 'Tại sao các thẻ từ ngân hàng (loại có dải băng từ màu đen ở mặt sau) hoặc ổ cứng từ tính thế hệ cũ luôn có khuyến cáo "Không được để sát các nam châm mạnh như nam châm loa hoặc khóa túi xách có nam châm"?',
    o: [
      'Vì nam châm làm thẻ nhựa bị chảy nước.',
      'Vì dữ liệu trên dải băng từ được lưu trữ bằng sự sắp xếp hướng từ tính của các hạt vật liệu từ siêu nhỏ; từ trường mạnh của nam châm bên ngoài sẽ làm xáo trộn hướng từ của các hạt này, gây hỏng và mất dữ liệu trên thẻ.',
      'Vì thẻ nhựa sẽ hút chặt vào nam châm không gỡ ra được.',
      'Vì nam châm làm đổi màu chữ in trên thẻ.',
    ],
    c: 1,
    e: 'Dải từ trên thẻ lưu mã số bằng cách từ hóa các vùng vật liệu từ theo quy luật nhị phân. Khi gặp từ trường mạnh của nam châm ngoài, các vùng này bị từ hóa đè lên làm xóa mất thông tin.',
  },
  {
    q: 'Nếu trên một hành tinh giả định X trong vũ trụ cũng có từ trường lưỡng cực giống Trái Đất, nhưng cực từ Bắc (N) của hành tinh X nằm ở gần Bắc Cực địa lí và cực từ Nam (S) của hành tinh X nằm ở gần Nam Cực địa lí (ngược với Trái Đất hiện tại). Khi một nhà du hành mang chiếc la bàn từ Trái Đất lên hành tinh X sử dụng, đầu kim cực Bắc (N - sơn đỏ) của la bàn sẽ chỉ về hướng địa lí nào của hành tinh X?',
    o: [
      'Vẫn chỉ về hướng Bắc địa lí của hành tinh X.',
      'Chỉ về hướng Nam địa lí của hành tinh X (vì đầu cực Bắc N của kim la bàn sẽ bị cực từ Bắc ở Bắc Cực đẩy và bị cực từ Nam S ở Nam Cực địa lí của hành tinh X hút).',
      'Chỉ về hướng Đông của hành tinh X.',
      'Chỉ về hướng Tây của hành tinh X.',
    ],
    c: 1,
    e: 'Vì hai cực từ khác tên hút nhau nên cực Bắc (N) của kim la bàn luôn hướng về phía cực từ Nam (S) của hành tinh. Khi cực từ Nam nằm ở Nam Cực địa lí của hành tinh X, đầu kim đỏ (N) của la bàn sẽ chỉ về hướng Nam địa lí!',
  },

  // MÀN 69 (Vận dụng 81-90): Vận dụng kết hợp giải quyết vấn đề thực tế
  {
    q: 'Một nhóm học sinh muốn thiết kế một hệ thống phân loại rác tự động cho mô hình nhà máy tái chế, cần tách riêng: (1) Vỏ lon nước ngọt bằng nhôm và vỏ chai nhựa, (2) Vỏ hộp sữa ông thọ bằng sắt tráng thiếc và nắp chai bia bằng thép. Các bạn lắp một nam châm điện lớn ở trục quay cuối băng tải. Khi băng tải đưa hỗn hợp rác đến cuối trục quay rồi rơi xuống hai thùng A (ngay dưới trục quay) và B (ở phía sau dưới gầm băng tải nơi nam châm điện giữ vật đi vòng thêm một đoạn rồi mới ngắt điện thả xuống), thì:',
    o: [
      'Thùng A thu được sắt thép, thùng B thu được nhôm và nhựa.',
      'Thùng A thu được vỏ lon nhôm và chai nhựa (vì không bị nam châm hút nên rơi xuống ngay ở đầu băng tải), còn thùng B thu được vỏ hộp sắt và nắp thép (do bị nam châm giữ đi vòng qua trục quay về phía sau mới rơi xuống).',
      'Cả 4 loại rác đều rơi vào thùng B.',
      'Nam châm điện hút cả lon nhôm và chai nhựa.',
    ],
    c: 1,
    e: 'Nhôm và nhựa không phải vật liệu từ nên rơi thẳng xuống thùng A ngay ở mép băng tải; còn sắt và thép bị nam châm ở con lăn cuối băng tải hút giữ chặt đi vòng xuống mặt dưới băng tải rồi mới tách ra rơi vào thùng B.',
  },
  {
    q: 'Ba thanh nam châm thẳng giống nhau được đặt nằm ngang trên mặt bàn tạo thành ba cạnh của một tam giác đều ABC. Nếu tại cả ba đỉnh A, B, C, cứ hai đầu nam châm chạm vào nhau ở cùng một đỉnh đều là hai cực từ KHÁC TÊN (để chúng hút chặt vào nhau giữ cho tam giác bền vững), thì tổng số đầu cực Bắc (N) và cực Nam (S) ở 3 đỉnh là:',
    o: [
      'Tại mỗi đỉnh đều có 1 cực Bắc (N) và 1 cực Nam (S) của hai thanh kế tiếp chạm vào nhau (theo thứ tự khép kín N₁–S₁ chạm N₂–S₂ chạm N₃–S₃ chạm N₁).',
      'Không thể xếp được vì nam châm luôn đẩy nhau khi xếp thành tam giác.',
      'Tại một đỉnh bắt buộc phải có hai cực cùng tên.',
      'Cả 6 đầu đều là cực Bắc (N).',
    ],
    c: 0,
    e: 'Mỗi thanh nam châm có 1 cực N và 1 cực S ở hai đầu. Khi xếp 3 thanh theo chiều vòng tròn khép kín (đầu S của thanh 1 chạm đầu N của thanh 2; đầu S của thanh 2 chạm đầu N của thanh 3; đầu S của thanh 3 chạm đầu N của thanh 1), tại cả 3 đỉnh đều là cặp cực khác tên (S – N) hút chặt nhau!',
  },
  {
    q: 'Khác với trường hợp ghép 3 thanh nam châm thành tam giác ở câu trên, nếu có 3 viên nam châm nhỏ mà ta muốn đặt chúng ở 3 đỉnh A, B, C sao cho từng cặp đôi một (A với B, B với C, C với A) ĐỀU HÚT NHAU thông qua một cực duy nhất của mỗi viên hướng vào tâm tam giác, thì điều đó có thực hiện được không?',
    o: [
      'Thực hiện được dễ dàng.',
      'Không thể thực hiện được nếu chỉ dùng 1 cực của mỗi viên hướng vào nhau, vì chỉ có 2 loại cực từ (N và S): trong 3 cực hướng vào tâm, theo nguyên lí Dirichlet bắt buộc phải có ít nhất 2 cực cùng tên (N–N hoặc S–S) đẩy nhau!',
      'Thực hiện được nếu làm trong chân không.',
      'Thực hiện được nếu dùng nam châm chữ U.',
    ],
    c: 1,
    e: 'Vì chỉ có 2 loại cực từ là Bắc (N) và Nam (S), nên trong 3 cực từ đơn lẻ hướng vào nhau luôn có ít nhất 2 cực cùng tên và cặp đó sẽ đẩy nhau.',
  },
  {
    q: 'Một học sinh thực hiện thí nghiệm khảo sát số lượng ghim sắt mà một nam châm điện hút được khi thay đổi số vòng dây n (với dòng điện giữ không đổi) và thu được bảng số liệu: Khi n = 50 vòng → hút được 4 ghim; Khi n = 100 vòng → hút được 9 ghim; Khi n = 150 vòng → hút được 14 ghim; Khi n = 200 vòng → hút được 19 ghim. Nếu tiếp tục quấn lên n = 250 vòng với cùng dòng điện đó (giả sử lõi sắt chưa bão hòa từ), dự đoán số ghim sắt hút được sẽ vào khoảng:',
    o: ['15 ghim', '19 ghim', '24 ghim', '50 ghim'],
    c: 2,
    e: 'Từ bảng số liệu thực nghiệm, cứ tăng thêm 50 vòng dây thì số ghim sắt hút được tăng đều thêm 5 chiếc (4 → 9 → 14 → 19). Vậy ở 250 vòng dây, dự đoán hút được khoảng 19 + 5 = 24 chiếc ghim sắt.',
  },
  {
    q: 'Khi đặt một kim nam châm nhỏ ở phía trên một đoạn dây dẫn thẳng nằm ngang đang chưa có dòng điện, kim nam châm tự định hướng theo phương Bắc – Nam và dây dẫn cũng được đặt song song trùng với phương Bắc – Nam đó. Khi đóng công tắc cho dòng điện một chiều chạy qua dây dẫn, góc lệch của kim nam châm sẽ phụ thuộc như thế nào vào cường độ dòng điện chạy trong dây dẫn?',
    o: [
      'Dòng điện càng mạnh thì kim nam châm càng đứng yên theo phương Bắc – Nam.',
      'Cường độ dòng điện càng lớn thì từ trường của dòng điện càng mạnh (so với từ trường Trái Đất), làm kim nam châm quay lệch một góc càng lớn về phía phương vuông góc với dây dẫn (tối đa tiến gần tới 90°).',
      'Kim nam châm luôn quay đúng 180° với mọi dòng điện nhỏ nhất.',
      'Dòng điện không làm lệch kim nam châm.',
    ],
    c: 1,
    e: 'Kim nam châm chịu tác dụng đồng thời của từ trường Trái Đất (theo phương Bắc – Nam) và từ trường của dòng điện thẳng (theo phương Đông – Tây vuông góc với dây dẫn). Dòng điện càng mạnh thì từ trường dòng điện càng lớn, kéo kim lệch góc càng lớn về phía vuông góc với dây.',
  },
  {
    q: 'Một máy phát điện gió mini trong mô hình STEM của học sinh lớp 7 hoạt động theo nguyên lí cảm ứng điện từ (ngược lại với động cơ điện): khi cánh quạt gió quay làm quay một nam châm vĩnh cửu ở ngay trước một cuộn dây đồng kín thì trong cuộn dây xuất hiện dòng điện làm sáng đèn LED. Nếu học sinh muốn đèn LED sáng mạnh hơn khi có cùng tốc độ gió, giải pháp nào về mặt từ học là hiệu quả nhất?',
    o: [
      'Thay nam châm vĩnh cửu bằng một khúc gỗ.',
      'Sử dụng nam châm vĩnh cửu có từ trường mạnh hơn (như nam châm đất hiếm Neodymium) và tăng số vòng dây của cuộn dây đồng có lõi sắt non.',
      'Đặt nam châm ra thật xa cuộn dây.',
      'Giảm số vòng dây đồng đi một nửa.',
    ],
    c: 1,
    e: 'Dòng điện cảm ứng sinh ra càng mạnh khi từ trường của nam châm càng mạnh, số vòng dây của cuộn dây càng nhiều và khoảng cách giữa nam châm quay với cuộn dây càng gần.',
  },
  {
    q: 'Tại sao khi chim di cư hoặc tàu biển đi vào những vùng có "dị thường từ trường" (như những vùng dưới đáy biển hoặc lòng đất có trữ lượng mỏ quặng sắt từ magnetite khổng lồ), la bàn trên tàu và khả năng định hướng của chim lại thường bị rối loạn?',
    o: [
      'Vì quặng sắt dưới đất hút con tàu chìm xuống.',
      'Vì các mỏ quặng sắt từ khổng lồ dưới lòng đất tạo ra một từ trường cục bộ rất mạnh làm biến dạng hướng của các đường sức từ trường Trái Đất tại khu vực đó.',
      'Vì ở đó không có không khí.',
      'Vì ánh sáng Mặt Trời không chiếu tới vùng đó.',
    ],
    c: 1,
    e: 'Tại các vùng dị thường từ trường, từ trường của các khối quặng sắt từ lớn dưới lòng đất chồng chất lên từ trường Trái Đất làm đường sức từ tổng hợp bị lệch hướng mạnh so với hướng Bắc – Nam thông thường.',
  },
  {
    q: 'Cho hai ống dây nam châm điện (1) và (2) đặt đồng trục đối diện gần nhau trên hai xe lăn nhỏ rất nhẹ có thể chuyển động tự do trên mặt bàn nhẵn. Khi đóng điện cho cả hai ống dây, ta thấy hai xe lăn tự lao lại gần hút dính vào nhau. Nếu ta ĐỒNG THỜI đổi chiều dòng điện của CẢ HAI ống dây (1) và (2) cùng một lúc, thì hai xe lăn sẽ tương tác với nhau như thế nào?',
    o: [
      'Chuyển sang đẩy nhau ra xa.',
      'Vẫn hút nhau như cũ (vì hai đầu đối diện lúc trước là N và S, khi cả hai ống dây cùng đổi chiều dòng điện thì đầu N đổi thành S và đầu S đổi thành N nên hai đầu đối diện vẫn là hai cực khác tên S và N!).',
      'Đứng yên không tương tác.',
      'Một xe chạy sang trái, một xe chạy sang phải.',
    ],
    c: 1,
    e: 'Ban đầu hai đầu đối diện hút nhau nên một đầu là N, một đầu là S. Khi đổi chiều dòng điện ở CẢ HAI ống dây cùng lúc, đầu N biến thành S và đầu S biến thành N ⇒ hai đầu đối diện vẫn trái dấu nhau (S và N) nên vẫn hút nhau!',
  },
  {
    q: 'Trong thí nghiệm hai xe lăn gắn hai nam châm điện (1) và (2) đang hút nhau ở câu trên, muốn cho hai xe lăn chuyển sang ĐẨY NHAU ra xa thì ta phải làm thế nào?',
    o: [
      'Ngắt điện của cả hai ống dây.',
      'Chỉ đổi chiều dòng điện ở MỘT trong hai ống dây (giữ nguyên chiều dòng điện ở ống dây kia) để hai đầu đối diện trở thành hai cực từ cùng tên.',
      'Tăng cường độ dòng điện ở cả hai ống dây.',
      'Đổi chiều dòng điện ở cả hai ống dây cùng lúc.',
    ],
    c: 1,
    e: 'Khi chỉ đổi chiều dòng điện ở 1 ống dây và giữ nguyên ống dây kia, hai đầu đối diện sẽ có cùng tên cực từ (cùng là N hoặc cùng là S) nên sẽ đẩy nhau.',
  },
  {
    q: 'Trên bản đồ từ trường của Trái Đất, các nhà khoa học phát hiện ra rằng vị trí các cực từ của Trái Đất không đứng yên tuyệt đối mà dịch chuyển chậm chạp vài chục kilômét mỗi năm, và trong lịch sử địa chất hàng triệu năm qua thậm chí đã nhiều lần xảy ra hiện tượng "đảo cực địa từ". Nguyên nhân sâu xa tạo ra từ trường Trái Đất là gì?',
    o: [
      'Do có một thanh nam châm thép vĩnh cửu khổng lồ được chôn cố định ở tâm Trái Đất.',
      'Do sự chuyển động đối lưu của dòng kim loại sắt và nickel nóng chảy dẫn điện ở lớp lõi ngoài của Trái Đất kết hợp với sự tự quay của Trái Đất (hiệu ứng Dynamo địa từ như một nam châm điện khổng lồ).',
      'Do nước biển chảy quanh các đại dương.',
      'Do gió thổi trong bầu khí quyển.',
    ],
    c: 1,
    e: 'Ở tâm Trái Đất nhiệt độ lên tới hàng nghìn độ C (vượt xa nhiệt độ mất từ tính của nam châm vĩnh cửu). Từ trường Trái Đất được sinh ra bởi các dòng điện đối lưu trong lớp lõi ngoài gồm sắt và nickel lỏng nóng chảy.',
  },

  // MÀN 70 (Vận dụng nâng cao / Thử thách tổng hợp 91-100): Đảo Từ Trường
  {
    q: 'Có hai thanh kim loại giống hệt nhau: Thanh X là nam châm vĩnh cửu mạnh, Thanh Y là thanh sắt non chưa nhiễm từ. Một học sinh treo Thanh X nằm ngang bằng sợi dây ở chính giữa, rồi cầm một đầu của Thanh Y đưa từ từ lại gần một cực của Thanh X thì thấy chúng hút nhau. Nếu thay vì đưa lại gần một cực, học sinh đặt Thanh X và Thanh Y ghép thành hình chữ T (một đầu của thanh này chạm vuông góc vào chính giữa của thanh kia), xét hai trường hợp: Trường hợp 1 (đầu Thanh X chạm vào giữa Thanh Y) và Trường hợp 2 (đầu Thanh Y chạm vào giữa Thanh X). Kết quả lực hút ở hai trường hợp là:',
    o: [
      'Cả hai trường hợp đều hút mạnh như nhau.',
      'Trường hợp 1 hút rất mạnh (vì đầu Thanh X là cực từ của nam châm hút phần giữa của thanh sắt Y), còn Trường hợp 2 hầu như không hút (vì đầu thanh sắt Y chạm vào vùng trung hòa ở chính giữa của nam châm X).',
      'Trường hợp 1 không hút, Trường hợp 2 hút rất mạnh.',
      'Cả hai trường hợp đều đẩy nhau.',
    ],
    c: 1,
    e: 'Đây là bài toán kinh điển về cấu trúc từ trường thanh nam châm: Ở Trường hợp 1, đầu của nam châm X là nơi tập trung từ trường mạnh nhất nên hút thanh sắt Y ở bất kì vị trí nào. Ở Trường hợp 2, phần chính giữa của nam châm X là vùng trung hòa từ nên đầu thanh sắt Y chạm vào đó hầu như không bị hút.',
  },
  {
    q: 'Hai thanh nam châm thẳng giống hệt nhau (1) và (2) được đặt nằm ngang trên cùng một đường thẳng, cách nhau một khoảng 10 cm. Đầu phải của Thanh (1) là cực Bắc (N₁) đối diện với đầu trái của Thanh (2) cũng là cực Bắc (N₂). Tại điểm M nằm chính giữa đoạn thẳng nối hai đầu N₁ và N₂ (cách N₁ là 5 cm và cách N₂ là 5 cm), nếu ta đặt một kim nam châm thử cực nhỏ thì từ trường tổng hợp của hai thanh nam châm tại đúng điểm chính giữa M có đặc điểm gì?',
    o: [
      'Từ trường tại M mạnh gấp đôi một thanh nam châm và hướng sang phải.',
      'Từ trường của hai cực Bắc N₁ và N₂ tại điểm chính giữa M có cùng độ lớn nhưng ngược chiều nhau nên triệt tiêu nhau (M là điểm trung hòa từ ở giữa hai cực cùng tên).',
      'Từ trường tại M hướng thẳng từ N₁ sang N₂.',
      'Từ trường tại M chỉ chịu tác dụng của Thanh (1).',
    ],
    c: 1,
    e: 'Tại điểm chính giữa M cách đều hai cực Bắc N₁ và N₂ của hai nam châm giống hệt nhau: đường sức từ của N₁ hướng sang phải (ra xa N₁), còn đường sức từ của N₂ hướng sang trái (ra xa N₂) với độ mạnh bằng nhau nên hai tác dụng từ cân bằng và triệt tiêu nhau tại điểm yên ngựa M.',
  },
  {
    q: 'Khác với câu trên, nếu hai thanh nam châm giống hệt nhau đặt thẳng hàng cách nhau 10 cm nhưng đầu phải của Thanh (1) là cực Bắc (N₁) đối diện với đầu trái của Thanh (2) là cực Nam (S₂), thì tại điểm chính giữa M (cách đều N₁ và S₂ là 5 cm), một kim nam châm thử sẽ chịu tác dụng của từ trường như thế nào?',
    o: [
      'Từ trường tại M bằng 0.',
      'Từ trường của cả hai thanh nam châm tại M đều cùng hướng từ N₁ sang S₂ (cộng hưởng cùng chiều nên từ trường rất mạnh), giữ cho kim nam châm thử nằm dọc theo trục nối hai nam châm với cực Bắc của kim hướng về phía S₂.',
      'Kim nam châm thử nằm vuông góc với trục của hai thanh nam châm.',
      'Cực Bắc của kim nam châm thử hướng về phía N₁.',
    ],
    c: 1,
    e: 'Tại điểm M nằm giữa cực Bắc N₁ và cực Nam S₂: đường sức từ của Thanh 1 đi ra khỏi N₁ (hướng sang phải) và đường sức từ của Thanh 2 đi vào S₂ (cũng hướng sang phải). Hai từ trường cùng chiều cộng hưởng nhau làm kim nam châm định hướng chặt chẽ với cực Bắc hướng về S₂.',
  },
  {
    q: 'Một chiếc tàu buồm cổ đại đi từ châu Âu sang châu Mỹ. Vào một ngày trời mù sương, thủy thủ đặt một chiếc rìu sắt lớn ngay ở bên phía Tây (bên trái, vạch W) sát cạnh hộp la bàn của tàu mà thuyền trưởng không biết. Khi đó chiếc rìu sắt sẽ gây ra sai số như thế nào đối với kim la bàn?',
    o: [
      'Làm kim la bàn chỉ đúng hướng Bắc hơn.',
      'Chiếc rìu sắt ở bên phía Tây (bên trái) sẽ hút đầu cực Bắc của kim la bàn lệch sang phía Tây (Tây Bắc), khiến thuyền trưởng tưởng hướng Tây Bắc đó là hướng chính Bắc!',
      'Chiếc rìu sắt đẩy đầu cực Bắc của kim la bàn sang phía Đông.',
      'Chiếc rìu sắt không ảnh hưởng gì tới kim la bàn.',
    ],
    c: 1,
    e: 'Kim la bàn là một nam châm nên sẽ hút vật bằng sắt ở gần nó (theo định luật tác dụng và phản tác dụng, rìu sắt cũng hút cực gần nhất của kim la bàn về phía rìu). Do đó đầu cực Bắc của kim bị kéo lệch về phía Tây nơi đặt chiếc rìu sắt.',
  },
  {
    q: 'Để kiểm tra xem một chiếc hộp giấy kín không mở được có giấu một thanh nam châm vĩnh cửu ở bên trong hay chỉ giấu một thanh sắt thường (chưa nhiễm từ), bạn học sinh được cấp một chiếc la bàn nhỏ. Cách kiểm tra nào sau đây cho kết quả CHẮC CHẮN ĐÚNG 100%?',
    o: [
      'Đưa hộp giấy lại gần la bàn: nếu kim la bàn quay lệch đi thì kết luận trong hộp chắc chắn là nam châm.',
      'Đưa lần lượt hai đầu của chiếc hộp giấy lại gần CỰC BẮC (N) của kim la bàn: nếu trong hộp là thanh sắt thường thì cả hai đầu hộp đều HÚT cực Bắc của kim la bàn; còn nếu trong hộp là thanh nam châm thì một đầu hộp sẽ HÚT cực Bắc của kim la bàn và đầu hộp kia sẽ ĐẨY cực Bắc của kim la bàn!',
      'Đặt la bàn cách hộp giấy 10 mét.',
      'Gõ vào hộp giấy để nghe âm thanh phản xạ.',
    ],
    c: 1,
    e: 'Nếu chỉ thấy kim la bàn bị hút ở 1 đầu thì chưa phân biệt được nam châm và sắt (vì sắt cũng hút kim nam châm của la bàn). Phải thử cả hai đầu hộp với cùng một cực của kim la bàn: chỉ có nam châm mới có 1 đầu hút và 1 đầu đẩy cực Bắc của kim la bàn!',
  },
  {
    q: 'Một nam châm điện dùng trong phòng thí nghiệm được mắc nối tiếp với một biến trở (dụng cụ điều chỉnh cường độ dòng điện) và một ampe kế (đo dòng điện). Khi học sinh điều chỉnh biến trở làm số chỉ ampe kế tăng từ 0,5 A lên 1,5 A, đồng thời rút bớt một nửa chiều dài lõi sắt non ra khỏi lòng ống dây. Để đánh giá chính xác lực từ của nam châm điện lúc sau tăng hay giảm so với lúc đầu, nhận xét khoa học nào là đúng đắn nhất?',
    o: [
      'Chắc chắn lực từ không đổi vì hai yếu tố luôn bù trừ đúng bằng nhau.',
      'Vì có hai yếu tố tác động ngược chiều nhau cùng thay đổi một lúc (dòng điện tăng làm tăng lực từ, nhưng rút bớt lõi sắt làm giảm lực từ), nên phải kiểm tra thực nghiệm bằng lực kế hoặc đếm số ghim sắt hút được; trong nghiên cứu khoa học cần thay đổi từng biến số một để đánh giá độc lập.',
      'Lực từ chắc chắn bằng 0.',
      'Hai cực từ của nam châm điện bị đảo chiều.',
    ],
    c: 1,
    e: 'Nguyên tắc cốt lõi của phương pháp thực nghiệm KHTN: khi hai biến số thay đổi ngược chiều cùng lúc (tăng I nhưng rút bớt lõi sắt), ta không thể suy đoán cảm tính mà phải đo thực nghiệm bằng lực kế và tách riêng từng biến số.',
  },
  {
    q: 'Một chiếc xe đạp có gắn một bình điện nhỏ (đinamô xe đạp) tì núm xoay vào lốp xe để thắp sáng đèn xe vào ban đêm. Bên trong đinamô có một nam châm vĩnh cửu quay quanh một cuộn dây có lõi sắt non. Khi người đi xe đạp dừng xe lại trước đèn đỏ, bóng đèn xe đạp (không có pin dự trữ) tắt ngay. Điều này chứng tỏ:',
    o: [
      'Nam châm vĩnh cửu trong đinamô bị mất hết từ tính khi xe dừng lại.',
      'Từ trường của nam châm vĩnh cửu vẫn còn nguyên, nhưng dòng điện cảm ứng trong cuộn dây chỉ sinh ra khi nam châm quay (làm từ trường xuyên qua cuộn dây biến đổi theo thời gian).',
      'Dây đồng trong đinamô bị đứt khi xe dừng.',
      'Lõi sắt non biến thành chất cách điện khi xe dừng.',
    ],
    c: 1,
    e: 'Nam châm vĩnh cửu trong đinamô luôn giữ nguyên từ tính, nhưng dòng điện trong cuộn dây chỉ xuất hiện khi có sự quay tương đối giữa nam châm và cuộn dây.',
  },
  {
    q: 'Giả sử bạn đang đi thám hiểm trong rừng sâu, bị hỏng la bàn nhưng trong ba lô có: 1 viên pin 1,5 V còn tốt, 1 đoạn dây đồng dài có vỏ sơn cách điện, 1 chiếc đinh sắt dài, 1 sợi chỉ mảnh và bạn nhớ rõ quy luật chiều dòng điện tạo ra cực Bắc/Nam của nam châm điện. Bạn có thể dùng những vật dụng đó để tìm hướng Bắc – Nam địa lí được không?',
    o: [
      'Không thể vì nam châm điện không tương tác với từ trường Trái Đất.',
      'Hoàn toàn được: Quấn dây đồng quanh đinh sắt nối với viên pin để tạo thành một thanh nam châm điện, rồi treo toàn bộ hệ nam châm điện và pin nằm ngang bằng sợi chỉ mảnh để nó xoay tự do; khi đứng yên cân bằng, hai đầu đinh sắt (hai cực của nam châm điện) sẽ tự định hướng theo phương Bắc – Nam địa lí của từ trường Trái Đất!',
      'Chỉ tìm được hướng khi đang ở Bắc Cực.',
      'Phải đốt sợi chỉ mới biết hướng.',
    ],
    c: 1,
    e: 'Một nam châm điện khi có dòng điện chạy qua hoàn toàn tương đương với một thanh nam châm thẳng có hai cực N và S; khi được treo tự do không vướng dây dẫn ngoài, nó sẽ xoay theo từ trường Trái Đất chỉ hướng Bắc – Nam.',
  },
  {
    q: 'Khi quan sát hình ảnh đường sức từ trường của Trái Đất trong không gian vũ trụ (do tương tác với gió Mặt Trời thổi từ phía Mặt Trời tới), các nhà vật lí nhận thấy từ quyển Trái Đất không đối xứng tròn đều mà phía hướng về Mặt Trời bị nén dẹt lại, còn phía背 (đối diện Mặt Trời - ban đêm) bị kéo dài ra thành một cái đuôi từ quyển khổng lồ. Hiện tượng này cho thấy:',
    o: [
      'Phía ban ngày của Trái Đất không có từ trường.',
      'Từ trường của Trái Đất tương tác lực từ mạnh mẽ với dòng các hạt mang điện (plasma) trong gió Mặt Trời, chứng minh vai trò lá chắn động lực học bảo vệ Trái Đất.',
      'Mặt Trời hút hết sắt ở tâm Trái Đất.',
      'La bàn chỉ hoạt động được vào ban đêm.',
    ],
    c: 1,
    e: 'Dòng hạt mang điện từ gió Mặt Trời lao tới với tốc độ hàng trăm km/s tương tác với từ trường Trái Đất, ép các đường sức từ phía ban ngày lại và kéo dài các đường sức từ phía ban đêm, ngăn không cho gió Mặt Trời thổi bay bầu khí quyển Trái Đất.',
  },
  {
    q: 'Tổng hợp kiến thức Đảo Từ Trường: Phát biểu nào sau đây khái quát CHÍNH XÁC NHẤT toàn bộ kiến thức chương Từ học lớp 7?',
    o: [
      'Mọi kim loại đều bị nam châm hút và đường sức từ ở bên ngoài nam châm đi từ cực Nam đến cực Bắc.',
      'Mọi nam châm đều có 2 cực (N, S) cùng tên thì đẩy nhau, khác tên thì hút nhau; xung quanh nam châm, dòng điện và Trái Đất đều có từ trường với các đường sức từ ở ngoài nam châm đi ra từ cực Bắc (N) và đi vào cực Nam (S); nam châm điện có lực từ thay đổi được theo dòng điện, số vòng dây và đổi cực được theo chiều dòng điện.',
      'Nam châm điện giữ được từ tính mãi mãi sau khi ngắt dòng điện nhờ lõi sắt non.',
      'Cực Bắc địa lí của Trái Đất trùng với cực từ Bắc của nam châm Trái Đất.',
    ],
    c: 1,
    e: 'Phương án B tổng hợp trọn vẹn và chính xác tuyệt đối các nội dung về nam châm vĩnh cửu, từ trường, đường sức từ, từ trường Trái Đất và nam châm điện trong chương trình KHTN 7.',
  },
];

export const WORLD_7_QUESTIONS: Question[] = buildWorldQuestions(
  7,
  'Nam châm, từ trường và nam châm điện',
  RAW_W7
);
