# Certification Hub - AWS Study Platform

Certification Hub is a comprehensive, full-stack web application designed to help professionals prepare for AWS certifications. It provides a structured learning path, detailed study materials, and realistic practice exams.

## 🚀 Features

- **Multi-Course Support**: A centralized dashboard to select different certification paths (starting with AWS Cloud Practitioner).
- **Structured Study Material**: Content organized by official AWS domains and sections.
- **Interactive Practice Exams**: 
  - Realistic 65-question simulations.
  - Timed sessions (90 minutes).
  - Immediate feedback and detailed explanations.
  - Exam history tracking with score analytics.
- **User Authentication**: Secure login and signup powered by Supabase.
- **Personalized Progress**: Track completed sections and exam history per user.
- **Modern UI/UX**:
  - Responsive design for mobile and desktop.
  - Dark and Light mode support.
  - Custom-styled scrollbars for a polished feel.
  - Smooth transitions and animations using Framer Motion.

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite.
- **Styling**: Tailwind CSS.
- **Icons**: Lucide React.
- **Animations**: Framer Motion (motion/react).
- **Backend/Database**: Supabase (PostgreSQL + Auth).
- **Deployment**: Cloud Run.

## 📂 Project Structure

- `/src/components`: Reusable UI components (Auth, Layout, CourseSelection, PracticeExam, etc.).
- `/src/contexts`: React Contexts for Auth and Theme management.
- `/src/data`: Static study content and domain definitions.
- `/src/lib`: Supabase client configuration.
- `/src/questions.ts`: Database of practice exam questions.

## ⚙️ Setup & Configuration

To run this project locally or deploy it, you need to configure the following environment variables:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Database Schema

The application expects an `exam_history` table in Supabase with the following structure:

- `id`: uuid (primary key)
- `user_id`: uuid (references auth.users)
- `score`: integer
- `total`: integer
- `passed`: boolean
- `details`: jsonb (stores questions, answers, and time spent)
- `created_at`: timestamp with time zone

## 📝 License

This project is licensed under the Apache-2.0 License.
