import assert from 'node:assert/strict';
import { validateQuestionBank } from '../utils/questionValidator';
import { getQuestionsByLevel, getQuestionById, shuffleQuestionOptions } from '../data/questions';
import { WORLDS, BADGES, getPlayerRank } from '../data/worlds';
import { EXTRA_SUBJECT_QUESTIONS, SERVER_BACKGROUNDS, getWorldById } from '../data/subjectsAndServers';
import { getBackgroundPalette } from '../utils/themePalettes';
import { LevelProgress, UserProfile } from '../types/game';

function runTests() {
  console.log('Running EduQuest automated QA tests...');

  // 1. Validate 1,000-question bank
  const report = validateQuestionBank();
  assert.equal(report.totalQuestions, 1000, 'Must have exactly 1,000 questions');
  assert.equal(report.levelsWithCorrectCount, 100, 'All 100 levels must have 10 questions');
  assert.equal(report.duplicateIds.length, 0, 'Must have 0 duplicate question IDs');
  assert.equal(report.duplicateQuestions.length, 0, 'Must have 0 duplicate question contents');
  assert.equal(report.invalidOptionQuestions.length, 0, 'All questions must have 4 distinct options');
  assert.equal(report.missingExplanations.length, 0, 'All questions must have detailed explanations');
  assert.equal(report.difficultyCounts.nhan_biet, 300, 'Must have 300 nhan_biet questions');
  assert.equal(report.difficultyCounts.thong_hieu, 300, 'Must have 300 thong_hieu questions');
  assert.equal(report.difficultyCounts.van_dung, 300, 'Must have 300 van_dung questions');
  assert.equal(report.difficultyCounts.van_dung_cao, 100, 'Must have 100 van_dung_cao questions');
  assert.equal(report.isValid, true, 'Question bank report must be valid');

  // 2. Validate 10 worlds metadata + extra subject worlds lookup
  assert.equal(WORLDS.length, 10, 'Must have 10 worlds');
  for (let w = 1; w <= 10; w++) {
    assert.equal(WORLDS[w - 1].startLevelId, (w - 1) * 10 + 1);
    assert.equal(WORLDS[w - 1].endLevelId, w * 10);
  }
  assert.equal(getWorldById(11).name, 'Đảo Số Học Kỳ Diệu');
  assert.equal(getWorldById(17).name, 'Island of Words');

  // 3. Validate shuffling preserves exact correct answer text across all 100 levels + 12 extra subject levels
  for (let lvl = 1; lvl <= 100; lvl++) {
    const raw = getQuestionsByLevel(lvl, false);
    assert.equal(raw.length, 10, `Level ${lvl} must return 10 questions`);
    for (const q of raw) {
      const expectedAnswerText = q.options[q.correctAnswer];
      const shuffled = shuffleQuestionOptions(q);
      assert.equal(
        shuffled.options[shuffled.correctAnswer],
        expectedAnswerText,
        `Shuffling options for ${q.id} must preserve correctAnswer text`
      );
    }
  }

  assert.equal(EXTRA_SUBJECT_QUESTIONS.length, 120, 'Must have 120 extra subject questions');
  const extraIds = new Set<string>();
  for (const q of EXTRA_SUBJECT_QUESTIONS) {
    assert.ok(!extraIds.has(q.id), `Duplicate extra question id ${q.id}`);
    extraIds.add(q.id);
    assert.equal(new Set(q.options).size, 4, `Extra question ${q.id} must have 4 distinct options`);
    assert.ok(q.correctAnswer >= 0 && q.correctAnswer < 4, `Invalid correctAnswer for ${q.id}`);
    assert.ok(q.explanation.trim().length > 5, `Missing explanation for ${q.id}`);
  }
  for (let lvl = 101; lvl <= 112; lvl++) {
    const raw = getQuestionsByLevel(lvl, false);
    assert.equal(raw.length, 10, `Extra subject level ${lvl} must return 10 questions`);
  }

  // 4. Validate Player Ranks progression
  assert.equal(getPlayerRank(0).title, 'Tân binh khoa học');
  assert.equal(getPlayerRank(500).title, 'Nhà khám phá');
  assert.equal(getPlayerRank(1500).title, 'Nhà nghiên cứu');
  assert.equal(getPlayerRank(3000).title, 'Chuyên gia khoa học');
  assert.equal(getPlayerRank(5000).title, 'Bậc thầy tri thức');
  assert.equal(getPlayerRank(8000).title, 'Huyền thoại EduQuest');

  // 5. Validate Badge checks
  const mockProfile: UserProfile = {
    uid: 'test',
    displayName: 'Test',
    avatarId: 'chemist',
    characterGender: 'boy',
    wardrobeHat: 'explorer_cap',
    wardrobeOutfit: 'explorer_teal',
    wardrobeAccessory: 'magnifier',
    wardrobeHairColor: 'dark',
    activeSubject: 'science',
    activeBackground: 'ocean',
    activeServerName: 'Đảo Biển Xanh · KHTN 7',
    xp: 1200,
    unlockedLevels: 31,
    bestStreak: 10,
    totalAnswered: 300,
    totalCorrect: 280,
    reviewCompletedCount: 5,
    theme: 'dark',
    soundEnabled: true,
    reducedMotion: false,
    createdAt: '',
    updatedAt: ''
  };
  const mockLevels: Record<number, LevelProgress> = {};
  for (let i = 1; i <= 30; i++) {
    mockLevels[i] = {
      uid: 'test',
      levelId: i,
      worldId: Math.floor((i - 1) / 10) + 1,
      stars: 3,
      bestScore: 10,
      completed: true,
      firstCompletedBonusClaimed: true,
      firstThreeStarsBonusClaimed: true,
      attempts: 1,
      updatedAt: ''
    };
  }
  const unlockedIds = BADGES.filter((b) => b.checkUnlocked(mockProfile, mockLevels)).map((b) => b.id);
  assert.ok(unlockedIds.includes('first_step'));
  assert.ok(unlockedIds.includes('atom_master'));
  assert.ok(unlockedIds.includes('streak_10'));
  assert.ok(unlockedIds.includes('complete_10_levels'));
  assert.ok(!unlockedIds.includes('conquer_all_map'));

  // 6. Validate 10 server backgrounds & UI palettes + getQuestionById lookup
  assert.equal(SERVER_BACKGROUNDS.length, 10, 'Must have 10 colorful backgrounds');
  for (const bg of SERVER_BACKGROUNDS) {
    const pal = getBackgroundPalette(bg.id);
    assert.equal(pal.id, bg.id, `Palette must match background ${bg.id}`);
  }
  assert.ok(getQuestionById('w1_l1_q1'), 'Must resolve Science question by ID');
  assert.ok(getQuestionById(EXTRA_SUBJECT_QUESTIONS[0].id), 'Must resolve Extra subject question by ID');

  console.log('All EduQuest QA assertions passed successfully!');
}

runTests();
