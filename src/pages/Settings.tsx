import React from 'react';
import { useTranslation } from 'react-i18next';
import { Globe, Check } from 'lucide-react';

const Settings = () => {
    const { t, i18n } = useTranslation();

    const changeLanguage = (lng: string) => {
        i18n.changeLanguage(lng);
        localStorage.setItem('language', lng);
    };

    const languages = [
        { code: 'ru', name: t('common.russian'), flag: '🇷🇺' },
        { code: 'en', name: t('common.english'), flag: '🇬🇧' }
    ];

    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <h1 className="text-3xl font-bold text-white mb-2">{t('settings.title')}</h1>
                <p className="text-gray-400">{t('settings.subtitle')}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 overflow-hidden">
                    <div className="p-6 border-b border-white/10">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-primary-500/20 rounded-lg">
                                <Globe className="w-5 h-5 text-primary-400" />
                            </div>
                            <div>
                                <h2 className="text-lg font-semibold text-white">{t('settings.appearance')}</h2>
                                <p className="text-sm text-gray-400">{t('settings.language')}</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-6">
                        <label className="block text-sm font-medium text-gray-300 mb-3">
                            {t('settings.selectLanguage')}
                        </label>
                        <div className="space-y-2">
                            {languages.map((lang) => (
                                <button
                                    key={lang.code}
                                    onClick={() => changeLanguage(lang.code)}
                                    className={`w-full flex items-center justify-between p-3 rounded-lg transition-all duration-200 ${
                                        i18n.language === lang.code
                                            ? 'bg-primary-600/20 border border-primary-500/30 text-primary-400'
                                            : 'bg-gray-800/50 border border-white/10 text-gray-300 hover:bg-white/5'
                                    }`}
                                >
                                    <div className="flex items-center space-x-3">
                                        <span className="text-xl">{lang.flag}</span>
                                        <span>{lang.name}</span>
                                    </div>
                                    {i18n.language === lang.code && (
                                        <Check className="w-5 h-5 text-primary-400" />
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 overflow-hidden">
                    <div className="p-6 border-b border-white/10">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-gray-500/20 rounded-lg">
                                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <div>
                                <h2 className="text-lg font-semibold text-white">More Settings</h2>
                                <p className="text-sm text-gray-400">Additional settings coming soon</p>
                            </div>
                        </div>
                    </div>
                    <div className="p-6">
                        <p className="text-gray-500 text-sm text-center">
                            More settings will be added in future updates
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;