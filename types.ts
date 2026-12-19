export type ShardType = 'FIRE' | 'ICE' | 'POISON' | 'SHADOW' | 'LAVA' | 'EARTH' | 'BLOOD' | 'METAL' | 'LIGHT' | 'SOUL';

export enum Rank {
  BRONZE = 'BRONZE',
  SILVER = 'SILVER',
  GOLD = 'GOLD',
  PLATINUM = 'PLATINUM',
  DIAMOND = 'DIAMOND',
  MASTER = 'MASTER',
  GRANDMASTER = 'GRANDMASTER',
}

export type TexturePack = 'STANDARD' | 'NEON' | 'FLAT' | 'VECTOR' | 'GOLDEN' | 'GLITCH' | 'DARK' | 'CUSTOM';
export type Language = 'EN' | 'PT' | 'ES' | 'FR';
export type PresenceType = 'ONLINE' | 'AWAY' | 'DND' | 'OFFLINE' | 'PLAYING' | 'EDITING' | 'LOBBY' | 'STREAMING' | 'INVISIBLE';

export interface CloudServerStats {
    totalAccounts: number;
    totalLevels: number;
    serverLoad: number;
    uptime: string;
    lastUpload?: string;
    nodeStatus: 'STABLE' | 'BUSY' | 'MAINTENANCE';
}

export interface SocialLinks {
  youtube?: string;
  twitter?: string;
  twitch?: string;
  discord?: string;
}

export interface CustomTemplate {
  id: string;
  name: string;
  objects: Omit<GameObject, 'id'>[];
}

export enum ObjectType {
  BLOCK = 'BLOCK',
  D_BLOCK = 'D_BLOCK',
  SLAB = 'SLAB',
  SLOPE_UP = 'SLOPE_UP',
  SLOPE_DOWN = 'SLOPE_DOWN',
  FAKE_BLOCK = 'FAKE_BLOCK',
  SPIKE = 'SPIKE',
  SPIKE_SMALL = 'SPIKE_SMALL',
  SAW = 'SAW',
  FAKE_SPIKE = 'FAKE_SPIKE',
  ORB_YELLOW = 'ORB_YELLOW',
  ORB_PINK = 'ORB_PINK',
  ORB_BLUE = 'ORB_BLUE',
  ORB_GREEN = 'ORB_GREEN',
  ORB_BLACK = 'ORB_BLACK',
  PAD_YELLOW = 'PAD_YELLOW',
  PAD_PINK = 'PAD_PINK',
  PORTAL_CUBE = 'PORTAL_CUBE',
  PORTAL_SHIP = 'PORTAL_SHIP',
  PORTAL_BALL = 'PORTAL_BALL',
  PORTAL_UFO = 'PORTAL_UFO',
  PORTAL_WAVE = 'PORTAL_WAVE',
  PORTAL_ROBOT = 'PORTAL_ROBOT',
  PORTAL_SPIDER = 'PORTAL_SPIDER',
  PORTAL_GRAVITY_NORMAL = 'PORTAL_GRAVITY_NORMAL',
  PORTAL_GRAVITY_INVERTED = 'PORTAL_GRAVITY_INVERTED',
  SPEED_1X = 'SPEED_1X',
  SPEED_2X = 'SPEED_2X',
  SPEED_3X = 'SPEED_3X',
  TRIGGER_COLOR = 'TRIGGER_COLOR',
  TRIGGER_MOVE = 'TRIGGER_MOVE',
  TRIGGER_PULSE = 'TRIGGER_PULSE',
  SECRET_COIN = 'SECRET_COIN',
  USER_COIN = 'USER_COIN',
  CHECKPOINT = 'CHECKPOINT',
  DECO_CLOUD = 'DECO_CLOUD',
  DECO_GLOW = 'DECO_GLOW',
  DECO_CHAIN = 'DECO_CHAIN',
  DECO_BUSH = 'DECO_BUSH',
  DECO_PILLAR = 'DECO_PILLAR',
}

export enum LevelDifficulty {
  CASUAL = 'CASUAL',
  EASY = 'EASY',
  NORMAL = 'NORMAL',
  HARD = 'HARD',
  TOUGH = 'TOUGH',
  HARDER = 'HARDER',
  INSANE = 'INSANE',
  EASY_DEMON = 'EASY_DEMON',
  MEDIUM_DEMON = 'MEDIUM_DEMON',
  HARD_DEMON = 'HARD_DEMON',
  INSANE_DEMON = 'INSANE_DEMON',
  EXTREME_DEMON = 'EXTREME_DEMON',
  GRANDPA_DEMON = 'GRANDPA_DEMON',
  GOD_DEMON = 'GOD_DEMON',
  CRUEL = 'CRUEL',
}

export type PlayerMode = 'CUBE' | 'SHIP' | 'BALL' | 'UFO' | 'ROBOT' | 'SPIDER' | 'SWING' | 'WAVE' | 'HELICOPTER';

export interface GameObject {
  id: string;
  type: ObjectType;
  x: number;
  y: number;
  width?: number;
  height?: number;
  rotation?: number;
  scale?: number;
  color?: string;
  zOrder?: number;
  alpha?: number;
  groups?: number[];
  invisible?: boolean;
  // Trigger properties
  targetGroup?: number;
  duration?: number;
  targetColor?: string;
  moveY?: number;
}

export interface LevelData {
  id: string;
  name: string;
  creatorName?: string;
  difficulty: LevelDifficulty;
  musicTrackId: string;
  objects: GameObject[];
  stars?: number;
  bgId?: number;
  groundId?: number;
  isPlatformer?: boolean;
  startMode?: PlayerMode;
  isPublished?: boolean;
  isFeatured?: boolean;
  isEpic?: boolean;
  isLegendary?: boolean;
  isMythic?: boolean;
  downloads?: number;
  likes?: number;
  customSongId?: string;
  customSongUrl?: string;
  isModerated?: boolean;
  isSent?: boolean;
}

export interface Player {
  x: number;
  y: number;
  vx: number;
  vy: number;
  isJumping: boolean;
  rotation: number;
  isDead: boolean;
  mode: PlayerMode;
  gravityDir: number;
  speedMultiplier: number;
  scale: number;
  jumpTimer?: number;
  trail?: {x: number, y: number}[];
  gravityAngle?: number;
}

export interface AppSettings {
  language: Language;
  showGrid: boolean;
  showHud: boolean;
  musicVolume: number;
  sfxVolume: number;
  playerColor: string;
  playerColorSecondary: string;
  texturePack: TexturePack;
  iconId: number;
  shipId: number;
  ballId: number;
  ufoId: number;
  waveId: number;
  robotId: number;
  spiderId: number;
  swingId: number;
  helicopterId: number;
  manaOrbs: number;
  unlockedCubes: number[];
  unlockedShips: number[];
  unlockedBalls: number[];
  unlockedUfos: number[];
  unlockedWaves: number[];
  unlockedRobots: number[];
  unlockedSpiders: number[];
  unlockedSwings: number[];
  unlockedHelicopters: number[];
  unlockedAchievements: string[];
  activeMods: string[];
  customMods: any[];
  personalBests: Record<string, number>;
  collectedCoinIds: string[];
  completedMapPacks: string[];
  streakCount: number;
  lastClaimTimestamp: number;
  quests: any[];
  user: UserProfile;
  stats: {
    totalJumps: number;
    totalDeaths: number;
    levelsCompleted: number;
    orbsSpent: number;
    logoClicks: number;
  };
  noclip?: boolean;
  infiniteJump?: boolean;
  showHitboxes?: boolean;
  forcePlatformer?: boolean;
  portalGuideEnabled?: boolean;
  orbGuideEnabled?: boolean;
  waveTrailEnabled?: boolean;
  showFPS?: boolean;
  particlesEnabled?: boolean;
  activeCustomTextureId?: string;
  customTextureUrl?: string;
  customTexturePacks?: any[];
  achievementsBypass?: boolean;
  shopBypass?: boolean;
  theMapBypass?: boolean;
  theTowerBypass?: boolean;
  vaultMinigameBypass?: boolean;
  disableRankedLeaderboard?: boolean;
  timeScale: number;
  friends: any[];
  following: string[];
  messages: any[];
  fameOfHallActive?: boolean;
}

export interface UserProfile {
  username: string;
  isLoggedIn?: boolean;
  bio: string;
  presence: PresenceType;
  stars: number;
  diamonds: number;
  keys: number;
  shardKeys: number;
  secretCoins: number;
  userCoins: number;
  creatorPoints: number;
  joinedDate: string;
  rankedPoints: number;
  listPoints: number;
  currentRank: Rank;
  role: string;
  posts: any[];
  followerCount: number;
  shards: Record<ShardType, number>;
  isPartner?: boolean;
  isVerified?: boolean;
  customPfpUrl?: string;
  customBannerUrl?: string;
  bannerId?: number;
  pfpFrameId?: number;
  activeStreakBadge?: string;
  unlockedStreakBadges?: string[];
  unlockedStreakBanners?: number[];
  customStatus?: string;
  skillRating?: string;
  skillScore?: number;
  skillStats?: any;
  battlepassTier?: number;
  battlepassXP?: number;
  isPremiumBattlepass?: boolean;
  unlockedBattlepassTiers?: number[];
  peakStreak?: number;
  isYoutubePartner?: boolean;
  partnerRank?: number;
}

export type GameState = 'MENU' | 'LEVEL_SELECT' | 'PLAYING' | 'EDITING' | 'SETTINGS' | 'SHOP_HUB' | 'SHOP' | 'PROFILE' | 'ONLINE_BROWSER' | 'LEVEL_PAGE' | 'ACHIEVEMENTS' | 'MOD_CENTER' | 'SOCIAL' | 'RANKED_LOBBY' | 'TOWER' | 'SKILL_TESTER' | 'TREASURE_ROOM' | 'SHARDS' | 'DAILY' | 'WEEKLY' | 'EVENTS' | 'MAP_PACKS' | 'THE_MAP' | 'GAUNTLETS' | 'DEMON_LIST' | 'BATTLEPASS' | 'GLOBAL_LEADERBOARD' | 'MULTIPLAYER_LOBBY' | 'MULTIPLAYER_EDITING' | 'PARTNER_DASHBOARD' | 'VAULT' | 'AUTH' | 'CLOUD_SERVER' | 'SHADOW_SERVER' | 'NEXUS_SERVER';

export interface Checkpoint {
  player: Player;
  usedOrbs: Set<string>;
}

export interface AppNotification {
  id: string;
  type: 'SUCCESS' | 'ERROR' | 'INFO';
  title: string;
  message?: string;
  reward?: number;
}

export type NotificationType = AppNotification['type'];

export type ShopType = 'STANDARD' | 'COMMUNITY' | 'SECRET' | 'DIAMOND' | 'COLLECTOR' | 'DAILY';

export interface Quest {
  id: string;
  title: string;
  description: string;
  target: number;
  current: number;
  xpReward: number;
  type: 'DAILY' | 'WEEKLY';
  category: 'JUMPS' | 'DEATHS' | 'LEVELS' | 'SPECIAL';
  isPremium?: boolean;
}

export interface Message {
  id: string;
  from: string;
  to: string;
  subject: string;
  body: string;
  timestamp: number;
  isRead: boolean;
}

export interface ProfilePost {
  id: string;
  content: string;
  timestamp: number;
  likes: number;
  dislikes: number;
  replies: PostReply[];
}

export interface PostReply {
  id: string;
  username: string;
  content: string;
  timestamp: number;
  likes: number;
  dislikes: number;
}

export interface ActiveEmote {
  id: string;
  type: string;
  x: number;
  y: number;
  life: number;
  isOtherPlayer: boolean;
  scale: number;
  rotation: number;
  offsetY: number;
}

export interface CustomTexturePack {
  id: string;
  name: string;
  url: string;
}

export interface CustomMod {
  id: string;
  name: string;
  desc: string;
  version: string;
  isCustom: boolean;
}

export interface MapPack {
  id: string;
  name: string;
  levelIds: string[];
  starsReward: number;
  color: string;
}

export interface Gauntlet {
  id: string;
  name: string;
  levelIds: string[];
  color: string;
  accent: string;
  glow: string;
}