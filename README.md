# TaskMaster - AI-Powered To-Do List Application

A modern, feature-rich React to-do list application with AI-powered task management, gamification, and beautiful animations.

## 🚀 Features

### Core Features
- ✅ **Complete Task Management**: Add, edit, delete, and mark tasks as completed
- 📅 **Due Dates & Priorities**: Set due dates and priority levels (High, Medium, Low)
- 🔍 **Advanced Search & Filtering**: Filter by status, priority, category, and due date
- 🏷️ **Categories & Tags**: Organize tasks with customizable categories and tags
- 📝 **Subtasks Support**: Break down complex tasks into smaller subtasks

### Advanced Features
- 🤖 **AI-Powered Assistance**: 
  - Automatic task prioritization
  - Smart due date suggestions
  - Category recommendations
  - Subtask generation
- 🏆 **Gamification System**:
  - XP points for completing tasks
  - Level progression
  - Achievement badges
  - Completion streaks
- 📊 **Analytics Dashboard**:
  - Daily completion tracking
  - Category performance analysis
  - Productivity insights
  - Progress visualization

### User Experience
- 🎨 **Modern UI with Tailwind CSS**: Clean, responsive design
- 🌙 **Dark Mode Support**: Toggle between light and dark themes
- ✨ **Smooth Animations**: Framer Motion animations for better UX
- 🎯 **Drag & Drop**: Reorder tasks with react-beautiful-dnd
- 🔔 **Browser Notifications**: Task reminders and completion alerts
- 💾 **Local Storage**: Persistent data storage

## 🛠️ Tech Stack

- **Frontend**: React 19 with TypeScript
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Date Handling**: date-fns, react-datepicker
- **Drag & Drop**: react-beautiful-dnd
- **Icons**: Lucide React
- **Build Tool**: Create React App

## 📦 Installation

1. **Install dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Start the development server**
   ```bash
   npm start
   ```

3. **Open your browser**
   Navigate to `http://localhost:3000`

## 🎯 Key Features

### TaskModal
- **AI Integration**: Get smart suggestions for categories, due dates, and subtasks
- **Rich Form**: Support for priorities, categories, tags, and subtasks
- **Validation**: Input validation with helpful error messages

### Dashboard
- **Overview**: Quick stats and progress indicators
- **Recent Tasks**: Latest tasks with completion status
- **Upcoming Deadlines**: Tasks approaching due dates
- **Quick Actions**: Fast access to common operations

### Analytics
- **Daily Activity**: 7-day completion history
- **Category Analysis**: Performance by category
- **Priority Distribution**: Task breakdown by priority
- **Productivity Metrics**: XP, streaks, and level progress

### Gamification System
- **XP System**: Earn points based on task priority and complexity
- **Levels**: Progress through levels (100 XP per level)
- **Badges**: Unlock achievements for various milestones
- **Streaks**: Track consecutive days of task completion

## 🤖 AI Features

The application includes mock AI services that simulate intelligent task management:

### Smart Suggestions
- **Category Detection**: Analyzes task titles to suggest appropriate categories
- **Due Date Recommendations**: Suggests realistic deadlines based on priority
- **Subtask Generation**: Breaks down complex tasks into manageable steps

### Task Prioritization
- **Priority Scoring**: Considers due dates, priorities, and completion status
- **Smart Sorting**: Automatically reorder tasks by importance
- **Urgency Detection**: Highlights overdue and approaching deadlines

## 🎨 Theming & Customization

### Dark Mode
- **System Preference**: Respects user's system theme preference
- **Manual Toggle**: Easy switching between light and dark modes
- **Persistent**: Theme choice saved in localStorage

### Categories
- **Customizable**: Add, edit, and delete categories
- **Visual**: Each category has an icon and color
- **Default Set**: Comes with Work, Personal, Shopping, Health, and Learning categories

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).
