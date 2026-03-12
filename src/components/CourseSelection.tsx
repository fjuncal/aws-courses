import React from 'react';
import { Cloud, ArrowRight, BookOpen, Shield, Server, Database } from 'lucide-react';
import { motion } from 'motion/react';
import { ThemeToggle } from './ThemeToggle';
import { useAuth } from '../contexts/AuthContext';

interface Course {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  tag: string;
}

const courses: Course[] = [
  {
    id: 'aws-cloud-practitioner',
    title: 'AWS Certified Cloud Practitioner',
    description: 'Master the fundamentals of AWS Cloud, including core services, security, architecture, and pricing.',
    icon: <Cloud size={32} />,
    color: 'bg-orange-500',
    tag: 'CLF-C02'
  },
  {
    id: 'aws-solutions-architect',
    title: 'AWS Solutions Architect Associate',
    description: 'Learn how to design and deploy scalable, highly available, and fault-tolerant systems on AWS.',
    icon: <Server size={32} />,
    color: 'bg-blue-500',
    tag: 'Coming Soon'
  },
  {
    id: 'aws-developer-associate',
    title: 'AWS Certified Developer Associate',
    description: 'Demonstrate proficiency in developing, deploying, and debugging cloud-based applications using AWS.',
    icon: <Database size={32} />,
    color: 'bg-emerald-500',
    tag: 'Coming Soon'
  },
  {
    id: 'aws-security-specialty',
    title: 'AWS Certified Security Specialty',
    description: 'Validate your expertise in securing data and workloads in the AWS Cloud environment.',
    icon: <Shield size={32} />,
    color: 'bg-purple-500',
    tag: 'Coming Soon'
  }
];

interface CourseSelectionProps {
  onSelectCourse: (courseId: string) => void;
}

export default function CourseSelection({ onSelectCourse }: CourseSelectionProps) {
  const { logout, user } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      {/* Header */}
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="bg-orange-500 text-white p-2 rounded-xl shadow-sm">
            <BookOpen size={20} />
          </div>
          <div className="font-bold text-slate-800 dark:text-slate-100 tracking-tight">Certification Hub</div>
        </div>
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <button 
            onClick={logout}
            className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
          >
            Sign Out
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12 lg:py-20">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-slate-100 mb-4 tracking-tight"
          >
            Welcome back, {user?.email?.split('@')[0]}!
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto"
          >
            Select a certification path to continue your learning journey.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              whileHover={{ y: -5 }}
              className={`
                relative group bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all
                ${course.id === 'aws-cloud-practitioner' ? 'cursor-pointer' : 'opacity-75 grayscale pointer-events-none'}
              `}
              onClick={() => course.id === 'aws-cloud-practitioner' && onSelectCourse(course.id)}
            >
              <div className="flex justify-between items-start mb-6">
                <div className={`${course.color} text-white p-4 rounded-2xl shadow-lg shadow-orange-500/20`}>
                  {course.icon}
                </div>
                <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-bold rounded-full uppercase tracking-wider">
                  {course.tag}
                </span>
              </div>

              <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-3 group-hover:text-orange-500 transition-colors">
                {course.title}
              </h2>
              <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                {course.description}
              </p>

              <div className="flex items-center gap-2 text-orange-600 dark:text-orange-500 font-bold group-hover:gap-3 transition-all">
                {course.id === 'aws-cloud-practitioner' ? 'Start Learning' : 'Coming Soon'}
                <ArrowRight size={18} />
              </div>

              {/* Decorative background element */}
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-orange-500/5 rounded-full blur-3xl group-hover:bg-orange-500/10 transition-all" />
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
