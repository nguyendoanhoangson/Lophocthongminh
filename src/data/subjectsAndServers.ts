import {
  SubjectDefinition,
  ServerBackground,
  GameServerRoom,
  WardrobeOption,
  WorldMetadata,
  Question,
  SubjectId
} from '../types/game';
import { WORLDS } from './worlds';

export const BOY_EXPLORER_IMAGE = '/src/assets/images/kid_explorer_boy_1796049695820.jpg';
export const GIRL_EXPLORER_IMAGE = '/src/assets/images/kid_explorer_girl_1796049697686.jpg';
export const BG_OCEAN_IMAGE = '/src/assets/images/server_bg_ocean_1796049696133.jpg';
export const BG_FOREST_IMAGE = '/src/assets/images/server_bg_forest_1796049697815.jpg';
export const BG_SPACE_IMAGE = '/src/assets/images/server_bg_space_1796049698553.jpg';
export const BG_CLOUD_IMAGE = '/src/assets/images/server_bg_cloud_1796049697496.jpg';

export const SUBJECTS: SubjectDefinition[] = [
  {
    id: 'science',
    name: 'Khoa học tự nhiên',
    shortName: 'KHTN 7',
    tagline: 'Khám phá nguyên tử, ánh sáng & sinh vật',
    description:
      '10 vùng đất kỳ thú với 100 màn chơi và 1.000 câu hỏi chuẩn Chương trình GDPT 2018.',
    accentColor: '#14B8A6',
    iconName: 'Atom',
    worldCountLabel: '10 Vùng đất · 100 Màn'
  },
  {
    id: 'math',
    name: 'Toán học vui',
    shortName: 'Toán học',
    tagline: 'Chinh phục con số, tỉ lệ & hình học',
    description:
      'Giải mã kho báu số học, hình học trực quan và các bài toán đố tư duy sáng tạo.',
    accentColor: '#F59E0B',
    iconName: 'Calculator',
    worldCountLabel: '3 Vùng đất · 30 Câu'
  },
  {
    id: 'vietnamese',
    name: 'Tiếng Việt diệu kỳ',
    shortName: 'Tiếng Việt',
    tagline: 'Kho tàng từ vựng, thành ngữ & văn học',
    description:
      'Khám phá vẻ đẹp tiếng Việt qua chính tả, biện pháp tu từ, ca dao và đọc hiểu.',
    accentColor: '#EC4899',
    iconName: 'BookHeart',
    worldCountLabel: '3 Vùng đất · 30 Câu'
  },
  {
    id: 'english',
    name: 'Tiếng Anh phiêu lưu',
    shortName: 'Tiếng Anh',
    tagline: 'Từ vựng, ngữ pháp & giao tiếp toàn cầu',
    description:
      'Luyện từ vựng, thì động từ và tình huống giao tiếp hằng ngày cùng bạn bè quốc tế.',
    accentColor: '#3B82F6',
    iconName: 'Globe2',
    worldCountLabel: '3 Vùng đất · 30 Câu'
  },
  {
    id: 'logic',
    name: 'Tin học & Tư duy',
    shortName: 'Tin học',
    tagline: 'Giải mật mã thuật toán & an toàn số',
    description:
      'Rèn luyện tư duy máy tính, dãy quy luật logic và kỹ năng công dân số thông minh.',
    accentColor: '#8B5CF6',
    iconName: 'Cpu',
    worldCountLabel: '3 Vùng đất · 30 Câu'
  }
];

export const SERVER_BACKGROUNDS: ServerBackground[] = [
  {
    id: 'ocean',
    name: 'Bãi Biển San Hô',
    subtitle: 'Nắng vàng, sóng biếc và cầu gỗ thám hiểm',
    imageUrl: BG_OCEAN_IMAGE,
    gradientClass: 'from-amber-400/35 via-rose-400/25 to-cyan-400/35',
    accentColor: '#F59E0B',
    badgeText: 'Biển nắng vàng'
  },
  {
    id: 'forest',
    name: 'Rừng Rậm Kỳ Thú',
    subtitle: 'Nhà trên cây ấm áp và đom đóm phát sáng',
    imageUrl: BG_FOREST_IMAGE,
    gradientClass: 'from-lime-400/35 via-emerald-400/25 to-amber-300/35',
    accentColor: '#10B981',
    badgeText: 'Rừng xanh rực rỡ'
  },
  {
    id: 'space',
    name: 'Trạm Vũ Trụ Ngôi Sao',
    subtitle: 'Đài thiên văn và những hành tinh vui nhộn',
    imageUrl: BG_SPACE_IMAGE,
    gradientClass: 'from-fuchsia-500/40 via-violet-500/35 to-amber-400/30',
    accentColor: '#EC4899',
    badgeText: 'Vũ trụ cầu vồng'
  },
  {
    id: 'cloud',
    name: 'Lâu Đài Trên Mây',
    subtitle: 'Cầu vồng bảy sắc và tòa tháp bình minh',
    imageUrl: BG_CLOUD_IMAGE,
    gradientClass: 'from-pink-400/35 via-amber-300/30 to-violet-400/35',
    accentColor: '#F43F5E',
    badgeText: 'Cầu vồng rực rỡ'
  },
  {
    id: 'meadow',
    name: 'Thảo Nguyên Hướng Dương',
    subtitle: 'Đồi cỏ xanh mướt ngập tràn ánh nắng ban mai',
    gradientClass: 'from-amber-400/40 via-lime-400/35 to-pink-400/30',
    accentColor: '#22C55E',
    badgeText: 'Thảo nguyên hoa'
  },
  {
    id: 'crystal',
    name: 'Hang Động Pha Lê',
    subtitle: 'Tinh thể lấp lánh dưới ánh đèn thám hiểm',
    gradientClass: 'from-fuchsia-500/40 via-purple-500/35 to-amber-400/30',
    accentColor: '#A855F7',
    badgeText: 'Pha lê sắc màu'
  },
  {
    id: 'sunset',
    name: 'Hoàng Hôn Nhiệt Đới',
    subtitle: 'Bầu trời cam đào, ánh nắng vàng và sóng lấp lánh',
    gradientClass: 'from-orange-500/40 via-rose-500/35 to-amber-300/35',
    accentColor: '#F97316',
    badgeText: 'Hoàng hôn rực rỡ'
  },
  {
    id: 'candy',
    name: 'Vương Quốc Kẹo Ngọt',
    subtitle: 'Cầu vồng kẹo bông, sắc hồng dâu và xanh bạc hà',
    gradientClass: 'from-pink-400/40 via-rose-300/35 to-teal-300/35',
    accentColor: '#EC4899',
    badgeText: 'Kẹo ngọt vui tươi'
  },
  {
    id: 'sakura',
    name: 'Vườn Hoa Anh Đào',
    subtitle: 'Cánh hoa hồng phấn bay nhẹ dưới bầu trời xuân',
    gradientClass: 'from-rose-400/35 via-pink-300/35 to-sky-300/30',
    accentColor: '#F43F5E',
    badgeText: 'Mùa xuân anh đào'
  },
  {
    id: 'aurora',
    name: 'Cực Quang Kỳ Ảo',
    subtitle: 'Dải sáng xanh ngọc và tím hồng lung linh rực sáng',
    gradientClass: 'from-teal-400/40 via-cyan-400/35 to-violet-500/35',
    accentColor: '#06B6D4',
    badgeText: 'Cực quang lung linh'
  }
];

export const DEFAULT_SERVER_ROOMS: GameServerRoom[] = [
  {
    id: 'srv_ocean_science',
    name: 'Đảo Biển Xanh · KHTN 7',
    subjectId: 'science',
    backgroundId: 'ocean',
    playersOnlineLabel: 'Phòng Phiêu Lưu Chính'
  },
  {
    id: 'srv_forest_math',
    name: 'Rừng Rậm · Toán Học Vui',
    subjectId: 'math',
    backgroundId: 'forest',
    playersOnlineLabel: 'Phòng Giải Đố Số Học'
  },
  {
    id: 'srv_cloud_vietnamese',
    name: 'Lâu Đài Mây · Tiếng Việt',
    subjectId: 'vietnamese',
    backgroundId: 'cloud',
    playersOnlineLabel: 'Phòng Văn Học Thiếu Nhi'
  },
  {
    id: 'srv_space_english',
    name: 'Trạm Vũ Trụ · English Fun',
    subjectId: 'english',
    backgroundId: 'space',
    playersOnlineLabel: 'Phòng Giao Tiếp Quốc Tế'
  },
  {
    id: 'srv_crystal_logic',
    name: 'Hang Pha Lê · Tin Học & Logic',
    subjectId: 'logic',
    backgroundId: 'crystal',
    playersOnlineLabel: 'Phòng Mật Mã Thông Minh'
  }
];

export const WARDROBE_OPTIONS: WardrobeOption[] = [
  // Hats
  {
    id: 'explorer_cap',
    name: 'Mũ Thám Hiểm La Bàn',
    category: 'hat',
    previewColor: '#D97706',
    description: 'Chiếc mũ kaki gắn huy hiệu la bàn truyền thống.'
  },
  {
    id: 'straw_hat',
    name: 'Mũ Rơm Đi Biển',
    category: 'hat',
    previewColor: '#FBBF24',
    description: 'Che nắng rực rỡ khi thám hiểm đảo san hô.'
  },
  {
    id: 'astronaut_helmet',
    name: 'Mũ Phi Hành Gia',
    category: 'hat',
    previewColor: '#38BDF8',
    description: 'Kính chắn trong suốt sẵn sàng du hành vũ trụ.'
  },
  {
    id: 'wizard_hat',
    name: 'Mũ Phù Thủy Sao Băng',
    category: 'hat',
    previewColor: '#8B5CF6',
    description: 'Đính ngôi sao vàng lấp lánh đầy phép thuật.'
  },
  {
    id: 'bunny_ears',
    name: 'Băng Đô Tai Thỏ',
    category: 'hat',
    previewColor: '#EC4899',
    description: 'Tai thỏ hồng siêu dễ thương và năng động.'
  },
  {
    id: 'crown',
    name: 'Vương Miện Tri Thức',
    category: 'hat',
    previewColor: '#F59E0B',
    description: 'Dành cho nhà thám hiểm nhí bản lĩnh.'
  },
  {
    id: 'none',
    name: 'Không đội mũ',
    category: 'hat',
    previewColor: '#64748B',
    description: 'Khoác mái tóc tự nhiên gọn gàng.'
  },

  // Outfits
  {
    id: 'explorer_teal',
    name: 'Áo Gi-lê Thám Hiểm',
    category: 'outfit',
    previewColor: '#14B8A6',
    description: 'Trang phục xanh ngọc nhiều túi đựng bảo bối.'
  },
  {
    id: 'beach_shirt',
    name: 'Áo Sơ Mi Biển Nhiệt Đới',
    category: 'outfit',
    previewColor: '#0EA5E9',
    description: 'Họa tiết sóng biển mát mẻ đầy sức sống.'
  },
  {
    id: 'ranger_green',
    name: 'Bộ Đồ Kiểm Lâm Rừng',
    category: 'outfit',
    previewColor: '#10B981',
    description: 'Thân thiện với thiên nhiên khi băng rừng.'
  },
  {
    id: 'space_suit',
    name: 'Bộ Đồ Du Hành Ngân Hà',
    category: 'outfit',
    previewColor: '#6366F1',
    description: 'Trang phục phi hành gia trắng phối sọc xanh.'
  },
  {
    id: 'scholar_cape',
    name: 'Áo Choàng Học Giả',
    category: 'outfit',
    previewColor: '#8B5CF6',
    description: 'Áo choàng tím hoàng gia thêu ngôi sao vàng.'
  },
  {
    id: 'hero_jacket',
    name: 'Áo Khoác Siêu Nhân Nhí',
    category: 'outfit',
    previewColor: '#F43F5E',
    description: 'Năng lượng bùng nổ giúp vượt mọi thử thách.'
  },

  // Accessories
  {
    id: 'magnifier',
    name: 'Kính Lúp Phát Sáng',
    category: 'accessory',
    previewColor: '#FBBF24',
    description: 'Soi tìm manh mối bí ẩn ở mọi màn chơi.'
  },
  {
    id: 'compass',
    name: 'La Bàn Vàng',
    category: 'accessory',
    previewColor: '#F59E0B',
    description: 'Luôn chỉ đúng hướng về kho báu tri thức.'
  },
  {
    id: 'rocket_pack',
    name: 'Balo Tên Lửa Mini',
    category: 'accessory',
    previewColor: '#EF4444',
    description: 'Đôi tên lửa nhỏ giúp tăng tốc độ thám hiểm.'
  },
  {
    id: 'star_wand',
    name: 'Gậy Ngôi Sao',
    category: 'accessory',
    previewColor: '#A855F7',
    description: 'Tỏa ánh sao vàng may mắn mỗi khi trả lời đúng.'
  },
  {
    id: 'cool_glasses',
    name: 'Kính Râm Thời Trang',
    category: 'accessory',
    previewColor: '#06B6D4',
    description: 'Phong cách cực ngầu trên bãi biển nắng vàng.'
  },
  {
    id: 'none',
    name: 'Không phụ kiện',
    category: 'accessory',
    previewColor: '#64748B',
    description: 'Nhẹ nhàng linh hoạt khi di chuyển.'
  },

  // Hair colors
  {
    id: 'dark',
    name: 'Đen Tuyền',
    category: 'hair',
    previewColor: '#1E293B',
    description: 'Màu tóc đen tự nhiên.'
  },
  {
    id: 'chestnut',
    name: 'Nâu Hạt Dẻ',
    category: 'hair',
    previewColor: '#78350F',
    description: 'Nâu ấm áp thân thiện.'
  },
  {
    id: 'golden',
    name: 'Vàng Nắng',
    category: 'hair',
    previewColor: '#D97706',
    description: 'Rực rỡ như tia nắng mai.'
  },
  {
    id: 'ocean',
    name: 'Xanh Đại Dương',
    category: 'hair',
    previewColor: '#0284C7',
    description: 'Phóng khoáng như biển xanh.'
  },
  {
    id: 'violet',
    name: 'Tím Mộng Mơ',
    category: 'hair',
    previewColor: '#7C3AED',
    description: 'Cá tính và sáng tạo.'
  }
];

// Worlds for the 4 additional subjects (worldIds 11..22, levelIds 101..112)
export const EXTRA_SUBJECT_WORLDS: Record<Exclude<SubjectId, 'science'>, WorldMetadata[]> = {
  math: [
    {
      id: 11,
      name: 'Đảo Số Học Kỳ Diệu',
      subtitle: 'Phân số, số hữu tỉ & phép tính nhanh',
      topic: 'Số học và biểu thức',
      domain: 'chemistry',
      description: 'Thử thách tính nhanh phân số, phần trăm, lũy thừa và quy luật dãy số.',
      accentColor: '#F59E0B',
      bgGradient: 'from-amber-500/15 to-yellow-500/5',
      imageUrl: BG_OCEAN_IMAGE,
      iconName: 'Gauge',
      startLevelId: 101,
      endLevelId: 101
    },
    {
      id: 12,
      name: 'Thung Lũng Hình Học',
      subtitle: 'Góc, tam giác, chu vi & diện tích',
      topic: 'Hình học trực quan',
      domain: 'physics',
      description: 'Khám phá bí ẩn các góc, hình tam giác, hình chữ nhật và hình khối thực tế.',
      accentColor: '#0EA5E9',
      bgGradient: 'from-sky-500/15 to-cyan-500/5',
      imageUrl: BG_FOREST_IMAGE,
      iconName: 'Hexagon',
      startLevelId: 102,
      endLevelId: 102
    },
    {
      id: 13,
      name: 'Đỉnh Cao Toán Đố',
      subtitle: 'Tỉ lệ thức & toán vận dụng đời sống',
      topic: 'Toán đố thực tiễn',
      domain: 'synthesis',
      description: 'Vận dụng toán học giải bài toán mua sắm, chuyển động và chia tỉ lệ.',
      accentColor: '#8B5CF6',
      bgGradient: 'from-violet-500/15 to-amber-500/5',
      imageUrl: BG_CLOUD_IMAGE,
      iconName: 'Crown',
      startLevelId: 103,
      endLevelId: 103
    }
  ],
  vietnamese: [
    {
      id: 14,
      name: 'Vườn Từ Vựng & Chính Tả',
      subtitle: 'Từ láy, từ ghép & chính tả chuẩn',
      topic: 'Từ vựng và chính tả tiếng Việt',
      domain: 'biology',
      description: 'Phân biệt chính tả, từ đồng nghĩa, trái nghĩa và cấu tạo từ tiếng Việt.',
      accentColor: '#EC4899',
      bgGradient: 'from-pink-500/15 to-rose-500/5',
      imageUrl: BG_CLOUD_IMAGE,
      iconName: 'Sprout',
      startLevelId: 104,
      endLevelId: 104
    },
    {
      id: 15,
      name: 'Suối Ngữ Pháp & Tu Từ',
      subtitle: 'So sánh, nhân hóa, ẩn dụ & câu văn',
      topic: 'Biện pháp tu từ và ngữ pháp',
      domain: 'chemistry',
      description: 'Nhận diện các biện pháp nghệ thuật sinh động và thành phần câu.',
      accentColor: '#14B8A6',
      bgGradient: 'from-teal-500/15 to-emerald-500/5',
      imageUrl: BG_FOREST_IMAGE,
      iconName: 'Leaf',
      startLevelId: 105,
      endLevelId: 105
    },
    {
      id: 16,
      name: 'Kho Tàng Ca Dao Tục Ngữ',
      subtitle: 'Vẻ đẹp dân gian & bài học cuộc sống',
      topic: 'Ca dao, tục ngữ Việt Nam',
      domain: 'synthesis',
      description: 'Giải nghĩa những câu ca dao, tục ngữ giàu trí tuệ của ông cha ta.',
      accentColor: '#F59E0B',
      bgGradient: 'from-amber-500/15 to-pink-500/5',
      imageUrl: BG_OCEAN_IMAGE,
      iconName: 'Crown',
      startLevelId: 106,
      endLevelId: 106
    }
  ],
  english: [
    {
      id: 17,
      name: 'Island of Words',
      subtitle: 'Từ vựng chủ đề trường học & thiên nhiên',
      topic: 'English Vocabulary',
      domain: 'physics',
      description: 'Mở rộng vốn từ tiếng Anh qua các chủ đề thám hiểm gần gũi hằng ngày.',
      accentColor: '#3B82F6',
      bgGradient: 'from-blue-500/15 to-cyan-500/5',
      imageUrl: BG_OCEAN_IMAGE,
      iconName: 'Compass',
      startLevelId: 107,
      endLevelId: 107
    },
    {
      id: 18,
      name: 'Grammar Bridge',
      subtitle: 'Các thì cơ bản, giới từ & đại từ',
      topic: 'English Grammar',
      domain: 'chemistry',
      description: 'Nắm vững cấu trúc câu tiếng Anh chuẩn xác qua các ví dụ vui nhộn.',
      accentColor: '#8B5CF6',
      bgGradient: 'from-violet-500/15 to-blue-500/5',
      imageUrl: BG_SPACE_IMAGE,
      iconName: 'Grid',
      startLevelId: 108,
      endLevelId: 108
    },
    {
      id: 19,
      name: 'Global Explorer Club',
      subtitle: 'Giao tiếp thực tế & đọc hiểu ngắn',
      topic: 'Daily Communication',
      domain: 'synthesis',
      description: 'Tự tin chọn câu phản hồi tự nhiên khi trò chuyện cùng bạn bè quốc tế.',
      accentColor: '#10B981',
      bgGradient: 'from-emerald-500/15 to-sky-500/5',
      imageUrl: BG_CLOUD_IMAGE,
      iconName: 'Crown',
      startLevelId: 109,
      endLevelId: 109
    }
  ],
  logic: [
    {
      id: 20,
      name: 'Trạm Thuật Toán Vui',
      subtitle: 'Lệnh tuần tự, rẽ nhánh & vòng lặp',
      topic: 'Tư duy lập trình cơ bản',
      domain: 'physics',
      description: 'Điều khiển robot thám hiểm vượt chướng ngại vật bằng tư duy thuật toán.',
      accentColor: '#8B5CF6',
      bgGradient: 'from-violet-500/15 to-indigo-500/5',
      imageUrl: BG_SPACE_IMAGE,
      iconName: 'Atom',
      startLevelId: 110,
      endLevelId: 110
    },
    {
      id: 21,
      name: 'Pháo Đài An Toàn Mạng',
      subtitle: 'Bảo vệ mật khẩu & công dân số văn minh',
      topic: 'An toàn thông tin mạng',
      domain: 'chemistry',
      description: 'Nhận biết link lừa đảo, đặt mật khẩu mạnh và ứng xử lịch sự trên mạng.',
      accentColor: '#14B8A6',
      bgGradient: 'from-teal-500/15 to-cyan-500/5',
      imageUrl: BG_OCEAN_IMAGE,
      iconName: 'Compass',
      startLevelId: 111,
      endLevelId: 111
    },
    {
      id: 22,
      name: 'Đấu Trường Mật Mã Logic',
      subtitle: 'Dãy quy luật, suy luận & đố vui IQ',
      topic: 'Suy luận logic',
      domain: 'synthesis',
      description: 'Phá giải các mật mã quy luật và câu đố suy luận hóc búa cực thú vị.',
      accentColor: '#EC4899',
      bgGradient: 'from-pink-500/15 to-violet-500/5',
      imageUrl: BG_FOREST_IMAGE,
      iconName: 'Crown',
      startLevelId: 112,
      endLevelId: 112
    }
  ]
};

interface ExtraRawQ {
  worldId: number;
  levelId: number;
  subject: string;
  topic: string;
  difficulty: 'nhan_biet' | 'thong_hieu' | 'van_dung';
  q: string;
  o: [string, string, string, string];
  c: number;
  e: string;
}

const RAW_EXTRA: ExtraRawQ[] = [
  // MATH (Levels 101-103, 30 questions)
  { worldId: 11, levelId: 101, subject: 'Toán học', topic: 'Số học và biểu thức', difficulty: 'nhan_biet', q: 'Kết quả của phép tính (-12) + 27 bằng bao nhiêu?', o: ['15', '-15', '39', '-39'], c: 0, e: '(-12) + 27 = 27 - 12 = 15.' },
  { worldId: 11, levelId: 101, subject: 'Toán học', topic: 'Số học và biểu thức', difficulty: 'nhan_biet', q: 'Giá trị của lũy thừa 2⁵ bằng bao nhiêu?', o: ['32', '10', '16', '64'], c: 0, e: '2⁵ = 2 × 2 × 2 × 2 × 2 = 32.' },
  { worldId: 11, levelId: 101, subject: 'Toán học', topic: 'Số học và biểu thức', difficulty: 'nhan_biet', q: 'Số nghịch đảo của phân số -3/5 là số nào?', o: ['-5/3', '3/5', '5/3', '-3/5'], c: 0, e: 'Tích của hai số nghịch đảo bằng 1 nên số nghịch đảo của -3/5 là -5/3.' },
  { worldId: 11, levelId: 101, subject: 'Toán học', topic: 'Số học và biểu thức', difficulty: 'nhan_biet', q: 'Phân số nào dưới đây bằng phân số 3/4?', o: ['9/12', '6/12', '12/15', '4/3'], c: 0, e: 'Nhân cả tử và mẫu của 3/4 với 3 ta được 9/12.' },
  { worldId: 11, levelId: 101, subject: 'Toán học', topic: 'Số học và biểu thức', difficulty: 'thong_hieu', q: 'Tính hợp lý biểu thức: 25 × 17 × 4 bằng bao nhiêu?', o: ['1 700', '1 070', '170', '680'], c: 0, e: '(25 × 4) × 17 = 100 × 17 = 1 700.' },
  { worldId: 11, levelId: 101, subject: 'Toán học', topic: 'Số học và biểu thức', difficulty: 'thong_hieu', q: 'Tìm x biết: 2x - 5 = 11.', o: ['x = 8', 'x = 3', 'x = 6', 'x = 16'], c: 0, e: '2x = 11 + 5 = 16 ⇒ x = 16 / 2 = 8.' },
  { worldId: 11, levelId: 101, subject: 'Toán học', topic: 'Số học và biểu thức', difficulty: 'thong_hieu', q: '25% của 120 bằng bao nhiêu?', o: ['30', '25', '40', '48'], c: 0, e: '120 × 25% = 120 × (1/4) = 30.' },
  { worldId: 11, levelId: 101, subject: 'Toán học', topic: 'Số học và biểu thức', difficulty: 'van_dung', q: 'Một cửa hàng giảm giá 20% cho chiếc balo giá 250 000 đồng. Giá bán sau giảm là:', o: ['200 000 đồng', '230 000 đồng', '50 000 đồng', '180 000 đồng'], c: 0, e: 'Số tiền được giảm là 250 000 × 20% = 50 000 đồng. Giá sau giảm là 250 000 - 50 000 = 200 000 đồng.' },
  { worldId: 11, levelId: 101, subject: 'Toán học', topic: 'Số học và biểu thức', difficulty: 'van_dung', q: 'Tổng hai số là 45 và tỉ số của chúng là 2 : 3. Số lớn hơn là:', o: ['27', '18', '30', '15'], c: 0, e: 'Tổng số phần bằng nhau là 2 + 3 = 5 phần. Giá trị 1 phần = 45/5 = 9. Số lớn là 9 × 3 = 27.' },
  { worldId: 11, levelId: 101, subject: 'Toán học', topic: 'Số học và biểu thức', difficulty: 'van_dung', q: 'Kết quả của phép tính 3/4 + 1/2 × 3/2 bằng bao nhiêu?', o: ['3/2', '15/8', '6/4', '9/8'], c: 0, e: 'Nhân trước cộng sau: 1/2 × 3/2 = 3/4. Sau đó 3/4 + 3/4 = 6/4 = 3/2.' },

  { worldId: 12, levelId: 102, subject: 'Toán học', topic: 'Hình học trực quan', difficulty: 'nhan_biet', q: 'Tổng số đo ba góc trong một tam giác luôn bằng bao nhiêu độ?', o: ['180°', '90°', '360°', '120°'], c: 0, e: 'Định lý tổng ba góc trong một tam giác luôn bằng 180°.' },
  { worldId: 12, levelId: 102, subject: 'Toán học', topic: 'Hình học trực quan', difficulty: 'nhan_biet', q: 'Hai góc kề bù có tổng số đo bằng bao nhiêu độ?', o: ['180°', '90°', '100°', '360°'], c: 0, e: 'Hai góc kề bù là hai góc vừa kề nhau vừa bù nhau, tổng số đo bằng 180°.' },
  { worldId: 12, levelId: 102, subject: 'Toán học', topic: 'Hình học trực quan', difficulty: 'nhan_biet', q: 'Chu vi hình vuông có cạnh dài 7 cm là bao nhiêu?', o: ['28 cm', '49 cm', '14 cm', '21 cm'], c: 0, e: 'Chu vi hình vuông = 4 × cạnh = 4 × 7 = 28 cm.' },
  { worldId: 12, levelId: 102, subject: 'Toán học', topic: 'Hình học trực quan', difficulty: 'nhan_biet', q: 'Một hình lập phương có tất cả bao nhiêu mặt?', o: ['6 mặt', '4 mặt', '8 mặt', '12 mặt'], c: 0, e: 'Hình lập phương có 6 mặt là các hình vuông bằng nhau, 8 đỉnh và 12 cạnh.' },
  { worldId: 12, levelId: 102, subject: 'Toán học', topic: 'Hình học trực quan', difficulty: 'thong_hieu', q: 'Một tam giác có hai góc bằng 45° và 65°. Góc thứ ba có số đo là:', o: ['70°', '80°', '60°', '110°'], c: 0, e: 'Góc thứ ba = 180° - (45° + 65°) = 180° - 110° = 70°.' },
  { worldId: 12, levelId: 102, subject: 'Toán học', topic: 'Hình học trực quan', difficulty: 'thong_hieu', q: 'Diện tích hình chữ nhật có chiều dài 12 cm và chiều rộng 5 cm là:', o: ['60 cm²', '34 cm²', '17 cm²', '120 cm²'], c: 0, e: 'Diện tích = dài × rộng = 12 × 5 = 60 cm².' },
  { worldId: 12, levelId: 102, subject: 'Toán học', topic: 'Hình học trực quan', difficulty: 'thong_hieu', q: 'Thể tích hình hộp chữ nhật có kích thước 4 cm, 5 cm, 6 cm là:', o: ['120 cm³', '60 cm³', '15 cm³', '148 cm³'], c: 0, e: 'Thể tích = 4 × 5 × 6 = 120 cm³.' },
  { worldId: 12, levelId: 102, subject: 'Toán học', topic: 'Hình học trực quan', difficulty: 'van_dung', q: 'Một mảnh vườn hình chữ nhật có chu vi 40 m, chiều dài hơn chiều rộng 4 m. Diện tích mảnh vườn là:', o: ['96 m²', '100 m²', '84 m²', '160 m²'], c: 0, e: 'Nửa chu vi = 20 m. Chiều dài = (20+4)/2 = 12 m, rộng = 8 m. Diện tích = 12 × 8 = 96 m².' },
  { worldId: 12, levelId: 102, subject: 'Toán học', topic: 'Hình học trực quan', difficulty: 'van_dung', q: 'Tam giác ABC cân tại A có góc A = 80°. Số đo góc B bằng:', o: ['50°', '80°', '100°', '40°'], c: 0, e: 'Trong tam giác cân tại A, góc B = góc C = (180° - 80°)/2 = 50°.' },
  { worldId: 12, levelId: 102, subject: 'Toán học', topic: 'Hình học trực quan', difficulty: 'van_dung', q: 'Một hình tam giác có đáy dài 10 cm và diện tích 35 cm². Chiều cao tương ứng với đáy đó là:', o: ['7 cm', '3,5 cm', '14 cm', '5 cm'], c: 0, e: 'h = (2 × S) / a = (2 × 35) / 10 = 7 cm.' },

  { worldId: 13, levelId: 103, subject: 'Toán học', topic: 'Toán đố thực tiễn', difficulty: 'nhan_biet', q: 'Nếu 3 quyển vở có giá 24 000 đồng thì 5 quyển vở cùng loại có giá bao nhiêu?', o: ['40 000 đồng', '32 000 đồng', '45 000 đồng', '36 000 đồng'], c: 0, e: 'Giá 1 quyển vở = 24 000 / 3 = 8 000 đồng. Giá 5 quyển = 8 000 × 5 = 40 000 đồng.' },
  { worldId: 13, levelId: 103, subject: 'Toán học', topic: 'Toán đố thực tiễn', difficulty: 'thong_hieu', q: 'Một đội 6 người làm xong một công việc trong 8 ngày. Nếu có 12 người (năng suất như nhau) thì làm xong trong mấy ngày?', o: ['4 ngày', '16 ngày', '6 ngày', '2 ngày'], c: 0, e: 'Số người và số ngày tỉ lệ nghịch: tăng gấp đôi số người (12 người) thì thời gian giảm một nửa = 8 / 2 = 4 ngày.' },
  { worldId: 13, levelId: 103, subject: 'Toán học', topic: 'Toán đố thực tiễn', difficulty: 'thong_hieu', q: 'Một ô tô đi trong 2,5 giờ với tốc độ 48 km/h. Quãng đường ô tô đi được là:', o: ['120 km', '96 km', '144 km', '100 km'], c: 0, e: 's = v × t = 48 × 2,5 = 120 km.' },
  { worldId: 13, levelId: 103, subject: 'Toán học', topic: 'Toán đố thực tiễn', difficulty: 'thong_hieu', q: 'Gieo một con xúc xắc cân đối 6 mặt một lần. Xác suất để mặt xuất hiện có số chấm chẵn là:', o: ['1/2', '1/6', '1/3', '2/3'], c: 0, e: 'Có 3 mặt chẵn (2, 4, 6) trên tổng số 6 mặt nên xác suất = 3/6 = 1/2.' },
  { worldId: 13, levelId: 103, subject: 'Toán học', topic: 'Toán đố thực tiễn', difficulty: 'van_dung', q: 'Ba bạn An, Bình, Chi góp tiền mua quà theo tỉ lệ 2 : 3 : 5. Tổng số tiền là 200 000 đồng. Bạn Chi góp bao nhiêu?', o: ['100 000 đồng', '60 000 đồng', '40 000 đồng', '80 000 đồng'], c: 0, e: 'Tổng số phần = 2 + 3 + 5 = 10 phần. Mỗi phần = 20 000 đồng. Bạn Chi góp 5 × 20 000 = 100 000 đồng.' },
  { worldId: 13, levelId: 103, subject: 'Toán học', topic: 'Toán đố thực tiễn', difficulty: 'van_dung', q: 'Tuổi mẹ hiện nay gấp 3 lần tuổi con. Biết 5 năm trước tổng số tuổi của hai mẹ con là 38 tuổi. Tuổi con hiện nay là:', o: ['12 tuổi', '10 tuổi', '14 tuổi', '15 tuổi'], c: 0, e: 'Tổng tuổi hiện nay = 38 + 5 + 5 = 48 tuổi. Tuổi con = 48 / (3 + 1) = 12 tuổi.' },
  { worldId: 13, levelId: 103, subject: 'Toán học', topic: 'Toán đố thực tiễn', difficulty: 'van_dung', q: 'Một bể nước có dạng hình hộp chữ nhật dài 2 m, rộng 1,5 m, cao 1 m. Bể chứa tối đa bao nhiêu lít nước? (1 m³ = 1 000 lít)', o: ['3 000 lít', '300 lít', '4 500 lít', '1 500 lít'], c: 0, e: 'Thể tích = 2 × 1,5 × 1 = 3 m³ = 3 000 lít.' },
  { worldId: 13, levelId: 103, subject: 'Toán học', topic: 'Toán đố thực tiễn', difficulty: 'van_dung', q: 'Điền số còn thiếu vào dãy quy luật sau: 2, 6, 12, 20, 30, ...', o: ['42', '38', '40', '44'], c: 0, e: 'Hiệu hai số liên tiếp tăng dần: +4, +6, +8, +10, +12. Vậy số tiếp theo là 30 + 12 = 42.' },
  { worldId: 13, levelId: 103, subject: 'Toán học', topic: 'Toán đố thực tiễn', difficulty: 'van_dung', q: 'Trong một lớp có 40 học sinh, có 18 bạn thích Toán, 15 bạn thích Tin học và 5 bạn thích cả hai môn. Số bạn không thích môn nào trong hai môn trên là:', o: ['12 bạn', '7 bạn', '10 bạn', '15 bạn'], c: 0, e: 'Số bạn thích ít nhất 1 môn = 18 + 15 - 5 = 28 bạn. Số bạn không thích môn nào = 40 - 28 = 12 bạn.' },
  { worldId: 13, levelId: 103, subject: 'Toán học', topic: 'Toán đố thực tiễn', difficulty: 'van_dung', q: 'Biết 3/5 số học sinh của câu lạc bộ là 24 bạn. Vậy câu lạc bộ có tất cả bao nhiêu bạn?', o: ['40 bạn', '36 bạn', '45 bạn', '32 bạn'], c: 0, e: 'Tổng số học sinh = 24 : (3/5) = 24 × 5 / 3 = 40 bạn.' },

  // VIETNAMESE (Levels 104-106, 30 questions)
  { worldId: 14, levelId: 104, subject: 'Tiếng Việt', topic: 'Từ vựng và chính tả', difficulty: 'nhan_biet', q: 'Từ nào dưới đây viết ĐÚNG chính tả?', o: ['Chăm chỉ', 'Trăm chỉ', 'Chăm trỉ', 'Trăm trỉ'], c: 0, e: 'Từ đúng chính tả là "chăm chỉ" (cùng phụ âm đầu ch).' },
  { worldId: 14, levelId: 104, subject: 'Tiếng Việt', topic: 'Từ vựng và chính tả', difficulty: 'nhan_biet', q: 'Từ nào sau đây là từ láy?', o: ['Lấp lánh', 'Bàn ghế', 'Sách vở', 'Quần áo'], c: 0, e: '"Lấp lánh" láy âm đầu l, trong đó các tiếng không đứng độc lập có nghĩa rõ như từ ghép đẳng lập.' },
  { worldId: 14, levelId: 104, subject: 'Tiếng Việt', topic: 'Từ vựng và chính tả', difficulty: 'nhan_biet', q: 'Từ trái nghĩa với từ "dũng cảm" là từ nào?', o: ['Nhút nhát', 'Can đảm', 'Anh hùng', 'Kiên cường'], c: 0, e: '"Nhút nhát" (sợ sệt, thiếu gan dạ) trái nghĩa với "dũng cảm".' },
  { worldId: 14, levelId: 104, subject: 'Tiếng Việt', topic: 'Từ vựng và chính tả', difficulty: 'nhan_biet', q: 'Trong câu "Chú chim hót líu lo trên cành", từ "líu lo" thuộc từ loại nào?', o: ['Từ tượng thanh (tính từ/từ láy miêu tả âm thanh)', 'Danh từ chỉ sự vật', 'Đại từ xưng hô', 'Số từ'], c: 0, e: '"Líu lo" là từ láy tượng thanh mô phỏng tiếng chim hót ríu rít, vui tai.' },
  { worldId: 14, levelId: 104, subject: 'Tiếng Việt', topic: 'Từ vựng và chính tả', difficulty: 'thong_hieu', q: 'Từ "xuân" trong câu nào dưới đây được dùng theo nghĩa chuyển?', o: ['"Tuổi xuân phơi phới ước mơ"', '"Mùa xuân hoa đào nở rộ"', '"Tết đến xuân về khắp muôn nơi"', '"Cơn mưa xuân lất phất bay"'], c: 0, e: '"Tuổi xuân" chỉ thời trẻ trung đầy sức sống của con người — nghĩa chuyển từ mùa xuân của thiên nhiên.' },
  { worldId: 14, levelId: 104, subject: 'Tiếng Việt', topic: 'Từ vựng và chính tả', difficulty: 'thong_hieu', q: 'Chọn từ viết đúng chính tả để điền vào chỗ trống: "... sẻ yêu thương".', o: ['Chia', 'Sia', 'Tia', 'Chịa'], c: 0, e: 'Cách viết đúng là "Chia sẻ yêu thương".' },
  { worldId: 14, levelId: 104, subject: 'Tiếng Việt', topic: 'Từ vựng và chính tả', difficulty: 'thong_hieu', q: 'Từ "Học tập" và từ "Học hành" có mối quan hệ gì về nghĩa?', o: ['Từ đồng nghĩa', 'Từ trái nghĩa', 'Từ đồng âm khác nghĩa hoàn toàn', 'Từ tượng thanh'], c: 0, e: 'Cả hai từ đều chỉ hoạt động thu nhận kiến thức và rèn luyện kỹ năng.' },
  { worldId: 14, levelId: 104, subject: 'Tiếng Việt', topic: 'Từ vựng và chính tả', difficulty: 'van_dung', q: 'Dòng nào dưới đây chỉ gồm toàn các từ ghép?', o: ['Sách vở, xe đạp, cây cối', 'Lung linh, xanh ngắt, xe máy', 'Lao xao, rì rào, dòng sông', 'Xinh xắn, gọn gàng, bàn học'], c: 0, e: 'Sách vở, xe đạp, cây cối đều được tạo bởi 2 tiếng có quan hệ về nghĩa (từ ghép).' },
  { worldId: 14, levelId: 104, subject: 'Tiếng Việt', topic: 'Từ vựng và chính tả', difficulty: 'van_dung', q: 'Trong các từ sau, từ nào dùng sai nghĩa so với ngữ cảnh "Bạn Nam rất ... khi giúp đỡ cụ già qua đường"?', o: ['Ích kỷ', 'Tốt bụng', 'Nhân hậu', 'Nhiệt tình'], c: 0, e: '"Ích kỷ" mang nghĩa chỉ nghĩ đến bản thân, trái ngược hoàn toàn với hành động giúp người.' },
  { worldId: 14, levelId: 104, subject: 'Tiếng Việt', topic: 'Từ vựng và chính tả', difficulty: 'van_dung', q: 'Từ Hán Việt "Thủy" có nghĩa là nước. Từ nào sau đây KHÔNG chứa yếu tố "Thủy" mang nghĩa là nước?', o: ['Chung thủy', 'Thủy điện', 'Thủy triều', 'Hồng thủy'], c: 0, e: 'Trong "chung thủy", "thủy" có nghĩa là ban đầu/trước sau như một, không phải nước.' },

  { worldId: 15, levelId: 105, subject: 'Tiếng Việt', topic: 'Biện pháp tu từ và ngữ pháp', difficulty: 'nhan_biet', q: 'Câu thơ "Mặt trời xuống biển như hòn lửa" sử dụng biện pháp tu từ nào?', o: ['So sánh', 'Điệp ngữ', 'Nói quá', 'Chơi chữ'], c: 0, e: 'Tác giả ví "mặt trời" với "hòn lửa" qua từ so sánh "như".' },
  { worldId: 15, levelId: 105, subject: 'Tiếng Việt', topic: 'Biện pháp tu từ và ngữ pháp', difficulty: 'nhan_biet', q: 'Câu "Chú gà trống cất tiếng gáy đánh thức cả bản làng" sử dụng biện pháp tu từ nào?', o: ['Nhân hóa', 'Nói giảm nói tránh', 'Đảo ngữ', 'Liệt kê'], c: 0, e: 'Hành động "đánh thức" vốn của con người được gán cho chú gà trống.' },
  { worldId: 15, levelId: 105, subject: 'Tiếng Việt', topic: 'Biện pháp tu từ và ngữ pháp', difficulty: 'nhan_biet', q: 'Chủ ngữ trong câu "Những đám mây trắng bồng bềnh trôi trên bầu trời" là cụm từ nào?', o: ['Những đám mây trắng', 'Trôi trên bầu trời', 'Bồng bềnh trôi', 'Trên bầu trời'], c: 0, e: '"Những đám mây trắng" là đối tượng được nói tới trong câu (chủ ngữ).' },
  { worldId: 15, levelId: 105, subject: 'Tiếng Việt', topic: 'Biện pháp tu từ và ngữ pháp', difficulty: 'nhan_biet', q: 'Dấu ngoặc kép trong văn bản thường được dùng để làm gì?', o: ['Đánh dấu lời nói trực tiếp hoặc tên tác phẩm, từ ngữ có hàm ý đặc biệt', 'Kết thúc một câu hỏi', 'Ngăn cách các vế câu ghép ngang hàng', 'Thay thế dấu chấm than cuối câu'], c: 0, e: 'Dấu ngoặc kép đánh dấu lời dẫn trực tiếp, tên riêng tác phẩm hoặc nghĩa đặc biệt của từ.' },
  { worldId: 15, levelId: 105, subject: 'Tiếng Việt', topic: 'Biện pháp tu từ và ngữ pháp', difficulty: 'thong_hieu', q: 'Thành phần "Mùa xuân," trong câu "Mùa xuân, cây cối đâm chồi nảy lộc" giữ chức năng gì?', o: ['Trạng ngữ chỉ thời gian', 'Chủ ngữ của câu', 'Vị ngữ của câu', 'Bổ ngữ'], c: 0, e: '"Mùa xuân" đứng đầu câu, ngăn cách bởi dấu phẩy, xác định thời gian diễn ra sự việc.' },
  { worldId: 15, levelId: 105, subject: 'Tiếng Việt', topic: 'Biện pháp tu từ và ngữ pháp', difficulty: 'thong_hieu', q: 'Hai câu "Đoàn kết, đoàn kết, đại đoàn kết / Thành công, thành công, đại thành công" nổi bật với biện pháp nào?', o: ['Điệp ngữ', 'Nhân hóa', 'Nói giảm nói tránh', 'Hoán dụ'], c: 0, e: 'Việc lặp lại các từ "đoàn kết", "thành công" nhằm nhấn mạnh ý nghĩa sâu sắc của sự đồng lòng.' },
  { worldId: 15, levelId: 105, subject: 'Tiếng Việt', topic: 'Biện pháp tu từ và ngữ pháp', difficulty: 'thong_hieu', q: 'Câu nào sau đây là câu cảm thán?', o: ['"Ôi, cảnh biển buổi bình minh mới đẹp làm sao!"', '"Bạn đã làm xong bài tập chưa?"', '"Hãy giữ gìn vệ sinh trường lớp sạch sẽ."', '"Hôm nay trời nhiều mây."'], c: 0, e: 'Câu cảm thán dùng từ ngữ cảm thán ("Ôi", "làm sao") và kết thúc bằng dấu chấm than để bộc lộ cảm xúc.' },
  { worldId: 15, levelId: 105, subject: 'Tiếng Việt', topic: 'Biện pháp tu từ và ngữ pháp', difficulty: 'van_dung', q: 'Trong câu "Ngày ngày mặt trời đi qua trên lăng / Thấy một mặt trời trong lăng rất đỏ", hình ảnh "mặt trời" thứ hai là biện pháp gì?', o: ['Ẩn dụ (chỉ Bác Hồ)', 'So sánh trực tiếp', 'Nói quá', 'Tượng thanh'], c: 0, e: 'Hình ảnh "mặt trời trong lăng" ẩn dụ ca ngợi Bác Hồ như nguồn ánh sáng ấm áp soi đường cho dân tộc.' },
  { worldId: 15, levelId: 105, subject: 'Tiếng Việt', topic: 'Biện pháp tu từ và ngữ pháp', difficulty: 'van_dung', q: 'Phó từ nào phù hợp nhất điền vào câu: "Em ... hoàn thành xong nhiệm vụ thám hiểm!" để chỉ hành động vừa mới kết thúc?', o: ['vừa', 'đang', 'sẽ', 'chưa'], c: 0, e: 'Phó từ "vừa" biểu thị sự việc mới diễn ra và hoàn tất ngay trước hiện tại.' },
  { worldId: 15, levelId: 105, subject: 'Tiếng Việt', topic: 'Biện pháp tu từ và ngữ pháp', difficulty: 'van_dung', q: 'Câu nào mắc lỗi dùng từ hoặc ngữ pháp?', o: ['"Qua bài học giúp em hiểu biết thêm nhiều điều."', '"Bài học giúp em hiểu biết thêm nhiều điều."', '"Qua bài học, em hiểu biết thêm nhiều điều."', '"Em rất thích bài học khoa học hôm nay."'], c: 0, e: 'Câu "Qua bài học giúp em..." thiếu chủ ngữ do dùng thừa quan hệ từ "Qua" ở đầu câu.' },

  { worldId: 16, levelId: 106, subject: 'Tiếng Việt', topic: 'Ca dao, tục ngữ Việt Nam', difficulty: 'nhan_biet', q: 'Điền từ còn thiếu: "Học thầy không tày ..."', o: ['học bạn', 'học sách', 'học chữ', 'học hành'], c: 0, e: 'Câu tục ngữ đầy đủ là "Học thầy không tày học bạn" đề cao việc học hỏi lẫn nhau giữa bạn bè.' },
  { worldId: 16, levelId: 106, subject: 'Tiếng Việt', topic: 'Ca dao, tục ngữ Việt Nam', difficulty: 'nhan_biet', q: 'Câu tục ngữ "Có công mài sắt, có ngày nên kim" khuyên chúng ta điều gì?', o: ['Kiên trì, nhẫn nại vượt khó sẽ đạt thành công', 'Làm nghề rèn kim loại', 'Chỉ nên học vào buổi sáng', 'Không cần cố gắng vẫn thành công'], c: 0, e: 'Câu tục ngữ ca ngợi đức tính kiên trì, bền bỉ theo đuổi mục tiêu.' },
  { worldId: 16, levelId: 106, subject: 'Tiếng Việt', topic: 'Ca dao, tục ngữ Việt Nam', difficulty: 'nhan_biet', q: 'Điền từ còn thiếu: "Uống nước nhớ ..."', o: ['nguồn', 'suối', 'sông', 'biển'], c: 0, e: '"Uống nước nhớ nguồn" nhắc nhở lòng biết ơn đối với thế hệ đi trước.' },
  { worldId: 16, levelId: 106, subject: 'Tiếng Việt', topic: 'Ca dao, tục ngữ Việt Nam', difficulty: 'thong_hieu', q: 'Câu tục ngữ "Một cây làm chẳng nên non / Ba cây chụm lại nên hòn núi cao" đề cao giá trị nào?', o: ['Tinh thần đoàn kết, hợp sức', 'Bảo vệ rừng đầu nguồn', 'Sự ganh đua cá nhân', 'Kỹ thuật leo núi'], c: 0, e: 'Câu ca dao khẳng định sức mạnh to lớn khi mọi người biết chung sức đồng lòng.' },
  { worldId: 16, levelId: 106, subject: 'Tiếng Việt', topic: 'Ca dao, tục ngữ Việt Nam', difficulty: 'thong_hieu', q: 'Thành ngữ "Đi một ngày đàng, học một sàng khôn" nói về lợi ích của việc gì?', o: ['Trải nghiệm, đi nhiều và quan sát thực tế để mở mang tri thức', 'Đi bộ rèn luyện thể lực', 'Mang theo sàng lọc gạo khi đi xa', 'Chỉ học ở trong phòng kín'], c: 0, e: 'Đi ra thế giới rộng lớn và học hỏi thực tế giúp tích lũy hiểu biết quý giá.' },
  { worldId: 16, levelId: 106, subject: 'Tiếng Việt', topic: 'Ca dao, tục ngữ Việt Nam', difficulty: 'thong_hieu', q: 'Câu tục ngữ nào sau đây nói về kinh nghiệm quan sát thời tiết của nhân dân?', o: ['"Đêm tháng năm chưa nằm đã sáng / Ngày tháng mười chưa cười đã tối"', '"Gần mực thì đen, gần đèn thì sáng"', '"Tốt gỗ hơn tốt nước sơn"', '"Lời nói chẳng mất tiền mua"'], c: 0, e: 'Câu tục ngữ phản ánh quy luật ngày dài đêm ngắn vào mùa hạ và ngày ngắn đêm dài vào mùa đông.' },
  { worldId: 16, levelId: 106, subject: 'Tiếng Việt', topic: 'Ca dao, tục ngữ Việt Nam', difficulty: 'van_dung', q: 'Khi thấy bạn chỉ chăm chút vẻ bề ngoài mà lơ là rèn luyện tính cách bên trong, câu tục ngữ nào phù hợp nhất để nhắc nhở?', o: ['"Tốt gỗ hơn tốt nước sơn"', '"Đói cho sạch, rách cho thơm"', '"Ăn quả nhớ kẻ trồng cây"', '"Lá lành đùm lá rách"'], c: 0, e: '"Tốt gỗ hơn tốt nước sơn" nhấn mạnh phẩm chất bên trong quan trọng hơn hình thức bên ngoài.' },
  { worldId: 16, levelId: 106, subject: 'Tiếng Việt', topic: 'Ca dao, tục ngữ Việt Nam', difficulty: 'van_dung', q: 'Thành ngữ "Bình tĩnh tự tin" gần nghĩa nhất với thành ngữ dân gian nào dưới đây?', o: ['Vững như kiềng ba chân', 'Đứng núi này trông núi nọ', 'Nước đến chân mới nhảy', 'Đẽo cày giữa đường'], c: 0, e: '"Vững như kiềng ba chân" chỉ sự vững vàng, chắc chắn, không lung lay.' },
  { worldId: 16, levelId: 106, subject: 'Tiếng Việt', topic: 'Ca dao, tục ngữ Việt Nam', difficulty: 'van_dung', q: 'Câu ca dao "Bầu ơi thương lấy bí cùng / Tuy rằng khác giống nhưng chung một giàn" khuyên nhủ điều gì?', o: ['Người Việt Nam dù khác vùng miền nhưng hãy yêu thương, đùm bọc lẫn nhau', 'Cách trồng bầu và bí trên cùng giàn tre', 'Không nên trồng bầu gần bí', 'Chỉ giúp đỡ người trong cùng một nhà'], c: 0, e: 'Hình ảnh bầu và bí chung giàn biểu trưng cho tinh thần tương thân tương ái của cộng đồng.' },
  { worldId: 16, levelId: 106, subject: 'Tiếng Việt', topic: 'Ca dao, tục ngữ Việt Nam', difficulty: 'van_dung', q: 'Chọn câu tục ngữ khuyên con người phải biết giữ chữ tín và cẩn trọng trong lời ăn tiếng nói:', o: ['"Lời nói chẳng mất tiền mua / Lựa lời mà nói cho vừa lòng nhau"', '"Tấc đất tấc vàng"', '"Chuồn chuồn bay thấp thì mưa"', '"Chậm như sên"'], c: 0, e: 'Khuyên mọi người biết giao tiếp lịch sự, nhã nhặn và tôn trọng người nghe.' },

  // ENGLISH (Levels 107-109, 30 questions)
  { worldId: 17, levelId: 107, subject: 'Tiếng Anh', topic: 'English Vocabulary', difficulty: 'nhan_biet', q: 'What does the English word "Explorer" mean in Vietnamese?', o: ['Nhà thám hiểm', 'Kỹ sư xây dựng', 'Phi công', 'Bác sĩ'], c: 0, e: '"Explorer" có nghĩa là nhà thám hiểm, người đi khám phá.' },
  { worldId: 17, levelId: 107, subject: 'Tiếng Anh', topic: 'English Vocabulary', difficulty: 'nhan_biet', q: 'Which word means "Bãi biển" in English?', o: ['Beach', 'Forest', 'Mountain', 'Desert'], c: 0, e: 'Beach = bãi biển, Forest = rừng, Mountain = núi, Desert = sa mạc.' },
  { worldId: 17, levelId: 107, subject: 'Tiếng Anh', topic: 'English Vocabulary', difficulty: 'nhan_biet', q: 'Choose the odd one out (Chọn từ khác loại):', o: ['Library', 'Apple', 'Banana', 'Orange'], c: 0, e: 'Apple, Banana, Orange là trái cây; Library là thư viện.' },
  { worldId: 17, levelId: 107, subject: 'Tiếng Anh', topic: 'English Vocabulary', difficulty: 'nhan_biet', q: 'In which school subject do we learn about numbers, shapes, and equations?', o: ['Mathematics', 'History', 'Music', 'Geography'], c: 0, e: 'Mathematics (Maths) là môn Toán học.' },
  { worldId: 17, levelId: 107, subject: 'Tiếng Anh', topic: 'English Vocabulary', difficulty: 'thong_hieu', q: 'A person who travels into outer space in a spacecraft is called an ___.', o: ['astronaut', 'architect', 'accountant', 'artist'], c: 0, e: 'Astronaut = phi hành gia.' },
  { worldId: 17, levelId: 107, subject: 'Tiếng Anh', topic: 'English Vocabulary', difficulty: 'thong_hieu', q: 'Choose the synonym (từ đồng nghĩa) of "happy":', o: ['joyful', 'angry', 'sleepy', 'tired'], c: 0, e: '"Joyful" và "happy" đều mang nghĩa vui vẻ, hạnh phúc.' },
  { worldId: 17, levelId: 107, subject: 'Tiếng Anh', topic: 'English Vocabulary', difficulty: 'thong_hieu', q: 'Which tool helps an explorer find directions (North, South, East, West)?', o: ['Compass', 'Scissors', 'Eraser', 'Spoon'], c: 0, e: 'Compass là chiếc la bàn dùng để xác định phương hướng.' },
  { worldId: 17, levelId: 107, subject: 'Tiếng Anh', topic: 'English Vocabulary', difficulty: 'van_dung', q: 'We should plant more trees to protect the ___ and keep the air fresh.', o: ['environment', 'homework', 'furniture', 'traffic'], c: 0, e: '"Protect the environment" nghĩa là bảo vệ môi trường.' },
  { worldId: 17, levelId: 107, subject: 'Tiếng Anh', topic: 'English Vocabulary', difficulty: 'van_dung', q: 'Choose the opposite (từ trái nghĩa) of "generous" (hào phóng):', o: ['selfish', 'kind', 'friendly', 'brave'], c: 0, e: '"Selfish" (ích kỷ) trái nghĩa với "generous" (rộng lượng).' },
  { worldId: 17, levelId: 107, subject: 'Tiếng Anh', topic: 'English Vocabulary', difficulty: 'van_dung', q: 'Students keep their books and notebooks neatly inside their ___.', o: ['backpack', 'fridge', 'pillow', 'umbrella'], c: 0, e: 'Backpack = chiếc ba lô đi học.' },

  { worldId: 18, levelId: 108, subject: 'Tiếng Anh', topic: 'English Grammar', difficulty: 'nhan_biet', q: 'She ___ to school by bicycle every morning.', o: ['goes', 'go', 'going', 'to go'], c: 0, e: 'Thì hiện tại đơn với chủ ngữ số ít "She", động từ "go" thêm "-es" thành "goes".' },
  { worldId: 18, levelId: 108, subject: 'Tiếng Anh', topic: 'English Grammar', difficulty: 'nhan_biet', q: '___ you like playing science adventure games?', o: ['Do', 'Does', 'Is', 'Are'], c: 0, e: 'Câu hỏi hiện tại đơn với chủ ngữ "you" và động từ thường "like" dùng trợ động từ "Do".' },
  { worldId: 18, levelId: 108, subject: 'Tiếng Anh', topic: 'English Grammar', difficulty: 'nhan_biet', q: 'Look! The children ___ happily in the forest.', o: ['are playing', 'plays', 'played', 'play'], c: 0, e: 'Dấu hiệu "Look!" chỉ hành động đang diễn ra ngay lúc nói → Hiện tại tiếp diễn: "are playing".' },
  { worldId: 18, levelId: 108, subject: 'Tiếng Anh', topic: 'English Grammar', difficulty: 'thong_hieu', q: 'Yesterday, my friends and I ___ the Science Museum.', o: ['visited', 'visit', 'will visit', 'visiting'], c: 0, e: 'Dấu hiệu "Yesterday" dùng thì quá khứ đơn → "visited".' },
  { worldId: 18, levelId: 108, subject: 'Tiếng Anh', topic: 'English Grammar', difficulty: 'thong_hieu', q: 'Mount Everest is the ___ mountain in the world.', o: ['highest', 'higher', 'high', 'more high'], c: 0, e: 'So sánh nhất với tính từ ngắn "high" và mạo từ "the" → "the highest".' },
  { worldId: 18, levelId: 108, subject: 'Tiếng Anh', topic: 'English Grammar', difficulty: 'thong_hieu', q: 'Our science club usually meets ___ Saturday morning.', o: ['on', 'in', 'at', 'under'], c: 0, e: 'Trước thứ trong tuần hoặc buổi của một ngày cụ thể ("Saturday morning") dùng giới từ "on".' },
  { worldId: 18, levelId: 108, subject: 'Tiếng Anh', topic: 'English Grammar', difficulty: 'thong_hieu', q: 'There isn\'t ___ milk left in the bottle.', o: ['any', 'some', 'many', 'a'], c: 0, e: 'Trong câu phủ định với danh từ không đếm được "milk", dùng "any".' },
  { worldId: 18, levelId: 108, subject: 'Tiếng Anh', topic: 'English Grammar', difficulty: 'van_dung', q: 'My brother enjoys ___ comic books in his free time.', o: ['reading', 'to read', 'read', 'reads'], c: 0, e: 'Sau động từ "enjoy" ta luôn dùng động từ đuôi -ing (V-ing): "enjoy reading".' },
  { worldId: 18, levelId: 108, subject: 'Tiếng Anh', topic: 'English Grammar', difficulty: 'van_dung', q: 'If it ___ sunny tomorrow, we will explore the coral beach.', o: ['is', 'was', 'will be', 'were'], c: 0, e: 'Câu điều kiện loại 1: Mệnh đề "If" chia thì hiện tại đơn ("is"), mệnh đề chính dùng "will + V".' },
  { worldId: 18, levelId: 108, subject: 'Tiếng Anh', topic: 'English Grammar', difficulty: 'van_dung', q: 'How ___ time do we have to finish this puzzle?', o: ['much', 'many', 'longs', 'often'], c: 0, e: '"Time" (thời gian) là danh từ không đếm được nên hỏi số lượng bằng "How much".' },

  { worldId: 19, levelId: 109, subject: 'Tiếng Anh', topic: 'Daily Communication', difficulty: 'nhan_biet', q: 'Anna: "Thank you very much for helping me!" — Nam: "___"', o: ['You\'re welcome!', 'Good night!', 'I\'m sorry.', 'See you yesterday!'], c: 0, e: 'Khi ai đó cảm ơn, cách đáp lại lịch sự và tự nhiên nhất là "You\'re welcome!" (Không có chi!).' },
  { worldId: 19, levelId: 109, subject: 'Tiếng Anh', topic: 'Daily Communication', difficulty: 'nhan_biet', q: 'Lan: "What\'s your favorite subject?" — Minh: "___"', o: ['I love Science and English.', 'I am 13 years old.', 'It is 7 o\'clock.', 'Yes, I do.'], c: 0, e: 'Câu hỏi về môn học yêu thích được trả lời bằng tên môn học: "I love Science and English."' },
  { worldId: 19, levelId: 109, subject: 'Tiếng Anh', topic: 'Daily Communication', difficulty: 'thong_hieu', q: 'Tom: "Let\'s go to the beach server this afternoon!" — Mai: "___"', o: ['Great idea! Let\'s go!', 'No, I am a student.', 'Yes, it is blue.', 'I went there last year.'], c: 0, e: '"Great idea!" dùng để hào hứng đồng ý với một lời rủ đi chơi.' },
  { worldId: 19, levelId: 109, subject: 'Tiếng Anh', topic: 'Daily Communication', difficulty: 'thong_hieu', q: 'A tourist asks: "Excuse me, how can I get to the museum?" You say:', o: ['Go straight ahead and turn left.', 'The museum is very old.', 'I like drawing pictures.', 'Yesterday was rainy.'], c: 0, e: '"Go straight ahead and turn left" là lời chỉ đường chính xác.' },
  { worldId: 19, levelId: 109, subject: 'Tiếng Anh', topic: 'Daily Communication', difficulty: 'thong_hieu', q: 'Your friend just won first prize in the quiz contest. What should you say?', o: ['Congratulations! Well done!', 'What a pity!', 'Never mind!', 'Be careful!'], c: 0, e: '"Congratulations! Well done!" dùng để chúc mừng thành công của bạn.' },
  { worldId: 19, levelId: 109, subject: 'Tiếng Anh', topic: 'Daily Communication', difficulty: 'van_dung', q: 'Read: "Mia wears a yellow straw hat and sunglasses because she is visiting the sunny beach." Where is Mia?', o: ['At the beach', 'In a dark cave', 'In outer space', 'At a winter ski park'], c: 0, e: 'Đoạn văn nói rõ Mia đang đi thăm bãi biển đầy nắng ("visiting the sunny beach").' },
  { worldId: 19, levelId: 109, subject: 'Tiếng Anh', topic: 'Daily Communication', difficulty: 'van_dung', q: 'Which sign means "Do not pick flowers in the garden"?', o: ['Please keep off the flowers!', 'Free flowers for visitors!', 'Water the plants daily!', 'Open 24 hours!'], c: 0, e: '"Keep off the flowers" nhắc nhở không giẫm đạp hoặc hái hoa.' },
  { worldId: 19, levelId: 109, subject: 'Tiếng Anh', topic: 'Daily Communication', difficulty: 'van_dung', q: 'Choose the sentence with the same meaning as: "This adventure map is very interesting."', o: ['What an interesting adventure map!', 'How boring this map is!', 'I don\'t like maps.', 'This map is broken.'], c: 0, e: 'Câu cảm thán "What an interesting adventure map!" diễn tả sự thích thú tương đương.' },
  { worldId: 19, levelId: 109, subject: 'Tiếng Anh', topic: 'Daily Communication', difficulty: 'van_dung', q: 'Read: "Leo studies 30 minutes every day and reviews his mistakes." Why does Leo improve quickly?', o: ['Because he practices regularly and learns from mistakes.', 'Because he never opens his books.', 'Because he guesses every answer.', 'Because he sleeps all afternoon.'], c: 0, e: 'Leo tiến bộ nhanh nhờ học đều đặn mỗi ngày và ôn lại lỗi sai.' },
  { worldId: 19, levelId: 109, subject: 'Tiếng Anh', topic: 'Daily Communication', difficulty: 'van_dung', q: 'Complete the polite request: "___ you please pass me the magnifying glass?"', o: ['Could', 'Are', 'Did', 'Has'], c: 0, e: '"Could you please...?" là cấu trúc nhờ giúp đỡ lịch sự trong tiếng Anh.' },

  // LOGIC & INFORMATICS (Levels 110-112, 30 questions)
  { worldId: 20, levelId: 110, subject: 'Tin học', topic: 'Tư duy lập trình cơ bản', difficulty: 'nhan_biet', q: 'Thuật toán là gì?', o: ['Dãy các bước hữu hạn, rõ ràng để giải quyết một nhiệm vụ hoặc bài toán', 'Một chiếc bàn phím máy tính không dây', 'Tên một trò chơi điện tử trên điện thoại', 'Một bức ảnh kỹ thuật số'], c: 0, e: 'Thuật toán là tập hợp các chỉ dẫn tuần tự, rõ ràng nhằm giải quyết một vấn đề cụ thể.' },
  { worldId: 20, levelId: 110, subject: 'Tin học', topic: 'Tư duy lập trình cơ bản', difficulty: 'nhan_biet', q: 'Cấu trúc "Nếu ... thì ..." trong lập trình gọi là cấu trúc gì?', o: ['Cấu trúc rẽ nhánh (điều kiện)', 'Cấu trúc lặp vô hạn', 'Cấu trúc lưu trữ ảnh', 'Cấu trúc âm thanh'], c: 0, e: 'Cấu trúc rẽ nhánh kiểm tra điều kiện đúng/sai để quyết định nhánh lệnh được thực thi.' },
  { worldId: 20, levelId: 110, subject: 'Tin học', topic: 'Tư duy lập trình cơ bản', difficulty: 'nhan_biet', q: 'Thiết bị nào sau đây là thiết bị VÀO (Input) của máy tính?', o: ['Chuột và bàn phím', 'Màn hình máy tính', 'Loa phát nhạc', 'Máy in giấy'], c: 0, e: 'Chuột và bàn phím dùng để đưa dữ liệu từ người dùng vào máy tính.' },
  { worldId: 20, levelId: 110, subject: 'Tin học', topic: 'Tư duy lập trình cơ bản', difficulty: 'thong_hieu', q: 'Robot đang ở ô (0,0) hướng mặt lên Bắc. Nếu thực hiện: [Tiến 2 bước] -> [Quay phải 90°] -> [Tiến 3 bước], robot sẽ đi về hướng nào ở bước cuối?', o: ['Hướng Đông', 'Hướng Tây', 'Hướng Nam', 'Hướng Bắc'], c: 0, e: 'Ban đầu hướng Bắc, quay phải 90° sẽ quay sang hướng Đông rồi tiến thêm 3 bước.' },
  { worldId: 20, levelId: 110, subject: 'Tin học', topic: 'Tư duy lập trình cơ bản', difficulty: 'thong_hieu', q: 'Một vòng lặp "Lặp lại 4 lần: [Tiến 10 bước, Quay phải 90°]" giúp nhân vật vẽ ra hình gì?', o: ['Hình vuông', 'Hình tròn', 'Hình tam giác đều', 'Đường thẳng'], c: 0, e: 'Đi 4 cạnh bằng nhau với góc rẽ vuông 90° tạo thành một hình vuông khép kín.' },
  { worldId: 20, levelId: 110, subject: 'Tin học', topic: 'Tư duy lập trình cơ bản', difficulty: 'thong_hieu', q: 'Để tìm nhanh một cái tên trong danh bạ điện thoại đã sắp xếp theo bảng chữ cái A-Z, thuật toán nào nhanh hơn?', o: ['Tìm kiếm nhị phân (chia đôi danh sách liên tục)', 'Đọc lần lượt từng tên từ đầu đến cuối mọi lúc', 'Đoán ngẫu nhiên một trang bất kỳ', 'Xóa danh bạ rồi viết lại'], c: 0, e: 'Tìm kiếm nhị phân tận dụng dữ liệu đã sắp xếp để loại bỏ một nửa danh sách sau mỗi lần so sánh.' },
  { worldId: 20, levelId: 110, subject: 'Tin học', topic: 'Tư duy lập trình cơ bản', difficulty: 'van_dung', q: 'Biến `diem` ban đầu bằng 0. Chạy vòng lặp 3 lần: mỗi lần tăng `diem` lên 5, sau đó cộng thêm 2 bên ngoài vòng lặp. Giá trị cuối của `diem` là:', o: ['17', '15', '21', '7'], c: 0, e: 'Sau 3 lần lặp: 0 + 5×3 = 15. Sau đó cộng 2 bên ngoài vòng lặp = 17.' },
  { worldId: 20, levelId: 110, subject: 'Tin học', topic: 'Tư duy lập trình cơ bản', difficulty: 'van_dung', q: 'Trong hệ nhị phân, máy tính biểu diễn mọi thông tin bằng hai ký hiệu nào?', o: ['0 và 1', '1 và 2', 'A và B', 'X và Y'], c: 0, e: 'Dữ liệu số trong máy tính được mã hóa bằng các bit 0 và 1.' },
  { worldId: 20, levelId: 110, subject: 'Tin học', topic: 'Tư duy lập trình cơ bản', difficulty: 'van_dung', q: 'Nếu muốn chương trình tự động kiểm tra điều kiện `nhiet_do > 35` để bật quạt làm mát, ta nên dùng khối lệnh nào?', o: ['Nếu (nhiet_do > 35) thì bật quạt', 'Lặp mãi mãi tắt quạt', 'Đợi 100 giây rồi thoát', 'Đổi màu màn hình'], c: 0, e: 'Cấu trúc điều kiện giúp hệ thống tự động phản ứng đúng khi nhiệt độ vượt ngưỡng.' },
  { worldId: 20, levelId: 110, subject: 'Tin học', topic: 'Tư duy lập trình cơ bản', difficulty: 'van_dung', q: 'Sắp xếp các số [8, 3, 5, 1] theo thứ tự tăng dần bằng thuật toán nổi bọt, kết quả đúng là:', o: ['[1, 3, 5, 8]', '[8, 5, 3, 1]', '[3, 1, 5, 8]', '[1, 5, 3, 8]'], c: 0, e: 'Thứ tự tăng dần từ nhỏ đến lớn là 1 < 3 < 5 < 8.' },

  { worldId: 21, levelId: 111, subject: 'Tin học', topic: 'An toàn thông tin mạng', difficulty: 'nhan_biet', q: 'Mật khẩu nào sau đây là an toàn và mạnh nhất?', o: ['KhamPha#2026!', '123456', 'password', 'ngaythangnamsinh'], c: 0, e: 'Mật khẩu mạnh kết hợp chữ hoa, chữ thường, chữ số và ký tự đặc biệt, khó đoán.' },
  { worldId: 21, levelId: 111, subject: 'Tin học', topic: 'An toàn thông tin mạng', difficulty: 'nhan_biet', q: 'Thông tin cá nhân nào sau đây KHÔNG nên công khai trên mạng xã hội?', o: ['Số điện thoại, địa chỉ nhà riêng và mật khẩu', 'Tên nhân vật hoạt hình yêu thích', 'Sở thích đọc sách khoa học', 'Bức ảnh vẽ phong cảnh thiên nhiên'], c: 0, e: 'Địa chỉ nhà, số điện thoại và mật khẩu là dữ liệu riêng tư cần được bảo mật tuyệt đối.' },
  { worldId: 21, levelId: 111, subject: 'Tin học', topic: 'An toàn thông tin mạng', difficulty: 'thong_hieu', q: 'Khi nhận được tin nhắn lạ thông báo "Bạn đã trúng thưởng điện thoại, hãy bấm vào link và nhập mật khẩu để nhận quà", em nên làm gì?', o: ['Không bấm vào link, không cung cấp thông tin và báo cho cha mẹ/thầy cô', 'Bấm vào link và nhập ngay mật khẩu tài khoản của mình', 'Gửi tin nhắn đó cho tất cả bạn bè làm theo', 'Chuyển tiền phí nhận quà cho người lạ'], c: 0, e: 'Đây là chiêu trò lừa đảo đánh cắp tài khoản (phishing) rất phổ biến trên mạng.' },
  { worldId: 21, levelId: 111, subject: 'Tin học', topic: 'An toàn thông tin mạng', difficulty: 'thong_hieu', q: 'Hành vi nào thể hiện văn hóa ứng xử văn minh trên không gian mạng?', o: ['Tôn trọng, lịch sự và không chê bai hay bắt nạt người khác', 'Bình luận xúc phạm ngoại hình của bạn cùng lớp', 'Chia sẻ tin đồn chưa được kiểm chứng', 'Đăng ảnh riêng tư của bạn lên mạng khi bạn chưa đồng ý'], c: 0, e: 'Công dân số văn minh luôn tôn trọng quyền riêng tư và giao tiếp lịch sự.' },
  { worldId: 21, levelId: 111, subject: 'Tin học', topic: 'An toàn thông tin mạng', difficulty: 'thong_hieu', q: 'Sau khi sử dụng xong máy tính công cộng ở thư viện trường, việc cần làm ngay là gì?', o: ['Đăng xuất (Log out) khỏi toàn bộ tài khoản đã đăng nhập', 'Để nguyên tài khoản đăng nhập cho người sau dùng chung', 'Rút dây điện màn hình mà không tắt máy', 'Lưu mật khẩu tự động trên trình duyệt công cộng'], c: 0, e: 'Đăng xuất tài khoản giúp người sử dụng sau không truy cập trái phép vào dữ liệu của bạn.' },
  { worldId: 21, levelId: 111, subject: 'Tin học', topic: 'An toàn thông tin mạng', difficulty: 'van_dung', q: 'Để bảo vệ tài khoản học tập tốt hơn ngoài mật khẩu, tính năng bảo mật hai lớp (2FA) hoạt động như thế nào?', o: ['Yêu cầu thêm một mã xác nhận OTP hoặc xác nhận thiết bị sau khi nhập đúng mật khẩu', 'Tự động xóa tài khoản sau 1 ngày', 'Cho phép ai cũng đăng nhập mà không cần mật khẩu', 'Biến mật khẩu thành tên thật của bạn'], c: 0, e: 'Xác thực 2 lớp (2FA) tạo thêm lớp khóa bảo vệ ngay cả khi chẳng may bị lộ mật khẩu.' },
  { worldId: 21, levelId: 111, subject: 'Tin học', topic: 'An toàn thông tin mạng', difficulty: 'van_dung', q: 'Khi tìm thông tin làm bài thuyết trình khoa học trên Internet, dấu hiệu nào cho thấy trang web đáng tin cậy?', o: ['Thuộc cơ quan giáo dục, thư viện hoặc tổ chức khoa học uy tín, có dẫn nguồn rõ ràng', 'Trang web có tiêu đề giật gân, nhiều quảng cáo nhấp nháy và không ghi tác giả', 'Bài viết copy không rõ ngày tháng và sai chính tả hàng loạt', 'Tin đồn ẩn danh trên diễn đàn không kiểm chứng'], c: 0, e: 'Nguồn chính thống từ tổ chức giáo dục và khoa học đảm bảo tính chính xác của tri thức.' },
  { worldId: 21, levelId: 111, subject: 'Tin học', topic: 'An toàn thông tin mạng', difficulty: 'van_dung', q: 'Việc dùng phần mềm hoặc hình ảnh có bản quyền của tác giả khác mà tự ý nhận là của mình gọi là hành vi gì?', o: ['Vi phạm bản quyền (đạo văn/sao chép trái phép)', 'Chia sẻ tri thức hợp pháp', 'Sao lưu dữ liệu an toàn', 'Bảo mật hệ thống'], c: 0, e: 'Cần ghi rõ nguồn tác giả và xin phép khi sử dụng sản phẩm sáng tạo có bản quyền.' },
  { worldId: 21, levelId: 111, subject: 'Tin học', topic: 'An toàn thông tin mạng', difficulty: 'van_dung', q: 'Phần mềm nào giúp phát hiện và ngăn chặn các tệp tin độc hại xâm nhập máy tính?', o: ['Phần mềm diệt virus (Antivirus)', 'Phần mềm vẽ tranh Paint', 'Phần mềm nghe nhạc', 'Máy tính bỏ túi Calculator'], c: 0, e: 'Antivirus quét và loại bỏ mã độc, virus bảo vệ máy tính và dữ liệu cá nhân.' },
  { worldId: 21, levelId: 111, subject: 'Tin học', topic: 'An toàn thông tin mạng', difficulty: 'van_dung', q: 'Nếu bị người lạ trên mạng nhắn tin đe dọa hoặc yêu cầu gặp mặt riêng, bước xử lý đúng đắn nhất là:', o: ['Chặn tài khoản đó, chụp màn hình làm bằng chứng và báo ngay cho cha mẹ/thầy cô', 'Giữ bí mật một mình vì sợ hãi', 'Làm theo yêu cầu của người lạ', 'Cung cấp thêm địa chỉ trường học cho họ'], c: 0, e: 'Luôn chia sẻ ngay với người lớn đáng tin cậy khi gặp tình huống nguy hiểm trên mạng.' },

  { worldId: 22, levelId: 112, subject: 'Tin học', topic: 'Suy luận logic', difficulty: 'nhan_biet', q: 'Điền số tiếp theo vào dãy: 1, 1, 2, 3, 5, 8, 13, ...', o: ['21', '18', '20', '24'], c: 0, e: 'Dãy Fibonacci: mỗi số bằng tổng hai số liền trước nó (8 + 13 = 21).' },
  { worldId: 22, levelId: 112, subject: 'Tin học', topic: 'Suy luận logic', difficulty: 'nhan_biet', q: 'Trong một cuộc đua chạy, bạn vừa vượt qua người đang đứng ở vị trí thứ 2. Lúc này bạn đang đứng ở vị trí thứ mấy?', o: ['Thứ 2', 'Thứ 1', 'Thứ 3', 'Thứ 4'], c: 0, e: 'Khi vượt qua người thứ 2, bạn chiếm đúng vị trí thứ 2 (người đứng đầu vẫn ở vị trí thứ 1!).' },
  { worldId: 22, levelId: 112, subject: 'Tin học', topic: 'Suy luận logic', difficulty: 'thong_hieu', q: 'An cao hơn Bình. Chi thấp hơn Bình. Dũng cao hơn An. Hỏi ai là người thấp nhất?', o: ['Chi', 'Bình', 'An', 'Dũng'], c: 0, e: 'Thứ tự chiều cao: Dũng > An > Bình > Chi. Vậy Chi là người thấp nhất.' },
  { worldId: 22, levelId: 112, subject: 'Tin học', topic: 'Suy luận logic', difficulty: 'thong_hieu', q: 'Quy luật mật mã: A = 1, B = 2, C = 3, ..., E = 5. Vậy từ "ACE" được mã hóa thành dãy số nào?', o: ['1 - 3 - 5', '1 - 2 - 3', '3 - 1 - 5', '5 - 3 - 1'], c: 0, e: 'A = 1, C = 3, E = 5 nên ACE tương ứng với 1 - 3 - 5.' },
  { worldId: 22, levelId: 112, subject: 'Tin học', topic: 'Suy luận logic', difficulty: 'thong_hieu', q: 'Có 3 hộp kẹo bị dán nhãn sai hoàn toàn: [Cam], [Dâu], [Cam & Dâu]. Bạn chỉ được lấy 1 viên từ 1 hộp bất kỳ để đoán đúng nhãn cả 3 hộp. Nên lấy từ hộp nào?', o: ['Hộp dán nhãn [Cam & Dâu]', 'Hộp dán nhãn [Cam]', 'Hộp dán nhãn [Dâu]', 'Không thể đoán được'], c: 0, e: 'Vì mọi nhãn đều sai, hộp [Cam & Dâu] thực chất chỉ chứa 1 vị duy nhất. Lấy ra viên nào thì đó chính là vị của hộp đó, từ đó suy ra ngay 2 hộp còn lại.' },
  { worldId: 22, levelId: 112, subject: 'Tin học', topic: 'Suy luận logic', difficulty: 'van_dung', q: 'Mỗi con vi khuẩn nhân đôi số lượng sau mỗi 1 phút. Lúc 8:00 có 1 con trong lọ, đến 8:20 lọ đầy hoàn toàn. Hỏi lúc mấy giờ lọ đầy một nửa?', o: ['8:19', '8:10', '8:15', '8:18'], c: 0, e: 'Vì mỗi phút tăng gấp đôi nên 1 phút trước khi đầy (8:20) tức là lúc 8:19, lượng vi khuẩn bằng đúng một nửa lọ.' },
  { worldId: 22, levelId: 112, subject: 'Tin học', topic: 'Suy luận logic', difficulty: 'van_dung', q: 'Tìm chữ cái còn thiếu trong dãy: O, T, T, F, F, S, S, E, ...', o: ['N (Nine)', 'T (Ten)', 'E (Eleven)', 'K'], c: 0, e: 'Đây là chữ cái đầu của các số đếm tiếng Anh: One, Two, Three, Four, Five, Six, Seven, Eight → Nine (N).' },
  { worldId: 22, levelId: 112, subject: 'Tin học', topic: 'Suy luận logic', difficulty: 'van_dung', q: 'Một chiếc đồng hồ điện tử hiển thị giờ 24h. Từ 00:00 đến 23:59, kim giờ và phút trùng nhau khoảng bao nhiêu lần trong 12 giờ ban ngày (00:00–12:00)?', o: ['11 lần', '12 lần', '24 lần', '10 lần'], c: 0, e: 'Trong một chu kỳ 12 giờ, kim phút vượt kim giờ đúng 11 lần (vì lần thứ 12 trùng đúng vào mốc 12:00 của chu kỳ kế tiếp).' },
  { worldId: 22, levelId: 112, subject: 'Tin học', topic: 'Suy luận logic', difficulty: 'van_dung', q: 'Có 9 đồng xu giống hệt nhau, trong đó có 1 đồng giả nhẹ hơn. Với cân thăng bằng 2 đĩa, cần tối thiểu bao nhiêu lần cân để chắc chắn tìm ra đồng xu giả?', o: ['2 lần cân', '3 lần cân', '4 lần cân', '1 lần cân'], c: 0, e: 'Chia 9 xu thành 3 nhóm (3-3-3). Cân 2 nhóm bất kỳ tìm ra nhóm chứa xu giả (1 lần), rồi lấy 2 xu trong nhóm đó cân với nhau (lần 2) là biết chính xác.' },
  { worldId: 22, levelId: 112, subject: 'Tin học', topic: 'Suy luận logic', difficulty: 'van_dung', q: 'Nếu mọi "Nhà thám hiểm" đều "Tò mò", và "Bé Minh" là một "Nhà thám hiểm", kết luận nào chắc chắn đúng?', o: ['Bé Minh là người tò mò', 'Mọi người tò mò đều là Nhà thám hiểm', 'Bé Minh không thích khám phá', 'Chỉ có Bé Minh là tò mò'], c: 0, e: 'Theo phép tam đoạn luận logic: Bé Minh ∈ Nhà thám hiểm ⊂ Tò mò ⇒ Bé Minh tò mò.' }
];

export const EXTRA_SUBJECT_QUESTIONS: Question[] = RAW_EXTRA.map((item, idx) => ({
  id: `extra_w${item.worldId}_l${item.levelId}_q${idx + 1}`,
  grade: 7,
  subject: item.subject,
  topic: item.topic,
  difficulty: item.difficulty,
  question: item.q,
  options: item.o,
  correctAnswer: item.c,
  explanation: item.e,
  worldId: item.worldId,
  levelId: item.levelId
}));

export function getExtraSubjectQuestionsByLevel(levelId: number): Question[] {
  return EXTRA_SUBJECT_QUESTIONS.filter((q) => q.levelId === levelId);
}

export function getExtraQuestionById(id: string): Question | undefined {
  return EXTRA_SUBJECT_QUESTIONS.find((q) => q.id === id);
}

export function getAllWorlds(): WorldMetadata[] {
  return [
    ...WORLDS,
    ...EXTRA_SUBJECT_WORLDS.math,
    ...EXTRA_SUBJECT_WORLDS.vietnamese,
    ...EXTRA_SUBJECT_WORLDS.english,
    ...EXTRA_SUBJECT_WORLDS.logic
  ];
}

export function getWorldById(worldId: number): WorldMetadata {
  return getAllWorlds().find((w) => w.id === worldId) || WORLDS[0];
}
