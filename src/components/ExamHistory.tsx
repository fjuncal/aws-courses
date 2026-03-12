import React, { useState, useEffect } from 'react';
import { CheckCircle2, XCircle, Calendar, ArrowRight, ArrowLeft, AlertCircle, History, Trash2, Timer } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { Question } from '../questions';
import { ConfirmationModal } from './ConfirmationModal';

interface ExamRecord {
  id: string;
  score: number;
  total: number;
  passed: boolean;
  date: Date;
  details?: {
    questions: Question[];
    answers: Record<number, number>;
    timeSpent?: number;
  };
}

const formatTime = (seconds: number) => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
};

export default function ExamHistory() {
  const { user } = useAuth();
  const [history, setHistory] = useState<ExamRecord[]>([]);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [viewingHistoryDetails, setViewingHistoryDetails] = useState<ExamRecord | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isClearModalOpen, setIsClearModalOpen] = useState(false);
  const [recordToDelete, setRecordToDelete] = useState<string | null>(null);

  const loadHistory = async () => {
    if (!user) {
      setLoadingHistory(false);
      return;
    }
    
    try {
      const { data, error } = await supabase
        .from('exam_history')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (data) {
        setHistory(data.map((record: any) => ({
          id: record.id,
          score: record.score,
          total: record.total,
          passed: record.passed,
          date: new Date(record.created_at),
          details: record.details
        })));
      }
    } catch (error) {
      console.error("Error loading exam history:", error);
    } finally {
      setLoadingHistory(false);
    }
  };

  useEffect(() => {
    loadHistory();
  }, [user]);

  const clearHistory = async () => {
    setHistory([]);
    if (user) {
      try {
        const { error } = await supabase
          .from('exam_history')
          .delete()
          .eq('user_id', user.id);
        if (error) throw error;
      } catch (error) {
        console.error("Error clearing history:", error);
        loadHistory();
      }
    }
  };

  const deleteHistoryRecord = async (recordId: string) => {
    setHistory(prev => prev.filter(r => r.id !== recordId));
    if (user) {
      try {
        const { error } = await supabase
          .from('exam_history')
          .delete()
          .eq('id', recordId);
        if (error) throw error;
      } catch (error) {
        console.error("Error deleting history record:", error);
        loadHistory();
      }
    }
  };

  const handleDeleteClick = (e: React.MouseEvent, recordId: string) => {
    e.stopPropagation();
    setRecordToDelete(recordId);
    setIsDeleteModalOpen(true);
  };

  if (viewingHistoryDetails) {
    const record = viewingHistoryDetails;
    const details = record.details;

    return (
      <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6">
        <button 
          onClick={() => setViewingHistoryDetails(null)}
          className="flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 font-medium mb-6 transition-colors"
        >
          <ArrowLeft size={20} />
          Back to History
        </button>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 sm:p-8 mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">Exam Details</h1>
              <div className="text-slate-500 dark:text-slate-400 flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <Calendar size={16} />
                  {record.date.toLocaleDateString()} at {record.date.toLocaleTimeString()}
                </div>
                {details?.timeSpent !== undefined && (
                  <div className="flex items-center gap-1.5">
                    <Timer size={16} />
                    {formatTime(details.timeSpent)}
                  </div>
                )}
              </div>
            </div>
            <div className={`px-4 py-2 rounded-xl border-2 flex items-center gap-2 ${record.passed ? 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400' : 'bg-red-50 dark:bg-red-500/10 border-red-200 dark:border-red-800 text-red-700 dark:text-red-400'}`}>
              {record.passed ? <CheckCircle2 size={24} /> : <XCircle size={24} />}
              <div>
                <div className="font-bold text-lg leading-none">{record.score} / {record.total}</div>
                <div className="text-xs font-medium uppercase tracking-wider">{record.passed ? 'Passed' : 'Failed'}</div>
              </div>
            </div>
          </div>

          {!details ? (
            <div className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-center text-slate-500 dark:text-slate-400">
              <AlertCircle size={32} className="mx-auto mb-3 text-slate-400 dark:text-slate-600" />
              <p className="font-medium text-slate-700 dark:text-slate-300 mb-1">Detailed history not available</p>
              <p className="text-sm">This exam was taken before the detailed history feature was added, or the database column is missing.</p>
            </div>
          ) : (
            <div className="space-y-8 mt-8">
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 border-b border-slate-200 dark:border-slate-800 pb-4">Question Review</h2>
              {details.questions.map((q, index) => {
                const userAnswer = details.answers[index];
                const isCorrect = userAnswer === q.correctAnswer;
                
                return (
                  <div key={index} className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
                    <div className="flex items-start gap-3 mb-4">
                      <div className={`mt-1 shrink-0 ${isCorrect ? 'text-emerald-500' : 'text-red-500'}`}>
                        {isCorrect ? <CheckCircle2 size={20} /> : <XCircle size={20} />}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-500 dark:text-slate-400 mb-1">Question {index + 1}</div>
                        <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100">{q.text}</h3>
                      </div>
                    </div>
                    
                    <div className="space-y-2 ml-8">
                      {q.options.map((opt, optIndex) => {
                        const isUserChoice = userAnswer === optIndex;
                        const isActualCorrect = q.correctAnswer === optIndex;
                        
                        let style = "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400";
                        if (isActualCorrect) {
                          style = "bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-400 font-medium";
                        } else if (isUserChoice && !isActualCorrect) {
                          style = "bg-red-50 dark:bg-red-500/10 border-red-200 dark:border-red-800 text-red-800 dark:text-red-400";
                        }
                        
                        return (
                          <div key={optIndex} className={`p-3 rounded-lg border flex items-center gap-3 ${style}`}>
                            <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${isActualCorrect ? 'border-emerald-500 bg-emerald-500' : isUserChoice ? 'border-red-500 bg-red-500' : 'border-slate-300 dark:border-slate-600'}`}>
                              {isActualCorrect && <CheckCircle2 size={10} className="text-white" />}
                              {isUserChoice && !isActualCorrect && <XCircle size={10} className="text-white" />}
                            </div>
                            <span className="text-sm">{opt}</span>
                          </div>
                        );
                      })}
                    </div>
                    
                    <div className="mt-4 ml-8 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/30 rounded-lg text-sm text-blue-800 dark:text-blue-400">
                      <span className="font-bold">Explanation:</span> {q.explanation}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-2 flex items-center gap-3">
            <History className="text-orange-500" size={32} />
            Exam History
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            Review your past exam attempts and detailed results.
          </p>
        </div>
        {history.length > 0 && (
          <button 
            onClick={() => setIsClearModalOpen(true)}
            className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 font-medium transition-colors bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-2 rounded-lg shadow-sm hover:border-red-200 dark:hover:border-red-900/30 hover:bg-red-50 dark:hover:bg-red-900/20"
          >
            <Trash2 size={16} />
            Clear History
          </button>
        )}
      </div>

      {loadingHistory ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
        </div>
      ) : history.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-12 text-center shadow-sm">
          <div className="bg-slate-50 dark:bg-slate-800/50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <History className="text-slate-400 dark:text-slate-600" size={40} />
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">No History Yet</h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            You haven't taken any practice exams yet. Once you complete an exam, your results and detailed review will appear here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {history.map((record) => (
            <div 
              key={record.id} 
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-orange-300 dark:hover:border-orange-500 rounded-2xl p-6 flex flex-col shadow-sm hover:shadow-md transition-all text-left group relative"
            >
              <div 
                className="absolute inset-0 cursor-pointer z-0" 
                onClick={() => setViewingHistoryDetails(record)}
              />
              <div className="flex items-center justify-between w-full mb-4 relative z-10 pointer-events-none">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${record.passed ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400' : 'bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400'}`}>
                  {record.passed ? <CheckCircle2 size={24} /> : <XCircle size={24} />}
                </div>
                <div className={`text-sm font-bold px-3 py-1 rounded-full ${record.passed ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400' : 'bg-red-50 dark:bg-red-500/10 text-red-700 dark:text-red-400'}`}>
                  {record.passed ? 'Passed' : 'Failed'}
                </div>
              </div>
              
              <div className="mb-4 relative z-10 pointer-events-none">
                <div className="font-bold text-2xl text-slate-900 dark:text-slate-100 mb-1">
                  {record.score} / {record.total}
                </div>
                <div className="text-slate-500 dark:text-slate-400 font-medium flex items-center gap-3">
                  <span>{Math.round((record.score / record.total) * 100)}% Score</span>
                  {record.details?.timeSpent !== undefined && (
                    <span className="flex items-center gap-1">
                      <Timer size={14} />
                      {formatTime(record.details.timeSpent)}
                    </span>
                  )}
                </div>
              </div>
              
              <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between w-full relative z-10">
                <div className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1.5 pointer-events-none">
                  <Calendar size={14} />
                  {record.date.toLocaleDateString()}
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={(e) => handleDeleteClick(e, record.id)}
                    className="p-2 text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                    title="Delete record"
                  >
                    <Trash2 size={16} />
                  </button>
                  <div 
                    className="text-orange-500 font-medium text-sm flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                    onClick={() => setViewingHistoryDetails(record)}
                  >
                    View Details <ArrowRight size={14} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      <ConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setRecordToDelete(null);
        }}
        onConfirm={() => recordToDelete && deleteHistoryRecord(recordToDelete)}
        title="Delete Exam Record"
        message="Are you sure you want to delete this exam record? This action cannot be undone."
        confirmText="Delete"
        variant="danger"
      />

      <ConfirmationModal
        isOpen={isClearModalOpen}
        onClose={() => setIsClearModalOpen(false)}
        onConfirm={clearHistory}
        title="Clear All History"
        message="Are you sure you want to clear your entire exam history? This will permanently delete all your previous results."
        confirmText="Clear All"
        variant="danger"
      />
    </div>
  );
}
