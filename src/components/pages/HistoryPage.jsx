import React from 'react';
import { X, Trash2 } from 'lucide-react';
import { MOOD_TAGS } from '../../constants';
import { getThemeClasses, getMoodColorClasses } from '../../utils/themePalette';

export default function HistoryPage({ 
  theme, 
  onBack, 
  complaints,
  onDelete,
  onAddNew 
}) {
  const { bg, card, text, textSecondary, border, cardSolid } = getThemeClasses(theme);
  const isDark = theme === 'dark';

  const getMoodById = (moodId) => {
    return MOOD_TAGS.find(m => m.id === moodId) || null;
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleString('zh-CN', {
      month: 'numeric',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className={`fixed inset-0 ${bg} z-50 flex flex-col page-soft-fade`}>
      {/* 顶部 */}
      <div className={`relative z-10 flex items-center justify-between px-5 pt-16 pb-4 ${cardSolid} backdrop-blur-xl border-b ${border}`}>
        <button onClick={onBack} className="p-2">
          <X size={22} className="text-gray-400" />
        </button>
        <h2 className={`${text} font-medium`}>我的吐槽</h2>
        <div className="w-10" />
      </div>
      
      <div className="relative z-10 flex-1 overflow-y-auto px-6 py-5 pb-10">
        {(!complaints || complaints.length === 0) ? (
          <div className="flex flex-col items-center justify-center h-64">
            <div className="text-6xl mb-4 animate-bounce-gentle">📭</div>
            <p className={`${textSecondary} text-sm`}>还没有吐槽记录</p>
            <button 
              onClick={onAddNew} 
              className="mt-4 px-6 py-2.5 bg-gradient-to-r from-teal-400 to-blue-400 text-white rounded-full text-sm"
            >
              去倾诉
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {complaints.map((complaint, i) => {
              const mood = getMoodById(complaint.moodTag);
              const colors = mood ? getMoodColorClasses(complaint.moodTag) : { bg: 'bg-gray-50', text: 'text-gray-500' };
              
              return (
                <div
                  key={complaint.id} 
                  className={`p-5 rounded-[26px] ${card} shadow-md border ${border} animate-fade-up`}
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs text-gray-400">{formatDate(complaint.createdAt)}</span>
                    <div className="flex items-center gap-2">
                      {mood && (
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${colors.bg} ${colors.text}`}>
                          {mood.emoji}
                        </span>
                      )}
                      <button 
                        onClick={() => onDelete(complaint.id)}
                        className="p-1.5 rounded-full hover:bg-red-50 text-gray-300 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                  <p className={`${text} font-light leading-relaxed`}>{complaint.content}</p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
