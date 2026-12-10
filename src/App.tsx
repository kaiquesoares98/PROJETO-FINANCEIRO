/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ScreenId } from './data/wealthData';
import { LoginScreen } from './components/LoginScreen';
import { LayoutShell } from './components/LayoutShell';
import { OverviewScreen } from './components/OverviewScreen';
import { InvestmentsScreen } from './components/InvestmentsScreen';
import { FinancialControlScreen } from './components/FinancialControlScreen';
import { PlanningScreen } from './components/PlanningScreen';
import { AiIntelligenceScreen } from './components/AiIntelligenceScreen';
import { SettingsScreen } from './components/SettingsScreen';

export default function App() {
  // Prioritize Tela 2 (Visão geral) on initial load while keeping Tela 1 (Login) one click away
  const [activeScreen, setActiveScreen] = useState<ScreenId>('overview');

  if (activeScreen === 'login') {
    return <LoginScreen onLogin={() => setActiveScreen('overview')} />;
  }

  return (
    <LayoutShell activeScreen={activeScreen} onNavigate={setActiveScreen}>
      {activeScreen === 'overview' && <OverviewScreen onNavigate={setActiveScreen} />}
      {activeScreen === 'investments' && <InvestmentsScreen />}
      {activeScreen === 'financial' && <FinancialControlScreen />}
      {activeScreen === 'planning' && <PlanningScreen />}
      {activeScreen === 'ai' && <AiIntelligenceScreen onNavigate={setActiveScreen} />}
      {activeScreen === 'settings' && <SettingsScreen onNavigate={setActiveScreen} />}
    </LayoutShell>
  );
}
