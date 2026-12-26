// ===== CODE PARTAGÉ ENTRE LES PAGES =====
const DAY_LABELS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
const DAY_FULL = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
const TITLES = ["Aventurier", "Combattant", "Chevalier", "Héros", "Légende"];
const AVATARS = ["🧙", "⚔️", "🛡️", "🏹", "🔮"];

const SHOP_ITEMS = [
  // Épées (XP)
  { id: 'sword_wood', category: 'sword', tier: 1, name: 'Épée en bois', cost: 30, bonus: { type: 'xp', value: 2 }, desc: '+2% XP' },
  { id: 'sword_iron', category: 'sword', tier: 2, name: 'Épée en fer', cost: 60, bonus: { type: 'xp', value: 3 }, desc: '+3% XP' },
  { id: 'sword_steel', category: 'sword', tier: 3, name: 'Épée en acier', cost: 120, bonus: { type: 'xp', value: 4 }, desc: '+4% XP' },
  { id: 'sword_silver', category: 'sword', tier: 4, name: 'Épée en argent', cost: 250, bonus: { type: 'xp', value: 5 }, desc: '+5% XP' },
  { id: 'sword_gold', category: 'sword', tier: 5, name: 'Épée en or', cost: 500, bonus: { type: 'xp', value: 6 }, desc: '+6% XP' },
  
  // Boucliers (or)
  { id: 'shield_wood', category: 'shield', tier: 1, name: 'Bouclier en bois', cost: 30, bonus: { type: 'gold', value: 2 }, desc: '+2% or' },
  { id: 'shield_iron', category: 'shield', tier: 2, name: 'Bouclier en fer', cost: 60, bonus: { type: 'gold', value: 3 }, desc: '+3% or' },
  { id: 'shield_steel', category: 'shield', tier: 3, name: 'Bouclier en acier', cost: 120, bonus: { type: 'gold', value: 4 }, desc: '+4% or' },
  { id: 'shield_silver', category: 'shield', tier: 4, name: 'Bouclier en argent', cost: 250, bonus: { type: 'gold', value: 5 }, desc: '+5% or' },
  { id: 'shield_gold', category: 'shield', tier: 5, name: 'Bouclier en or', cost: 500, bonus: { type: 'gold', value: 6 }, desc: '+6% or' },
  
  // Casques (XP)
  { id: 'helmet_leather', category: 'helmet', tier: 1, name: 'Casque en cuir', cost: 40, bonus: { type: 'xp', value: 2 }, desc: '+2% XP' },
  { id: 'helmet_iron', category: 'helmet', tier: 2, name: 'Casque en fer', cost: 80, bonus: { type: 'xp', value: 3 }, desc: '+3% XP' },
  { id: 'helmet_steel', category: 'helmet', tier: 3, name: 'Casque en acier', cost: 150, bonus: { type: 'xp', value: 4 }, desc: '+4% XP' },
  { id: 'helmet_silver', category: 'helmet', tier: 4, name: 'Casque en argent', cost: 300, bonus: { type: 'xp', value: 5 }, desc: '+5% XP' },
  { id: 'helmet_gold', category: 'helmet', tier: 5, name: 'Casque en or', cost: 600, bonus: { type: 'xp', value: 6 }, desc: '+6% XP' },
  
  // Bottes (or)
  { id: 'boots_leather', category: 'boots', tier: 1, name: 'Bottes en cuir', cost: 40, bonus: { type: 'gold', value: 2 }, desc: '+2% or' },
  { id: 'boots_iron', category: 'boots', tier: 2, name: 'Bottes en fer', cost: 80, bonus: { type: 'gold', value: 3 }, desc: '+3% or' },
  { id: 'boots_steel', category: 'boots', tier: 3, name: 'Bottes en acier', cost: 150, bonus: { type: 'gold', value: 4 }, desc: '+4% or' },
  { id: 'boots_silver', category: 'boots', tier: 4, name: 'Bottes en argent', cost: 300, bonus: { type: 'gold', value: 5 }, desc: '+5% or' },
  { id: 'boots_gold', category: 'boots', tier: 5, name: 'Bottes en or', cost: 600, bonus: { type: 'gold', value: 6 }, desc: '+6% or' },
  
  // Armures (XP + or)
  { id: 'armor_leather', category: 'armor', tier: 1, name: 'Armure en cuir', cost: 60, bonus: { type: 'both', value: 1 }, desc: '+1% XP et +1% or' },
  { id: 'armor_iron', category: 'armor', tier: 2, name: 'Armure en fer', cost: 120, bonus: { type: 'both', value: 2 }, desc: '+2% XP et +2% or' },
  { id: 'armor_steel', category: 'armor', tier: 3, name: 'Armure en acier', cost: 250, bonus: { type: 'both', value: 3 }, desc: '+3% XP et +3% or' },
  { id: 'armor_silver', category: 'armor', tier: 4, name: 'Armure en argent', cost: 500, bonus: { type: 'both', value: 4 }, desc: '+4% XP et +4% or' },
  { id: 'armor_gold', category: 'armor', tier: 5, name: 'Armure en or', cost: 1000, bonus: { type: 'both', value: 5 }, desc: '+5% XP et +5% or' }
];

const EQUIPMENT_CATEGORIES = [
  { key: 'sword', label: 'Épée', icon: '⚔️' },
  { key: 'shield', label: 'Bouclier', icon: '🛡️' },
  { key: 'helmet', label: 'Casque', icon: '⛑️' },
  { key: 'boots', label: 'Bottes', icon: '🥾' },
  { key: 'armor', label: 'Armure', icon: '🦺' }
];

const DEFAULT_WEEKLY = [
  { id: 101, name: "🏃 Course à pied", target: 2, count: 0, done: false, bonusCount: 0, days: [0, 3], sessions: [], linkedMonthlyId: 201 },
  { id: 102, name: "💪 Renforcement", target: 2, count: 0, done: false, bonusCount: 0, days: [1, 4], sessions: [], linkedMonthlyId: 202 },
  { id: 103, name: "📖 Lecture", target: 3, count: 0, done: false, bonusCount: 0, days: [2, 5, 6], sessions: [], linkedMonthlyId: 203 }
];

const DEFAULT_MONTHLY = [
  { id: 201, name: "🏃 8 séances de course", target: 8, count: 0, done: false, bonusCount: 0, sessions: [] },
  { id: 202, name: "💪 8 séances de renfo", target: 8, count: 0, done: false, bonusCount: 0, sessions: [] },
  { id: 203, name: "📖 12 séances de lecture", target: 12, count: 0, done: false, bonusCount: 0, sessions: [] }
];

const EQUIP_PRIORITY = ['dumbbell', 'trx', 'none'];

const OBJECTIVES = [
  { key: 'tractions', label: 'Tractions strictes', unit: 'reps', target: 8 },
  { key: 'pompes', label: 'Pompes', unit: 'reps', target: 30 },
  { key: 'planche', label: 'Planche', unit: 's', target: 120 },
  { key: 'wallsit', label: 'Wall sit', unit: 's', target: 120 }
];

const STRETCH_OBJECTIVES = [
  { key: 'mollets', label: 'Mollets', unit: 's', target: 45 },
  { key: 'quadriceps', label: 'Quadriceps', unit: 's', target: 45 },
  { key: 'psoas', label: 'Psoas / Fléchisseurs', unit: 's', target: 45 },
  { key: 'ischios', label: 'Ischio-jambiers', unit: 's', target: 45 },
  { key: 'fessiers', label: 'Fessiers / Piriforme', unit: 's', target: 45 },
  { key: 'epaules_dos', label: 'Épaules & dos', unit: 's', target: 60 }
];

const REGIONS = [
  { id: 'forest', name: '🌲 Forêt des Murmures', cost: 50, desc: 'Un sous-bois calme où l\'air est doux.', bonus: { type: 'xp', value: 5, label: '+5% XP sur les habitudes' }, expedition: { duration: 2, xp: 20, gold: 15, lootChance: 0.3, loot: '🪶 Plume de chouette' } },
  { id: 'hills', name: '⛰️ Collines Oubliées', cost: 120, desc: 'Des sentiers escarpés qui forgent les jambes.', bonus: { type: 'gold', value: 5, label: '+5% or sur les habitudes' }, expedition: { duration: 4, xp: 35, gold: 25, lootChance: 0.35, loot: '🪨 Pierre runique' } },
  { id: 'river', name: '🌊 Rivière d\'Argent', cost: 250, desc: 'Une eau claire où l\'on trouve des éclats brillants.', bonus: { type: 'xp', value: 10, label: '+10% XP sur les habitudes' }, expedition: { duration: 6, xp: 50, gold: 40, lootChance: 0.4, loot: '💎 Éclat de rivière' } },
  { id: 'mountain', name: '🏔️ Montagne de Fer', cost: 500, desc: 'Un col rude, réservé aux plus endurants.', bonus: { type: 'gold', value: 10, label: '+10% or sur les habitudes' }, expedition: { duration: 8, xp: 80, gold: 60, lootChance: 0.45, loot: '⛏️ Minerai de fer' } },
  { id: 'desert', name: '🏜️ Désert des Épreuves', cost: 900, desc: 'Une traversée éprouvante où chaque pas compte.', bonus: { type: 'xp', value: 15, label: '+15% XP sur les habitudes' }, expedition: { duration: 12, xp: 120, gold: 90, lootChance: 0.5, loot: '🔥 Braise éternelle' } },
  { id: 'summit', name: '🗻 Sommet du Légendaire', cost: 1500, desc: 'Le toit du monde. Peu y parviennent.', bonus: { type: 'gold', value: 20, label: '+20% or sur les habitudes' }, expedition: { duration: 24, xp: 200, gold: 150, lootChance: 0.6, loot: '👑 Couronne de l\'Apex' } }
];

const BOOSTS = [
  { id: 'xp_boost', name: '⚡ Boost XP ×2', desc: 'Récompenses XP doublées pendant 24h', cost: 200, duration: 24, icon: '⚡' },
  { id: 'gold_boost', name: '💰 Boost Or ×2', desc: 'Récompenses or doublées pendant 24h', cost: 150, duration: 24, icon: '💰' },
  { id: 'habits_boost', name: '🎯 Boost Habitudes', desc: '+1 au compteur de chaque habitude complétée (24h)', cost: 100, duration: 24, icon: '🎯' },
  { id: 'streak_restore', name: '🔥 Rajeunir une série', desc: 'Remet la série à sa valeur d\'hier (si cassée aujourd\'hui)', cost: 300, duration: 0, icon: '🔥' }
];

const LEGENDARY_RELICS = [
  { id: 'destiny_blade', name: '🗡️ Lame du Destin', cost: 500, title: 'Porteur de Lame', desc: 'Une lame forgée dans les étoiles.' },
  { id: 'wisdom_orb', name: '🔮 Orbe de Sagesse', cost: 800, title: 'Sage', desc: 'Un orbe qui murmure des vérités anciennes.' },
  { id: 'eternal_shield', name: '🛡️ Bouclier Éternel', cost: 1200, title: 'Gardien', desc: 'Un bouclier qui ne faiblit jamais.' },
  { id: 'dragon_scale', name: '🐉 Écaille de Dragon', cost: 2000, title: 'Tueur de Dragon', desc: 'Une écaille arrachée à un dragon ancestral.' }
];

const TITLES_LIST = [
  { id: 'aventurier', name: 'Aventurier', condition: s => true },
  { id: 'combattant', name: 'Combattant', condition: s => s.stats.maxLevel >= 5 },
  { id: 'chevalier', name: 'Chevalier', condition: s => s.stats.maxLevel >= 10 },
  { id: 'heros', name: 'Héros', condition: s => s.stats.maxLevel >= 15 },
  { id: 'legende', name: 'Légende', condition: s => s.stats.maxLevel >= 20 },
  { id: 'porteur', name: 'Porteur de Lame', condition: s => s.legendaryRelics && s.legendaryRelics.includes('destiny_blade') },
  { id: 'sage', name: 'Sage', condition: s => s.legendaryRelics && s.legendaryRelics.includes('wisdom_orb') },
  { id: 'gardien', name: 'Gardien', condition: s => s.legendaryRelics && s.legendaryRelics.includes('eternal_shield') },
  { id: 'tueur', name: 'Tueur de Dragon', condition: s => s.legendaryRelics && s.legendaryRelics.includes('dragon_scale') },
  { id: 'collectionneur', name: 'Collectionneur', condition: s => s.parcours && s.parcours.relics.length >= 6 },
  { id: 'maitre_temps', name: 'Maître du Temps', condition: s => s.stats.bestStreak >= 100 }
];

const ACHIEVEMENTS = [
  { id: 'first_habit', category: 'habits', icon: '🌱', title: 'Premier pas', desc: 'Compléter une habitude pour la première fois', xp: 10, gold: 5, check: s => s.stats.habitsCompleted >= 1 },
  { id: 'streak_7', category: 'habits', icon: '🔥', title: 'Semaine parfaite', desc: '7 jours de suite avec au moins une habitude', xp: 30, gold: 15, check: s => s.stats.bestStreak >= 7 },
  { id: 'streak_30', category: 'habits', icon: '🌟', title: 'Mois de feu', desc: '30 jours de suite avec au moins une habitude', xp: 100, gold: 50, check: s => s.stats.bestStreak >= 30 },
  { id: 'habits_100', category: 'habits', icon: '💯', title: 'Centurion', desc: '100 habitudes complétées', xp: 80, gold: 40, check: s => s.stats.habitsCompleted >= 100 },
  { id: 'habits_500', category: 'habits', icon: '🏆', title: 'Légende des habitudes', desc: '500 habitudes complétées', xp: 250, gold: 150, check: s => s.stats.habitsCompleted >= 500 },
  { id: 'first_session', category: 'strength', icon: '💪', title: 'Premier fer', desc: 'Terminer une séance de renforcement', xp: 20, gold: 10, check: s => s.stats.strengthSessions >= 1 },
  { id: 'sessions_10', category: 'strength', icon: '🏋️', title: 'Dix séances', desc: '10 séances de renforcement terminées', xp: 60, gold: 30, check: s => s.stats.strengthSessions >= 10 },
  { id: 'sessions_50', category: 'strength', icon: '🦾', title: 'Cinquante séances', desc: '50 séances de renforcement terminées', xp: 200, gold: 100, check: s => s.stats.strengthSessions >= 50 },
  { id: 'all_objectives', category: 'strength', icon: '🎯', title: 'Objectifs atteints', desc: 'Atteindre tous les objectifs long terme', xp: 150, gold: 80, check: s => { const o = s.strength.objectives; return o.tractions >= 8 && o.pompes >= 30 && o.planche >= 120 && o.wallsit >= 120; } },
  { id: 'max_tier', category: 'strength', icon: '👑', title: 'Palier max', desc: 'Valider le dernier palier d\'un exercice', xp: 80, gold: 40, check: s => s.strength.sessionHistory.some(sh => sh.exercises.some(e => e.tier === 'Palier 4')) },
  { id: 'first_weekly', category: 'quests', icon: '📅', title: 'Première hebdo', desc: 'Compléter une quête hebdomadaire', xp: 20, gold: 10, check: s => s.stats.weeklyCompleted >= 1 },
  { id: 'weeklies_10', category: 'quests', icon: '🗓️', title: 'Dix hebdos', desc: '10 quêtes hebdomadaires complétées', xp: 70, gold: 35, check: s => s.stats.weeklyCompleted >= 10 },
  { id: 'first_monthly', category: 'quests', icon: '📆', title: 'Première mensuelle', desc: 'Compléter une quête mensuelle', xp: 50, gold: 25, check: s => s.stats.monthlyCompleted >= 1 },
  { id: 'full_week', category: 'quests', icon: '🏅', title: 'Semaine complète', desc: 'Compléter toutes les quêtes hebdo d\'une semaine', xp: 80, gold: 40, check: s => s.stats.fullWeeks >= 1 },
  { id: 'full_month', category: 'quests', icon: '🥇', title: 'Mois complet', desc: 'Compléter toutes les quêtes mensuelles d\'un mois', xp: 200, gold: 100, check: s => s.stats.fullMonths >= 1 },
  { id: 'first_region', category: 'parcours', icon: '🗺️', title: 'Explorateur', desc: 'Débloquer une région', xp: 15, gold: 10, check: s => s.parcours.unlockedRegions.length >= 2 },
  { id: 'regions_3', category: 'parcours', icon: '🧭', title: 'Grand voyageur', desc: 'Débloquer 3 régions', xp: 60, gold: 30, check: s => s.parcours.unlockedRegions.length >= 3 },
  { id: 'all_regions', category: 'parcours', icon: '🌍', title: 'Maître du monde', desc: 'Débloquer toutes les régions', xp: 300, gold: 200, check: s => s.parcours.unlockedRegions.length >= 6 },
  { id: 'first_expedition', category: 'parcours', icon: '🚀', title: 'Premier départ', desc: 'Terminer une expédition', xp: 30, gold: 15, check: s => s.parcours.expeditionLog.length >= 1 },
  { id: 'all_relics', category: 'parcours', icon: '🏺', title: 'Collectionneur', desc: 'Trouver toutes les reliques', xp: 250, gold: 150, check: s => s.parcours.relics.length >= 6 },
  { id: 'level_5', category: 'bonus', icon: '⭐', title: 'Niveau 5', desc: 'Atteindre le niveau 5', xp: 50, gold: 25, check: s => s.stats.maxLevel >= 5 },
  { id: 'level_10', category: 'bonus', icon: '🌟', title: 'Niveau 10', desc: 'Atteindre le niveau 10', xp: 150, gold: 80, check: s => s.stats.maxLevel >= 10 },
  { id: 'level_20', category: 'bonus', icon: '✨', title: 'Niveau 20', desc: 'Atteindre le niveau 20', xp: 400, gold: 200, check: s => s.stats.maxLevel >= 20 },
  { id: 'gold_1000', category: 'bonus', icon: '💰', title: 'Mille pièces', desc: 'Gagner 1000 pièces d\'or au total', xp: 100, gold: 0, check: s => s.stats.totalGoldEarned >= 1000 }
];

const ACHIEVEMENT_CATEGORIES = {
  habits: { label: 'Habitudes', icon: '📋' },
  strength: { label: 'Renforcement', icon: '💪' },
  quests: { label: 'Quêtes', icon: '🎯' },
  parcours: { label: 'Parcours', icon: '🗺️' },
  bonus: { label: 'Bonus', icon: '🎁' }
};

const CHALLENGES = [
  { id: 'w_habits_5', scope: 'weekly', icon: '📋', title: 'Semaine active', desc: 'Faire 5 habitudes cette semaine', target: 5, xp: 30, gold: 15, getCurrent: s => countThisWeek(s, 'habits') },
  { id: 'w_strength_2', scope: 'weekly', icon: '💪', title: 'Deux séances', desc: 'Terminer 2 séances de renfo cette semaine', target: 2, xp: 40, gold: 20, getCurrent: s => countThisWeek(s, 'strength') },
  { id: 'w_strength_3', scope: 'weekly', icon: '🏋️', title: 'Trois séances', desc: 'Terminer 3 séances de renfo cette semaine', target: 3, xp: 60, gold: 30, getCurrent: s => countThisWeek(s, 'strength') },
  { id: 'w_weekly_2', scope: 'weekly', icon: '📅', title: 'Deux quêtes', desc: 'Compléter 2 quêtes hebdo cette semaine', target: 2, xp: 50, gold: 25, getCurrent: s => countThisWeek(s, 'weekly') },
  { id: 'w_streak_5', scope: 'weekly', icon: '🔥', title: 'Cinq jours de suite', desc: 'Maintenir une série de 5 jours', target: 5, xp: 50, gold: 25, getCurrent: s => s.streak },
  { id: 'm_habits_20', scope: 'monthly', icon: '📋', title: 'Mois actif', desc: 'Faire 20 habitudes ce mois', target: 20, xp: 100, gold: 50, getCurrent: s => countThisMonth(s, 'habits') },
  { id: 'm_strength_8', scope: 'monthly', icon: '💪', title: 'Huit séances', desc: 'Terminer 8 séances de renfo ce mois', target: 8, xp: 120, gold: 60, getCurrent: s => countThisMonth(s, 'strength') },
  { id: 'm_expeditions_5', scope: 'monthly', icon: '🚀', title: 'Cinq expéditions', desc: 'Terminer 5 expéditions ce mois', target: 5, xp: 80, gold: 40, getCurrent: s => countThisMonth(s, 'expeditions') },
  { id: 'm_region_1', scope: 'monthly', icon: '🗺️', title: 'Nouvelle région', desc: 'Débloquer une nouvelle région ce mois', target: 1, xp: 70, gold: 35, getCurrent: s => countRegionsUnlockedThisMonth(s) },
  { id: 'm_streak_20', scope: 'monthly', icon: '🔥', title: 'Vingt jours de suite', desc: 'Maintenir une série de 20 jours', target: 20, xp: 150, gold: 80, getCurrent: s => s.streak }
];

function countThisWeek(state, type) {
  const start = getWeekStart();
  let count = 0;
  Object.entries(state.stats.activityByDate || {}).forEach(([date, activity]) => {
    if (date >= start && activity[type] !== undefined) count += activity[type];
  });
  return count;
}
function countThisMonth(state, type) {
  const monthKey = getMonthKey();
  let count = 0;
  Object.entries(state.stats.activityByDate || {}).forEach(([date, activity]) => {
    if (date.startsWith(monthKey) && activity[type] !== undefined) count += activity[type];
  });
  return count;
}
function countRegionsUnlockedThisMonth(state) {
  const monthKey = getMonthKey();
  let count = 0;
  (state.activityLog || []).forEach(entry => {
    if (entry.label && entry.label.startsWith('Région débloquée') && entry.date.startsWith(monthKey)) count++;
  });
  return count;
}

function checkChallenges() {
  for (const c of CHALLENGES) {
    const already = state.completedChallenges.some(cc => cc.id === c.id);
    if (already) continue;
    try {
      const current = c.getCurrent(state);
      if (current >= c.target) {
        state.completedChallenges.push({ id: c.id, completedAt: new Date().toISOString(), xp: c.xp, gold: c.gold });
        state.xp += c.xp;
        state.stats.totalXP += c.xp;
        while (state.xp >= xpNeeded(state.level)) {
          state.xp -= xpNeeded(state.level);
          state.level++;
          if (state.level > state.stats.maxLevel) state.stats.maxLevel = state.level;
        }
        state.gold += c.gold;
        state.stats.totalGoldEarned += c.gold;
        showToast(`🏅 Défi complété : ${c.title} (+${c.xp} XP · +${c.gold} 🪙)`);
        logActivity('habits', `🏆 Défi complété : ${c.title}`, `+${c.xp}XP · +${c.gold}🪙`);
      }
    } catch(e) {}
  }
}

const DEFAULT_PREFS = {
  soundEnabled: true,
  expeditionSpeed: 'normal',
  weekStartsOn: 'monday',
  confirmBeforeDelete: true
};

let state = null;

function defaultState() {
  return {
    level: 1, xp: 0, gold: 0, streak: 0,
    lastCompleteDate: null,
    weekStart: null, monthKey: null,
    weeklyBonusGiven: false, monthlyBonusGiven: false,
    habits: [
      { id: 1, name: "Sport 30 min", xp: 25, gold: 10, done: false },
      { id: 2, name: "Boire 3L d'eau", xp: 15, gold: 5, done: false },
      { id: 3, name: "Lire 20 min", xp: 20, gold: 8, done: false }
    ],
    weekly: JSON.parse(JSON.stringify(DEFAULT_WEEKLY)),
    monthly: JSON.parse(JSON.stringify(DEFAULT_MONTHLY)),
    history: [],
    ownedItems: [],
    avatar: "🧙",
    strength: {
      equipment: ['none'],
      currentSession: 'A',
      currentSessionKey: 'NONE',
      exerciseState: {},
      sessionInProgress: null,
      guidedSession: null,
      objectives: { tractions: 0, pompes: 0, planche: 0, wallsit: 0 },
      sessionHistory: []
    },
    stretching: {
      equipment: ['none'],
      exerciseState: {},
      sessionInProgress: null,
      objectives: { mollets: 0, quadriceps: 0, psoas: 0, ischios: 0, fessiers: 0, epaules_dos: 0 },
      sessionHistory: []
    },
    parcours: {
      unlockedRegions: ['forest'],
      activeExpedition: null,
      expeditionLog: [],
      relics: []
    },
    achievements: [],
    stats: {
      habitsCompleted: 0, strengthSessions: 0, weeklyCompleted: 0, monthlyCompleted: 0,
      fullWeeks: 0, fullMonths: 0, bestStreak: 0, maxLevel: 1,
      totalXP: 0, totalGoldEarned: 0, activityByDate: {},
      consecutiveInactiveDays: 0
    },
    activityLog: [],
    dailyNotes: {},
    customObjectives: [],
    completedChallenges: [],
    activeBoosts: [],
    legendaryRelics: [],
    purchaseHistory: [],
    mood: 80,
    lastMoodDecayDate: null,
    lastXpDecayDate: null,
    prefs: JSON.parse(JSON.stringify(DEFAULT_PREFS))
  };
}

const STORAGE_KEY = 'pixelio_state_v6';

function save() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }

function load() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) { try { state = JSON.parse(saved); } catch(e) { state = defaultState(); } }
  else state = defaultState();
  
  if (state.strength && typeof state.strength.equipment === 'string') state.strength.equipment = [state.strength.equipment];
  if (!state.weekly) state.weekly = JSON.parse(JSON.stringify(DEFAULT_WEEKLY));
  if (!state.monthly) state.monthly = JSON.parse(JSON.stringify(DEFAULT_MONTHLY));
  if (!state.history) state.history = [];
  if (!state.strength) state.strength = defaultState().strength;
  if (!Array.isArray(state.strength.equipment)) state.strength.equipment = ['none'];
  if (!state.strength.objectives) state.strength.objectives = { tractions: 0, pompes: 0, planche: 0, wallsit: 0 };
  if (!state.strength.exerciseState) state.strength.exerciseState = {};
  if (!state.strength.sessionHistory) state.strength.sessionHistory = [];
  if (!state.strength.currentSessionKey) state.strength.currentSessionKey = 'NONE';
  if (state.strength.guidedSession === undefined) state.strength.guidedSession = null;
  if (!state.stretching) state.stretching = defaultState().stretching;
  if (!Array.isArray(state.stretching.equipment)) state.stretching.equipment = ['none'];
  if (!state.stretching.objectives) state.stretching.objectives = { mollets: 0, quadriceps: 0, psoas: 0, ischios: 0, fessiers: 0, epaules_dos: 0 };
  if (!state.stretching.exerciseState) state.stretching.exerciseState = {};
  if (!state.stretching.sessionHistory) state.stretching.sessionHistory = [];
  if (!state.parcours) state.parcours = defaultState().parcours;
  if (!state.parcours.unlockedRegions) state.parcours.unlockedRegions = ['forest'];
  if (!state.parcours.expeditionLog) state.parcours.expeditionLog = [];
  if (!state.parcours.relics) state.parcours.relics = [];
  if (!state.achievements) state.achievements = [];
  if (!state.stats) state.stats = defaultState().stats;
  if (!state.stats.activityByDate) state.stats.activityByDate = {};
  if (state.stats.consecutiveInactiveDays === undefined) state.stats.consecutiveInactiveDays = 0;
  if (!state.activityLog) state.activityLog = [];
  if (!state.dailyNotes) state.dailyNotes = {};
  if (!state.customObjectives) state.customObjectives = [];
  if (!state.completedChallenges) state.completedChallenges = [];
  if (!state.activeBoosts) state.activeBoosts = [];
  if (!state.legendaryRelics) state.legendaryRelics = [];
  if (!state.purchaseHistory) state.purchaseHistory = [];
  if (state.mood === undefined) state.mood = 80;
  if (state.lastMoodDecayDate === undefined) state.lastMoodDecayDate = null;
  if (state.lastXpDecayDate === undefined) state.lastXpDecayDate = null;
  if (!state.prefs) state.prefs = JSON.parse(JSON.stringify(DEFAULT_PREFS));
  if (state.prefs.soundEnabled === undefined) state.prefs.soundEnabled = true;
  if (state.prefs.expeditionSpeed === undefined) state.prefs.expeditionSpeed = 'normal';
  if (state.prefs.weekStartsOn === undefined) state.prefs.weekStartsOn = 'monday';
  if (state.prefs.confirmBeforeDelete === undefined) state.prefs.confirmBeforeDelete = true;
  
  state.weekly.forEach(w => { if (w.linkedMonthlyId === undefined) w.linkedMonthlyId = null; });
  
  const today = new Date().toDateString();
  if (state.lastCompleteDate && state.lastCompleteDate !== today) {
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    if (state.lastCompleteDate !== yesterday) state.streak = 0;
  }
  if (state.lastHabitResetDate !== today) {
    state.habits.forEach(h => h.done = false);
    state.lastHabitResetDate = today;
  }
  
  const currentWeek = getWeekStart();
  if (state.weekStart !== currentWeek) {
    if (state.weekStart) {
      const completed = state.weekly.filter(w => w.done).length;
      const total = state.weekly.length;
      const full = total > 0 && completed === total;
      state.history.unshift({ weekStart: state.weekStart, completed, total, full });
      state.history = state.history.slice(0, 8);
      if (full) state.stats.fullWeeks++;
    }
    state.weekStart = currentWeek;
    state.weekly.forEach(w => { w.count = 0; w.done = false; w.bonusCount = 0; });
    state.weeklyBonusGiven = false;
  }
  
  const currentMonth = getMonthKey();
  if (state.monthKey !== currentMonth) {
    state.monthKey = currentMonth;
    state.monthly.forEach(m => { m.count = 0; m.done = false; m.bonusCount = 0; });
    state.monthlyBonusGiven = false;
  }
  
  const cWeekStart = getWeekStart();
  const cMonth = getMonthKey();
  state.completedChallenges = state.completedChallenges.filter(cc => {
    const challenge = CHALLENGES.find(c => c.id === cc.id);
    if (!challenge) return false;
    if (challenge.scope === 'weekly') return cc.completedAt.slice(0, 10) >= cWeekStart;
    if (challenge.scope === 'monthly') return cc.completedAt.slice(0, 7) === cMonth;
    return true;
  });
  
  cleanExpiredBoosts();
  applyDailyMoodDecay();
  applyDailyXpDecay();
  checkExpedition();
}

function getWeekStart(date = new Date()) {
  const d = new Date(date); d.setHours(0, 0, 0, 0);
  const day = d.getDay();
  let diff;
  if (state && state.prefs && state.prefs.weekStartsOn === 'sunday') {
    diff = -day;
  } else {
    diff = (day === 0 ? -6 : 1 - day);
  }
  d.setDate(d.getDate() + diff);
  return d.toISOString().slice(0, 10);
}
function getMonthKey(date = new Date()) { return date.toISOString().slice(0, 7); }
function formatWeekRange(weekStart) {
  const start = new Date(weekStart + 'T00:00:00');
  const end = new Date(start); end.setDate(end.getDate() + 6);
  const fmt = d => d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
  return `${fmt(start)} → ${fmt(end)}`;
}
function formatMonth(key) {
  const [y, m] = key.split('-');
  return new Date(parseInt(y), parseInt(m) - 1, 1).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
}
function todayDayIndex() { const d = new Date().getDay(); return d === 0 ? 6 : d - 1; }
function todayKey() { return new Date().toISOString().slice(0, 10); }

function xpNeeded(level) { return level * 100; }
function addXP(amount) {
  state.xp += amount;
  state.stats.totalXP += amount;
  while (state.xp >= xpNeeded(state.level)) {
    state.xp -= xpNeeded(state.level);
    state.level++;
    if (state.level > state.stats.maxLevel) state.stats.maxLevel = state.level;
    const newTitle = TITLES[Math.min(state.level - 1, TITLES.length - 1)];
    state.avatar = AVATARS[Math.min(state.level - 1, AVATARS.length - 1)];
    showToast(`🎉 Niveau ${state.level} ! ${newTitle}`);
  }
}

function logActivity(type, label, detail) {
  state.activityLog.unshift({ date: new Date().toISOString(), type, label, detail: detail || '' });
  state.activityLog = state.activityLog.slice(0, 100);
  const key = todayKey();
  if (!state.stats.activityByDate[key]) state.stats.activityByDate[key] = { habits: 0, strength: 0, weekly: 0, monthly: 0, expeditions: 0 };
  if (state.stats.activityByDate[key][type] !== undefined) state.stats.activityByDate[key][type]++;
}

// ===== BONUS PASSIFS + BOOSTS =====
function getParcoursBonus(type) {
  let total = 0;
  if (state.parcours && state.parcours.unlockedRegions) {
    for (const regionId of state.parcours.unlockedRegions) {
      const region = REGIONS.find(r => r.id === regionId);
      if (region && region.bonus.type === type) total += region.bonus.value;
    }
  }
  if (state.ownedItems) {
    for (const cat of EQUIPMENT_CATEGORIES) {
      const ownedInCat = SHOP_ITEMS.filter(i => i.category === cat.key && state.ownedItems.includes(i.id));
      if (ownedInCat.length === 0) continue;
      const highest = ownedInCat.reduce((max, item) => item.tier > max.tier ? item : max, ownedInCat[0]);
      if (!highest.bonus) continue;
      if (highest.bonus.type === type) total += highest.bonus.value;
      if (highest.bonus.type === 'both') total += highest.bonus.value;
    }
  }
  return total;
}

function rewardXP(baseXP) {
  let amount = baseXP;
  if (hasActiveBoost('xp_boost')) amount *= 2;
  const bonus = getParcoursBonus('xp');
  const total = Math.round(amount * (1 + bonus / 100));
  addXP(total);
  return total;
}

function rewardGold(baseGold) {
  let amount = baseGold;
  if (hasActiveBoost('gold_boost')) amount *= 2;
  const bonus = getParcoursBonus('gold');
  const total = Math.round(amount * (1 + bonus / 100));
  state.gold += total;
  state.stats.totalGoldEarned += total;
  return total;
}

// ===== BOOSTS ACTIFS =====
function getActiveBoost(boostId) {
  if (!state.activeBoosts) return null;
  const boost = state.activeBoosts.find(b => (b.id === boostId || b.boostId === boostId) && b.endsAt > Date.now());
  return boost || null;
}
function hasActiveBoost(boostId) { return getActiveBoost(boostId) !== null; }
function getActiveBoosts() {
  if (!state.activeBoosts) return [];
  return state.activeBoosts.filter(b => b.endsAt > Date.now());
}
function cleanExpiredBoosts() {
  if (!state.activeBoosts) return;
  state.activeBoosts = state.activeBoosts.filter(b => b.endsAt > Date.now());
}

function buyBoost(boostId) {
  const boost = BOOSTS.find(b => b.id === boostId);
  if (!boost) return { ok: false, msg: 'Boost inconnu' };
  if (hasActiveBoost(boostId)) return { ok: false, msg: 'Boost déjà actif' };
  if (state.gold < boost.cost) return { ok: false, msg: 'Pas assez de pièces' };
  
  if (boostId === 'streak_restore') {
    if (state.streak === 0) return { ok: false, msg: 'Série déjà à 0' };
    state.gold -= boost.cost;
    state.streak = Math.max(0, state.streak - 1);
    state.purchaseHistory.unshift({ date: new Date().toISOString(), item: boost.name, cost: boost.cost });
    state.purchaseHistory = state.purchaseHistory.slice(0, 50);
    logActivity('habits', `🔥 Série rajeunie`, `-${boost.cost}🪙`);
    save();
    return { ok: true, msg: '🔥 Série rajeunie d\'un jour' };
  }
  
  state.gold -= boost.cost;
  if (!state.activeBoosts) state.activeBoosts = [];
  state.activeBoosts.push({ id: boost.id, name: boost.name, startedAt: Date.now(), endsAt: Date.now() + boost.duration * 3600 * 1000 });
  state.purchaseHistory.unshift({ date: new Date().toISOString(), item: boost.name, cost: boost.cost });
  state.purchaseHistory = state.purchaseHistory.slice(0, 50);
  logActivity('habits', `⚡ Boost acheté : ${boost.name}`, `-${boost.cost}🪙`);
  save();
  return { ok: true, msg: `${boost.icon} ${boost.name} activé !` };
}

function buyLegendaryRelic(relicId) {
  const relic = LEGENDARY_RELICS.find(r => r.id === relicId);
  if (!relic) return { ok: false, msg: 'Relique inconnue' };
  if (!state.legendaryRelics) state.legendaryRelics = [];
  if (state.legendaryRelics.includes(relicId)) return { ok: false, msg: 'Déjà possédée' };
  if (state.gold < relic.cost) return { ok: false, msg: 'Pas assez de pièces' };
  state.gold -= relic.cost;
  state.legendaryRelics.push(relicId);
  state.ownedItems.push(relicId);
  state.purchaseHistory.unshift({ date: new Date().toISOString(), item: relic.name, cost: relic.cost });
  state.purchaseHistory = state.purchaseHistory.slice(0, 50);
  logActivity('habits', `🏆 Relique légendaire achetée : ${relic.name}`, `-${relic.cost}🪙`);
  save();
  return { ok: true, msg: `${relic.name} acquis ! Titre : ${relic.title}` };
}

function getCurrentTitle() {
  const available = TITLES_LIST.filter(t => { try { return t.condition(state); } catch(e) { return false; } });
  return available[available.length - 1] || TITLES_LIST[0];
}

// ===== EXPÉDITIONS =====
function getExpeditionDuration(region) {
  const base = region.expedition.duration;
  if (state.prefs.expeditionSpeed === 'fast') return base / 4;
  return base;
}

function checkExpedition() {
  const exp = state.parcours && state.parcours.activeExpedition;
  if (!exp) return;
  const region = REGIONS.find(r => r.id === exp.regionId);
  if (!region) return;
  const endTime = exp.startedAt + exp.durationHours * 3600 * 1000;
  if (Date.now() >= endTime) {
    addXP(region.expedition.xp);
    state.gold += region.expedition.gold;
    state.stats.totalGoldEarned += region.expedition.gold;
    let loot = null;
    if (Math.random() < region.expedition.lootChance) {
      loot = region.expedition.loot;
      if (!state.parcours.relics.some(r => r.name === loot)) {
        state.parcours.relics.push({ id: Date.now(), name: loot, foundAt: new Date().toISOString() });
      }
    }
    state.parcours.expeditionLog.unshift({ regionId: exp.regionId, endedAt: new Date().toISOString(), xp: region.expedition.xp, gold: region.expedition.gold, loot });
    state.parcours.expeditionLog = state.parcours.expeditionLog.slice(0, 20);
    state.parcours.activeExpedition = null;
    logActivity('expeditions', `Expédition terminée : ${region.name}`, `+${region.expedition.xp}XP · +${region.expedition.gold}🪙${loot ? ' · ' + loot : ''}`);
    checkAchievements();
    save();
  }
}

// ===== SUCCÈS =====
function checkAchievements() {
  for (const a of ACHIEVEMENTS) {
    if (state.achievements.includes(a.id)) continue;
    try {
      if (a.check(state)) {
        state.achievements.push(a.id);
        state.xp += a.xp;
        state.stats.totalXP += a.xp;
        while (state.xp >= xpNeeded(state.level)) {
          state.xp -= xpNeeded(state.level);
          state.level++;
          if (state.level > state.stats.maxLevel) state.stats.maxLevel = state.level;
        }
        state.gold += a.gold;
        state.stats.totalGoldEarned += a.gold;
        showToast(`🏅 Succès débloqué : ${a.title} (+${a.xp} XP · +${a.gold} 🪙)`);
        logActivity('habits', `🏅 Succès : ${a.title}`, `+${a.xp}XP · +${a.gold}🪙`);
      }
    } catch(e) {}
  }
  checkChallenges();
}

// ===== HUMEUR =====
function getMoodLabel(mood) {
  if (mood >= 80) return { text: 'Rayonnant', color: '#22c55e', emoji: '😄' };
  if (mood >= 60) return { text: 'Content', color: '#4ade80', emoji: '🙂' };
  if (mood >= 40) return { text: 'Neutre', color: '#f0c040', emoji: '😐' };
  if (mood >= 20) return { text: 'Triste', color: '#f59e0b', emoji: '😟' };
  return { text: 'Déprimé', color: '#ef4444', emoji: '😢' };
}

function getXpPenalty() {
  const days = state.stats.consecutiveInactiveDays || 0;
  return Math.min(10, days);
}

function applyDailyMoodDecay() {
  const today = todayKey();
  if (state.lastMoodDecayDate === today) return;
  
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayKey = yesterday.toISOString().slice(0, 10);
  const activity = state.stats.activityByDate[yesterdayKey];
  const wasActiveYesterday = activity && (
    (activity.habits || 0) + (activity.strength || 0) + (activity.weekly || 0) + 
    (activity.monthly || 0) + (activity.expeditions || 0)
  ) > 0;
  
  if (!wasActiveYesterday && state.lastMoodDecayDate) {
    const oldMood = state.mood;
    state.mood = Math.max(30, state.mood - 10);
    const lost = oldMood - state.mood;
    if (lost > 0) {
      setTimeout(() => {
        if (typeof showToast === 'function') {
          showToast(`😰 Ton personnage a perdu ${lost} humeur (pas d'activité hier)`);
        }
      }, 500);
    }
  }
  
  if (!wasActiveYesterday) {
    state.stats.consecutiveInactiveDays = (state.stats.consecutiveInactiveDays || 0) + 1;
  } else {
    state.stats.consecutiveInactiveDays = 0;
  }
  
  state.lastMoodDecayDate = today;
}

function applyDailyXpDecay() {
  const today = todayKey();
  if (state.lastXpDecayDate === today) return;
  
  const days = state.stats.consecutiveInactiveDays || 0;
  if (days > 0) {
    const penalty = Math.min(10, days);
    const xpLost = Math.floor(state.xp * penalty / 100);
    if (xpLost > 0) {
      state.xp = Math.max(0, state.xp - xpLost);
      setTimeout(() => {
        if (typeof showToast === 'function') {
          showToast(`💔 Ton personnage a perdu ${xpLost} XP (${penalty}% de pénalité)`);
        }
      }, 800);
    }
  }
  
  state.lastXpDecayDate = today;
}

function payToRestoreMood() {
  const days = state.stats.consecutiveInactiveDays || 0;
  const cost = 50 * Math.pow(2, Math.min(3, days));
   if (state.mood >= 100) {
    return { ok: false, msg: 'Humeur déjà au maximum' };
  }
  if (state.gold < cost) {
    return { ok: false, msg: `Pas assez de pièces (${cost} requis)` };
  }
  state.gold -= cost;
  state.mood = Math.min(100, state.mood + 30);
  state.stats.consecutiveInactiveDays = 0;
  logActivity('habits', `💊 Humeur restaurée`, `-${cost}🪙 · +30 humeur`);
  save();
  return { ok: true, msg: `💊 Humeur restaurée (+30) pour ${cost} 🪙` };
}

// ===== TOAST =====
let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  if (state.prefs && state.prefs.soundEnabled) playBeep();
}

let audioCtx = null;
function playBeep() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.frequency.value = 880;
    osc.type = 'sine';
    gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.3);
    osc.start(); osc.stop(audioCtx.currentTime + 0.3);
  } catch(e) {}
}

// ===== EN-TÊTE =====
function renderCharacterHeader() {
  const el = document.getElementById('characterCard');
  if (!el) return;
  const title = getCurrentTitle();
  const moodInfo = getMoodLabel(state.mood);
  const xpPenalty = getXpPenalty();
  
  const characterSvg = typeof renderCharacterSVG === 'function' 
    ? renderCharacterSVG({ size: 90, level: state.level })
    : `<div style="font-size:2rem;">${state.avatar}</div>`;
  
  el.innerHTML = `
    <div class="character-area">
      <div class="avatar" style="background:transparent;border:none;width:90px;height:90px;">
        ${characterSvg}
      </div>
      <div class="stats">
        <div class="stat-row">
          <span>Niveau ${state.level} · ${title.name}</span>
          <span class="gold">🪙 ${state.gold}</span>
        </div>
        <div class="bar-bg"><div class="bar-fill" style="width:${(state.xp / xpNeeded(state.level) * 100)}%"></div></div>
        <div class="stat-row">
          <span>XP: ${state.xp} / ${xpNeeded(state.level)}${xpPenalty > 0 ? ` <span style="color:#ef4444;">(-${xpPenalty}%)</span>` : ''}</span>
          <span>Série: <span class="num">${state.streak}</span> jours</span>
        </div>
        <div class="stat-row" style="margin-top:4px;">
          <span style="font-size:0.75rem;color:${moodInfo.color};">${moodInfo.emoji} Humeur : ${moodInfo.text} (${state.mood}/100)</span>
        </div>
        <div class="bar-bg" style="height:6px;"><div class="bar-fill" style="width:${state.mood}%;background:${moodInfo.color};"></div></div>
      </div>
    </div>
  `;
}

function renderTabs(active) {
  const el = document.getElementById('tabs');
  if (!el) return;
  el.innerHTML = `
    <a href="index.html" class="tab ${active === 'habits' ? 'active' : ''}">📋 Habitudes</a>
    <a href="renforcement.html" class="tab ${active === 'strength' ? 'active' : ''}">💪 Renforcement</a>
    <a href="etirements.html" class="tab ${active === 'stretching' ? 'active' : ''}">🧘 Étirements</a>
    <a href="parcours.html" class="tab ${active === 'parcours' ? 'active' : ''}">🗺️ Parcours</a>
    <a href="boutique.html" class="tab ${active === 'boutique' ? 'active' : ''}">🛒 Boutique</a>
    <a href="objectifs.html" class="tab ${active === 'objectifs' ? 'active' : ''}">🎯 Objectifs</a>
    <a href="succes.html" class="tab ${active === 'succes' ? 'active' : ''}">🏆 Succès</a>
    <a href="journal.html" class="tab ${active === 'journal' ? 'active' : ''}">📜 Journal</a>
    <a href="stats.html" class="tab ${active === 'stats' ? 'active' : ''}">📊 Stats</a>
    <a href="reglages.html" class="tab ${active === 'reglages' ? 'active' : ''}">⚙️ Réglages</a>
  `;
}

// ===== LIAISON HEBDO → MENSUEL =====
function incrementLinkedMonthly(weeklyId, duration, note) {
  const w = state.weekly.find(x => x.id === weeklyId);
  if (!w || !w.linkedMonthlyId) return false;
  const m = state.monthly.find(x => x.id === w.linkedMonthlyId);
  if (!m) return false;
  if (m.count >= m.target + 3) return false;
  applyMonthlySession(m.id, duration, note, true);
  return true;
}
function decrementLinkedMonthly(weeklyId) {
  const w = state.weekly.find(x => x.id === weeklyId);
  if (!w || !w.linkedMonthlyId) return false;
  const m = state.monthly.find(x => x.id === w.linkedMonthlyId);
  if (!m || m.count === 0) return false;
  decrementMonthly(m.id, true);
  return true;
}

// ===== QUÊTE MENSUELLE (partagée) =====
function applyMonthlySession(id, duration, note, silent) {
  const m = state.monthly.find(x => x.id === id);
  if (!m || m.count >= m.target + 3) return;
  const isBonus = m.count >= m.target;
  m.count++;
  if (duration || note) {
    m.sessions.unshift({ date: new Date().toISOString().slice(0, 10), duration: duration ? parseInt(duration) : null, note: note || '' });
    m.sessions = m.sessions.slice(0, 20);
  }
  if (isBonus) {
    m.bonusCount++; rewardXP(20); rewardGold(10);
    if (!silent) { logActivity('monthly', `Séance bonus mensuelle : ${m.name}`, `+20XP · +10🪙`); showToast(`⭐ Séance bonus mensuelle ! +20 XP · +10 🪙`); }
  } else if (m.count === m.target) {
    m.done = true; rewardXP(150); rewardGold(80);
    state.stats.monthlyCompleted++;
    logActivity('monthly', `Quête mensuelle complétée : ${m.name}`, `+150XP · +80🪙`);
    if (!silent) showToast(`✅ Quête mensuelle complétée ! +150 XP · +80 🪙`);
    checkMonthlyBonus();
  } else {
    if (!silent) showToast(`+1 (${m.count}/${m.target})`);
  }
  checkAchievements();
  if (!silent) { save(); if (typeof render === 'function') render(); }
}

function checkMonthlyBonus() {
  if (state.monthlyBonusGiven || state.monthly.length === 0) return;
  if (state.monthly.every(m => m.done)) {
    state.monthlyBonusGiven = true;
    state.stats.fullMonths++;
    rewardXP(250); rewardGold(150);
    logActivity('monthly', `Mois complet !`, `+250XP · +150🪙`);
    showToast(`🏆 MOIS COMPLET ! +250 XP · +150 🪙`);
    save(); if (typeof render === 'function') render();
  }
}

function decrementMonthly(id, silent) {
  const m = state.monthly.find(x => x.id === id);
  if (!m || m.count === 0) return;
  const wasBonus = m.count > m.target, wasComplete = m.done;
  m.count--;
  if (wasBonus) { m.bonusCount = Math.max(0, m.bonusCount - 1); state.xp = Math.max(0, state.xp - 20); state.gold = Math.max(0, state.gold - 10); }
  else if (wasComplete) { m.done = false; state.xp = Math.max(0, state.xp - 150); state.gold = Math.max(0, state.gold - 80); }
  if (m.count < m.target) m.done = false;
  if (!silent) { save(); if (typeof render === 'function') render(); }
}

// ===== EXPORT / IMPORT =====
function exportStateAsJSON() { return JSON.stringify(state, null, 2); }

function importStateFromJSON(jsonString) {
  try {
    const parsed = JSON.parse(jsonString);
    if (typeof parsed !== 'object' || parsed === null) throw new Error('JSON invalide');
    if (!parsed.level || !parsed.weekly || !parsed.strength) throw new Error('Structure manquante');
    state = parsed;
    if (!state.prefs) state.prefs = JSON.parse(JSON.stringify(DEFAULT_PREFS));
    if (!state.achievements) state.achievements = [];
    if (!state.stats) state.stats = defaultState().stats;
    if (!state.activityLog) state.activityLog = [];
    if (!state.dailyNotes) state.dailyNotes = {};
    if (!state.customObjectives) state.customObjectives = [];
    if (!state.completedChallenges) state.completedChallenges = [];
    if (!state.activeBoosts) state.activeBoosts = [];
    if (!state.legendaryRelics) state.legendaryRelics = [];
    if (!state.purchaseHistory) state.purchaseHistory = [];
    if (!state.parcours) state.parcours = defaultState().parcours;
    if (!state.stretching) state.stretching = defaultState().stretching;
    if (state.mood === undefined) state.mood = 80;
    if (state.lastMoodDecayDate === undefined) state.lastMoodDecayDate = null;
    if (state.lastXpDecayDate === undefined) state.lastXpDecayDate = null;
    if (state.stats.consecutiveInactiveDays === undefined) state.stats.consecutiveInactiveDays = 0;
    save();
    return true;
  } catch(e) { return false; }
}

function getStorageInfo() {
  const raw = localStorage.getItem(STORAGE_KEY) || '';
  const sizeBytes = new Blob([raw]).size;
  return { sizeBytes, sizeKB: (sizeBytes / 1024).toFixed(2), entryCount: state.activityLog ? state.activityLog.length : 0 };
}

// ===== NOTES DE JOUR =====
function getDailyNote(dateKey) { return state.dailyNotes[dateKey] || ''; }
function setDailyNote(dateKey, text) {
  if (text && text.trim()) state.dailyNotes[dateKey] = text.trim();
  else delete state.dailyNotes[dateKey];
  save();
}

// ===== ENREGISTREMENT DU SERVICE WORKER (PWA) =====
// À appeler au chargement de chaque page
function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('service-worker.js')
        .then((registration) => {
          console.log('[PWA] Service Worker enregistré :', registration.scope);
        })
        .catch((error) => {
          console.warn('[PWA] Service Worker non enregistré :', error);
        });
    });
  }
}

// Enregistrer automatiquement
registerServiceWorker();