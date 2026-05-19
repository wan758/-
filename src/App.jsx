import React, { useState, useCallback, useEffect } from 'react';
import SplashScreen from './components/pages/SplashScreen';
import HomePage from './components/pages/HomePage';
import VentPage from './components/pages/VentPage';
import FeedbackPage from './components/pages/FeedbackPage';
import HistoryPage from './components/pages/HistoryPage';
import HealingHubPage from './components/pages/HealingHubPage';
import MePage from './components/pages/MePage';
import EmojiStickersPage from './components/pages/EmojiStickersPage';
import LoginPage from './components/pages/LoginPage';
import PetHomePage from './components/pages/PetHomePage';
import PetSelectPage from './components/pages/PetSelectPage';
import GardenPage from './components/pages/GardenPage';
import BottomNav from './components/BottomNav';
import FloatingParticles from './components/FloatingParticles';
import { ROUTES } from './constants';
import { useHealingData, useTheme, useSound } from './hooks/useHealingData';
import { getAIResponse } from './lib/healingApi';

function App() {
  // 核心状态
  const [currentPage, setCurrentPage] = useState(ROUTES.SPLASH);
  const [fontScale, setFontScale] = useState(100);
  const [aiResponse, setAiResponse] = useState('');
  const [ventOptions, setVentOptions] = useState({});

  // 数据钩子
  const data = useHealingData();
  const { theme, toggleTheme } = useTheme();
  const { soundEnabled, toggleSound } = useSound();

  const {
    isLoading,
    petStatus,
    complaints,
    healingValue,
    addComplaint,
    deleteComplaint,
    clearAllData,
    addHealingPoints,
    fetchRandomComplaintForComfort,
    dailyEncouragement,
    isAuthAnonymous,
    authUser,
    signOutUser,
  } = data;

  // 字体缩放逻辑
  useEffect(() => {
    document.documentElement.style.fontSize = `${fontScale}%`;
  }, [fontScale]);

  // 导航逻辑
  const navigateTo = useCallback((page, options = {}) => {
    if (!page) return;
    setCurrentPage(page);

    if (page === ROUTES.HEALING) {
      setTargetTab(options.tab != null ? options.tab : null);
    } else {
      setTargetTab(null);
    }

    if (page === ROUTES.VENT) {
      setVentOptions({ preselectedMood: options.preselectedMood ?? null });
    } else if (page !== ROUTES.VENT) {
      setVentOptions({});
    }
  }, []);

  const [targetTab, setTargetTab] = useState(null);

  // 渲染分发
  const renderPage = () => {
    switch (currentPage) {
      case ROUTES.SPLASH:
        return (
          <SplashScreen
            theme={theme}
            dataReady={!isLoading}
            onComplete={() => {
              // 强制从 localStorage 重新检查 pet_status，确保选宠后能读到最新类型
              const saved = localStorage.getItem('healing_pet_status');
              let setupComplete = petStatus?.setup_complete;
              if (saved) {
                try {
                  const p = JSON.parse(saved);
                  setupComplete = p.setup_complete;
                } catch(e){}
              }
              const next = setupComplete ? ROUTES.HOME : ROUTES.PET_SELECT;
              navigateTo(next);
            }}
          />
        );
      case ROUTES.HOME:
        return (
          <HomePage
            theme={theme}
            healingValue={healingValue}
            dailyEncouragement={
              dailyEncouragement ||
              '把烦恼写下来，今天也会是温柔的一天。'
            }
            onNavigate={navigateTo}
            onOpenVent={() => navigateTo(ROUTES.VENT)}
            onOpenPetShop={() => navigateTo(ROUTES.PET_SHOP)}
            petStatus={petStatus}
          />
        );
      case ROUTES.PET_SELECT:
        return (
          <PetSelectPage
            theme={theme}
            adoptPet={data.adoptPet}
            onDone={() => navigateTo(ROUTES.HOME)}
          />
        );
      case ROUTES.HEALING:
        return (
          <HealingHubPage
            theme={theme}
            complaints={complaints}
            onBurn={async () => {
              if (complaints.length === 0) return;
              await addHealingPoints(15, 'relief');
              for (const c of complaints) {
                await deleteComplaint(c.id);
              }
              alert('烦恼已烧除，治愈值 +15');
            }}
            onMatchComplaint={fetchRandomComplaintForComfort}
            onComfortSend={async (msg) => {
              await addHealingPoints(5, 'comfort');
            }}
            soundEnabled={soundEnabled}
            onToggleSound={toggleSound}
            initialTab={targetTab || 'relief'}
            onTabChange={() => setTargetTab(null)}
          />
        );
      case ROUTES.ME:
        return (
          <MePage
            theme={theme}
            healingValue={healingValue}
            complaintsCount={complaints?.length || 0}
            isAuthAnonymous={isAuthAnonymous}
            userEmail={authUser?.email || ''}
            onOpenHistory={() => navigateTo(ROUTES.HISTORY)}
            onOpenEmojis={() => navigateTo(ROUTES.EMOJIS)}
            onOpenLogin={() => navigateTo(ROUTES.LOGIN)}
            onSignOut={async () => {
              await signOutUser?.();
            }}
            onToggleTheme={toggleTheme}
            fontScale={fontScale}
            onChangeFontScale={setFontScale}
            onClearAll={clearAllData}
          />
        );
      case ROUTES.LOGIN:
        return (
          <LoginPage
            theme={theme}
            onBack={() => navigateTo(ROUTES.ME)}
            onLoginSuccess={() => navigateTo(ROUTES.ME)}
          />
        );
      case ROUTES.VENT:
        return (
          <VentPage
            theme={theme}
            preselectedMood={ventOptions.preselectedMood}
            onBack={() => navigateTo(ROUTES.HOME)}
            onSubmit={async (c, m) => {
              const res = await getAIResponse(m, c);
              setAiResponse(res);
              await addComplaint(c, m);
              navigateTo(ROUTES.FEEDBACK);
            }}
          />
        );
      case ROUTES.FEEDBACK:
        return (
          <FeedbackPage
            theme={theme}
            onBack={() => navigateTo(ROUTES.HOME)}
            aiResponse={aiResponse}
            onGoToRelief={() => navigateTo(ROUTES.HEALING, { tab: 'relief' })}
            onGoToComfort={() => navigateTo(ROUTES.HEALING, { tab: 'comfort' })}
            onVentAgain={() => navigateTo(ROUTES.VENT)}
          />
        );
      case ROUTES.HISTORY:
        return (
          <HistoryPage
            theme={theme}
            onBack={() => navigateTo(ROUTES.HOME)}
            complaints={complaints}
            onDelete={deleteComplaint}
            onAddNew={() => navigateTo(ROUTES.VENT)}
          />
        );
      case ROUTES.PET_SHOP:
        return (
          <PetHomePage
            layout="page"
            theme={theme}
            onBack={() => navigateTo(ROUTES.HOME)}
            petStatus={petStatus}
            healingValue={healingValue}
            equipPetItem={data.equipPetItem}
            purchasePetOutfitWithHealing={data.purchasePetOutfitWithHealing}
          />
        );
      case ROUTES.GARDEN:
        return (
          <GardenPage
            theme={theme}
            healingValue={healingValue}
          />
        );
      case ROUTES.EMOJIS:
        return (
          <EmojiStickersPage
            theme={theme}
            onBack={() => navigateTo(ROUTES.ME)}
          />
        );
      default:
        return (
          <div style={{ padding: '20px', textAlign: 'center' }}>
            <h2>页面丢失: {currentPage}</h2>
            <button onClick={() => navigateTo(ROUTES.SPLASH)}>返回首页</button>
          </div>
        );
    }
  };

  return (
    <div className="font-sans min-h-screen relative">
      {/* 梦幻马卡龙背景容器 */}
      <div className={`absolute inset-0 ${
        theme === 'dark' 
          ? 'bg-gradient-to-br from-[#1a1625] via-[#1c1a2d] to-[#15131f]' 
          : 'bg-gradient-to-br from-[#fef9f3] via-[#f8f6ff] to-[#f0fbf5]'
      }`} />
      
      {/* 漂浮粒子 */}
      <FloatingParticles theme={theme} />
      
      {/* 页面内容 */}
      <div className="relative z-10">{renderPage()}</div>
      
      {/* 底部导航 */}
      <BottomNav currentPage={currentPage} onNavigate={navigateTo} theme={theme} />
    </div>
  );
}

export default App;
