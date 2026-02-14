import React from 'react';
import { useGame } from '../context/GameContext';
import { Card } from './ui/Card';
import { Volume2, VolumeX, Info, Shield, HelpCircle } from 'lucide-react';

export const SettingsPanel: React.FC = () => {
  const { state, dispatch, resetGame } = useGame();

  const toggleSound = () => {
    dispatch({ type: 'TOGGLE_SOUND' });
  };

  const handleDeleteSave = () => {
    if (confirm("Are you sure you want to reset your progress? This cannot be undone.")) {
      resetGame();
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-gray-800">Settings</h2>

      {/* Preferences */}
      <Card title="Preferences">
        <div className="flex justify-between items-center py-2">
          <div className="flex items-center space-x-3">
             {state.settings.soundEnabled ? <Volume2 className="text-blue-600" /> : <VolumeX className="text-gray-400" />}
             <div>
               <p className="font-medium text-gray-800">Sound Effects</p>
               <p className="text-xs text-gray-500">Enable or disable game sounds</p>
             </div>
          </div>
          <button 
            onClick={toggleSound}
            className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 ease-in-out ${state.settings.soundEnabled ? 'bg-blue-600' : 'bg-gray-300'}`}
          >
            <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${state.settings.soundEnabled ? 'translate-x-6' : 'translate-x-0'}`}></div>
          </button>
        </div>
      </Card>

      {/* About Section */}
      <Card title="About & Credits">
        <div className="space-y-4">
          <div className="flex items-center space-x-3 bg-blue-50 p-3 rounded-lg border border-blue-100">
             <Info className="text-blue-600 flex-shrink-0" />
             <div>
               <h3 className="font-bold text-blue-900 text-sm">Business Simulator</h3>
               <p className="text-xs text-blue-700">by Aigamezo332-yt</p>
             </div>
          </div>

          <div className="space-y-2">
             <h4 className="font-semibold text-gray-700 text-sm flex items-center"><HelpCircle size={16} className="mr-2"/> How to Play</h4>
             <ul className="text-xs text-gray-600 space-y-1 list-disc list-inside ml-1">
               <li><strong>Buy Businesses:</strong> Go to the Biz tab. You can own multiple businesses at once to maximize profit.</li>
               <li><strong>Manage Staff:</strong> Hire employees to boost efficiency, but watch your salary expenses!</li>
               <li><strong>Upgrades:</strong> Purchase global upgrades to improve all your business operations.</li>
               <li><strong>Finance:</strong> Take loans if you need quick cash, but beware of interest rates.</li>
             </ul>
          </div>

          <div className="text-center pt-2">
            <p className="text-[10px] text-gray-400">Version 1.2.0 (Multi-Biz Update)</p>
          </div>
        </div>
      </Card>

      {/* Danger Zone */}
      <Card className="border-red-100 bg-red-50">
        <div className="space-y-3">
           <h3 className="text-red-800 font-bold text-sm flex items-center"><Shield size={16} className="mr-2"/> Data Management</h3>
           <p className="text-xs text-red-600">Resetting will delete all progress, money, and employees.</p>
           <button 
             onClick={handleDeleteSave}
             className="w-full py-2 bg-white border border-red-200 text-red-600 rounded-lg text-sm font-medium hover:bg-red-100 transition-colors"
           >
             Reset Game Progress
           </button>
        </div>
      </Card>
    </div>
  );
};