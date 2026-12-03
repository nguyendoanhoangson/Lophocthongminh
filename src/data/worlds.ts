import {
  WorldMetadata,
  PlayerRank,
  BadgeDefinition,
  QuestDefinition,
  UserProfile,
  LevelProgress,
  MistakeEntry,
  DifficultyLevel,
} from '../types/game';

export const HERO_IMAGE_URL = '/src/assets/images/hero_eduquest_expedition_1795999047582.jpg';
export const CHEMISTRY_REALM_IMAGE = '/src/assets/images/world_chemistry_realm_1795999048723.jpg';
export const PHYSICS_REALM_IMAGE = '/src/assets/images/world_physics_realm_1795999050178.jpg';
export const BIOLOGY_REALM_IMAGE = '/src/assets/images/world_biology_realm_1795999050782.jpg';

export const WORLDS: WorldMetadata[] = [
  {
    id: 1,
    name: 'Đảo Nguyên Tử',
    subtitle: 'Vùng đất khởi nguồn vật chất',
    topic: 'Nguyên tử và nguyên tố hóa học',
    domain: 'chemistry',
    description:
      'Khám phá cấu tạo nguyên tử gồm hạt nhân (proton, neutron) và lớp vỏ electron, khối lượng nguyên tử theo amu và kí hiệu các nguyên tố hóa học.',
    accentColor: '#14B8A6',
    bgGradient: 'from-teal-500/15 to-cyan-500/5',
    imageUrl: CHEMISTRY_REALM_IMAGE,
    iconName: 'Atom',
    startLevelId: 1,
    endLevelId: 10,
  },
  {
    id: 2,
    name: 'Thành Phố Tuần Hoàn',
    subtitle: 'Trật tự các nguyên tố tự nhiên',
    topic: 'Sơ lược bảng tuần hoàn các nguyên tố hóa học',
    domain: 'chemistry',
    description:
      'Giải mã nguyên tắc sắp xếp bảng tuần hoàn, cấu tạo ô nguyên tố, chu kì, nhóm và phân loại nguyên tố kim loại, phi kim, khí hiếm.',
    accentColor: '#8B5CF6',
    bgGradient: 'from-violet-500/15 to-purple-500/5',
    imageUrl: CHEMISTRY_REALM_IMAGE,
    iconName: 'Grid',
    startLevelId: 11,
    endLevelId: 20,
  },
  {
    id: 3,
    name: 'Vương Quốc Phân Tử',
    subtitle: 'Liên kết hóa học & công thức',
    topic: 'Phân tử, đơn chất, hợp chất, liên kết hóa học và hóa trị',
    domain: 'chemistry',
    description:
      'Chinh phục kiến thức về phân tử, đơn chất, hợp chất, liên kết ion, liên kết cộng hóa trị, quy tắc hóa trị và tính phần trăm khối lượng nguyên tố.',
    accentColor: '#06B6D4',
    bgGradient: 'from-cyan-500/15 to-teal-500/5',
    imageUrl: CHEMISTRY_REALM_IMAGE,
    iconName: 'Hexagon',
    startLevelId: 21,
    endLevelId: 30,
  },
  {
    id: 4,
    name: 'Thung Lũng Tốc Độ',
    subtitle: 'Chuyển động và đồ thị thời gian',
    topic: 'Tốc độ chuyển động và đồ thị quãng đường – thời gian',
    domain: 'physics',
    description:
      'Vận dụng công thức v = s/t, đổi đơn vị m/s và km/h, đọc đồ thị quãng đường - thời gian và tính khoảng cách an toàn giao thông.',
    accentColor: '#F59E0B',
    bgGradient: 'from-amber-500/15 to-yellow-500/5',
    imageUrl: PHYSICS_REALM_IMAGE,
    iconName: 'Gauge',
    startLevelId: 31,
    endLevelId: 40,
  },
  {
    id: 5,
    name: 'Hang Động Âm Thanh',
    subtitle: 'Sóng âm, tần số và tiếng vang',
    topic: 'Nguồn âm, độ cao, độ to và phản xạ âm',
    domain: 'physics',
    description:
      'Tìm hiểu nguồn âm, sự truyền âm trong các môi trường, mối liên hệ giữa tần số với độ cao, biên độ với độ to và ứng dụng phản xạ âm.',
    accentColor: '#3B82F6',
    bgGradient: 'from-blue-500/15 to-indigo-500/5',
    imageUrl: PHYSICS_REALM_IMAGE,
    iconName: 'Volume2',
    startLevelId: 41,
    endLevelId: 50,
  },
  {
    id: 6,
    name: 'Tháp Ánh Sáng',
    subtitle: 'Quang học và phản xạ gương phẳng',
    topic: 'Sự truyền ánh sáng, phản xạ ánh sáng và ảnh qua gương phẳng',
    domain: 'physics',
    description:
      'Khám phá chùm sáng, vùng tối, nhật thực - nguyệt thực, định luật phản xạ ánh sáng và tính chất ảnh của vật tạo bởi gương phẳng.',
    accentColor: '#FBBF24',
    bgGradient: 'from-yellow-400/15 to-amber-500/5',
    imageUrl: PHYSICS_REALM_IMAGE,
    iconName: 'Sun',
    startLevelId: 51,
    endLevelId: 60,
  },
  {
    id: 7,
    name: 'Đảo Từ Trường',
    subtitle: 'Nam châm và lực điện từ',
    topic: 'Nam châm, từ trường và nam châm điện',
    domain: 'physics',
    description:
      'Nghiên cứu cực từ của nam châm, đường sức từ, từ trường Trái Đất, la bàn và nguyên lí chế tạo, điều chỉnh lực từ của nam châm điện.',
    accentColor: '#EC4899',
    bgGradient: 'from-pink-500/15 to-rose-500/5',
    imageUrl: PHYSICS_REALM_IMAGE,
    iconName: 'Compass',
    startLevelId: 61,
    endLevelId: 70,
  },
  {
    id: 8,
    name: 'Rừng Sự Sống',
    subtitle: 'Trao đổi chất và năng lượng',
    topic: 'Trao đổi chất và chuyển hóa năng lượng ở sinh vật',
    domain: 'biology',
    description:
      'Tìm hiểu quang hợp, hô hấp tế bào, trao đổi khí qua khí khổng, mạch gỗ - mạch rây ở thực vật và hệ tuần hoàn, tiêu hóa ở động vật.',
    accentColor: '#10B981',
    bgGradient: 'from-emerald-500/15 to-teal-500/5',
    imageUrl: BIOLOGY_REALM_IMAGE,
    iconName: 'Leaf',
    startLevelId: 71,
    endLevelId: 80,
  },
  {
    id: 9,
    name: 'Vùng Đất Sinh Trưởng',
    subtitle: 'Cảm ứng và phát triển sinh vật',
    topic: 'Cảm ứng, sinh trưởng và phát triển ở sinh vật',
    domain: 'biology',
    description:
      'Khám phá tính hướng sáng, hướng nước ở thực vật, tập tính động vật, mô phân sinh và các giai đoạn sinh trưởng, biến thái ở sinh vật.',
    accentColor: '#22C55E',
    bgGradient: 'from-green-500/15 to-emerald-500/5',
    imageUrl: BIOLOGY_REALM_IMAGE,
    iconName: 'Sprout',
    startLevelId: 81,
    endLevelId: 90,
  },
  {
    id: 10,
    name: 'Thành Trì Tri Thức',
    subtitle: 'Sinh sản & Thử thách tổng hợp KHTN 7',
    topic: 'Sinh sản ở sinh vật và thử thách tổng hợp kiến thức',
    domain: 'synthesis',
    description:
      'Chinh phục đỉnh cao với sinh sản vô tính, hữu tính ở sinh vật và các bài toán liên môn tích hợp Hóa - Lý - Sinh toàn chương trình lớp 7.',
    accentColor: '#8B5CF6',
    bgGradient: 'from-purple-500/15 to-amber-500/5',
    imageUrl: HERO_IMAGE_URL,
    iconName: 'Crown',
    startLevelId: 91,
    endLevelId: 100,
  },
];

export const PLAYER_RANKS: PlayerRank[] = [
  {
    id: 'rookie',
    title: 'Tân binh khoa học',
    minXp: 0,
    maxXp: 499,
    description: 'Bắt đầu hành trình khám phá những quy luật tự nhiên đầu tiên.',
    badgeColor: '#64748B',
  },
  {
    id: 'explorer',
    title: 'Nhà khám phá',
    minXp: 500,
    maxXp: 1499,
    description: 'Đã vượt qua các thử thách nền tảng và làm chủ kiến thức cơ bản.',
    badgeColor: '#14B8A6',
  },
  {
    id: 'researcher',
    title: 'Nhà nghiên cứu',
    minXp: 1500,
    maxXp: 2999,
    description: 'Có tư duy phân tích sâu sắc và giải quyết tốt các bài toán thông hiểu.',
    badgeColor: '#3B82F6',
  },
  {
    id: 'expert',
    title: 'Chuyên gia khoa học',
    minXp: 3000,
    maxXp: 4999,
    description: 'Thành thạo kiến thức liên môn Hóa - Lý - Sinh lớp 7.',
    badgeColor: '#8B5CF6',
  },
  {
    id: 'master',
    title: 'Bậc thầy tri thức',
    minXp: 5000,
    maxXp: 7999,
    description: 'Chinh phục hầu hết các vùng đất với điểm số xuất sắc.',
    badgeColor: '#F59E0B',
  },
  {
    id: 'legend',
    title: 'Huyền thoại EduQuest',
    minXp: 8000,
    maxXp: null,
    description: 'Đỉnh cao trí tuệ khoa học tự nhiên, tấm gương sáng của thế giới EduQuest.',
    badgeColor: '#EC4899',
  },
];

export function getPlayerRank(xp: number): PlayerRank {
  for (let i = PLAYER_RANKS.length - 1; i >= 0; i--) {
    if (xp >= PLAYER_RANKS[i].minXp) {
      return PLAYER_RANKS[i];
    }
  }
  return PLAYER_RANKS[0];
}

export function getNextPlayerRank(xp: number): PlayerRank | null {
  for (let i = 0; i < PLAYER_RANKS.length; i++) {
    if (xp < PLAYER_RANKS[i].minXp) {
      return PLAYER_RANKS[i];
    }
  }
  return null;
}

export const BADGES: BadgeDefinition[] = [
  {
    id: 'first_step',
    title: 'Bước chân đầu tiên',
    description: 'Hoàn thành vượt ải màn chơi đầu tiên (đạt từ 7/10 câu đúng trở lên).',
    iconName: 'Footprints',
    category: 'milestone',
    checkUnlocked: (_profile, levels) =>
      Object.values(levels).some((l) => l.completed),
  },
  {
    id: 'atom_master',
    title: 'Bậc thầy nguyên tử',
    description: 'Hoàn thành toàn bộ 30 màn chơi Hóa học (Vùng đất 1, 2 và 3).',
    iconName: 'Atom',
    category: 'domain',
    checkUnlocked: (_profile, levels) => {
      for (let id = 1; id <= 30; id++) {
        if (!levels[id]?.completed) return false;
      }
      return true;
    },
  },
  {
    id: 'talented_physicist',
    title: 'Nhà vật lý tài năng',
    description: 'Hoàn thành toàn bộ 40 màn chơi Vật lý (Vùng đất 4, 5, 6 và 7).',
    iconName: 'Zap',
    category: 'domain',
    checkUnlocked: (_profile, levels) => {
      for (let id = 31; id <= 70; id++) {
        if (!levels[id]?.completed) return false;
      }
      return true;
    },
  },
  {
    id: 'young_biologist',
    title: 'Nhà sinh học trẻ',
    description: 'Hoàn thành toàn bộ các màn chơi Sinh học (Vùng đất 8 và 9).',
    iconName: 'Leaf',
    category: 'domain',
    checkUnlocked: (_profile, levels) => {
      for (let id = 71; id <= 90; id++) {
        if (!levels[id]?.completed) return false;
      }
      return true;
    },
  },
  {
    id: 'streak_10',
    title: 'Chuỗi 10 câu đúng',
    description: 'Đạt chuỗi trả lời đúng 10 câu hỏi liên tiếp trong một lượt thử thách.',
    iconName: 'Flame',
    category: 'streak',
    checkUnlocked: (profile) => profile.bestStreak >= 10,
  },
  {
    id: 'complete_10_levels',
    title: 'Hoàn thành 10 màn chơi',
    description: 'Vượt qua ít nhất 10 màn chơi khác nhau trên bản đồ thế giới.',
    iconName: 'Trophy',
    category: 'milestone',
    checkUnlocked: (_profile, levels) =>
      Object.values(levels).filter((l) => l.completed).length >= 10,
  },
  {
    id: 'conquer_all_map',
    title: 'Chinh phục toàn bộ bản đồ',
    description: 'Hoàn thành cả 100 màn chơi của 10 vùng đất trong EduQuest.',
    iconName: 'Crown',
    category: 'mastery',
    checkUnlocked: (_profile, levels) => {
      for (let id = 1; id <= 100; id++) {
        if (!levels[id]?.completed) return false;
      }
      return true;
    },
  },
];

export const QUESTS: QuestDefinition[] = [
  {
    id: 'quest_complete_1_level',
    title: 'Khởi động thám hiểm',
    description: 'Hoàn thành vượt ải ít nhất 1 màn chơi bất kỳ trên bản đồ.',
    target: 1,
    rewardText: 'Mở khóa huy hiệu Bước chân đầu tiên',
    getCurrentProgress: (_profile, levels) =>
      Math.min(1, Object.values(levels).filter((l) => l.completed).length),
  },
  {
    id: 'quest_correct_10',
    title: 'Tư duy chuẩn xác',
    description: 'Trả lời đúng tích lũy 10 câu hỏi khoa học tự nhiên.',
    target: 10,
    rewardText: '+100 XP tích lũy từ câu trả lời',
    getCurrentProgress: (profile) => Math.min(10, profile.totalCorrect),
  },
  {
    id: 'quest_review_5',
    title: 'Biến sai thành đúng',
    description: 'Ôn tập và nắm vững 5 câu hỏi từng trả lời sai trong Sổ tay lỗi sai.',
    target: 5,
    rewardText: 'Nâng cao tỉ lệ chính xác chủ đề yếu',
    getCurrentProgress: (profile, _levels, mistakes) => {
      const masteredCount = Object.values(mistakes).filter((m) => m.mastered).length;
      return Math.min(5, Math.max(profile.reviewCompletedCount, masteredCount));
    },
  },
  {
    id: 'quest_three_stars',
    title: 'Thử thách hoàn hảo',
    description: 'Đạt tuyệt đối 3 sao (10/10 câu đúng) trong một màn chơi.',
    target: 1,
    rewardText: '+20 XP thưởng 3 sao lần đầu',
    getCurrentProgress: (_profile, levels) =>
      Math.min(1, Object.values(levels).filter((l) => l.stars === 3).length),
  },
];

export function getLevelDifficultyLabel(levelInWorld: number): {
  difficulty: DifficultyLevel;
  label: string;
  description: string;
} {
  if (levelInWorld <= 3) {
    return {
      difficulty: 'nhan_biet',
      label: 'Nhận biết',
      description: 'Củng cố khái niệm, định nghĩa và tính chất cơ bản.',
    };
  }
  if (levelInWorld <= 6) {
    return {
      difficulty: 'thong_hieu',
      label: 'Thông hiểu',
      description: 'Giải thích hiện tượng, phân loại và so sánh quy luật khoa học.',
    };
  }
  if (levelInWorld <= 9) {
    return {
      difficulty: 'van_dung',
      label: 'Vận dụng',
      description: 'Tính toán công thức và áp dụng kiến thức vào bài toán thực tế.',
    };
  }
  return {
    difficulty: 'van_dung_cao',
    label: 'Thử thách tổng hợp',
    description: 'Tổng hợp và vận dụng nâng cao toàn bộ kiến thức vùng đất.',
  };
}

export function getDifficultyDisplayName(diff: DifficultyLevel): string {
  switch (diff) {
    case 'nhan_biet':
      return 'Nhận biết';
    case 'thong_hieu':
      return 'Thông hiểu';
    case 'van_dung':
      return 'Vận dụng';
    case 'van_dung_cao':
      return 'Vận dụng nâng cao';
  }
}

export const AVATAR_OPTIONS = [
  { id: 'chemist', name: 'Nhà Hóa Học Trẻ', emoji: '🧪' },
  { id: 'physicist', name: 'Kỹ Sư Ánh Sáng', emoji: '⚡' },
  { id: 'biologist', name: 'Nhà Sinh Thái Học', emoji: '🌿' },
  { id: 'astronomer', name: 'Nhà Quan Trắc', emoji: '🔭' },
  { id: 'quantum', name: 'Thám Hiểm Nguyên Tử', emoji: '⚛️' },
  { id: 'scholar', name: 'Học Giả Tri Thức', emoji: '🦉' },
];
