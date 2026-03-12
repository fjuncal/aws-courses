import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, AlertCircle, RefreshCw, ArrowRight, ArrowLeft, PlayCircle, Award, History, Calendar, Timer, Trash2 } from 'lucide-react';
import { questionBank, Question } from '../questions';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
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

const QUESTIONS_PER_EXAM = 65;
const EXAM_DURATION_MINUTES = 90;
const EXAM_DURATION_SECONDS = EXAM_DURATION_MINUTES * 60;
const PASSING_SCORE_PERCENTAGE = 0.7;

export default function PracticeExam() {
  const { user } = useAuth();
  const [examState, setExamState] = useState<'start' | 'playing' | 'results'>('start');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [score, setScore] = useState(0);
  const [history, setHistory] = useState<ExamRecord[]>([]);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [viewingHistoryDetails, setViewingHistoryDetails] = useState<ExamRecord | null>(null);
  const [timeLeft, setTimeLeft] = useState(EXAM_DURATION_SECONDS);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isClearModalOpen, setIsClearModalOpen] = useState(false);
  const [recordToDelete, setRecordToDelete] = useState<string | null>(null);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (examState === 'playing' && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (examState === 'playing' && timeLeft === 0) {
      finishExam();
    }
    return () => clearInterval(timer);
  }, [examState, timeLeft]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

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

  const startExam = () => {
    // Shuffle and pick 65 questions to simulate a real exam
    const shuffled = [...questionBank].sort(() => 0.5 - Math.random());
    setQuestions(shuffled.slice(0, QUESTIONS_PER_EXAM));
    setAnswers({});
    setCurrentQuestionIndex(0);
    setScore(0);
    setTimeLeft(EXAM_DURATION_SECONDS);
    setExamState('playing');
  };

  const handleAnswer = (optionIndex: number) => {
    // Only allow answering once per question
    if (answers[currentQuestionIndex] !== undefined) return;
    
    setAnswers(prev => ({
      ...prev,
      [currentQuestionIndex]: optionIndex
    }));
  };

  const finishExam = async () => {
    let calculatedScore = 0;
    questions.forEach((q, index) => {
      if (answers[index] === q.correctAnswer) {
        calculatedScore++;
      }
    });
    setScore(calculatedScore);
    setExamState('results');

    const timeSpent = EXAM_DURATION_SECONDS - timeLeft;

    // Save to Supabase
    if (user) {
      try {
        const { error } = await supabase
          .from('exam_history')
          .insert({
            user_id: user.id,
            score: calculatedScore,
            total: questions.length,
            passed: (calculatedScore / questions.length) >= PASSING_SCORE_PERCENTAGE,
            details: { questions, answers, timeSpent }
          });
          
        if (error) {
          if (error.code === 'PGRST204' || error.message?.includes('details')) {
            // Fallback without details if column doesn't exist
            await supabase
              .from('exam_history')
              .insert({
                user_id: user.id,
                score: calculatedScore,
                total: questions.length,
                passed: (calculatedScore / questions.length) >= PASSING_SCORE_PERCENTAGE
              });
            console.warn("Saved without details. Please add 'details' JSONB column to exam_history table.");
          } else {
            throw error;
          }
        }
        // Reload history in background
        loadHistory();
      } catch (error) {
        console.error("Error saving exam result:", error);
      }
    }
  };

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
        loadHistory(); // Reload if failed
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
        loadHistory(); // Reload if failed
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
          Back to Dashboard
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

  if (examState === 'start') {
    return (
      <div className="max-w-4xl mx-auto py-12 px-6">
        <div className="text-center mb-12">
          <div className="bg-orange-50 dark:bg-orange-500/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Award className="text-orange-500" size={40} />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-4">Practice Exam</h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg mb-8 max-w-xl mx-auto leading-relaxed">
            Test your knowledge with a {QUESTIONS_PER_EXAM}-question simulated exam pulled randomly from our robust database of certification questions. You need {PASSING_SCORE_PERCENTAGE * 100}% ({Math.ceil(QUESTIONS_PER_EXAM * PASSING_SCORE_PERCENTAGE)}/{QUESTIONS_PER_EXAM}) to pass.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 text-left max-w-2xl mx-auto">
            <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="text-slate-400 dark:text-slate-500 text-sm font-medium mb-1">Questions</div>
              <div className="text-2xl font-bold text-slate-800 dark:text-slate-100">{QUESTIONS_PER_EXAM}</div>
            </div>
            <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="text-slate-400 dark:text-slate-500 text-sm font-medium mb-1">Passing Score</div>
              <div className="text-2xl font-bold text-slate-800 dark:text-slate-100">{PASSING_SCORE_PERCENTAGE * 100}%</div>
            </div>
            <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="text-slate-400 dark:text-slate-500 text-sm font-medium mb-1">Time Limit</div>
              <div className="text-2xl font-bold text-slate-800 dark:text-slate-100">{EXAM_DURATION_MINUTES} mins</div>
            </div>
          </div>

          <button 
            onClick={startExam}
            className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all shadow-md hover:shadow-lg flex items-center gap-3 mx-auto"
          >
            <PlayCircle size={24} />
            Start Practice Exam
          </button>
        </div>

        {/* History Section */}
        <div className="max-w-2xl mx-auto border-t border-slate-200 dark:border-slate-800 pt-10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <History className="text-slate-400 dark:text-slate-500" size={20} />
              Your Exam History
            </h2>
            {history.length > 0 && (
              <button 
                onClick={() => setIsClearModalOpen(true)}
                className="text-sm text-slate-500 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 font-medium transition-colors"
              >
                Clear History
              </button>
            )}
          </div>
          
          {loadingHistory ? (
            <div className="text-center py-8 text-slate-500 dark:text-slate-400">Loading history...</div>
          ) : history.length === 0 ? (
            <div className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-center text-slate-500 dark:text-slate-400">
              You haven't taken any practice exams yet.
            </div>
          ) : (
            <div className="space-y-3">
              {history.map((record) => (
                <div 
                  key={record.id} 
                  className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-orange-300 dark:hover:border-orange-500 rounded-xl p-4 flex items-center justify-between shadow-sm hover:shadow-md transition-all group"
                >
                  <div 
                    className="flex items-center gap-4 flex-1 cursor-pointer"
                    onClick={() => setViewingHistoryDetails(record)}
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${record.passed ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400' : 'bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400'}`}>
                      {record.passed ? <CheckCircle2 size={20} /> : <XCircle size={20} />}
                    </div>
                    <div>
                      <div className="font-bold text-slate-900 dark:text-slate-100">
                        Score: {record.score} / {record.total} ({Math.round((record.score / record.total) * 100)}%)
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-3 mt-0.5">
                        <span className="flex items-center gap-1">
                          <Calendar size={12} />
                          {record.date.toLocaleDateString()} at {record.date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </span>
                        {record.details?.timeSpent !== undefined && (
                          <span className="flex items-center gap-1">
                            <Timer size={12} />
                            {formatTime(record.details.timeSpent)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 ml-4">
                    <div className={`text-sm font-bold px-3 py-1 rounded-full ${record.passed ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400' : 'bg-red-50 dark:bg-red-500/10 text-red-700 dark:text-red-400'}`}>
                      {record.passed ? 'Passed' : 'Failed'}
                    </div>
                    <button 
                      onClick={(e) => handleDeleteClick(e, record.id)}
                      className="p-2 text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                      title="Delete record"
                    >
                      <Trash2 size={16} />
                    </button>
                    <div 
                      className="p-2 text-slate-400 dark:text-slate-500 cursor-pointer"
                      onClick={() => setViewingHistoryDetails(record)}
                    >
                      <ArrowRight size={16} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (examState === 'playing') {
    const currentQuestion = questions[currentQuestionIndex];
    const userAnswer = answers[currentQuestionIndex];
    const hasAnswered = userAnswer !== undefined;
    const isCorrect = userAnswer === currentQuestion.correctAnswer;
    const isLastQuestion = currentQuestionIndex === questions.length - 1;

    return (
      <div className="max-w-3xl mx-auto py-8 px-4 sm:px-6">
        {/* Progress Bar & Timer */}
        <div className="mb-8">
          <div className="flex justify-between text-sm font-medium text-slate-500 dark:text-slate-400 mb-2 items-center">
            <span>Question {currentQuestionIndex + 1} of {questions.length}</span>
            <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full font-bold ${timeLeft < 300 ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'}`}>
              <Timer size={16} />
              {formatTime(timeLeft)}
            </div>
            <span>{Math.round(((currentQuestionIndex) / questions.length) * 100)}%</span>
          </div>
          <div className="h-2.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-orange-500 rounded-full"
              initial={{ width: `${((currentQuestionIndex) / questions.length) * 100}%` }}
              animate={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestionIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 sm:p-8 mb-8"
          >
            <div className="inline-block px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-bold uppercase tracking-wider rounded-full mb-4">
              {currentQuestion.domain}
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-6 leading-snug">
              {currentQuestion.text}
            </h2>
            
            <div className="space-y-3">
              {currentQuestion.options.map((option, index) => {
                const isSelected = userAnswer === index;
                const isActuallyCorrect = currentQuestion.correctAnswer === index;
                
                let buttonStyle = 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 text-slate-700 dark:text-slate-300';
                let dotStyle = 'border-slate-300 dark:border-slate-700';
                
                if (hasAnswered) {
                  if (isActuallyCorrect) {
                    buttonStyle = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-900 dark:text-emerald-400 font-medium';
                    dotStyle = 'border-emerald-500 bg-emerald-500';
                  } else if (isSelected) {
                    buttonStyle = 'border-red-500 bg-red-50 dark:bg-red-500/10 text-red-900 dark:text-red-400 font-medium';
                    dotStyle = 'border-red-500 bg-red-500';
                  } else {
                    buttonStyle = 'border-slate-200 dark:border-slate-800 opacity-50 cursor-not-allowed text-slate-500 dark:text-slate-600';
                    dotStyle = 'border-slate-200 dark:border-slate-800';
                  }
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    disabled={hasAnswered}
                    className={`
                      w-full text-left p-4 rounded-xl border-2 transition-all flex items-start gap-4
                      ${buttonStyle}
                    `}
                  >
                    <div className={`
                      w-6 h-6 rounded-full border-2 flex-shrink-0 flex items-center justify-center mt-0.5 transition-colors
                      ${dotStyle}
                    `}>
                      {hasAnswered && isActuallyCorrect && <CheckCircle2 size={14} className="text-white" />}
                      {hasAnswered && isSelected && !isActuallyCorrect && <XCircle size={14} className="text-white" />}
                    </div>
                    <span className="text-base">
                      {option}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Immediate Feedback Explanation */}
            {hasAnswered && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mt-6 p-5 rounded-xl border ${isCorrect ? 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-800' : 'bg-red-50 dark:bg-red-500/10 border-red-200 dark:border-red-800'}`}
              >
                <div className="flex items-center gap-2 mb-2 font-bold">
                  {isCorrect ? (
                    <span className="text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5"><CheckCircle2 size={20}/> Correct!</span>
                  ) : (
                    <span className="text-red-700 dark:text-red-400 flex items-center gap-1.5"><XCircle size={20}/> Incorrect</span>
                  )}
                </div>
                <p className="text-slate-800 dark:text-slate-300 text-sm leading-relaxed">
                  <strong>Explanation:</strong> {currentQuestion.explanation}
                </p>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setCurrentQuestionIndex(prev => Math.max(0, prev - 1))}
            disabled={currentQuestionIndex === 0}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-colors
              ${currentQuestionIndex === 0 
                ? 'text-slate-300 dark:text-slate-700 cursor-not-allowed' 
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
          >
            <ArrowLeft size={18} /> Previous
          </button>
          
          {isLastQuestion ? (
            <button
              onClick={finishExam}
              disabled={!hasAnswered}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium transition-colors
                ${!hasAnswered 
                  ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed' 
                  : 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-sm'}`}
            >
              Submit Exam <CheckCircle2 size={18} />
            </button>
          ) : (
            <button
              onClick={() => setCurrentQuestionIndex(prev => Math.min(questions.length - 1, prev + 1))}
              disabled={!hasAnswered}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium transition-colors
                ${!hasAnswered 
                  ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed' 
                  : 'bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-900 shadow-sm'}`}
            >
              Next <ArrowRight size={18} />
            </button>
          )}
        </div>
      </div>
    );
  }

  // Results State
  const percentage = Math.round((score / questions.length) * 100);
  const passed = percentage >= (PASSING_SCORE_PERCENTAGE * 100);
  const timeSpent = EXAM_DURATION_SECONDS - timeLeft;

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6">
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-8 mb-8 text-center">
        <div className={`w-24 h-24 rounded-full mx-auto flex items-center justify-center mb-4 ${passed ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400' : 'bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400'}`}>
          {passed ? <Award size={48} /> : <AlertCircle size={48} />}
        </div>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-2">
          {passed ? 'Congratulations! You Passed.' : 'Keep Studying! You Failed.'}
        </h2>
        <p className="text-slate-600 dark:text-slate-400 mb-8">
          You scored <strong className="text-slate-900 dark:text-slate-100">{score}</strong> out of <strong className="text-slate-900 dark:text-slate-100">{questions.length}</strong> ({percentage}%).
          <br />
          Time spent: <strong className="text-slate-900 dark:text-slate-100">{formatTime(timeSpent)}</strong>
        </p>
        
        <div className="flex justify-center gap-4">
          <button 
            onClick={() => setExamState('start')}
            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 px-6 py-3 rounded-xl font-medium transition-all shadow-sm flex items-center gap-2"
          >
            <History size={18} /> View History
          </button>
          <button 
            onClick={startExam}
            className="bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-900 px-6 py-3 rounded-xl font-medium transition-all shadow-sm flex items-center gap-2"
          >
            <RefreshCw size={18} /> Retake Exam
          </button>
        </div>
      </div>

      <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-6">Detailed Review</h3>
      <div className="space-y-6">
        {questions.map((q, index) => {
          const userAnswer = answers[index];
          const isCorrect = userAnswer === q.correctAnswer;
          
          return (
            <div key={index} className={`bg-white dark:bg-slate-900 rounded-xl border-l-4 p-6 shadow-sm ${isCorrect ? 'border-emerald-500' : 'border-red-500'}`}>
              <div className="flex items-start gap-3 mb-4">
                <div className="mt-1">
                  {isCorrect ? <CheckCircle2 className="text-emerald-500" size={24} /> : <XCircle className="text-red-500" size={24} />}
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">Question {index + 1}</div>
                  <h4 className="text-lg font-medium text-slate-900 dark:text-slate-100">{q.text}</h4>
                </div>
              </div>
              
              <div className="ml-9 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-1">Your Answer</div>
                    <div className={`font-medium ${isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}`}>
                      {q.options[userAnswer]}
                    </div>
                  </div>
                  {!isCorrect && (
                    <div className="bg-emerald-50 dark:bg-emerald-500/10 p-4 rounded-lg border border-emerald-100 dark:border-emerald-900/30">
                      <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase mb-1">Correct Answer</div>
                      <div className="font-medium text-emerald-800 dark:text-emerald-300">
                        {q.options[q.correctAnswer]}
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-100 dark:border-blue-900/30 text-blue-900 dark:text-blue-400 text-sm leading-relaxed">
                  <strong>Explanation:</strong> {q.explanation}
                </div>
              </div>
            </div>
          );
        })}
      </div>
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
