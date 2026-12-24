import React, { useState, useEffect, useCallback } from 'react';
/* Added UserProfile to the import list from './types' */
import { GameState, LevelData, ObjectType, LevelDifficulty, AppSettings, Rank, ShopType, UserProfile } from './types';
import MenuView from './components/MenuView';
import GameView from './components/GameView';
import EditorView from './components/EditorView';
import LevelSelectView from './components/LevelSelectView';
import SettingsView from './components/SettingsView';
import LoadingView from './components/LoadingView';
import ShopHubView from './components/ShopHubView';
import ShopView from './components/ShopView';
import AchievementView from './components/AchievementView';
import ProfileView from './components/ProfileView';
import OnlineMenuView from './components/OnlineMenuView';
import SocialView from './components/SocialView';
import RankedLobbyView from './components/RankedLobbyView';
import SkillTesterView from './components/SkillTesterView';
import TowerView from './components/TowerView';
import TheMapView from './components/TheMapView';
import GauntletsView from './components/GauntletsView';
import DemonListView from './components/DemonListView';
import MapPacksView from './components/MapPacksView';
import LevelPageView from './components/LevelPageView';
import TreasureRoomView from './components/TreasureRoomView';
import ShardsView from './components/ShardsView';
import MultiplayerLobbyView from './components/MultiplayerLobbyView';
import ModView from './components/ModView';
import GlobalLeaderboardView from './components/GlobalLeaderboardView';
import VaultView from './components/VaultView';
import SpecialLevelsView from './components/SpecialLevelsView';
import BattlepassView from './components/BattlepassView';
import AuthView from './components/AuthView';
import PartnerDashboardView from './components/PartnerDashboardView';
import MultiplayerEditorView from './components/MultiplayerEditorView';
import CloudServerView from './components/CloudServerView';
import ShadowRelayView from './components/ShadowRelayView';
import NexusRelayView from './components/NexusRelayView';
import { supabase } from './lib/supabase';

const STORAGE_KEY = 'GEODASH_CORE_DATA_V3_STABLE';

const INITIAL_LEVELS: LevelData[] = [
  { id: 'main-1', name: "Stereo Madness", difficulty: LevelDifficulty.EASY, musicTrackId: 'track-1', stars: 1, creatorName: "ROBTOP", objects: [{id: 'b1', type: ObjectType.BLOCK, x: 10, y: 9, width: 10}, {id: 's1', type: ObjectType.SPIKE, x: 22, y: 9}, {id: 's2', type: ObjectType.SPIKE, x: 25, y: 9}, {id: 's3', type: ObjectType.SPIKE, x: 28, y: 9}], isPublished: true, downloads: 1500, likes: 450 },
  { id: 'main-2', name: "Back on Track", difficulty: LevelDifficulty.EASY, musicTrackId: 'track-2', stars: 2, creatorName: "ROBTOP", objects: [{id: 'b1', type: ObjectType.PAD_YELLOW, x: 12, y: 9}, {id: 'b2', type: ObjectType.BLOCK, x: 15, y: 7, width: 5}], isPublished: true, downloads: 1200, likes: 300 },
  { id: 'main-3', name: "Polargeist", difficulty: LevelDifficulty.NORMAL, musicTrackId: 'track-3', stars: 3, creatorName: "ROBTOP", objects: [{id: 'o1', type: ObjectType.ORB_YELLOW, x: 15, y: 6}], isPublished: true, downloads: 1100, likes: 280 },
  { id: 'main-4', name: "Dry Out", difficulty: LevelDifficulty.NORMAL, musicTrackId: 'track-4', stars: 4, creatorName: "ROBTOP", objects: [], isPublished: true, downloads: 1050, likes: 250 },
  { id: 'main-5', name: "Base After Base", difficulty: LevelDifficulty.HARD, musicTrackId: 'track-5', stars: 5, creatorName: "ROBTOP", objects: [], isPublished: true, downloads: 980, likes: 220 },
  { id: 'main-6', name: "Cant Let Go", difficulty: LevelDifficulty.HARD, musicTrackId: 'track-6', stars: 6, creatorName: "ROBTOP", objects: [], isPublished: true, downloads: 950, likes: 210 },
  { id: 'main-7', name: "Jumper", difficulty: LevelDifficulty.HARDER, musicTrackId: 'track-7', stars: 7, creatorName: "ROBTOP", objects: [], isPublished: true, downloads: 900, likes: 200 },
  { id: 'main-8', name: "Time Machine", difficulty: LevelDifficulty.HARDER, musicTrackId: 'track-8', stars: 8, creatorName: "ROBTOP", objects: [], isPublished: true, downloads: 850, likes: 190 },
  { id: 'main-9', name: "Cycles", difficulty: LevelDifficulty.HARDER, musicTrackId: 'track-9', stars: 9, creatorName: "ROBTOP", objects: [], isPublished: true, downloads: 800, likes: 180 },
  { id: 'main-10', name: "xStep", difficulty: LevelDifficulty.INSANE, musicTrackId: 'track-10', stars: 10, creatorName: "ROBTOP", objects: [], isPublished: true, downloads: 750, likes: 170 },
  { id: 'main-11', name: "Clutterfunk", difficulty: LevelDifficulty.INSANE, musicTrackId: 'track-11', stars: 11, creatorName: "ROBTOP", objects: [], isPublished: true, downloads: 700, likes: 160 },
  { id: 'main-12', name: "Theory of Everything", difficulty: LevelDifficulty.INSANE, musicTrackId: 'track-12', stars: 12, creatorName: "ROBTOP", objects: [], isPublished: true, downloads: 650, likes: 150 },
  { id: 'main-13', name: "Electroman Adventures", difficulty: LevelDifficulty.INSANE, musicTrackId: 'track-13', stars: 10, creatorName: "ROBTOP", objects: [], isPublished: true, downloads: 600, likes: 140 },
  { id: 'main-14', name: "Clubstep", difficulty: LevelDifficulty.EASY_DEMON, musicTrackId: 'track-14', stars: 14, creatorName: "ROBTOP", objects: [], isPublished: true, downloads: 550, likes: 130 },
  { id: 'main-15', name: "Electrodynamix", difficulty: LevelDifficulty.INSANE, musicTrackId: 'track-15', stars: 15, creatorName: "ROBTOP", objects: [], isPublished: true, downloads: 500, likes: 120 },
];

const App: React.FC = () => {
  const [booting, setBooting] = useState(true);
  const [gameState, setGameState] = useState<GameState>('MENU');
  const [levels, setLevels] = useState<LevelData[]>([]);
  const [globalServerLevels, setGlobalServerLevels] = useState<LevelData[]>([]);
  const [selectedLevel, setSelectedLevel] = useState<LevelData | null>(null);
  const [activeShop, setActiveShop] = useState<ShopType>('STANDARD');
  const [activeTowerId, setActiveTowerId] = useState(1);
  const [vaultReturn, setVaultReturn] = useState<GameState>('MENU');
  const [toast, setToast] = useState<{ title: string; message?: string; reward?: number } | null>(null);
  const [syncStatus, setSyncStatus] = useState<'IDLE' | 'SYNCING' | 'DONE' | 'ERROR'>('IDLE');
  const [authUserId, setAuthUserId] = useState<string | null>(null);
  const [initialHandshakeDone, setInitialHandshakeDone] = useState(false);

  const [settings, setSettings] = useState<AppSettings>({
    language: 'PT', showGrid: true, showHud: true, musicVolume: 50, sfxVolume: 50,
    playerColor: '#00ffff', playerColorSecondary: '#ffffff', texturePack: 'STANDARD',
    iconId: 0, shipId: 0, ballId: 0, ufoId: 0, waveId: 0, robotId: 0, spiderId: 0, swingId: 0, helicopterId: 0,
    manaOrbs: 500, unlockedCubes: [0], unlockedShips: [0], unlockedBalls: [0], unlockedUfos: [0], unlockedWaves: [0], 
    unlockedRobots: [0], unlockedSpiders: [0], unlockedSwings: [0], unlockedHelicopters: [0],
    unlockedAchievements: [], activeMods: [], customMods: [], personalBests: {}, collectedCoinIds: [], completedMapPacks: [],
    streakCount: 5, lastClaimTimestamp: Date.now(), quests: [], friends: [], following: [], messages: [],
    user: {
      username: "GUEST", isLoggedIn: false, bio: "Dash Master", presence: "ONLINE", stars: 0, diamonds: 50, keys: 0, shardKeys: 0,
      secretCoins: 0, userCoins: 0, creatorPoints: 0, joinedDate: "2024", rankedPoints: 0, listPoints: 0,
      currentRank: Rank.BRONZE, role: 'USER', posts: [], followerCount: 0, shards: {} as any, peakStreak: 5
    },
    stats: { totalJumps: 0, totalDeaths: 0, levelsCompleted: 0, orbsSpent: 0, logoClicks: 0 },
    timeScale: 1
  });

  // --- LOCAL + SUPABASE CLOUD SAVE ---
  const broadcastToNetwork = useCallback(async (latestSettings: AppSettings, latestLevels: LevelData[]) => {
    const localPayload = { settings: latestSettings, levels: latestLevels, timestamp: Date.now() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(localPayload));

    if (!authUserId) return;

    setSyncStatus('SYNCING');
    const [playerResult, settingsResult] = await Promise.all([
      supabase.from('player_data').upsert({
        user_id: authUserId,
        orbs: Math.max(0, Math.floor(latestSettings.manaOrbs || 0)),
        diamonds: Math.max(0, Math.floor(latestSettings.user.diamonds || 0)),
        stars: Math.max(0, Math.floor(latestSettings.user.stars || 0)),
        save_data: { levels: latestLevels, saved_at: new Date().toISOString() }
      }, { onConflict: 'user_id' }),
      supabase.from('player_settings').upsert({
        user_id: authUserId,
        settings: latestSettings,
        updated_at: new Date().toISOString()
      }, { onConflict: 'user_id' })
    ]);

    if (playerResult.error || settingsResult.error) {
      console.error('[SUPABASE CLOUD SAVE]', playerResult.error || settingsResult.error);
      setSyncStatus('ERROR');
      return;
    }

    setSyncStatus('DONE');
    window.setTimeout(() => setSyncStatus('IDLE'), 1800);
  }, [authUserId]);

  const restoreCloudData = useCallback(async (userId: string) => {
    setSyncStatus('SYNCING');
    const [playerResult, settingsResult, profileResult, authUserResult] = await Promise.all([
      supabase.from('player_data').select('save_data').eq('user_id', userId).maybeSingle(),
      supabase.from('player_settings').select('settings').eq('user_id', userId).maybeSingle(),
      supabase.from('profiles').select('username, created_at').eq('id', userId).maybeSingle(),
      supabase.auth.getUser()
    ]);

    if (playerResult.error || settingsResult.error) {
      console.error('[SUPABASE CLOUD LOAD]', playerResult.error || settingsResult.error);
      setSyncStatus('ERROR');
      return;
    }

    const cloudLevels = playerResult.data?.save_data?.levels;
    if (Array.isArray(cloudLevels)) setLevels(cloudLevels as LevelData[]);

    const cloudSettings = settingsResult.data?.settings;
    const authUser = authUserResult.data.user;
    const fallbackUsername = String(
      profileResult.data?.username ||
      authUser?.user_metadata?.username ||
      authUser?.user_metadata?.full_name ||
      authUser?.user_metadata?.name ||
      authUser?.email?.split('@')[0] ||
      'PLAYER'
    ).slice(0, 24).toUpperCase();

    if (cloudSettings && typeof cloudSettings === 'object') {
      setSettings(current => ({
        ...current,
        ...cloudSettings,
        user: {
          ...current.user,
          ...(cloudSettings as AppSettings).user,
          username: profileResult.data?.username
            ? String(profileResult.data.username).toUpperCase()
            : ((cloudSettings as AppSettings).user?.username && (cloudSettings as AppSettings).user.username !== 'GUEST'
              ? (cloudSettings as AppSettings).user.username
              : fallbackUsername),
          isLoggedIn: true,
          joinedDate: profileResult.data?.created_at
            ? new Date(profileResult.data.created_at).getFullYear().toString()
            : current.user.joinedDate
        }
      }));
    } else {
      setSettings(current => ({
        ...current,
        user: { ...current.user, username: fallbackUsername, isLoggedIn: true }
      }));
    }

    setSyncStatus('DONE');
    window.setTimeout(() => setSyncStatus('IDLE'), 1800);
  }, []);

  useEffect(() => {
    const localRaw = localStorage.getItem(STORAGE_KEY);
    if (localRaw) {
      try {
        const parsed = JSON.parse(localRaw);
        if (parsed.settings) setSettings(current => ({ ...current, ...parsed.settings, user: { ...current.user, ...parsed.settings.user } }));
        if (Array.isArray(parsed.levels)) setLevels(parsed.levels);
      } catch (error) {
        console.warn('[LOCAL SAVE] Could not restore local data', error);
        setLevels(INITIAL_LEVELS);
      }
    } else {
      setLevels(INITIAL_LEVELS);
    }

    const loadPublicLevels = async () => {
      const { data, error } = await supabase
        .from('levels')
        .select('id, level_data')
        .eq('visibility', 'public')
        .order('created_at', { ascending: false })
        .limit(100);
      if (error) {
        console.warn('[SUPABASE LEVELS]', error.message);
        return;
      }
      setGlobalServerLevels((data || []).map(row => ({
        ...(row.level_data as LevelData),
        id: row.id
      })));
    };

    const initialize = async () => {
      const { data, error } = await supabase.auth.getSession();
      if (error) console.warn('[SUPABASE SESSION]', error.message);
      if (data.session?.user) {
        setAuthUserId(data.session.user.id);
        await restoreCloudData(data.session.user.id);
      }
      await loadPublicLevels();
      setInitialHandshakeDone(true);
    };

    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_IN' && session?.user) {
        setAuthUserId(session.user.id);
        void restoreCloudData(session.user.id);
      } else if (event === 'SIGNED_OUT') {
        setAuthUserId(null);
        setSettings(current => ({ ...current, user: { ...current.user, isLoggedIn: false } }));
      }
    });

    void initialize();
    return () => authListener.subscription.unsubscribe();
  }, [restoreCloudData]);

  // Save locally for guests and to Supabase for authenticated players.
  useEffect(() => {
    if (booting || !initialHandshakeDone) return;
    const timer = window.setTimeout(() => {
      void broadcastToNetwork(settings, levels);
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [settings, levels, booting, initialHandshakeDone, broadcastToNetwork]);

  // Little pop-up used by the screens that call onNotify
  const handleNotify = (_type: any, title: string, message?: string, reward?: number) => {
    setToast({ title, message, reward });
    setTimeout(() => setToast(null), 3500);
  };

  // Secret codes for the Vault. Add your own: 'CODE': (settings) => newSettings
  const VAULT_CODES: Record<string, { reply: string; apply: (s: AppSettings) => AppSettings }> = {
    GEODASH: { reply: "The vault hums. 100 diamonds spill out.", apply: s => ({ ...s, user: { ...s.user, diamonds: s.user.diamonds + 100 } }) },
  };
  const handleVaultCode = (code: string): string => {
    const entry = VAULT_CODES[code.trim().toUpperCase()];
    if (!entry) return "...Nothing happened.";
    setSettings(entry.apply);
    return entry.reply;
  };

  const handleEditorSave = (updatedLevel: LevelData) => {
    const updatedLevels = [...levels];
    const idx = updatedLevels.findIndex(l => l.id === updatedLevel.id);
    if (idx >= 0) updatedLevels[idx] = updatedLevel;
    else updatedLevels.push(updatedLevel);

    setLevels(updatedLevels);
    // Forced immediate broadcast on explicit save
    broadcastToNetwork(settings, updatedLevels);
  };

  /* Fixed 'Cannot find name UserProfile' by ensuring UserProfile is imported from types.ts */
  const handleAuthSuccess = (userData: Partial<UserProfile>, userId: string) => {
    setAuthUserId(userId);
    setSettings(current => ({ ...current, user: { ...current.user, ...userData, isLoggedIn: true } }));
    setGameState('MENU');
    void restoreCloudData(userId);
  };

  if (booting) return <LoadingView onFinished={() => setBooting(false)} />;

  return (
    <div className="w-screen h-screen bg-black overflow-hidden font-['Orbitron'] relative">
      {/* PERSISTENT STATUS OVERLAY */}
      <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[9999] pointer-events-none">
          <div className={`px-8 py-3 bg-black/95 backdrop-blur-3xl border-2 rounded-[2rem] flex items-center gap-6 shadow-[0_0_50px_rgba(0,0,0,0.8)] transition-all duration-700 ${syncStatus === 'IDLE' ? 'opacity-0 -translate-y-8' : 'opacity-100 translate-y-0'} ${syncStatus === 'SYNCING' ? 'border-cyan-500/50' : 'border-emerald-500/50'}`}>
             <div className="flex gap-1.5">
                <div className={`w-2.5 h-6 rounded-full ${syncStatus === 'SYNCING' ? 'bg-cyan-500 animate-bounce' : 'bg-emerald-500'}`} style={{ animationDelay: '0s' }} />
                <div className={`w-2.5 h-6 rounded-full ${syncStatus === 'SYNCING' ? 'bg-cyan-400 animate-bounce' : 'bg-emerald-500'}`} style={{ animationDelay: '0.1s' }} />
                <div className={`w-2.5 h-6 rounded-full ${syncStatus === 'SYNCING' ? 'bg-cyan-300 animate-bounce' : 'bg-emerald-500'}`} style={{ animationDelay: '0.2s' }} />
             </div>
             <div className="flex flex-col">
                <span className="text-[12px] font-black text-white uppercase tracking-[0.2em] leading-none">
                    {syncStatus === 'SYNCING' ? 'Transmitting Data' : 'Protocol Stable'}
                </span>
                <span className="text-[8px] font-bold text-zinc-500 uppercase tracking-widest mt-1.5 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    {authUserId ? 'SUPABASE ACCOUNT' : 'LOCAL GUEST'}
                </span>
             </div>
          </div>
      </div>

      {gameState === 'MENU' && (
        <MenuView 
          settings={settings}
          onPlay={() => setGameState('LEVEL_SELECT')}
          onSettings={() => setGameState('SETTINGS')}
          onEditor={() => setGameState('EDITING')}
          onShop={() => setGameState('SHOP_HUB')}
          onAchievements={() => setGameState('ACHIEVEMENTS')}
          onProfile={() => setGameState('PROFILE')}
          onOnline={() => setGameState('ONLINE_BROWSER')}
          onSocial={() => setGameState('SOCIAL')}
          onRanked={() => setGameState('RANKED_LOBBY')}
          onSkillTester={() => setGameState('SKILL_TESTER')}
          onMultiplayer={() => setGameState('MULTIPLAYER_LOBBY')}
          onAuth={() => setGameState('AUTH')}
          onTower={() => setGameState('TOWER')}
          onTower2={() => setGameState('TOWER')}
          onMods={() => setGameState('MOD_CENTER')}
          onOpenPartnerDashboard={() => setGameState('PARTNER_DASHBOARD')}
          onLogoClick={() => setGameState('CLOUD_SERVER')}
          onRestart={() => window.location.reload()}
        />
      )}

      {gameState === 'CLOUD_SERVER' && <CloudServerView settings={settings} globalLevels={globalServerLevels} onBack={() => setGameState('MENU')} onShadowRelay={() => setGameState('SHADOW_SERVER')} onNexusRelay={() => setGameState('NEXUS_SERVER')} />}
      {gameState === 'SHADOW_SERVER' && <ShadowRelayView settings={settings} onBack={() => setGameState('CLOUD_SERVER')} />}
      {gameState === 'NEXUS_SERVER' && <NexusRelayView settings={settings} onBack={() => setGameState('CLOUD_SERVER')} />}

      {gameState === 'AUTH' && <AuthView onSuccess={handleAuthSuccess} onBack={() => setGameState('MENU')} />}

      {gameState === 'EDITING' && (
        <EditorView 
          level={selectedLevel || { id: 'lvl-' + Date.now(), name: "Untitled", difficulty: LevelDifficulty.NORMAL, musicTrackId: 'track-1', objects: [] }} 
          settings={settings}
          onSave={handleEditorSave}
          onExit={() => setGameState('MENU')}
          onTest={l => { setSelectedLevel(l); setGameState('PLAYING'); }}
          onPublish={async (l) => {
              if (!authUserId) {
                setToast({ title: 'LOGIN REQUIRED', message: 'Sign in to publish community levels.' });
                setGameState('AUTH');
                return;
              }
              const published = { ...l, isPublished: true, creatorName: settings.user.username, downloads: 0, likes: 0 };
              const difficulty = String(published.difficulty).toLowerCase();
              const allowedDifficulty = ['unrated', 'auto', 'easy', 'normal', 'hard', 'harder', 'insane', 'demon'];
              const dbDifficulty = difficulty.includes('demon') ? 'demon' : allowedDifficulty.includes(difficulty) ? difficulty : 'hard';
              const { data, error } = await supabase.from('levels').insert({
                creator_id: authUserId,
                name: published.name.slice(0, 64),
                description: '',
                difficulty: dbDifficulty,
                visibility: 'public',
                level_data: published
              }).select('id').single();
              if (error || !data) {
                setToast({ title: 'PUBLISH FAILED', message: error?.message || 'Could not publish this level.' });
                return;
              }
              const savedLevel = { ...published, id: data.id };
              setGlobalServerLevels(current => [savedLevel, ...current]);
              setToast({ title: 'LEVEL PUBLISHED', message: 'Your level is now in the community browser.' });
              setGameState('ONLINE_BROWSER');
          }}
        />
      )}

      {gameState === 'LEVEL_SELECT' && (
        <LevelSelectView 
          levels={levels} settings={settings} 
          onSelect={l => { setSelectedLevel(l); setGameState('PLAYING'); }}
          onCreate={() => { setSelectedLevel(null); setGameState('EDITING'); }}
          onGenerateAI={() => {}}
          onDelete={id => setLevels(levels.filter(l => l.id !== id))}
          onBack={() => setGameState('MENU')}
        />
      )}

      {gameState === 'PLAYING' && selectedLevel && (
        <GameView 
          level={selectedLevel} settings={settings}
          onExit={() => setGameState('LEVEL_SELECT')}
          onDeath={() => setSettings(s => ({ ...s, stats: { ...s.stats, totalDeaths: s.stats.totalDeaths + 1 } }))}
          onFinish={() => {
            setSettings(s => ({ ...s, stats: { ...s.stats, levelsCompleted: s.stats.levelsCompleted + 1 } }));
            setGameState('LEVEL_SELECT');
          }}
          onUpdateSettings={setSettings}
          onOpenSettings={() => setGameState('SETTINGS')}
        />
      )}

      {/* Online/Social Views */}
      {gameState === 'ONLINE_BROWSER' && <OnlineMenuView publishedLevels={globalServerLevels} settings={settings} onSelect={l => { setSelectedLevel(l); setGameState('LEVEL_PAGE'); }} onBack={() => setGameState('MENU')} onSocial={() => setGameState('SOCIAL')} onDaily={() => setGameState('DAILY')} onWeekly={() => setGameState('WEEKLY')} onEvents={() => setGameState('EVENTS')} onMapPacks={() => setGameState('MAP_PACKS')} onTheMap={() => setGameState('THE_MAP')} onGauntlets={() => setGameState('GAUNTLETS')} onDemonList={() => setGameState('DEMON_LIST')} onTournaments={() => setGameState('RANKED_LOBBY')} onOpenBattlepass={() => setGameState('BATTLEPASS')} onOpenLeaderboard={() => setGameState('GLOBAL_LEADERBOARD')} />}
      {gameState === 'LEVEL_PAGE' && selectedLevel && <LevelPageView level={selectedLevel} settings={settings} onPlay={() => setGameState('PLAYING')} onEdit={() => setGameState('EDITING')} onBack={() => setGameState('ONLINE_BROWSER')} onAddComment={() => {}} onRate={() => {}} onModRate={() => {}} onDeleteComment={() => {}} onSendLevel={() => {}} onDirectDownload={() => {}} />}
      
      {/* Settings / Profile */}
      {gameState === 'SETTINGS' && <SettingsView settings={settings} onUpdate={setSettings} onBack={() => setGameState('MENU')} onVault={() => { setVaultReturn('SETTINGS'); setGameState('VAULT'); }} />}
      {gameState === 'PROFILE' && <ProfileView settings={settings} viewingUser={settings.user} onUpdate={setSettings} onBack={() => setGameState('MENU')} onViewShards={() => setGameState('SHARDS')} />}
      {gameState === 'SOCIAL' && <SocialView settings={settings} onUpdate={setSettings} onBack={() => setGameState('MENU')} onViewProfile={() => {}} onSendMessage={() => {}} />}
      
      {/* Mini-Hubs */}
      {gameState === 'SHOP_HUB' && <ShopHubView settings={settings} onSelectShop={t => { setActiveShop(t); setGameState('SHOP'); }} onOpenTreasure={() => setGameState('TREASURE_ROOM')} onOpenShards={() => setGameState('SHARDS')} onBack={() => setGameState('MENU')} />}
      {gameState === 'SHOP' && <ShopView settings={settings} shopType={activeShop} onUpdate={setSettings} onBack={() => setGameState('SHOP_HUB')} onNotify={handleNotify} />}
      {gameState === 'ACHIEVEMENTS' && <AchievementView settings={settings} onUpdate={setSettings} onBack={() => setGameState('MENU')} />}
      {gameState === 'RANKED_LOBBY' && <RankedLobbyView settings={settings} levels={globalServerLevels} onSelect={l => { setSelectedLevel(l); setGameState('PLAYING'); }} onBack={() => setGameState('MENU')} />}
      {gameState === 'SKILL_TESTER' && <SkillTesterView settings={settings} onUpdateSettings={setSettings} onBack={() => setGameState('MENU')} />}
      {gameState === 'TOWER' && <TowerView towerId={activeTowerId} levels={globalServerLevels} settings={settings} onSelect={l => { setSelectedLevel(l); setGameState('PLAYING'); }} onBack={() => setGameState('MENU')} />}
      {gameState === 'MULTIPLAYER_LOBBY' && <MultiplayerLobbyView levels={levels.length ? levels : INITIAL_LEVELS} settings={settings} onBack={() => setGameState('MENU')} onJoinRoom={l => { setSelectedLevel(l); setGameState('PLAYING'); }} onJoinCollab={l => { if (l) setSelectedLevel(l); setGameState('MULTIPLAYER_EDITING'); }} onNotify={handleNotify} />}

      {/* Screens that were imported but never rendered */}
      {gameState === 'MOD_CENTER' && <ModView settings={settings} onUpdate={setSettings} onBack={() => setGameState('MENU')} onNotify={handleNotify} />}
      {gameState === 'PARTNER_DASHBOARD' && <PartnerDashboardView settings={settings} onUpdateSettings={setSettings} onBack={() => setGameState('MENU')} onNotify={handleNotify} />}
      {gameState === 'BATTLEPASS' && <BattlepassView settings={settings} onUpdate={setSettings} onBack={() => setGameState('ONLINE_BROWSER')} onNotify={handleNotify} />}
      {gameState === 'GLOBAL_LEADERBOARD' && <GlobalLeaderboardView settings={settings} onBack={() => setGameState('ONLINE_BROWSER')} onViewProfile={() => {}} />}
      {gameState === 'DEMON_LIST' && <DemonListView settings={settings} onBack={() => setGameState('ONLINE_BROWSER')} onSelectLevel={l => { setSelectedLevel(l); setGameState('LEVEL_PAGE'); }} />}
      {gameState === 'MAP_PACKS' && <MapPacksView levels={levels} settings={settings} onUpdateSettings={setSettings} onSelectLevel={l => { setSelectedLevel(l); setGameState('PLAYING'); }} onBack={() => setGameState('ONLINE_BROWSER')} />}
      {gameState === 'THE_MAP' && <TheMapView levels={levels} settings={settings} onSelectLevel={l => { setSelectedLevel(l); setGameState('PLAYING'); }} onBack={() => setGameState('ONLINE_BROWSER')} onOpenVault={() => { setVaultReturn('THE_MAP'); setGameState('VAULT'); }} />}
      {gameState === 'GAUNTLETS' && <GauntletsView levels={levels} settings={settings} onSelectLevel={l => { setSelectedLevel(l); setGameState('PLAYING'); }} onBack={() => setGameState('ONLINE_BROWSER')} />}
      {(gameState === 'DAILY' || gameState === 'WEEKLY' || gameState === 'EVENTS') && <SpecialLevelsView type={gameState} levels={levels} settings={settings} onUpdateSettings={setSettings} onSelectLevel={l => { setSelectedLevel(l); setGameState('PLAYING'); }} onBack={() => setGameState('ONLINE_BROWSER')} />}
      {gameState === 'VAULT' && <VaultView onBack={() => setGameState(vaultReturn)} onCode={handleVaultCode} />}
      {gameState === 'MULTIPLAYER_EDITING' && selectedLevel && <MultiplayerEditorView level={selectedLevel} settings={settings} onSave={handleEditorSave} onExit={() => setGameState('MULTIPLAYER_LOBBY')} onTest={() => setGameState('PLAYING')} />}

      {toast && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[999] bg-zinc-900 border border-white/20 text-white rounded-2xl px-6 py-3 shadow-2xl text-center pointer-events-none">
          <div className="text-xs font-black uppercase tracking-widest">{toast.title}</div>
          {toast.message && <div className="text-[10px] text-zinc-400 mt-1">{toast.message}</div>}
          {!!toast.reward && <div className="text-[10px] text-yellow-400 mt-1">+{toast.reward}</div>}
        </div>
      )}
      {gameState === 'SHARDS' && <ShardsView settings={settings} onUpdate={setSettings} onBack={() => setGameState('PROFILE')} onNotify={handleNotify} />}
      {gameState === 'TREASURE_ROOM' && <TreasureRoomView settings={settings} onUpdate={setSettings} onBack={() => setGameState('SHOP_HUB')} onNotify={handleNotify} />}
    </div>
  );
};

export default App;
