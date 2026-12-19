
import { ShardType, LevelDifficulty } from './types';

export const TILE_SIZE = 40;
export const GRAVITY = 0.8;
export const JUMP_FORCE = -12;
export const PLAYER_SPEED = 6;

export const SHIP_GRAVITY = 0.4;
export const SHIP_THRUST = -0.9;
export const SHIP_MAX_VY = 8;

export const ROBOT_MAX_JUMP_TIME = 20;
export const ROBOT_MIN_JUMP_FORCE = -8;
export const ROBOT_JUMP_ADD = -0.5;

export const SWING_GRAVITY = 0.4;
export const SWING_MAX_VY = 8;

export const HELICOPTER_GRAVITY = 0.4;
export const HELICOPTER_THRUST = -0.9;
export const HELICOPTER_MAX_VY = 8;

export const WAVE_SPEED_Y = 6;
export const UFO_JUMP_FORCE = -10;

export const CAMERA_OFFSET_X = 250;
export const GROUND_Y_GRID = 10;

export const DISCORD_URL = "https://discord.gg/XeTfNf4gQ";
export const CLOUD_RELAY_EMAIL = "GDcloneengine@gmail.com";
export const CLOUD_STORAGE_TYPE = "GOOGLE_DRIVE";
export const IP_TRACKER_API = "https://api.ipify.org?format=json";

export const COLORS = {
  PLAYER: '#00ffff',
  BLOCK: '#ffffff',
  SPIKE: '#ff0055',
  SAW: '#cccccc',
  ORB_YELLOW: '#ffff00',
  ORB_PINK: '#ff00aa',
  ORB_BLUE: '#0088ff',
  ORB_GREEN: '#22ff22',
  PORTAL_SHIP: '#22c55e',
  PORTAL_CUBE: '#ec4899',
  SECRET_COIN: '#ffd700',
  USER_COIN: '#cccccc',
  CHECKPOINT: '#10b981',
  DIFFICULTY: {
    [LevelDifficulty.CASUAL]: '#00f2ff',
    [LevelDifficulty.EASY]: '#b3ff00',
    [LevelDifficulty.NORMAL]: '#0095ff',
    [LevelDifficulty.HARD]: '#ffd000',
    [LevelDifficulty.TOUGH]: '#ff8000',
    [LevelDifficulty.HARDER]: '#ff4d00',
    [LevelDifficulty.INSANE]: '#ff00d4',
    [LevelDifficulty.EASY_DEMON]: '#7b00ff',
    [LevelDifficulty.MEDIUM_DEMON]: '#5d00ff',
    [LevelDifficulty.HARD_DEMON]: '#4000ff',
    [LevelDifficulty.INSANE_DEMON]: '#1a1a1a',
    [LevelDifficulty.EXTREME_DEMON]: '#ff0000',
    [LevelDifficulty.GRANDPA_DEMON]: '#2b0000',
    [LevelDifficulty.GOD_DEMON]: '#ffffff',
    [LevelDifficulty.CRUEL]: '#ff0033',
  }
};

export const MUSIC_TRACKS = [
  { id: 'track-1', name: 'Stereo Madness', url: 'https://cdn.pixabay.com/audio/2022/01/21/audio_6e476495d8.mp3' },
  { id: 'track-2', name: 'Back on Track', url: 'https://cdn.pixabay.com/audio/2022/03/10/audio_c8c8a731ad.mp3' },
  { id: 'track-3', name: 'Polargeist', url: 'https://cdn.pixabay.com/audio/2021/11/23/audio_0de9f740a1.mp3' },
  { id: 'track-4', name: 'Dry Out', url: 'https://cdn.pixabay.com/audio/2022/03/10/audio_c8c8a731ad.mp3' },
  { id: 'track-5', name: 'Base After Base', url: 'https://cdn.pixabay.com/audio/2022/01/21/audio_6e476495d8.mp3' },
  { id: 'track-6', name: 'Cant Let Go', url: 'https://cdn.pixabay.com/audio/2021/11/23/audio_0de9f740a1.mp3' },
  { id: 'track-7', name: 'Jumper', url: 'https://cdn.pixabay.com/audio/2022/03/10/audio_c8c8a731ad.mp3' },
  { id: 'track-8', name: 'Time Machine', url: 'https://cdn.pixabay.com/audio/2022/03/24/audio_783a17c761.mp3' },
  { id: 'track-9', name: 'Cycles', url: 'https://cdn.pixabay.com/audio/2021/11/23/audio_0de9f740a1.mp3' },
  { id: 'track-10', name: 'xStep', url: 'https://cdn.pixabay.com/audio/2022/01/21/audio_6e476495d8.mp3' },
  { id: 'track-11', name: 'Clutterfunk', url: 'https://cdn.pixabay.com/audio/2022/03/10/audio_c8c8a731ad.mp3' },
  { id: 'track-12', name: 'Theory of Everything', url: 'https://cdn.pixabay.com/audio/2021/11/23/audio_0de9f740a1.mp3' },
  { id: 'track-13', name: 'Electroman Adventures', url: 'https://cdn.pixabay.com/audio/2022/01/21/audio_6e476495d8.mp3' },
  { id: 'track-14', name: 'Clubstep', url: 'https://cdn.pixabay.com/audio/2022/03/24/audio_73f00192e2.mp3' },
  { id: 'track-15', name: 'Electrodynamix', url: 'https://cdn.pixabay.com/audio/2022/03/10/audio_c8c8a731ad.mp3' },
];

export const SFX_URLS = {
  JUMP: 'https://cdn.pixabay.com/audio/2022/03/24/audio_783a17c761.mp3',
  DEATH: 'https://cdn.pixabay.com/audio/2021/08/04/audio_bb66113f8c.mp3',
  ORB: 'https://cdn.pixabay.com/audio/2021/08/04/audio_c365447a8b.mp3',
  FINISH: 'https://cdn.pixabay.com/audio/2022/03/24/audio_73f00192e2.mp3',
  PAD: 'https://cdn.pixabay.com/audio/2021/08/04/audio_c365447a8b.mp3',
  PORTAL: 'https://cdn.pixabay.com/audio/2021/08/04/audio_c365447a8b.mp3',
};

export const BACKGROUNDS = [
  { id: 0, name: 'Default', primary: '#2222ff', secondary: '#000033', pattern: 'GRID' },
  { id: 1, name: 'Void', primary: '#000000', secondary: '#050505', pattern: 'GRID' },
  { id: 2, name: 'Fire', primary: '#ff3300', secondary: '#220000', pattern: 'GRID' },
];

export const THEMES = [
  { id: 0, name: 'Default', primary: '#2222ff', secondary: '#000033' },
];

export const GROUNDS = [
  { id: 0, name: 'Classic', color: '#3333ff', line: '#ffffff' },
  { id: 1, name: 'Dark', color: '#111111', line: '#222222' },
];

export const SHARD_METADATA: Record<ShardType, { name: string, color: string, icon: string }> = {
  FIRE: { name: 'Fire Shard', color: '#ff9900', icon: '🔥' },
  ICE: { name: 'Ice Shard', color: '#00ccff', icon: '❄️' },
  POISON: { name: 'Poison Shard', color: '#10b981', icon: '🧪' },
  SHADOW: { name: 'Shadow Shard', color: '#8b5cf6', icon: '💀' },
  LAVA: { name: 'Lava Shard', color: '#ef4444', icon: '🌋' },
  EARTH: { name: 'Earth Shard', color: '#84cc16', icon: '🌿' },
  BLOOD: { name: 'Blood Shard', color: '#dc2626', icon: '🩸' },
  METAL: { name: 'Metal Shard', color: '#94a3b8', icon: '⚙️' },
  LIGHT: { name: 'Light Shard', color: '#fef08a', icon: '✨' },
  SOUL: { name: 'Soul Shard', color: '#38bdf8', icon: '💫' }
};

export const CHAT_EMOJIS = [
  { key: ':gg:', val: '🏆' },
  { key: ':fire:', val: '🔥' },
  { key: ':smile:', val: '😃' },
];

export const WORLD_EMOTES = [
  { id: 'happy', icon: '😊' },
  { id: 'fire', icon: '🔥' },
];

export const ACHIEVEMENTS = [
  { id: 'ach-1', title: 'First Steps', description: 'Complete a level', xp: 50, reward: 100, tier: 'BRONZE', category: 'REAL', isSecret: false },
  { id: 'ach-2', title: 'Frequent Flyer', description: 'Jump 100 times', xp: 30, reward: 50, tier: 'BRONZE', category: 'REAL', isSecret: false },
  { id: 'ach-3', title: 'Persistent', description: 'Die 50 times', xp: 20, reward: 40, tier: 'BRONZE', category: 'REAL', isSecret: false },
  { id: 'ach-att-100', title: 'Century of Death', description: 'Die 100 times', xp: 40, reward: 80, tier: 'SILVER', category: 'REAL', isSecret: false },
  { id: 'ach-secret-2', title: 'Logo Enthusiast', description: 'Click the logo 10 times', xp: 50, reward: 200, tier: 'GOLD', category: 'REAL', isSecret: true },
  { id: 'ach-real-rated', title: 'Getting Noticed', description: 'Get a creator point', xp: 100, reward: 500, tier: 'GOLD', category: 'REAL', isSecret: false },
];

export const TRANSLATIONS = {
  EN: { 
    play: 'PLAY', 
    settings: 'SETTINGS', 
    completed: 'COMPLETED', 
    jumps: 'JUMPS', 
    deaths: 'DEATHS', 
    language: 'LANGUAGE', 
    texturePack: 'TEXTURE PACK',
    editor_exit: 'EXIT',
    editor_build: 'BUILD',
    editor_delete: 'DELETE',
    editor_test: 'TEST',
    editor_save: 'SAVE',
    editor_blocks: 'BLOCKS',
    editor_hazards: 'HAZARDS',
    editor_portals: 'PORTALS',
    editor_objects: 'OBJECTS',
    editor_tools: 'TOOLS',
    ai_generate: 'AI GENERATE',
    ai_loading: 'NEURAL LINK ACTIVE...'
  },
  PT: { 
    play: 'JOGAR', 
    settings: 'CONFIGURAÇÕES', 
    completed: 'CONCLUÍDO', 
    jumps: 'PULOS', 
    deaths: 'MORTES', 
    language: 'IDIOMA', 
    texturePack: 'TEXTURAS',
    editor_exit: 'SAIR',
    editor_build: 'CONSTRUIR',
    editor_delete: 'APAGAR',
    editor_test: 'TESTAR',
    editor_save: 'SALVAR',
    editor_blocks: 'BLOCOS',
    editor_hazards: 'OBSTÁCULOS',
    editor_portals: 'PORTAIS',
    editor_objects: 'OBJETOS',
    editor_tools: 'FERRAMENTAS',
    ai_generate: 'GERAR VIA IA',
    ai_loading: 'LINK NEURAL ATIVO...'
  },
  ES: { 
    play: 'JUGAR', 
    settings: 'AJUSTES', 
    completed: 'COMPLETADO', 
    jumps: 'SALTOS', 
    deaths: 'MUERTES', 
    language: 'IDIOMA', 
    texturePack: 'TEXTURAS',
    editor_exit: 'SALIR',
    editor_build: 'CONSTRUIR',
    editor_delete: 'BORRAR',
    editor_test: 'PROBAR',
    editor_save: 'GUARDAR',
    editor_blocks: 'BLOQUES',
    editor_hazards: 'PELIGROS',
    editor_portals: 'PORTALES',
    editor_objects: 'OBJETOS',
    editor_tools: 'HERRAMIENTAS',
    ai_generate: 'GENERAR IA',
    ai_loading: 'CONECTANDO IA...'
  },
  FR: { 
    play: 'JOUER', 
    settings: 'RÉGLAGES', 
    completed: 'TERMINÉ', 
    jumps: 'SAUTS', 
    deaths: 'MORTS', 
    language: 'LANGUE', 
    texturePack: 'TEXTURES',
    editor_exit: 'QUITTER',
    editor_build: 'BÂTIR',
    editor_delete: 'EFFACER',
    editor_test: 'TESTER',
    editor_save: 'SAUVER',
    editor_blocks: 'BLOCS',
    editor_hazards: 'DANGERS',
    editor_portals: 'PORTAILS',
    editor_objects: 'OBJETS',
    editor_tools: 'OUTILS',
    ai_generate: 'GÉNÉRER IA',
    ai_loading: 'IA EN COURS...'
  }
};
