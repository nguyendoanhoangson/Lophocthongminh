import { Question } from '../../types/game';
import { buildWorldQuestions, RawQ } from './helper';

const RAW_W6: RawQ[] = [
  // MÀN 51 (Nhận biết 1-10): Ánh sáng, tia sáng, chùm sáng, vùng tối
  {
    q: 'Trong môi trường trong suốt và đồng tính (ví dụ như không khí đồng nhất hoặc nước tinh khiết), ánh sáng truyền đi theo đường nào?',
    o: ['Đường gấp khúc', 'Đường thẳng', 'Đường cong tròn', 'Đường xoắn ốc'],
    c: 1,
    e: 'Theo định luật truyền thẳng của ánh sáng: Trong môi trường trong suốt và đồng tính, ánh sáng truyền đi theo đường thẳng.',
  },
  {
    q: 'Trong quang học, đường truyền của ánh sáng được biểu diễn bằng cái gì?',
    o: [
      'Một đường thẳng có mũi tên chỉ hướng truyền của ánh sáng, gọi là tia sáng.',
      'Một đường nét đứt không có mũi tên.',
      'Một vòng tròn khép kín.',
      'Một hình tam giác đều.',
    ],
    c: 0,
    e: 'Quy ước biểu diễn đường truyền của ánh sáng bằng một đường thẳng có mũi tên chỉ hướng truyền, gọi là tia sáng.',
  },
  {
    q: 'Ba loại chùm sáng thường gặp trong thực tế là:',
    o: [
      'Chùm sáng đỏ, chùm sáng xanh và chùm sáng vàng',
      'Chùm sáng song song, chùm sáng hội tụ và chùm sáng phân kì',
      'Chùm sáng thẳng, chùm sáng cong và chùm sáng gãy',
      'Chùm sáng mạnh, chùm sáng vừa và chùm sáng yếu',
    ],
    c: 1,
    e: 'Dựa vào đặc điểm các tia sáng trong chùm, có 3 loại chùm sáng: chùm sáng song song, chùm sáng hội tụ và chùm sáng phân kì.',
  },
  {
    q: 'Chùm sáng gồm các tia sáng không giao nhau trên đường truyền của chúng được gọi là:',
    o: ['Chùm sáng hội tụ', 'Chùm sáng phân kì', 'Chùm sáng song song', 'Chùm sáng tán xạ'],
    c: 2,
    e: 'Chùm sáng song song gồm các tia sáng song song, không giao nhau trên đường truyền của chúng.',
  },
  {
    q: 'Chùm sáng gồm các tia sáng tiến lại gần nhau và giao nhau tại một điểm trên đường truyền của chúng được gọi là:',
    o: ['Chùm sáng song song', 'Chùm sáng hội tụ', 'Chùm sáng phân kì', 'Chùm sáng phản xạ'],
    c: 1,
    e: 'Chùm sáng hội tụ gồm các tia sáng tiến lại gần nhau và cắt nhau (hội tụ) tại một điểm trên đường truyền.',
  },
  {
    q: 'Chùm sáng gồm các tia sáng loe rộng ra (tách xa nhau ra) trên đường truyền của chúng được gọi là:',
    o: ['Chùm sáng song song', 'Chùm sáng hội tụ', 'Chùm sáng phân kì', 'Chùm sáng đơn sắc'],
    c: 2,
    e: 'Chùm sáng phân kì gồm các tia sáng loe rộng ra xa nhau kể từ nguồn phát sáng.',
  },
  {
    q: 'Vùng nằm ở phía sau vật cản không nhận được bất kì tia sáng nào từ nguồn sáng truyền tới được gọi là:',
    o: ['Vùng nửa tối', 'Vùng tối (bóng tối)', 'Vùng sáng', 'Vùng phản xạ'],
    c: 1,
    e: 'Vùng tối là vùng ở phía sau vật cản hoàn toàn không nhận được ánh sáng từ nguồn sáng truyền tới.',
  },
  {
    q: 'Vùng nằm ở phía sau vật cản chỉ nhận được một phần ánh sáng từ nguồn sáng rộng truyền tới được gọi là:',
    o: ['Vùng tối hoàn toàn', 'Vùng nửa tối (bóng nửa tối)', 'Vùng chói sáng', 'Vùng chân không'],
    c: 1,
    e: 'Khi nguồn sáng là nguồn sáng rộng, phía sau vật cản ngoài vùng tối hoàn toàn còn có vùng nửa tối (chỉ nhận được ánh sáng từ một phần của nguồn sáng).',
  },
  {
    q: 'Ánh sáng là một dạng của cái gì?',
    o: [
      'Một dạng vật chất ở thể rắn',
      'Năng lượng (năng lượng ánh sáng / quang năng)',
      'Sóng âm thanh tần số thấp',
      'Các hạt nguyên tử sắt',
    ],
    c: 1,
    e: 'Ánh sáng là một dạng năng lượng (quang năng). Ta có thể thu năng lượng ánh sáng Mặt Trời để chuyển hóa thành nhiệt năng hoặc điện năng.',
  },
  {
    q: 'Hiện tượng Nhật thực xảy ra khi nào?',
    o: [
      'Khi Trái Đất nằm ở giữa Mặt Trời và Mặt Trăng, che khuất Mặt Trăng.',
      'Khi Mặt Trăng nằm ở giữa Mặt Trời và Trái Đất (ba thiên thể thẳng hàng), Mặt Trăng che khuất ánh sáng Mặt Trời chiếu xuống một số vùng trên Trái Đất.',
      'Khi Mặt Trời nằm ở giữa Trái Đất và Mặt Trăng.',
      'Vào mỗi đêm rằm hàng tháng.',
    ],
    c: 1,
    e: 'Nhật thực xảy ra vào ban ngày khi Mặt Trăng đi vào giữa Mặt Trời và Trái Đất, bóng tối và bóng nửa tối của Mặt Trăng phủ xuống mặt đất.',
  },

  // MÀN 52 (Nhận biết 11-20): Phản xạ ánh sáng và Định luật phản xạ ánh sáng
  {
    q: 'Hiện tượng tia sáng truyền tới mặt một vật rồi bị hắt trở lại môi trường cũ được gọi là hiện tượng gì?',
    o: ['Khúc xạ ánh sáng', 'Phản xạ ánh sáng', 'Hấp thụ ánh sáng', 'Tán sắc ánh sáng'],
    c: 1,
    e: 'Hiện tượng ánh sáng bị hắt trở lại môi trường cũ khi gặp bề mặt nhẵn bóng (như mặt gương, mặt nước phẳng lặng) gọi là hiện tượng phản xạ ánh sáng.',
  },
  {
    q: 'Trong hiện tượng phản xạ ánh sáng trên gương phẳng, đường thẳng vuông góc với mặt gương tại điểm tới I được gọi là:',
    o: ['Tia tới', 'Tia phản xạ', 'Pháp tuyến tại điểm tới', 'Đường chân trời'],
    c: 2,
    e: 'Đường thẳng vuông góc với mặt gương tại điểm tới I được gọi là đường pháp tuyến (thường kí hiệu là IN).',
  },
  {
    q: 'Trong định luật phản xạ ánh sáng, góc tới (kí hiệu là i) là góc hợp bởi:',
    o: [
      'Tia tới và mặt gương',
      'Tia tới và pháp tuyến với gương tại điểm tới',
      'Tia tới và tia phản xạ',
      'Tia phản xạ và mặt gương',
    ],
    c: 1,
    e: 'Góc tới i là góc hợp bởi tia tới SI và pháp tuyến IN tại điểm tới (không phải góc hợp với mặt gương).',
  },
  {
    q: 'Trong định luật phản xạ ánh sáng, góc phản xạ (kí hiệu là i\') là góc hợp bởi:',
    o: [
      'Tia phản xạ và mặt gương',
      'Tia phản xạ và pháp tuyến với gương tại điểm tới',
      'Tia phản xạ và tia tới',
      'Pháp tuyến và mặt gương',
    ],
    c: 1,
    e: 'Góc phản xạ i\' là góc hợp bởi tia phản xạ IR và pháp tuyến IN tại điểm tới.',
  },
  {
    q: 'Theo Định luật phản xạ ánh sáng, mối quan hệ về độ lớn giữa góc phản xạ (i\') và góc tới (i) là:',
    o: [
      'Góc phản xạ luôn lớn hơn góc tới (i\' > i).',
      'Góc phản xạ luôn bằng góc tới (i\' = i).',
      'Góc phản xạ luôn nhỏ hơn góc tới (i\' < i).',
      'Tổng hai góc luôn bằng 90°.',
    ],
    c: 1,
    e: 'Nội dung định luật phản xạ ánh sáng: Tia phản xạ nằm trong mặt phẳng tới và ở bên kia pháp tuyến so với tia tới; góc phản xạ bằng góc tới (i\' = i).',
  },
  {
    q: 'Tia phản xạ nằm trong mặt phẳng nào?',
    o: [
      'Mặt phẳng vuông góc với mặt phẳng tới.',
      'Mặt phẳng chứa tia tới và pháp tuyến tại điểm tới (mặt phẳng tới).',
      'Mặt phẳng của bề mặt gương.',
      'Bất kỳ mặt phẳng nào trong không gian.',
    ],
    c: 1,
    e: 'Tia phản xạ luôn nằm trong cùng mặt phẳng chứa tia tới và đường pháp tuyến tại điểm tới.',
  },
  {
    q: 'Khi chiếu một chùm tia sáng song song lên một bề mặt phẳng và nhẵn bóng (như mặt gương phẳng, mặt hồ nước yên lặng), các tia phản xạ vẫn song song theo một hướng xác định. Hiện tượng này gọi là:',
    o: ['Phản xạ khuếch tán (tán xạ)', 'Phản xạ gương (phản xạ định hướng)', 'Hấp thụ hoàn toàn', 'Nguyệt thực'],
    c: 1,
    e: 'Phản xạ trên bề mặt phẳng nhẵn bóng làm các tia sáng song song bị phản xạ theo một hướng xác định gọi là phản xạ gương.',
  },
  {
    q: 'Khi chiếu một chùm tia sáng song song lên một bề mặt gồ ghề, không nhẵn bóng (như trang giấy trắng, mặt tường nhám, mặt nước gợn sóng), các tia sáng bị hắt lại theo mọi hướng khác nhau. Hiện tượng này gọi là:',
    o: [
      'Phản xạ gương',
      'Phản xạ khuếch tán (tán xạ ánh sáng)',
      'Hiện tượng bóng tối',
      'Sự truyền thẳng ánh sáng',
    ],
    c: 1,
    e: 'Do bề mặt gồ ghề gồm vô số mặt nhỏ nghiêng theo các hướng khác nhau nên chùm tia song song chiếu tới bị phản xạ theo mọi hướng, gọi là phản xạ khuếch tán.',
  },
  {
    q: 'Nếu chiếu một tia sáng tới một gương phẳng với góc tới i = 30° thì góc phản xạ i\' bằng bao nhiêu độ?',
    o: ['15°', '30°', '60°', '90°'],
    c: 1,
    e: 'Theo định luật phản xạ ánh sáng, góc phản xạ luôn bằng góc tới: i\' = i = 30°.',
  },
  {
    q: 'Nếu chiếu một tia sáng vuông góc thẳng đứng vào mặt gương phẳng (tia tới trùng với đường pháp tuyến) thì góc tới i và góc phản xạ i\' bằng bao nhiêu?',
    o: [
      'i = 90° và i\' = 90°',
      'i = 0° và i\' = 0° (tia phản xạ truyền ngược trở lại theo đúng đường của tia tới)',
      'i = 45° và i\' = 45°',
      'Không có tia phản xạ',
    ],
    c: 1,
    e: 'Khi tia tới vuông góc với mặt gương, tia tới trùng với pháp tuyến nên góc hợp bởi tia tới và pháp tuyến bằng 0° (i = 0° ⇒ i\' = 0°).',
  },

  // MÀN 53 (Nhận biết 21-30): Ảnh của vật tạo bởi gương phẳng
  {
    q: 'Ảnh của một vật tạo bởi gương phẳng có tính chất nào sau đây?',
    o: [
      'Là ảnh thật, hứng được trên màn chắn.',
      'Là ảnh ảo, không hứng được trên màn chắn.',
      'Là ảnh thật, nhỏ hơn vật.',
      'Là ảnh ảo, lớn gấp đôi vật.',
    ],
    c: 1,
    e: 'Ảnh của một vật tạo bởi gương phẳng luôn là ảnh ảo (không thể hứng được trên màn chắn đặt sau gương).',
  },
  {
    q: 'So sánh độ lớn (kích thước) của ảnh một vật tạo bởi gương phẳng với độ lớn của chính vật đó:',
    o: [
      'Độ lớn của ảnh luôn nhỏ hơn độ lớn của vật.',
      'Độ lớn của ảnh luôn bằng độ lớn của vật.',
      'Độ lớn của ảnh luôn lớn hơn độ lớn của vật.',
      'Càng lùi ra xa gương thì ảnh trong gương phẳng càng nhỏ đi.',
    ],
    c: 1,
    e: 'Độ lớn của ảnh tạo bởi gương phẳng luôn bằng đúng độ lớn của vật, dù vật đặt gần hay xa gương.',
  },
  {
    q: 'Khoảng cách từ một điểm của vật đến gương phẳng so với khoảng cách từ ảnh của điểm đó đến gương phẳng có mối quan hệ gì?',
    o: [
      'Khoảng cách từ ảnh đến gương bằng một nửa khoảng cách từ vật đến gương.',
      'Khoảng cách từ ảnh đến gương bằng đúng khoảng cách từ vật đến gương (ảnh và vật đối xứng nhau qua mặt phẳng gương).',
      'Khoảng cách từ ảnh đến gương gấp đôi khoảng cách từ vật đến gương.',
      'Ảnh luôn nằm ngay trên bề mặt tấm gương.',
    ],
    c: 1,
    e: 'Điểm sáng S và ảnh S\' của nó tạo bởi gương phẳng luôn đối xứng nhau qua mặt gương: khoảng cách từ S đến gương bằng khoảng cách từ S\' đến gương.',
  },
  {
    q: 'Một bạn học sinh đứng cách một chiếc gương phẳng treo tường một khoảng là 1,5 m. Ảnh của bạn đó trong gương cách mặt gương bao nhiêu mét?',
    o: ['0,75 m', '1,5 m', '3,0 m', '0 m'],
    c: 1,
    e: 'Khoảng cách từ ảnh đến gương phẳng bằng khoảng cách từ vật đến gương phẳng, nên ảnh cách mặt gương 1,5 m.',
  },
  {
    q: 'Cũng trong tình huống bạn học sinh đứng cách gương phẳng 1,5 m ở câu trên, khoảng cách từ bạn học sinh đến ẢNH của chính mình trong gương là bao nhiêu mét?',
    o: ['1,5 m', '3,0 m', '0,75 m', '4,5 m'],
    c: 1,
    e: 'Khoảng cách từ vật đến ảnh bằng tổng khoảng cách từ vật đến gương và từ gương đến ảnh: 1,5 + 1,5 = 3,0 m.',
  },
  {
    q: 'Một cây bút chì dài 15 cm đặt song song trước một gương phẳng. Ảnh của cây bút chì tạo bởi gương phẳng có chiều dài bằng bao nhiêu?',
    o: ['7,5 cm', '15 cm', '30 cm', '10 cm'],
    c: 1,
    e: 'Độ lớn của ảnh tạo bởi gương phẳng bằng độ lớn của vật, nên ảnh của cây bút chì cũng dài 15 cm.',
  },
  {
    q: 'Vì sao ta nhìn thấy được ảnh ảo S\' của điểm sáng S trong gương phẳng dù thực tế không có tia sáng nào đi từ phía sau gương ra?',
    o: [
      'Vì các tia sáng xuyên thủng qua lớp bạc của gương.',
      'Vì các tia phản xạ từ gương lọt vào mắt ta có đường kéo dài đi qua điểm ảnh S\' ở phía sau gương, làm mắt ta có cảm giác ánh sáng phát ra từ S\'.',
      'Vì phía sau gương có gắn bóng đèn.',
      'Vì mắt người tự phát ra tia sáng tới gương.',
    ],
    c: 1,
    e: 'Chùm tia sáng từ S tới gương bị phản xạ thành chùm tia phân kì lọt vào mắt; đường kéo dài ngược lại của các tia phản xạ này cắt nhau tại S\' sau gương.',
  },
  {
    q: 'Khi vẽ ảnh S\' của một điểm sáng S qua gương phẳng dựa trên tính chất đối xứng, bước thực hiện đúng là:',
    o: [
      'Lấy điểm S\' nằm ngay trên mặt gương.',
      'Từ S kẻ đường vuông góc với mặt phẳng gương tại H, rồi kéo dài về phía sau gương lấy đoạn HS\' = SH.',
      'Từ S kẻ đường song song với mặt gương.',
      'Lấy S\' cách gương gấp đôi khoảng cách từ S đến gương.',
    ],
    c: 1,
    e: 'Vì S\' và S đối xứng nhau qua mặt gương nên đoạn nối SS\' vuông góc với mặt phẳng gương tại trung điểm H (SH = HS\').',
  },
  {
    q: 'Trong графиc biểu diễn ảnh ảo và các đường kéo dài của tia sáng ở phía sau gương phẳng, người ta quy ước vẽ bằng loại nét vẽ nào?',
    o: [
      'Vẽ bằng nét liền đậm có mũi tên.',
      'Vẽ bằng nét đứt (-----) vì đó không phải là đường truyền thực sự của ánh sáng.',
      'Vẽ bằng đường lượn sóng.',
      'Không được phép vẽ lên giấy.',
    ],
    c: 1,
    e: 'Các tia sáng thật phía trước gương vẽ bằng nét liền có mũi tên; còn ảnh ảo và phần kéo dài của tia phản xạ ở phía sau gương quy ước vẽ bằng nét đứt.',
  },
  {
    q: 'Dụng cụ quang học nào dưới đây ứng dụng hai gương phẳng đặt song song và nghiêng góc 45° để giúp thủy thủ trong tàu ngầm đang lặn dưới nước có thể quan sát các vật ở trên mặt biển?',
    o: ['Kính hiển vi', 'Kính tiềm vọng', 'Kính lúp', 'Kính cận thị'],
    c: 1,
    e: 'Kính tiềm vọng sử dụng hai gương phẳng đặt song song ở hai đầu ống và nghiêng góc 45° so với trục ống để đổi hướng tia sáng hai lần (mỗi lần 90°).',
  },

  // MÀN 54 (Thông hiểu 31-40): Giải thích hiện tượng truyền thẳng, nhật thực, nguyệt thực và góc phản xạ
  {
    q: 'Hiện tượng Nguyệt thực xảy ra vào ban đêm (thường vào đêm rằm) khi nào?',
    o: [
      'Khi Mặt Trăng đi vào giữa Mặt Trời và Trái Đất.',
      'Khi Mặt Trăng đi vào vùng bóng tối của Trái Đất (lúc đó Trái Đất nằm ở giữa Mặt Trời và Mặt Trăng, cản ánh sáng Mặt Trời chiếu tới Mặt Trăng).',
      'Khi Mặt Trời tắt ánh sáng vào ban đêm.',
      'Khi đám mây che khuất Mặt Trăng.',
    ],
    c: 1,
    e: 'Nguyệt thực xảy ra khi Mặt Trời, Trái Đất và Mặt Trăng thẳng hàng theo thứ tự đó; Trái Đất cản ánh sáng Mặt Trời làm Mặt Trăng đi vào vùng bóng tối của Trái Đất.',
  },
  {
    q: 'Khi đứng trên mặt đất vào ban ngày có hiện tượng Nhật thực, những người đứng ở trong vùng bóng tối hoàn toàn của Mặt Trăng trên Trái Đất sẽ quan sát thấy hiện tượng gì?',
    o: [
      'Nhật thực một phần',
      'Nhật thực toàn phần (Mặt Trăng che khuất hoàn toàn đĩa sáng Mặt Trời)',
      'Nguyệt thực toàn phần',
      'Mặt Trời sáng hơn bình thường',
    ],
    c: 1,
    e: 'Nơi nằm trong vùng tối hoàn toàn của Mặt Trăng trên mặt đất không nhận được tia sáng trực tiếp nào từ đĩa Mặt Trời nên quan sát thấy Nhật thực toàn phần; nơi nằm trong vùng nửa tối thấy Nhật thực một phần.',
  },
  {
    q: 'Tại sao trong phòng phẫu thuật ở bệnh viện, người ta không dùng một bóng đèn nhỏ duy nhất mà dùng hệ thống "đèn mổ" gồm rất nhiều bóng đèn nhỏ ghép lại thành một bản đèn có diện tích lớn?',
    o: [
      'Chỉ để trang trí cho phòng mổ đẹp hơn.',
      'Để tạo ra nguồn sáng rất rộng nhằm xóa bỏ vùng tối hoàn toàn phía dưới bàn tay bác sĩ, giúp tay bác sĩ không che tối vết mổ.',
      'Để làm cho ánh sáng truyền đi theo đường cong.',
      'Để giảm nhiệt độ trong phòng mổ.',
    ],
    c: 1,
    e: 'Với nguồn sáng rộng gồm nhiều đèn chiếu từ nhiều góc độ, khi bàn tay bác sĩ chắn một vài đèn thì các đèn khác ở xung quanh vẫn chiếu sáng vị trí phẫu thuật, không tạo ra vùng bóng tối.',
  },
  {
    q: 'Chiếu một tia sáng SI tới một gương phẳng sao cho tia tới hợp với MẶT GƯƠNG một góc 30°. Góc tới i và góc phản xạ i\' khi đó bằng bao nhiêu độ?',
    o: [
      'i = 30° và i\' = 30°',
      'i = 60° và i\' = 60°',
      'i = 60° và i\' = 30°',
      'i = 15° và i\' = 15°',
    ],
    c: 1,
    e: 'Chú ý: Pháp tuyến vuông góc với mặt gương (tạo góc 90°). Tia tới hợp với mặt gương góc 30° nên góc tới (hợp bởi tia tới và pháp tuyến) là i = 90° - 30° = 60°. Suy ra góc phản xạ i\' = i = 60°.',
  },
  {
    q: 'Khi chiếu một tia sáng tới gương phẳng với góc tới i = 40°, góc hợp bởi TIA TỚI và TIA PHẢN XẠ (tức góc SIR) có độ lớn bằng bao nhiêu?',
    o: ['20°', '40°', '80°', '50°'],
    c: 2,
    e: 'Theo định luật phản xạ ánh sáng: i\' = i = 40°. Pháp tuyến IN là tia phân giác của góc hợp bởi tia tới và tia phản xạ nên góc SIR = i + i\' = 40° + 40° = 80°.',
  },
  {
    q: 'Chiếu một tia sáng tới gương phẳng, ta đo được góc hợp bởi tia tới và tia phản xạ bằng 90°. Khi đó góc tới i bằng bao nhiêu?',
    o: ['90°', '45°', '30°', '60°'],
    c: 1,
    e: 'Ta có i + i\' = 90° và i = i\' ⇒ 2i = 90° ⇒ i = 45°.',
  },
  {
    q: 'Vì sao khi nhìn vào mặt hồ nước phẳng lặng ta thấy ảnh rõ nét của hàng cây trên bờ, nhưng khi có gió thổi làm mặt nước gợn sóng lăn tăn thì ảnh của hàng cây lại bị nhòe và biến dạng?',
    o: [
      'Vì gió làm hàng cây trên bờ biến mất.',
      'Vì mặt nước phẳng lặng cho phản xạ gương tạo ảnh rõ nét, còn mặt nước gợn sóng gây phản xạ khuếch tán làm các tia phản xạ đi lệch theo nhiều hướng khác nhau.',
      'Vì nước có sóng hấp thụ hết ánh sáng.',
      'Vì tốc độ ánh sáng giảm xuống bằng 0 khi có gió.',
    ],
    c: 1,
    e: 'Mặt nước phẳng lặng đóng vai trò như một gương phẳng (phản xạ gương); khi mặt nước gợn sóng, bề mặt không còn phẳng nữa nên xảy ra phản xạ khuếch tán làm ảnh bị nhòe.',
  },
  {
    q: 'Nhờ hiện tượng phản xạ nào mà chúng ta có thể nhìn thấy được các đồ vật xung quanh trong phòng học (như bàn ghế, trang sách, bảng đen) từ mọi hướng khác nhau dù chúng không tự phát sáng?',
    o: [
      'Nhờ hiện tượng phản xạ gương.',
      'Nhờ hiện tượng phản xạ khuếch tán (ánh sáng chiếu tới bề mặt nhám của vật bị tán xạ đi theo mọi hướng vào mắt mọi người trong phòng).',
      'Nhờ hiện tượng nguyệt thực.',
      'Nhờ bàn ghế là vật trong suốt.',
    ],
    c: 1,
    e: 'Nhờ phản xạ khuếch tán trên bề mặt không nhẵn bóng của trang sách, bàn ghế, ánh sáng được hắt đi theo mọi phương nên người ngồi ở vị trí nào trong phòng cũng nhìn thấy vật.',
  },
  {
    q: 'Đặt một mũi tên AB thẳng đứng song song với mặt một gương phẳng. Ảnh A\'B\' của mũi tên qua gương phẳng sẽ có chiều như thế nào?',
    o: [
      'Cùng chiều với vật AB (A\' ở trên, B\' ở dưới) và có độ dài A\'B\' = AB.',
      'Ngược chiều từ trên xuống dưới (A\' ở dưới, B\' ở trên).',
      'Dài gấp đôi mũi tên AB.',
      'Nằm vuông góc với mũi tên AB.',
    ],
    c: 0,
    e: 'Khi đặt vật AB song song với gương phẳng, khoảng cách từ A và B đến gương bằng nhau nên ảnh A\'B\' cũng song song, cùng chiều và bằng vật.',
  },
  {
    q: 'Nếu đặt một mũi tên AB nằm VUÔNG GÓC với mặt gương phẳng, trong đó đầu mũi tên B hướng thẳng vào mặt gương (B gần gương hơn A), thì ảnh A\'B\' trong gương sẽ có hướng như thế nào?',
    o: [
      'Đầu mũi tên B\' cũng hướng ra xa gương cùng chiều với AB.',
      'Đầu mũi tên B\' hướng về phía mặt gương (ngược chiều với mũi tên AB vì B gần gương hơn A nên ảnh B\' cũng gần gương hơn A\').',
      'Ảnh A\'B\' biến thành một điểm duy nhất.',
      'Ảnh A\'B\' nằm song song với mặt gương.',
    ],
    c: 1,
    e: 'Vì B gần gương hơn A nên ảnh đối xứng B\' cũng gần gương hơn A\'. Do đó trong gương, mũi tên ảnh A\'B\' sẽ chĩa đầu B\' ngược lại về phía đầu B của vật.',
  },

  // MÀN 55 (Thông hiểu 41-50): Ứng dụng gương phẳng và bài toán hình học quang học cơ bản
  {
    q: 'Một người đứng trước gương phẳng. Nếu người đó tiến lại gần gương thêm một đoạn 0,5 m theo phương vuông góc với mặt gương, thì khoảng cách giữa người đó và ảnh của mình trong gương sẽ thay đổi như thế nào?',
    o: [
      'Giảm đi 0,5 m.',
      'Giảm đi 1,0 m (vì cả người và ảnh đều tiến lại gần mặt gương mỗi bên 0,5 m).',
      'Tăng thêm 1,0 m.',
      'Không thay đổi.',
    ],
    c: 1,
    e: 'Khi người tiến lại gần gương 0,5 m thì ảnh đối xứng cũng tiến lại gần mặt gương 0,5 m từ phía sau. Vậy khoảng cách giữa người và ảnh giảm đi: 0,5 + 0,5 = 1,0 m.',
  },
  {
    q: 'Khi người thợ cắt tóc muốn cho khách hàng ngồi trước gương lớn có thể nhìn thấy phần tóc ở sau gáy của mình, người thợ thường cầm thêm một chiếc gương phẳng thứ hai ở phía sau đầu khách. Nguyên lí của cách làm này là:',
    o: [
      'Ánh sáng đi vòng cong từ sau gáy ra trước mắt.',
      'Ánh sáng từ tóc sau gáy phản xạ lần thứ nhất trên gương nhỏ phía sau, truyền tới gương lớn phía trước rồi phản xạ lần thứ hai đi vào mắt khách.',
      'Gương phẳng biến thành kính hiển vi.',
      'Tạo ra hiện tượng phản xạ khuếch tán.',
    ],
    c: 1,
    e: 'Nhờ sự phản xạ ánh sáng liên tiếp qua hai gương phẳng (gương sau gáy → gương trước mặt → mắt), khách hàng dễ dàng nhìn thấy ảnh của phần tóc phía sau đầu mình.',
  },
  {
    q: 'Để tạo ra một chùm tia sáng song song từ một bóng đèn pin nhỏ, người ta đặt bóng đèn ở vị trí đặc biệt bên trong chóa đèn có bề mặt tráng bạc nhẵn bóng. Tác dụng của chóa đèn là gì?',
    o: [
      'Hấp thụ toàn bộ ánh sáng của bóng đèn.',
      'Phản xạ chùm sáng phân kì phát ra từ bóng đèn thành một chùm sáng gần như song song chiếu đi xa.',
      'Làm đổi màu ánh sáng thành màu tím.',
      'Tạo ra vùng tối ở ngay trước đèn pin.',
    ],
    c: 1,
    e: 'Bóng đèn pin phát ra chùm sáng phân kì; khi gặp bề mặt cong nhẵn bóng của chóa đèn, các tia sáng bị phản xạ định hướng tạo thành chùm sáng song song chiếu đi được rất xa.',
  },
  {
    q: 'Khi xếp hàng chào cờ trên sân trường, làm thế nào người lớp trưởng đứng ở đầu hàng có thể kiểm tra nhanh xem các bạn đứng phía sau đã xếp thẳng hàng hay chưa mà không cần dùng dây căng?',
    o: [
      'Nghe tiếng nói của các bạn.',
      'Áp dụng định luật truyền thẳng của ánh sáng: Nếu đứng ở đầu hàng nhìn thấy bạn đứng thứ hai che khuất hoàn toàn các bạn phía sau thì hàng đã thẳng.',
      'Nhìn bóng của đám mây trên trời.',
      'Đo chiều cao của từng bạn.',
    ],
    c: 1,
    e: 'Vì ánh sáng truyền đi theo đường thẳng trong không khí nên nếu các bạn đứng trên cùng một đường thẳng, bạn đứng ngay trước sẽ chắn hết các tia sáng từ những bạn phía sau truyền tới mắt người đứng đầu hàng.',
  },
  {
    q: 'Một tia sáng Mặt Trời chiếu xiên xuống mặt đất hợp với phương nằm ngang một góc 40°. Để đổi hướng tia sáng này chiếu thẳng đứng từ trên xuống đáy một cái giếng sâu, ta phải đặt một gương phẳng nghiêng một góc bao nhiêu độ so với phương nằm ngang?',
    o: ['45°', '65°', '25°', '50°'],
    c: 1,
    e: 'Tia tới hợp với phương ngang 40° (hướng xuống), tia phản xạ chiếu thẳng đứng xuống dưới (hợp với phương ngang 90°). Vậy góc hợp bởi tia tới và tia phản xạ là 40° + 90° = 130° ⇒ góc tới i = 130° / 2 = 65°. Pháp tuyến hợp với tia phản xạ thẳng đứng một góc 65° nên mặt gương (vuông góc với pháp tuyến) hợp với phương ngang một góc 65°.',
  },
  {
    q: 'Khi bạn giơ tay PHẢI lên trước một chiếc gương phẳng đối diện với mình, nếu xét từ góc nhìn của hình ảnh người ở trong gương thì hình ảnh đó dường như đang giơ tay nào?',
    o: [
      'Hình ảnh trong gương giống như một người đối diện đang giơ tay TRÁI (tính chất đối xứng trái – phải qua gương phẳng).',
      'Hình ảnh trong gương bị lộn ngược đầu xuống đất.',
      'Hình ảnh trong gương không giơ tay.',
      'Hình ảnh trong gương giơ cả hai tay.',
    ],
    c: 0,
    e: 'Do tính chất đối xứng qua mặt phẳng gương, chiều trên – dưới được giữ nguyên nhưng chiều trái – phải của ảnh bị đảo ngược so với vật.',
  },
  {
    q: 'Vì sao chữ "AMBULANCE" (Xe cứu thương) sơn ở mặt trước đầu xe cấp cứu thường được in ngược theo chiều ngang ("ECNALUBMA")?',
    o: [
      'Do nhà sản xuất sơn nhầm.',
      'Để khi tài xế xe chạy phía trước nhìn qua gương chiếu hậu (gương phẳng), ảnh đối xứng trong gương sẽ đảo lại thành chữ "AMBULANCE" thuận chiều dễ đọc để nhường đường ngay.',
      'Để tiết kiệm sơn.',
      'Để tránh hiện tượng phản xạ ánh sáng.',
    ],
    c: 1,
    e: 'Khi nhìn qua gương chiếu hậu, ảnh bị đảo chiều trái – phải; do đó chữ in ngược ở đầu xe cấp cứu khi qua gương chiếu hậu sẽ hiển thị đúng chiều "AMBULANCE".',
  },
  {
    q: 'Chiếu một tia sáng SI tới một gương phẳng. Nếu giữ nguyên tia tới SI và quay gương phẳng một góc α = 15° quanh điểm tới I (trong mặt phẳng tới) thì tia phản xạ IR sẽ quay đi một góc bằng bao nhiêu độ?',
    o: ['7,5°', '15°', '30°', '45°'],
    c: 2,
    e: 'Khi gương quay một góc α thì pháp tuyến cũng quay một góc α, làm góc tới thay đổi một lượng α (tăng hoặc giảm α). Do góc giữa tia tới và tia phản xạ bằng 2i nên tia phản xạ sẽ quay một góc 2α = 2 × 15° = 30°.',
  },
  {
    q: 'Một chiếc đồng hồ treo tường không có số (chỉ có các vạch chỉ giờ) đặt đối diện với một gương phẳng. Khi nhìn ảnh của đồng hồ ở trong gương phẳng, ta thấy kim giờ và kim phút chỉ đúng vị trí như lúc 3 giờ 00 phút. Hỏi thời gian thực tế trên chiếc đồng hồ lúc đó là mấy giờ?',
    o: [
      '3 giờ 00 phút',
      '9 giờ 00 phút',
      '6 giờ 00 phút',
      '12 giờ 15 phút',
    ],
    c: 1,
    e: 'Do tính chất đối xứng trái – phải qua đường thẳng đứng đi qua vạch 12 giờ và 6 giờ: kim phút ở vạch 12 giờ giữ nguyên, còn kim giờ chỉ hướng 3 giờ (bên phải) trong gương chính là ảnh đối xứng của vị trí 9 giờ (bên trái) trên đồng hồ thật. (Công thức nhanh: lấy 12 giờ trừ đi giờ trong gương: 12:00 - 3:00 = 9:00).',
  },
  {
    q: 'Đặt một ngọn nến đang cháy trước một tấm kính cửa sổ phẳng trong suốt trong một căn phòng hơi tối. Khi nhìn qua tấm kính, ta thấy ảnh của ngọn nến ở phía sau tấm kính. Nếu đưa một tờ bìa trắng ra đúng vị trí của ảnh ở phía sau tấm kính (không nhìn qua kính mà nhìn trực tiếp lên tờ bìa), trên tờ bìa có hiện lên hình ngọn nến không?',
    o: [
      'Có hiện rõ hình ngọn nến trên tờ bìa.',
      'Không hiện hình ngọn nến trên tờ bìa vì ảnh tạo bởi sự phản xạ trên mặt kính phẳng là ảnh ảo, không hứng được trên màn chắn.',
      'Tờ bìa bị ngọn nến ảo đốt cháy.',
      'Trên tờ bìa hiện lên 2 ngọn nến.',
    ],
    c: 1,
    e: 'Ảnh tạo bởi sự phản xạ trên tấm kính phẳng (gương phẳng) là ảnh ảo, chỉ quan sát được khi nhìn vào mặt phản xạ của kính chứ không hứng được trên màn chắn đặt ở vị trí ảnh.',
  },

  // MÀN 56 (Thông hiểu 51-60): Bóng tối, bóng nửa tối và các hiện tượng quang học
  {
    q: 'Đặt một quả bóng chắn sáng nằm giữa một bóng đèn LED nhỏ (coi như nguồn sáng hẹp/điểm sáng) và một bức tường trắng. Nếu ta di chuyển quả bóng lại gần bóng đèn hơn (xa bức tường hơn) thì kích thước vùng tối trên bức tường sẽ thay đổi như thế nào?',
    o: [
      'Vùng tối trên tường nhỏ lại.',
      'Vùng tối trên tường to ra (vì chùm tia sáng giới hạn đi qua mép quả bóng loe rộng ra với góc phân kì lớn hơn).',
      'Vùng tối trên tường không đổi kích thước.',
      'Vùng tối biến mất hoàn toàn.',
    ],
    c: 1,
    e: 'Theo đường truyền thẳng của chùm sáng phân kì từ đèn, khi vật cản càng gần nguồn sáng hẹp thì góc chắn sáng càng lớn, làm bóng tối in trên màn chắn phía sau càng lớn.',
  },
  {
    q: 'Một tia sáng chiếu tới gương phẳng G₁ hợp với mặt gương một góc 45°. Tia phản xạ từ gương G₁ lại chiếu tiếp tới gương phẳng G₂ đặt vuông góc với gương G₁ (hai mặt phản xạ quay vào nhau tạo góc 90°). Phương của tia phản xạ cuối cùng rời khỏi gương G₂ so với tia tới ban đầu có đặc điểm gì?',
    o: [
      'Vuông góc với tia tới ban đầu.',
      'Song song và ngược chiều với tia tới ban đầu.',
      'Trùng khít với mặt gương G₂.',
      'Hợp với tia tới ban đầu một góc 45°.',
    ],
    c: 1,
    e: 'Khi hai gương phẳng ghép vuông góc với nhau (90°), tia tới chiếu vào gương 1 với góc tới i₁ = 45° sẽ phản xạ sang gương 2 với góc tới i₂ = 90° - 45° = 45°. Tổng góc lệch qua hai lần phản xạ là 180°, nên tia phản xạ cuối cùng luôn song song và ngược chiều với tia tới ban đầu (nguyên lí của tấm phản quang đuôi xe đạp, xe máy).',
  },
  {
    q: 'Biển báo giao thông trên đường cao tốc và cọc tiêu ven đường thường được phủ một lớp sơn phản quang đặc biệt (chứa hàng triệu hạt vi lăng trụ hoặc gương góc vuông siêu nhỏ). Tại sao khi đèn pha ô tô chiếu vào trong đêm tối, người lái xe lại thấy biển báo sáng rực lên rất rõ?',
    o: [
      'Vì biển báo có lắp bình ắc quy phát điện.',
      'Vì cấu trúc phản quang hắt các tia sáng phản xạ quay ngược trở lại đúng hướng đèn pha và mắt của người lái xe thay vì tán xạ đi mất.',
      'Vì biển báo tự cháy trong đêm.',
      'Vì biển báo hút hết ánh sáng xung quanh.',
    ],
    c: 1,
    e: 'Vật liệu phản quang (retroreflector) sử dụng phản xạ định hướng ngược trở lại hướng nguồn sáng, giúp phần lớn ánh sáng đèn pha xe phản xạ thẳng về phía mắt tài xế.',
  },
  {
    q: 'Tại sao hiện tượng Nhật thực toàn phần tại một địa điểm trên Trái Đất chỉ kéo dài trong vài phút và chỉ quan sát được ở một dải đất hẹp, trong khi hiện tượng Nguyệt thực lại có thể quan sát được trên toàn bộ nửa cầu đêm của Trái Đất và kéo dài hàng giờ?',
    o: [
      'Vì Mặt Trăng to hơn Trái Đất.',
      'Vì kích thước Mặt Trăng nhỏ hơn Trái Đất nhiều (đường kính bằng khoảng 1/4 Trái Đất) nên vùng bóng tối của Mặt Trăng rơi xuống Trái Đất rất nhỏ; ngược lại bóng tối của Trái Đất phủ lên Mặt Trăng rất rộng lớn.',
      'Vì ánh sáng truyền chậm hơn vào ban đêm.',
      'Vì Mặt Trời chỉ chiếu sáng vài phút mỗi ngày.',
    ],
    c: 1,
    e: 'Đường kính Trái Đất lớn gấp gần 4 lần đường kính Mặt Trăng. Do đó chóp bóng tối của Mặt Trăng chạm tới mặt đất chỉ rộng vài trăm km, còn vùng bóng tối của Trái Đất tại quỹ đạo Mặt Trăng rất rộng.',
  },
  {
    q: 'Một điểm sáng S đặt trước gương phẳng G một đoạn 20 cm. Nếu dịch chuyển gương phẳng G lùi ra xa điểm sáng S thêm 10 cm theo phương vuông góc với mặt gương (giữ S cố định), thì ảnh S\' sẽ dịch chuyển đi một đoạn bằng bao nhiêu so với vị trí ảnh ban đầu?',
    o: ['10 cm', '20 cm', '30 cm', '40 cm'],
    c: 1,
    e: 'Ban đầu S cách gương 20 cm ⇒ ảnh S₁\' cách S một đoạn 2 × 20 = 40 cm. Khi gương lùi xa thêm 10 cm, S cách gương 30 cm ⇒ ảnh mới S₂\' cách S một đoạn 2 × 30 = 60 cm. Vì S cố định nên ảnh đã dịch chuyển đi một đoạn: 60 - 40 = 20 cm.',
  },
  {
    q: 'Khi vẽ sơ đồ đường truyền tia sáng từ một điểm sáng S phát ra, phản xạ trên gương phẳng tại điểm tới I rồi đi qua mắt người quan sát tại M, điểm tới I trên gương có thể tìm nhanh và chính xác nhất bằng cách nào?',
    o: [
      'Chọn bừa điểm chính giữa của tấm gương.',
      'Vẽ ảnh ảo S\' đối xứng với S qua gương, rồi nối đoạn thẳng S\'M cắt mặt gương tại đâu thì đó chính là điểm tới I.',
      'Kẻ từ S đường vuông góc xuống gương.',
      'Kẻ từ M đường vuông góc xuống gương.',
    ],
    c: 1,
    e: 'Vì mọi tia phản xạ đều có đường kéo dài đi qua ảnh ảo S\' nên tia phản xạ IM đi vào mắt M phải nằm trên đường thẳng S\'M. Giao điểm của S\'M với mặt gương chính là điểm tới I duy nhất thỏa mãn i = i\'.',
  },
  {
    q: 'Trong các vật dưới đây: (1) Mặt gương soi phẳng, (2) Tờ giấy báo in chữ, (3) Mặt tấm inox đánh bóng như gương, (4) Bức tường gạch thô. Những vật nào chủ yếu xảy ra hiện tượng phản xạ gương?',
    o: ['(1) và (2)', '(1) và (3)', '(2) và (4)', '(3) và (4)'],
    c: 1,
    e: 'Mặt gương soi phẳng (1) và tấm inox đánh bóng như gương (3) đều có bề mặt phẳng và nhẵn bóng nên xảy ra phản xạ gương; giấy báo và tường gạch thô xảy ra phản xạ khuếch tán.',
  },
  {
    q: 'Khi học bài vào buổi tối dưới ánh đèn bàn, tại sao ta nên dùng sách vở in trên giấy trắng hơi nhám (giấy chống lóa) thay vì giấy cán bóng loáng như mặt gương?',
    o: [
      'Vì giấy bóng loáng không in được chữ.',
      'Vì giấy cán bóng gây phản xạ gương làm chùm sáng từ đèn bàn hắt tập trung thẳng vào mắt gây chói và mỏi mắt; còn giấy nhám cho phản xạ khuếch tán dịu nhẹ theo mọi hướng.',
      'Vì giấy nhám tự phát sáng trong đêm.',
      'Vì giấy bóng làm chữ bị biến thành ảnh ảo.',
    ],
    c: 1,
    e: 'Giấy quá bóng gây hiện tượng phản xạ gương (chói lóa tại góc phản xạ bằng góc tới), gây hại và mỏi mắt khi đọc lâu.',
  },
  {
    q: 'Một tia sáng chiếu tới gương phẳng hợp với mặt gương góc α. Nếu góc phản xạ bằng 2 lần góc α đó (i\' = 2α) thì góc tới i bằng bao nhiêu độ?',
    o: ['30°', '45°', '60°', '75°'],
    c: 2,
    e: 'Ta có góc tới i = i\' = 2α. Mặt khác góc hợp bởi tia tới với mặt gương là α và với pháp tuyến là i nên α + i = 90° ⇒ α + 2α = 90° ⇒ α = 30° ⇒ góc tới i = 2 × 30° = 60°.',
  },
  {
    q: 'Trong kính tiềm vọng tiêu chuẩn gồm hai gương phẳng đặt song song với nhau và cùng nghiêng một góc 45° so với phương nằm ngang: khi một tia sáng từ vật ở xa truyền theo phương nằm ngang đi vào cửa sổ trên của kính, góc tới trên gương thứ nhất và góc phản xạ trên gương thứ hai lần lượt là:',
    o: [
      '30° và 30°',
      '45° và 45° (tia sáng ra khỏi kính truyền theo phương nằm ngang, song song và cùng chiều với tia sáng ban đầu)',
      '90° và 0°',
      '60° và 30°',
    ],
    c: 1,
    e: 'Vì mặt gương nghiêng 45° so với phương ngang nên tia sáng nằm ngang hợp với mặt gương góc 45° ⇒ góc tới i₁ = 90° - 45° = 45°. Tia phản xạ đi thẳng đứng xuống gương dưới với góc tới i₂ = 45° rồi phản xạ ra ngoài theo phương nằm ngang.',
  },

  // MÀN 57 (Vận dụng 61-70): Bài toán bóng của cột cờ, kích thước gương và góc quay
  {
    q: 'Vào một buổi sáng nắng đẹp, các tia sáng Mặt Trời chiếu xuống mặt sân phẳng nằm ngang dưới dạng chùm sáng song song. Cùng một thời điểm, một cái cọc thẳng đứng cao 1,5 m có bóng trên mặt sân dài 2,0 m; khi đó một cột cờ thẳng đứng bên cạnh có bóng trên mặt sân dài 8,0 m. Chiều cao của cột cờ là:',
    o: ['4,5 m', '6,0 m', '7,5 m', '10,0 m'],
    c: 1,
    e: 'Vì các tia sáng Mặt Trời song song với nhau nên tỉ số giữa chiều cao vật thẳng đứng và chiều dài bóng trên sân luôn bằng nhau (hai tam giác vuông đồng dạng): H / 8,0 = 1,5 / 2,0 ⇒ H = (1,5 × 8,0) / 2,0 = 6,0 m.',
  },
  {
    q: 'Một điểm sáng S đặt cách bức tường thẳng đứng một khoảng 3 m. Giữa điểm sáng S và bức tường, người ta đặt một đĩa chắn sáng hình tròn có đường kính 20 cm song song với bức tường và cách S một khoảng 1 m. Đường kính của vùng tối hình tròn in trên bức tường là:',
    o: ['40 cm', '60 cm', '80 cm', '30 cm'],
    c: 1,
    e: 'Áp dụng tính chất đường truyền thẳng của ánh sáng (tam giác đồng dạng có đỉnh tại S): khoảng cách từ S đến tường gấp 3 lần khoảng cách từ S đến đĩa chắn (3 m / 1 m = 3). Do đó đường kính vùng tối trên tường gấp 3 lần đường kính đĩa: D = 3 × 20 cm = 60 cm.',
  },
  {
    q: 'Một người cao 1,68 m đứng thẳng trước một gương phẳng treo thẳng đứng trên tường. Biết mắt người đó cách đỉnh đầu 8 cm. Để người đó có thể nhìn thấy toàn bộ ảnh của mình từ đỉnh đầu đến gót chân trong gương, thì chiều cao tối thiểu của chiếc gương phẳng cần dùng là bao nhiêu?',
    o: ['1,68 m', '0,84 m', '1,20 m', '0,42 m'],
    c: 1,
    e: 'Theo tính chất đường truyền tia sáng từ đỉnh đầu và gót chân phản xạ vào mắt (đường trung bình của tam giác có đỉnh tại mắt và đáy là ảnh toàn thân cao 1,68 m), chiều cao tối thiểu của gương phẳng treo thẳng đứng luôn bằng một nửa chiều cao của người: h_gương = 1,68 / 2 = 0,84 m.',
  },
  {
    q: 'Từ bài toán người cao 1,68 m (mắt cách đỉnh đầu 8 cm, tức mắt cách mặt đất 1,60 m) soi gương phẳng thẳng đứng ở câu trên: để nhìn thấy được tới tận gót chân của mình thì mép dưới của chiếc gương phải đặt cách mặt đất tối đa là bao nhiêu mét?',
    o: ['0,84 m', '0,80 m', '0,40 m', '1,00 m'],
    c: 1,
    e: 'Tia sáng từ gót chân (độ cao 0 m) phản xạ tại mép dưới gương rồi đi vào mắt (độ cao 1,60 m). Vì góc tới bằng góc phản xạ nên mép dưới của gương nằm đúng ở độ cao bằng một nửa độ cao từ đất đến mắt: h_dưới = 1,60 / 2 = 0,80 m.',
  },
  {
    q: 'Hai gương phẳng G₁ và G₂ đặt hợp với nhau một góc 60° (hai mặt phản xạ quay vào nhau). Một tia sáng SI chiếu tới gương G₁ với góc tới i₁ = 40°, sau khi phản xạ trên G₁ tại I thì truyền tiếp đến gặp gương G₂ tại J (biết tia IJ hướng vào phía góc nhọn giữa hai gương). Góc tới i₂ của tia sáng tại gương G₂ bằng bao nhiêu độ?',
    o: ['20°', '30°', '40°', '50°'],
    c: 0,
    e: 'Tại gương G₁: góc tới i₁ = 40° ⇒ góc hợp bởi tia phản xạ IJ và mặt gương G₁ là 90° - 40° = 50°. Xét tam giác tạo bởi điểm giao hai gương O, điểm I và điểm J (góc O = 60°, góc tại I = 50°): góc hợp bởi tia IJ với mặt gương G₂ là 180° - (60° + 50°) = 70°. Vậy góc tới tại gương G₂ là i₂ = 90° - 70° = 20°.',
  },
  {
    q: 'Một vật sáng đặt trước một gương phẳng cho ảnh cách vật 2,4 m. Nếu giữ vật đứng yên và dịch chuyển gương lại gần vật một đoạn 0,4 m theo phương vuông góc với mặt gương, thì lúc này ảnh mới cách vật bao nhiêu mét?',
    o: ['2,0 m', '1,6 m', '1,2 m', '0,8 m'],
    c: 1,
    e: 'Ban đầu ảnh cách vật 2,4 m ⇒ vật cách gương 2,4 / 2 = 1,2 m. Khi dịch gương lại gần vật 0,4 m thì khoảng cách mới từ vật đến gương là 1,2 - 0,4 = 0,8 m. Lúc này khoảng cách từ vật đến ảnh mới là 2 × 0,8 = 1,6 m.',
  },
  {
    q: 'Một người đang đi thẳng về phía một chiếc gương phẳng treo cố định trên tường với tốc độ 1,5 m/s. Ảnh của người đó trong gương chuyển động với tốc độ bằng bao nhiêu so với mặt gương và bằng bao nhiêu so với chính người đó?',
    o: [
      '1,5 m/s so với mặt gương và 1,5 m/s so với người đó.',
      '1,5 m/s so với mặt gương và 3,0 m/s so với người đó.',
      '3,0 m/s so với mặt gương và 3,0 m/s so với người đó.',
      '0 m/s vì ảnh đứng yên.',
    ],
    c: 1,
    e: 'Vì ảnh và người luôn cách đều gương phẳng nên mỗi giây người tiến lại gần gương 1,5 m thì ảnh cũng tiến lại gần gương 1,5 m (tốc độ so với gương là 1,5 m/s). Vì người và ảnh đi ngược chiều nhau nên tốc độ của ảnh so với người là 1,5 + 1,5 = 3,0 m/s.',
  },
  {
    q: 'Chiếu một tia sáng Mặt Trời hợp với phương ngang một góc 36° tới một gương phẳng thì thu được tia phản xạ có phương nằm ngang (chiều hướng về cùng phía với mặt phản xạ). Hỏi mặt gương phẳng phải đặt hợp với phương nằm ngang một góc nhỏ bằng bao nhiêu độ?',
    o: ['18°', '36°', '54°', '72°'],
    c: 0,
    e: 'Nếu tia phản xạ nằm ngang quay ngược về phía nguồn sáng thì góc giữa tia tới và tia phản xạ là 36° ⇒ góc tới i = 18° ⇒ pháp tuyến hợp với phương ngang 18° (hoặc nếu tia phản xạ tiếp tục đi về phía trước theo phương ngang thì mặt gương đóng vai trò đường phân giác tạo góc 36° / 2 = 18° so với phương ngang). Trong trường hợp mặt gương nghiêng góc α = 18° so với phương ngang thì tia tới lệch góc 2α = 36° sẽ cho tia phản xạ nằm ngang.',
  },
  {
    q: 'Trên mặt bàn nằm ngang có một vũng nước nhỏ (đóng vai trò như một gương phẳng nằm ngang). Một học sinh có mắt ở độ cao 1,5 m so với mặt đất, đứng cách vũng nước 2,0 m theo phương ngang, nhìn vào tâm vũng nước thì vừa vặn thấy ảnh đỉnh của một ngọn đèn đường nằm trên cùng đường thẳng ở phía bên kia vũng nước và cách vũng nước 8,0 m. Độ cao của ngọn đèn đường là:',
    o: ['4,5 m', '6,0 m', '7,5 m', '8,0 m'],
    c: 1,
    e: 'Do góc tới bằng góc phản xạ nên góc hợp bởi tia tới với mặt nước bằng góc hợp bởi tia phản xạ với mặt nước. Hai tam giác vuông (đèn – vũng nước và mắt – vũng nước) đồng dạng với tỉ số cạnh đáy là 8,0 / 2,0 = 4. Vậy độ cao ngọn đèn gấp 4 lần độ cao mắt: H = 4 × 1,5 = 6,0 m.',
  },
  {
    q: 'Khi quan sát một chiếc đồng hồ điện tử hiện số (loại nét chữ LED 7 đoạn) qua một gương phẳng đặt đối diện, nếu trên mặt đồng hồ thật đang hiện giờ là "12:51" thì hình ảnh nhìn thấy trong gương phẳng sẽ giống với con số chỉ mấy giờ?',
    o: ['12:51', '15:21', '12:21', '21:51'],
    c: 0,
    e: 'Trên màn hình LED 7 đoạn chuẩn: chữ số 1, chữ số 2 và chữ số 5 có tính đối xứng gương đặc biệt (số 2 khi lật ngược trái – phải qua gương sẽ biến thành số 5, và số 5 lật qua gương biến thành số 2). Do đó dãy số "12:51" khi đảo thứ tự từ phải sang trái và lật từng chữ số qua gương: (1→1)(5→2):(2→5)(1→1) lại chính là "12:51"!',
  },

  // MÀN 58 (Vận dụng 71-80): Thực hành thiết kế quang học & vận dụng thực tế
  {
    q: 'Một chùm sáng Mặt Trời chiếu xiên góc 60° so với mặt đất nằm ngang. Một cột điện thẳng đứng cao 6 m sẽ tạo ra bóng trên mặt đất có chiều dài bằng bao nhiêu? (Cho biết trong tam giác vuông có góc 60°, cạnh kề góc 60° bằng cạnh đối chia cho √3 ≈ 1,732).',
    o: ['Khoảng 3,46 m', 'Khoảng 6,00 m', 'Khoảng 10,39 m', 'Khoảng 3,00 m'],
    c: 0,
    e: 'Tia sáng hợp với mặt đất góc 60° nên chiều cao cột (6 m) là cạnh đối diện góc 60°, chiều dài bóng L là cạnh kề góc 60°. Ta có L = 6 / 1,732 ≈ 3,46 m.',
  },
  {
    q: 'Một học sinh muốn thiết kế một hộp "Camera lỗ kim" (buồng tối có một lỗ kim rất nhỏ ở mặt trước và một màn giấy mờ ở mặt sau cách lỗ kim 15 cm) để quan sát ảnh của một ngọn nến cao 10 cm đặt trước lỗ kim 30 cm. Dựa vào định luật truyền thẳng của ánh sáng, ảnh của ngọn nến hiện trên màn giấy mờ sẽ có đặc điểm gì?',
    o: [
      'Cùng chiều với ngọn nến và cao 10 cm.',
      'Ngược chiều với ngọn nến (lộn đầu xuống dưới) và có chiều cao bằng 5 cm.',
      'Ngược chiều với ngọn nến và cao 20 cm.',
      'Không có ảnh trên màn giấy mờ.',
    ],
    c: 1,
    e: 'Tia sáng từ đỉnh ngọn nến truyền thẳng qua lỗ kim xuống phía dưới màn, tia từ chân ngọn nến qua lỗ kim lên phía trên màn nên ảnh bị lộn ngược. Theo tỉ số tam giác đồng dạng: h_ảnh / h_nến = 15 / 30 = 1/2 ⇒ h_ảnh = 10 / 2 = 5 cm.',
  },
  {
    q: 'Một căn phòng có bức tường phía sau lưng một học sinh đang ngồi. Học sinh ngồi cách chiếc gương phẳng vuông (cạnh 40 cm) treo trên bức tường trước mặt một khoảng 1,0 m, còn bức tường phía sau lưng cách gương phẳng một khoảng 3,0 m. Khi đặt mắt nhìn chính diện vào gương phẳng, bề rộng vùng bức tường phía sau lưng mà học sinh đó nhìn thấy được ở trong gương là:',
    o: ['40 cm', '80 cm', '120 cm (1,2 m)', '160 cm (1,6 m)'],
    c: 2,
    e: 'Xét từ ảnh ảo của mắt M\' nằm sau gương 1,0 m nhìn qua khung gương rộng 40 cm tới bức tường phía sau (cách gương 3,0 m, tức cách M\' một khoảng 1,0 + 3,0 = 4,0 m — hoặc nếu học sinh ngồi cách gương 1,0 m và tường sau lưng cách học sinh 2,0 m tức cách gương 3,0 m): Tỉ số khoảng cách từ M\' đến gương là 1,0 m; nếu tường đặt đúng vị trí học sinh (cách gương 1,0 m, cách M\' 2,0 m) thì thấy rộng 80 cm; với tường cách M\' 3,0 m (tức tường cách gương 2,0 m, sau lưng học sinh 1,0 m) thì bề rộng nhìn thấy là 3 × 40 = 120 cm.',
  },
  {
    q: 'Chiếu một tia sáng SI cố định tới một gương phẳng với góc tới i = 35°. Nếu muốn tia phản xạ quay đi một góc 20° so với tia phản xạ ban đầu (sao cho góc hợp bởi tia tới và tia phản xạ tăng lên), ta cần quay gương phẳng quanh điểm tới I một góc bao nhiêu độ?',
    o: ['Quay 5°', 'Quay 10°', 'Quay 20°', 'Quay 40°'],
    c: 1,
    e: 'Khi gương phẳng quay đi một góc α thì tia phản xạ quay đi một góc 2α. Để tia phản xạ quay đi một góc 20° thì cần quay gương một góc α = 20° / 2 = 10°.',
  },
  {
    q: 'Hai điểm sáng S₁ và S₂ đặt trước một gương phẳng G. Khi quan sát trong gương phẳng, ta thấy hai ảnh ảo S₁\' và S₂\' cách nhau 15 cm. Khoảng cách thực tế giữa hai điểm sáng S₁ và S₂ ở ngoài không khí là bao nhiêu?',
    o: ['7,5 cm', '15 cm', '30 cm', '22,5 cm'],
    c: 1,
    e: 'Phép đối xứng qua mặt phẳng gương bảo toàn mọi khoảng cách giữa các điểm, do đó khoảng cách giữa hai ảnh S₁\'S₂\' luôn bằng đúng khoảng cách giữa hai điểm sáng thật S₁S₂ = 15 cm.',
  },
  {
    q: 'Vào ban đêm, khi đi xe ô tô qua đoạn đường có vũng nước mưa trên mặt đường nhựa: nếu người lái xe ngồi trên xe nhìn xuống mặt đường phía trước (đèn pha của chính xe mình chiếu ra phía trước), vùng có vũng nước sẽ trông sáng hơn hay tối hơn mặt đường nhựa khô xung quanh?',
    o: [
      'Vùng vũng nước trông SÁNG HƠN mặt đường nhựa khô.',
      'Vùng vũng nước trông TỐI ĐEN HƠN mặt đường nhựa khô xung quanh.',
      'Hai vùng sáng y hệt nhau.',
      'Vũng nước phát ra ánh sáng cầu vồng.',
    ],
    c: 1,
    e: 'Đèn pha chiếu xiên về phía trước: trên mặt nước phẳng của vũng nước xảy ra phản xạ gương nên các tia sáng đều bị hắt tiếp ra phía trước (xa khỏi mắt tài xế), không có tia nào quay lại mắt nên vũng nước trông tối đen; còn mặt đường nhựa nhám gây phản xạ khuếch tán nên có một phần ánh sáng hắt ngược lại mắt tài xế.',
  },
  {
    q: 'Ngược lại với câu trên, nếu một người đi bộ đi NGƯỢC CHIỀU với chiếc ô tô đang bật đèn pha trên đoạn đường có vũng nước mưa đó, thì người đi bộ sẽ thấy vùng vũng nước sáng hơn hay tối hơn mặt đường nhựa xung quanh?',
    o: [
      'Người đi bộ đối diện thấy vũng nước CHÓI SÁNG RỰC lên (sáng hơn hẳn mặt đường nhựa xung quanh).',
      'Người đi bộ thấy vũng nước tối đen.',
      'Người đi bộ không nhìn thấy ánh sáng đèn pha.',
      'Vũng nước hấp thụ hết ánh sáng.',
    ],
    c: 0,
    e: 'Đối với người đi ngược chiều ở phía trước ô tô, chùm tia phản xạ gương từ mặt vũng nước hắt thẳng về phía trước đi trực tiếp vào mắt người đi bộ, làm vũng nước lóa sáng rực lên.',
  },
  {
    q: 'Trong nhà máy điện mặt trời kiểu tháp nhiệt (Solar Power Tower), hàng nghìn tấm gương phẳng lớn (heliostat) được đặt trên mặt đất xung quanh một tháp thu nhiệt cao ở trung tâm. Khi Mặt Trời di chuyển trên bầu trời từ sáng đến chiều, hệ thống máy tính điều khiển các tấm gương phẳng này phải làm gì?',
    o: [
      'Giữ các tấm gương đứng yên cố định suốt cả ngày.',
      'Liên tục xoay góc nghiêng của từng tấm gương theo vị trí Mặt Trời sao cho góc phản xạ luôn hướng chùm tia phản xạ hội tụ chính xác vào đỉnh tháp thu nhiệt.',
      'Úp mặt gương xuống đất vào buổi trưa.',
      'Phun nước làm mờ mặt gương.',
    ],
    c: 1,
    e: 'Vì hướng tia tới từ Mặt Trời thay đổi liên tục trong ngày, các tấm gương phải xoay theo định luật phản xạ ánh sáng (i\' = i) để tia phản xạ luôn hướng cố định về đỉnh tháp trung tâm.',
  },
  {
    q: 'Một con mèo ngồi trước một gương phẳng đặt thẳng đứng, cách gương 1,2 m. Một con chuột chạy dọc theo một đường thẳng song song với mặt gương và cách gương 0,4 m. Khi con mèo, con chuột và ảnh của con mèo nằm trên cùng một đường thẳng vuông góc với gương thì khoảng cách từ con chuột đến ảnh của con mèo trong gương là:',
    o: ['0,8 m', '1,2 m', '1,6 m', '2,0 m'],
    c: 2,
    e: 'Con mèo cách gương 1,2 m nên ảnh của con mèo nằm ở phía sau gương 1,2 m. Con chuột ở phía trước gương 0,4 m. Vậy khoảng cách từ con chuột đến ảnh của con mèo là: 0,4 + 1,2 = 1,6 m.',
  },
  {
    q: 'Trong các phòng tập múa, phòng tập thể hình hoặc các cửa hàng thời trang có diện tích nhỏ, các kiến trúc sư thường lắp một tấm gương phẳng lớn phủ kín cả một bức tường. Tác dụng quang học chính của thiết kế này là gì?',
    o: [
      'Làm giảm nhiệt độ trong phòng.',
      'Nhờ tạo ra ảnh ảo đối xứng của toàn bộ căn phòng ở phía sau gương với kích thước bằng vật thật, làm người nhìn có cảm giác không gian căn phòng rộng gấp đôi và sáng sủa hơn.',
      'Làm ngăn chặn âm thanh trong phòng.',
      'Tạo ra hiện tượng nhật thực.',
    ],
    c: 1,
    e: 'Gương phẳng lớn tạo ảnh ảo của cả căn phòng có chiều sâu bằng đúng chiều rộng thật của phòng, mở rộng không gian thị giác lên gấp đôi và phản xạ ánh sáng giúp phòng sáng hơn.',
  },

  // MÀN 59 (Vận dụng 81-90): Vận dụng nâng cao về quỹ đạo tia sáng và hệ gương
  {
    q: 'Hai gương phẳng G₁ và G₂ đặt song song và quay mặt phản xạ vào nhau, cách nhau một khoảng L = 1,0 m. Một điểm sáng S đặt ở giữa hai gương, cách gương G₁ là 0,4 m và cách gương G₂ là 0,6 m. Khoảng cách giữa hai ảnh ảo đầu tiên S₁\' (tạo bởi sự phản xạ lần đầu trên G₁) và S₂\' (tạo bởi sự phản xạ lần đầu trên G₂) là bao nhiêu?',
    o: ['1,0 m', '1,6 m', '2,0 m', '2,4 m'],
    c: 2,
    e: 'Ảnh S₁\' nằm sau gương G₁ một đoạn 0,4 m. Ảnh S₂\' nằm sau gương G₂ một đoạn 0,6 m. Khoảng cách giữa S₁\' và S₂\' bằng: 0,4 m + khoảng cách giữa hai gương (1,0 m) + 0,6 m = 2,0 m. (Tổng quát: luôn bằng 2L = 2,0 m không phụ thuộc vị trí của S giữa hai gương!).',
  },
  {
    q: 'Một tia sáng chiếu tới gương phẳng G₁ với góc tới 30°. Để tia phản xạ sau khi rời gương G₁ chiếu tới gương phẳng G₂ rồi phản xạ trên G₂ tạo thành tia sáng quay ngược trở lại theo đúng đường truyền ban đầu (trùng với đường truyền trên G₁), thì gương G₂ phải được đặt như thế nào so với tia phản xạ từ G₁?',
    o: [
      'Song song với tia phản xạ từ G₁.',
      'Vuông góc (90°) với tia phản xạ từ G₁ (khi đó góc tới trên gương G₂ bằng 0° nên tia sáng tự phản xạ ngược trở lại theo đường cũ).',
      'Nghiêng góc 30° so với tia phản xạ từ G₁.',
      'Song song với gương G₁.',
    ],
    c: 1,
    e: 'Muốn một tia sáng phản xạ ngược trở lại theo đúng đường truyền tới của chính nó trên một gương phẳng, tia sáng đó phải chiếu vuông góc với mặt gương (góc tới i = 0°).',
  },
  {
    q: 'Một điểm sáng S chuyển động đều với tốc độ 2 m/s theo phương hợp với mặt một gương phẳng cố định một góc 30° (tiến lại gần gương). Tốc độ của ảnh S\' so với điểm sáng S theo phương vuông góc với mặt gương là:',
    o: ['1 m/s', '2 m/s', '3 m/s', '4 m/s'],
    c: 1,
    e: 'Vì S tiến lại gần gương theo hướng hợp với mặt gương góc 30° nên tốc độ tiến lại gần mặt gương theo phương vuông góc với gương là: v_⊥ = v × sin(30°) = 2 × 0,5 = 1 m/s. Ảnh S\' cũng tiến lại gần mặt gương với tốc độ 1 m/s theo chiều ngược lại, nên tốc độ của S\' so với S là 1 + 1 = 2 m/s.',
  },
  {
    q: 'Một cây gậy thẳng đứng AB cao 1,2 m được đặt trước một bóng đèn nhỏ S treo ở độ cao 3,6 m so với mặt đất. Biết khoảng cách theo phương ngang từ chân cột đèn đến cây gậy AB là 2,0 m. Chiều dài bóng của cây gậy AB in trên mặt đất nằm ngang là:',
    o: ['0,8 m', '1,0 m', '1,2 m', '1,5 m'],
    c: 1,
    e: 'Gọi chiều dài bóng của cây gậy trên mặt đất là x (m). Theo định lí tam giác đồng dạng tạo bởi tia sáng đi từ đèn S (cao 3,6 m) sượt qua đỉnh gậy (cao 1,2 m) chạm đất: x / (x + 2,0) = 1,2 / 3,6 = 1 / 3 ⇒ 3x = x + 2,0 ⇒ 2x = 2,0 ⇒ x = 1,0 m.',
  },
  {
    q: 'Tại sao khi đi vào một căn phòng tối hoàn toàn (không có bất kỳ nguồn sáng nào lọt vào), dù ta mở to mắt bình thường nhưng không thể nhìn thấy bất kỳ đồ vật nào trong phòng, kể cả một tờ giấy trắng tinh?',
    o: [
      'Vì tờ giấy trắng tự chuyển thành màu đen trong bóng tối.',
      'Vì ta chỉ nhìn thấy một vật khi có ánh sáng từ vật đó truyền vào mắt ta; tờ giấy trắng không phải là nguồn tự phát sáng và trong phòng tối không có ánh sáng chiếu tới nó để phản xạ vào mắt.',
      'Vì không khí trong phòng tối không truyền được ánh sáng.',
      'Vì mắt người ngừng hoạt động khi trời tối.',
    ],
    c: 1,
    e: 'Điều kiện để mắt nhìn thấy một vật là phải có ánh sáng từ vật đó đi vào mắt. Tờ giấy là vật được chiếu sáng, khi không có nguồn sáng chiếu tới thì không có ánh sáng phản xạ từ giấy vào mắt.',
  },
  {
    q: 'Một chiếc gương phẳng hình tròn đặt nằm ngang trên mặt bàn ở chính giữa căn phòng có trần nhà phẳng nằm ngang cao 3,0 m. Một bóng đèn nhỏ treo ở chính tâm trần nhà, thẳng đứng phía trên tâm gương ở độ cao 3,0 m (cách gương 3,0 m). Nếu gương có đường kính 20 cm thì vùng sáng phản xạ từ gương chiếu lên trần nhà là một hình tròn có đường kính bằng bao nhiêu?',
    o: ['20 cm', '40 cm', '60 cm', '80 cm'],
    c: 1,
    e: 'Ảnh ảo S\' của bóng đèn S nằm ở phía dưới gương một khoảng 3,0 m. Chùm tia phản xạ từ mép gương (đường kính 20 cm, cách S\' là 3,0 m) loe rộng lên tới trần nhà (cách gương 3,0 m, tức cách S\' là 3,0 + 3,0 = 6,0 m). Theo tam giác đồng dạng: D_trần / D_gương = 6,0 / 3,0 = 2 ⇒ D_trần = 2 × 20 cm = 40 cm.',
  },
  {
    q: 'Một học sinh đứng trước gương phẳng ở khoảng cách 2 m để chụp ảnh bản thân mình trong gương bằng máy ảnh (cầm ngay ngang ngực). Để ảnh chụp của mình trong gương được rõ nét nhất, học sinh đó phải chỉnh ống kính máy ảnh lấy nét ở khoảng cách bao nhiêu mét?',
    o: [
      'Lấy nét ở khoảng cách 2 m (bằng khoảng cách từ máy ảnh đến mặt gương).',
      'Lấy nét ở khoảng cách 4 m (bằng khoảng cách từ máy ảnh đến ảnh ảo của mình ở phía sau gương).',
      'Lấy nét ở khoảng cách 1 m.',
      'Lấy nét ở khoảng cách 0 m.',
    ],
    c: 1,
    e: 'Các tia sáng phản xạ từ gương đi vào ống kính máy ảnh có đường kéo dài xuất phát từ ảnh ảo nằm sau gương 2 m. Do đó khoảng cách quang học từ máy ảnh (cách gương 2 m) đến ảnh ảo là 2 + 2 = 4 m.',
  },
  {
    q: 'Nếu chiếu một tia sáng tới gương phẳng sao cho góc hợp bởi tia tới và mặt gương bằng 1/3 góc hợp bởi tia tới và tia phản xạ, thì góc tới i bằng bao nhiêu độ?',
    o: ['36°', '45°', '54°', '60°'],
    c: 2,
    e: 'Gọi góc tới là i. Khi đó góc giữa tia tới và mặt gương là (90° - i), còn góc giữa tia tới và tia phản xạ là 2i. Theo đề bài: 90° - i = (1/3) × 2i ⇒ 270° - 3i = 2i ⇒ 5i = 270° ⇒ i = 54°.',
  },
  {
    q: 'Khoảng cách từ Trái Đất đến Mặt Trăng là khoảng 384.000 km. Để đo chính xác khoảng cách này đến từng xentimét, các tàu vũ trụ Apollo đã đặt lên bề mặt Mặt Trăng các tấm gương phản xạ góc. Từ Trái Đất, các nhà khoa học bắn một xung tia laser cực mạnh lên tấm gương đó và thu tia laser phản xạ trở về. Biết tốc độ ánh sáng trong chân không là 300.000 km/s. Thời gian từ lúc bắn xung laser đến lúc nhận lại tia phản xạ tại Trái Đất là khoảng:',
    o: ['0,64 giây', '1,28 giây', '2,56 giây', '5,12 giây'],
    c: 2,
    e: 'Tia laser phải đi từ Trái Đất lên Mặt Trăng rồi phản xạ từ Mặt Trăng về lại Trái Đất (quãng đường 2d = 2 × 384.000 = 768.000 km). Thời gian đi và về: t = 768.000 / 300.000 = 2,56 giây.',
  },
  {
    q: 'Khi quan sát bóng của một chiếc máy bay trên mặt đất: khi máy bay đang đỗ trên đường băng dưới nắng trưa, nó tạo ra bóng đen rất rõ trên mặt đường băng; nhưng khi máy bay bay ở độ cao 10 km trên bầu trời, ta không còn thấy bóng tối của máy bay trên mặt đất nữa. Vì sao?',
    o: [
      'Vì khi bay lên cao máy bay trở nên trong suốt.',
      'Vì Mặt Trời là một nguồn sáng rất rộng lớn; vùng tối hình nón phía sau máy bay đã kết thúc lơ lửng trên không trung ở độ cao vài kilômét, chỉ còn vùng nửa tối cực kì mờ nhạt lan rộng khi tới mặt đất.',
      'Vì ánh sáng Mặt Trời bị gió thổi bay.',
      'Vì mây luôn che kín máy bay.',
    ],
    c: 1,
    e: 'Vì đường kính biểu kiến của Mặt Trời khá lớn (nguồn sáng rộng lớn hơn máy bay nhiều) nên vùng bóng tối hoàn toàn phía sau máy bay có dạng hình nón thu nhọn dần và kết thúc ở khoảng cách chừng 100 lần kích thước máy bay (~3–5 km), không chạm tới mặt đất khi máy bay ở độ cao 10 km.',
  },

  // MÀN 60 (Vận dụng nâng cao / Thử thách tổng hợp 91-100): Tháp Ánh Sáng
  {
    q: 'Hai gương phẳng G₁ và G₂ có mặt phản xạ hợp với nhau một góc α. Một tia sáng chiếu tới gương G₁, phản xạ sang gương G₂ rồi phản xạ ra ngoài. Biết tia tới gương G₁ và tia phản xạ ra khỏi gương G₂ cắt nhau tạo thành góc lệch 120° (tức hướng truyền của tia sáng đã bị quay đi một góc 120° sau hai lần phản xạ). Góc α hợp bởi hai mặt gương bằng bao nhiêu độ?',
    o: ['30°', '45°', '60°', '75°'],
    c: 2,
    e: 'Theo định lí quang hình học về hệ hai gương phẳng hợp với nhau góc α: Sau hai lần phản xạ liên tiếp trên hai gương, góc lệch D giữa phương của tia tới ban đầu và tia phản xạ cuối cùng luôn bằng 2α (không phụ thuộc góc tới ban đầu). Vì góc lệch D = 120° nên 2α = 120° ⇒ α = 60°.',
  },
  {
    q: 'Một người cao 1,6 m đứng dưới một ngọn đèn đường cao 4,0 m. Người đó đi bộ thẳng đều ra xa chân cột đèn với tốc độ v = 1,2 m/s. Hỏi bóng của đỉnh đầu người đó in trên mặt đất chuyển động với tốc độ bằng bao nhiêu?',
    o: ['1,2 m/s', '1,8 m/s', '2,0 m/s', '3,0 m/s'],
    c: 2,
    e: 'Sau thời gian t, người đi được đoạn x = v × t cách chân cột đèn. Gọi y là khoảng cách từ chân cột đèn đến bóng của đỉnh đầu trên mặt đất. Theo định lí tam giác đồng dạng: (y - x) / y = 1,6 / 4,0 = 2 / 5 ⇒ 5y - 5x = 2y ⇒ 3y = 5x ⇒ y = (5/3)x. Suy ra tốc độ của bóng đỉnh đầu gấp 5/3 tốc độ của người: v_bóng = (5/3) × 1,2 = 2,0 m/s.',
  },
  {
    q: 'Hai điểm A và B nằm ở cùng một phía đối với một gương phẳng G. Biết A cách gương một khoảng 20 cm, B cách gương một khoảng 60 cm, và khoảng cách giữa hai hình chiếu vuông góc H, K của A và B lên mặt gương là HK = 60 cm. Một tia sáng đi từ A tới phản xạ trên gương tại điểm tới I rồi đi qua B. Độ dài đường đi của tia sáng (AI + IB) bằng bao nhiêu xentimét?',
    o: ['80 cm', '90 cm', '100 cm', '120 cm'],
    c: 2,
    e: 'Gọi A\' là ảnh đối xứng của A qua gương (A\'H = AH = 20 cm, nằm phía sau gương). Vì IA = IA\' và các điểm A\', I, B thẳng hàng nên tổng quãng đường ánh sáng đi là: AI + IB = A\'I + IB = A\'B. Xét tam giác vuông có cạnh góc vuông thứ nhất là HK = 60 cm, cạnh góc vuông thứ hai là (A\'H + BK) = 20 + 60 = 80 cm. Theo định lí Pythagore: A\'B = √(60² + 80²) = 100 cm.',
  },
  {
    q: 'Từ bài toán tia sáng đi từ A (cách gương 20 cm) phản xạ tại I trên gương rồi tới B (cách gương 60 cm) với HK = 60 cm ở câu trên, điểm tới I nằm cách chân đường vuông góc H (của điểm A trên gương) một khoảng HI bằng bao nhiêu xentimét?',
    o: ['12 cm', '15 cm', '20 cm', '30 cm'],
    c: 1,
    e: 'Hai tam giác vuông A\'HI và BKI đồng dạng nên: HI / KI = A\'H / BK = 20 / 60 = 1 / 3 ⇒ KI = 3 × HI. Mặt khác HI + KI = HK = 60 cm ⇒ 4 × HI = 60 cm ⇒ HI = 15 cm.',
  },
  {
    q: 'Một học sinh cao 1,50 m đứng trước một gương phẳng treo thẳng đứng trên tường ở khoảng cách 1,0 m và thấy vừa đủ ảnh toàn thân của mình trong gương (gương cao 0,75 m). Nếu học sinh này lùi ra xa gương đến khoảng cách 3,0 m mà không thay đổi tư thế đứng và vị trí gương, thì lúc này học sinh sẽ nhìn thấy phần nào của ảnh mình trong gương?',
    o: [
      'Chỉ còn nhìn thấy 1/3 cơ thể vì đứng xa quá.',
      'Nhìn thấy rộng gấp 3 lần cơ thể.',
      'Vẫn nhìn thấy vừa khít toàn bộ cơ thể từ đỉnh đầu đến gót chân như lúc đứng ở 1,0 m (chiều cao tối thiểu của gương phẳng thẳng đứng chỉ phụ thuộc vào chiều cao người chứ không phụ thuộc khoảng cách đứng xa hay gần gương!).',
      'Không còn nhìn thấy gì trong gương.',
    ],
    c: 2,
    e: 'Trong tam giác có đỉnh tại mắt M và đáy là ảnh toàn thân A\'B\', gương phẳng luôn nằm trên đường trung bình (vì khoảng cách từ M đến gương luôn bằng khoảng cách từ gương đến A\'B\'). Do đó dù đứng cách gương 1 m hay 3 m, gương cao bằng một nửa chiều cao người vẫn cho thấy vừa khít toàn thân!',
  },
  {
    q: 'Vào thế kỉ thứ III trước Công nguyên, nhà bác học Archimedes đã đo hoặc ước tính kích thước thiên văn, và cùng thời đó nhà bác học Eratosthenes đã tính được chu vi Trái Đất dựa vào định luật truyền thẳng của ánh sáng Mặt Trời: Vào đúng trưa ngày Hạ chí, tại thành phố Syene ánh sáng Mặt Trời chiếu thẳng đứng xuống tận đáy một cái giếng sâu (góc bóng = 0°); cùng lúc đó tại thành phố Alexandria cách Syene 800 km về phía Bắc, một cột đá thẳng đứng tạo ra bóng nghiêng một góc 7,2° so với phương thẳng đứng. Từ số liệu này, chu vi một vòng Trái Đất (ứng với 360°) được tính ra là:',
    o: ['20.000 km', '36.000 km', '40.000 km', '48.000 km'],
    c: 2,
    e: 'Góc ở tâm Trái Đất chắn cung 800 km bằng góc lệch của tia nắng là 7,2° (hai góc đồng vị vì chùm tia sáng Mặt Trời song song). Vì 360° / 7,2° = 50 lần, nên chu vi Trái Đất là: 50 × 800 km = 40.000 km (cực kì sát với số đo hiện đại 40.075 km!).',
  },
  {
    q: 'Một căn phòng có chiều cao từ sàn đến trần là 3,2 m. Trên sàn nhà đặt một gương phẳng nằm ngang. Một điểm sáng S bắt đầu rơi thẳng đứng từ trần nhà xuống phía mặt gương với tốc độ trung bình 2,0 m/s trong 1,0 giây đầu tiên. Hỏi ở thời điểm t = 1,0 giây đó, khoảng cách giữa điểm sáng S và ảnh S\' của nó qua gương phẳng là bao nhiêu mét?',
    o: ['1,2 m', '2,4 m', '3,2 m', '4,4 m'],
    c: 1,
    e: 'Trong 1,0 giây đầu, điểm sáng S đi xuống được đoạn s = 2,0 × 1,0 = 2,0 m. Khi đó độ cao của S so với mặt gương trên sàn nhà là: h = 3,2 - 2,0 = 1,2 m. Khoảng cách giữa S và ảnh đối xứng S\' của nó qua gương là: 2h = 2 × 1,2 = 2,4 m.',
  },
  {
    q: 'Chiếu một tia sáng SI theo phương nằm ngang tới một gương phẳng G đang đặt nghiêng góc 45° so với phương ngang (tia phản xạ đi thẳng đứng lên trên). Nếu ta giữ nguyên tia tới SI và cho gương phẳng quay đều quanh điểm tới I với tốc độ góc 5 độ/giây, thì tia phản xạ IR sẽ quay với tốc độ góc bằng bao nhiêu?',
    o: ['2,5 độ/giây', '5 độ/giây', '10 độ/giây', '20 độ/giây'],
    c: 2,
    e: 'Vì khi gương quay góc α thì tia phản xạ quay góc 2α trong cùng khoảng thời gian, nên tốc độ góc của tia phản xạ luôn gấp đôi tốc độ góc của gương: ω_px = 2 × 5 = 10 độ/giây.',
  },
  {
    q: 'Ba gương phẳng G₁, G₂, G₃ được ghép tạo thành ba mặt bên của một hình lăng trụ tam giác đều (góc giữa hai gương bất kì đều bằng 60°, các mặt phản xạ quay vào bên trong). Một tia sáng nằm trong mặt phẳng tiết diện vuông góc với các cạnh lăng trụ chiếu tới mặt gương G₁ dưới góc tới i₁ = 30°, sau đó phản xạ liên tiếp lên G₂ rồi G₃. Sau khi phản xạ lần thứ 3 trên gương G₃, tia sáng sẽ có đặc điểm gì?',
    o: [
      'Đi ra ngoài khỏi hệ gương.',
      'Trùng khít với đường truyền ban đầu và lặp lại chu trình khép kín thành một tam giác đều bên trong 3 gương.',
      'Vuông góc với mặt gương G₁.',
      'Bị tắt hoàn toàn.',
    ],
    c: 1,
    e: 'Khi i₁ = 30°, tia sáng hợp với mặt gương G₁ góc 60°. Do tam giác tạo bởi 3 gương là tam giác đều (các góc đều 60°), tia phản xạ tạo với 3 mặt gương một tam giác đều nội tiếp có góc tới tại cả 3 gương đều bằng 30°, khép kín đường truyền tuần hoàn.',
  },
  {
    q: 'Tổng hợp kiến thức Tháp Ánh Sáng: Phát biểu nào sau đây là ĐÚNG NHẤT khi tổng kết các quy luật quang học lớp 7?',
    o: [
      'Ảnh của vật tạo bởi gương phẳng là ảnh thật, ngược chiều và bằng vật.',
      'Trong môi trường trong suốt và đồng tính ánh sáng truyền thẳng; khi gặp gương phẳng ánh sáng phản xạ theo định luật i\' = i và tạo ra ảnh ảo đối xứng với vật qua mặt phẳng gương.',
      'Hiện tượng phản xạ khuếch tán không tuân theo định luật phản xạ ánh sáng tại từng điểm tới.',
      'Nhật thực xảy ra khi Trái Đất che khuất Mặt Trăng.',
    ],
    c: 1,
    e: 'Đây là toàn bộ nội dung cốt lõi của chương Ánh sáng KHTN 7: Định luật truyền thẳng ánh sáng, Định luật phản xạ ánh sáng (i\' = i) và tính chất ảnh ảo đối xứng qua gương phẳng.',
  },
];

export const WORLD_6_QUESTIONS: Question[] = buildWorldQuestions(
  6,
  'Sự truyền ánh sáng, phản xạ ánh sáng và ảnh qua gương phẳng',
  RAW_W6
);
