import React, { useState, useEffect } from 'react';
import { Menu, X, BookOpen, ChevronRight, Search, CheckCircle2, PlayCircle, Trash2, LogOut, History, ArrowLeft } from 'lucide-react';
import { domains, Section } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import PracticeExam from './PracticeExam';
import ExamHistory from './ExamHistory';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { ThemeToggle } from './ThemeToggle';

export default function Layout({ onBackToCourses }: { onBackToCourses: () => void }) {
  const { user, logout } = useAuth();
  const [currentView, setCurrentView] = useState<'study' | 'exam' | 'history'>('study');
  const [activeSectionId, setActiveSectionId] = useState<string>(domains[0].sections[0].id);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [completedSections, setCompletedSections] = useState<Set<string>>(new Set());
  const [isClearModalOpen, setIsClearModalOpen] = useState(false);

  // Load progress from Supabase
  useEffect(() => {
    if (!user) return;
    
    const loadProgress = async () => {
      try {
        const { data, error } = await supabase
          .from('user_progress')
          .select('completed_sections')
          .eq('user_id', user.id)
          .single();
          
        if (data && data.completed_sections) {
          setCompletedSections(new Set(data.completed_sections));
        }
      } catch (error) {
        console.error("Error loading progress:", error);
      }
    };
    
    loadProgress();
  }, [user]);

  const toggleCompletion = async (id: string) => {
    const newCompleted = new Set(completedSections);
    if (newCompleted.has(id)) {
      newCompleted.delete(id);
    } else {
      newCompleted.add(id);
    }
    setCompletedSections(newCompleted);
    
    if (user) {
      try {
        await supabase
          .from('user_progress')
          .upsert({ 
            user_id: user.id, 
            completed_sections: Array.from(newCompleted) 
          });
      } catch (error) {
        console.error("Error saving progress:", error);
      }
    }
  };

  const confirmClearProgress = async () => {
    setCompletedSections(new Set());
    setIsClearModalOpen(false);
    
    if (user) {
      try {
        const { error } = await supabase
          .from('user_progress')
          .upsert({ 
            user_id: user.id, 
            completed_sections: [] 
          });
          
        if (error) {
          console.error("Error clearing progress:", error);
        }
      } catch (error) {
        console.error("Error clearing progress:", error);
      }
    }
  };

  const activeDomain = domains.find(d => d.sections.some(s => s.id === activeSectionId)) || domains[0];
  const activeSection = activeDomain.sections.find(s => s.id === activeSectionId) || activeDomain.sections[0];

  const filteredDomains = domains.map(domain => ({
    ...domain,
    sections: domain.sections.filter(section => 
      section.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      domain.title.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(domain => domain.sections.length > 0);

  const totalSections = domains.reduce((acc, domain) => acc + domain.sections.length, 0);
  const progressPercentage = Math.round((completedSections.size / totalSections) * 100);

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 font-sans text-slate-900 dark:text-slate-100 overflow-hidden transition-colors duration-300">
      
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 z-50 flex items-center justify-between px-4">
        <div className="flex items-center gap-2 font-bold text-slate-800 dark:text-slate-100">
          <div className="bg-orange-500 text-white p-1.5 rounded-lg">
            <BookOpen size={20} />
          </div>
          Certification Hub
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-slate-600 dark:text-slate-400">
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Sidebar */}
      <AnimatePresence>
        {(isMobileMenuOpen || window.innerWidth >= 1024) && (
          <motion.aside 
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
            className={`
              fixed lg:static inset-y-0 left-0 z-40
              w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col h-full
              ${isMobileMenuOpen ? 'mt-16 h-[calc(100vh-4rem)]' : ''}
            `}
          >
            {/* Sidebar Header (Desktop) */}
            <div className="hidden lg:flex h-16 items-center justify-between px-6 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="bg-orange-500 text-white p-2 rounded-xl shadow-sm">
                  <BookOpen size={20} />
                </div>
                <div className="font-bold text-slate-800 dark:text-slate-100 tracking-tight">Certification Hub</div>
              </div>
              <ThemeToggle />
            </div>

            {/* Search and Progress */}
            <div className="p-5 border-b border-slate-100 dark:border-slate-800">
              <button
                onClick={onBackToCourses}
                className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-xl font-medium text-sm text-orange-600 dark:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-500/10 transition-colors mb-4 border border-orange-200 dark:border-orange-500/20"
              >
                <ArrowLeft size={16} />
                Back to Courses
              </button>

              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" size={16} />
                <input 
                  type="text" 
                  placeholder="Search topics..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all dark:text-slate-100 dark:placeholder-slate-500"
                />
              </div>
              
              <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
                <span>Your Progress</span>
                <div className="flex items-center gap-3">
                  <span>{progressPercentage}%</span>
                  {completedSections.size > 0 && (
                    <button 
                      onClick={() => setIsClearModalOpen(true)} 
                      className="text-slate-400 hover:text-red-500 transition-colors" 
                      title="Clear Progress"
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              </div>
              <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mb-4">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercentage}%` }}
                  className="h-full bg-emerald-500 rounded-full"
                />
              </div>

              {/* Exam History Button */}
              <button
                onClick={() => {
                  setCurrentView('history');
                  setIsMobileMenuOpen(false);
                }}
                className={`
                  w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold transition-all shadow-sm mb-3
                  ${currentView === 'history' 
                    ? 'bg-orange-500 text-white shadow-orange-500/20' 
                    : 'bg-slate-900 text-white hover:bg-slate-800'}
                `}
              >
                <History size={18} />
                Exam History
              </button>

              {/* Practice Exam Button */}
              <button
                onClick={() => {
                  setCurrentView('exam');
                  setIsMobileMenuOpen(false);
                }}
                className={`
                  w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold transition-all shadow-sm mb-3
                  ${currentView === 'exam' 
                    ? 'bg-orange-500 text-white shadow-orange-500/20' 
                    : 'bg-slate-900 text-white hover:bg-slate-800'}
                `}
              >
                <PlayCircle size={18} />
                Practice Exam
              </button>
              
              <button
                onClick={logout}
                className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-xl font-medium text-sm text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <LogOut size={16} />
                Sign Out
              </button>
            </div>

            {/* Navigation */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6 custom-scrollbar">
              {filteredDomains.map((domain) => (
                <div key={domain.id}>
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-3 px-2">
                    <domain.icon size={14} />
                    {domain.title}
                  </div>
                  <div className="space-y-1">
                    {domain.sections.map((section) => {
                      const isActive = activeSectionId === section.id && currentView === 'study';
                      const isCompleted = completedSections.has(section.id);
                      return (
                        <button
                          key={section.id}
                          onClick={() => {
                            setActiveSectionId(section.id);
                            setCurrentView('study');
                            setIsMobileMenuOpen(false);
                          }}
                          className={`
                            w-full text-left px-3 py-2.5 rounded-lg text-sm transition-all flex items-center justify-between group
                            ${isActive 
                              ? 'bg-orange-50 dark:bg-orange-500/10 text-orange-700 dark:text-orange-400 font-medium' 
                              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100'}
                          `}
                        >
                          <span className="truncate pr-2">{section.title.split(' ').slice(1).join(' ')}</span>
                          {isCompleted && <CheckCircle2 size={14} className={isActive ? 'text-orange-500' : 'text-emerald-500'} />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
              {filteredDomains.length === 0 && (
                <div className="text-center text-slate-500 dark:text-slate-400 text-sm py-8">
                  No topics found for "{searchQuery}"
                </div>
              )}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden bg-white dark:bg-slate-900 lg:bg-slate-50/50 dark:lg:bg-slate-950/50 pt-16 lg:pt-0">
        
        {/* Clear Progress Modal */}
        <AnimatePresence>
          {isClearModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl max-w-md w-full p-6 border border-slate-200 dark:border-slate-800"
              >
                <div className="flex items-center gap-3 text-red-600 mb-4">
                  <div className="bg-red-100 dark:bg-red-900/30 p-2 rounded-full">
                    <Trash2 size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">Clear Progress?</h3>
                </div>
                <p className="text-slate-600 dark:text-slate-400 mb-6">
                  Are you sure you want to clear all your study progress? This action cannot be undone.
                </p>
                <div className="flex justify-end gap-3">
                  <button
                    onClick={() => setIsClearModalOpen(false)}
                    className="px-4 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg font-medium transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={confirmClearProgress}
                    className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors shadow-sm"
                  >
                    Yes, Clear Progress
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {currentView === 'exam' ? (
          <div className="flex-1 overflow-y-auto">
            <PracticeExam />
          </div>
        ) : currentView === 'history' ? (
          <div className="flex-1 overflow-y-auto">
            <ExamHistory />
          </div>
        ) : (
          <>
            {/* Content Header */}
            <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 lg:px-10 py-5 lg:py-8 flex-shrink-0">
              <div className="max-w-4xl mx-auto">
                <div className="flex items-center gap-2 text-sm font-medium text-orange-600 dark:text-orange-400 mb-3">
                  <activeDomain.icon size={16} />
                  <span>{activeDomain.title}</span>
                  <ChevronRight size={14} className="text-slate-400 dark:text-slate-600 mx-1" />
                  <span className="text-slate-500 dark:text-slate-400 truncate">{activeSection.title}</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-slate-100 tracking-tight leading-tight">
                    {activeSection.title.split(' ').slice(1).join(' ')}
                  </h1>
                  <button 
                    onClick={() => toggleCompletion(activeSection.id)}
                    className={`
                      flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all shrink-0 self-start sm:self-auto
                      ${completedSections.has(activeSection.id) 
                        ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 dark:hover:bg-emerald-500/20' 
                        : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-slate-100 shadow-sm'}
                    `}
                  >
                    <CheckCircle2 size={16} className={completedSections.has(activeSection.id) ? 'text-emerald-500' : 'text-slate-400 dark:text-slate-500'} />
                    {completedSections.has(activeSection.id) ? 'Completed' : 'Mark Complete'}
                  </button>
                </div>
              </div>
            </header>

            {/* Scrollable Content Area */}
            <div className="flex-1 overflow-y-auto p-6 lg:p-10 scroll-smooth custom-scrollbar">
              <div className="max-w-4xl mx-auto">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSection.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="pb-20"
                  >
                    <div className="prose prose-slate dark:prose-invert max-w-none">
                      {activeSection.content}
                    </div>
                    
                    {/* Bottom Navigation */}
                    <div className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center">
                      {/* Find previous section */}
                      {(() => {
                        const allSections = domains.flatMap(d => d.sections);
                        const currentIndex = allSections.findIndex(s => s.id === activeSection.id);
                        const prev = allSections[currentIndex - 1];
                        const next = allSections[currentIndex + 1];
                        
                        return (
                          <>
                            {prev ? (
                              <button 
                                onClick={() => setActiveSectionId(prev.id)}
                                className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 text-sm font-medium flex items-center gap-1 transition-colors"
                              >
                                &larr; Previous Topic
                              </button>
                            ) : <div></div>}
                            
                            {next ? (
                              <button 
                                onClick={() => {
                                  if (!completedSections.has(activeSection.id)) {
                                    toggleCompletion(activeSection.id);
                                  }
                                  setActiveSectionId(next.id);
                                }}
                                className="bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-900 px-5 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 shadow-sm"
                              >
                                Next Topic &rarr;
                              </button>
                            ) : (
                              <div className="text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-2">
                                <CheckCircle2 size={18} /> Course Completed!
                              </div>
                            )}
                          </>
                        );
                      })()}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
