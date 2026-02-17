# TaskFlow - Modern Task Management Application

![TaskFlow](https://img.shields.io/badge/TaskFlow-v1.0.0-purple?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-5.0.8-646CFF?style=for-the-badge&logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.3.6-38B2AC?style=for-the-badge&logo=tailwind-css)

A beautiful, modern task management application designed to help you stay organized, boost productivity, and achieve your goals with ease. Built with React, Vite, and Tailwind CSS.

## ✨ Features

### 🎨 Modern UI/UX
- **Animated Gradient Backgrounds** - Eye-catching, dynamic color transitions
- **Glassmorphism Effects** - Semi-transparent, frosted glass aesthetics
- **Smooth Animations** - Fade-in, slide-in, scale, and float effects throughout
- **Responsive Design** - Seamless experience across desktop, tablet, and mobile devices
- **Custom Scrollbar** - Gradient-styled scrollbar matching the theme

### 📊 Task Management
- **Drag & Drop Interface** - Intuitive task organization with @hello-pangea/dnd
- **Three-Column Board** - Todo, Doing, and Done columns for workflow management
- **Priority Levels** - High, Medium, and Low priority with gradient badges
- **Task Details** - Title, description, tags, due dates, and creation timestamps
- **Search & Filter** - Quick search and priority-based filtering
- **Real-time Statistics** - Live task counts displayed in the header

### 🔐 User Authentication
- **Secure Login System** - User authentication with local storage
- **Registration** - Create new accounts with email validation
- **Remember Me** - Persistent login sessions
- **User Profile** - Interactive dropdown menu with user information
- **Protected Routes** - Automatic redirection for unauthorized access

### 📱 Pages & Navigation
- **Landing Page** - Professional entry point with feature highlights
- **About Page** - Application information and feature showcase
- **Login/Register** - Unified authentication page with toggle
- **Task Board** - Main application interface with full task management
- **Navigation Bar** - Sticky header with active route highlighting

### 🎯 Additional Features
- **Activity Log** - Track all task changes and actions
- **Empty States** - Helpful messages and emojis when no tasks exist
- **Keyboard Shortcuts** - Enhanced accessibility
- **Toast Notifications** - Visual feedback for user actions
- **Dark Mode Ready** - Foundation for theme switching

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn** package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd HIntroAssignment
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   Navigate to http://localhost:5173
   ```

### Demo Credentials

For testing purposes, use these credentials:
- **Email:** `intern@demo.com`
- **Password:** `intern123`

## 📁 Project Structure

```
HIntroAssignment/
├── src/
│   ├── components/
│   │   ├── AboutPage.jsx          # About page component
│   │   ├── ActivityLog.jsx        # Activity tracking component
│   │   ├── Button.jsx             # Reusable button component
│   │   ├── Card.jsx               # Card wrapper component
│   │   ├── Footer.jsx             # Footer with links and info
│   │   ├── Header.jsx             # Header with navigation and stats
│   │   ├── LandingPage.jsx        # Landing page component
│   │   ├── Login.jsx              # Login/Register component
│   │   ├── Modal.jsx              # Modal wrapper component
│   │   ├── Navigation.jsx         # Navigation bar component
│   │   ├── ProtectedRoute.jsx    # Route protection wrapper
│   │   ├── TaskBoard.jsx          # Main task board interface
│   │   ├── TaskCard.jsx           # Individual task card
│   │   └── TaskForm.jsx           # Task creation/editing form
│   ├── utils/
│   │   ├── storage.js             # LocalStorage utilities
│   │   ├── taskUtils.js           # Task filtering/sorting
│   │   └── taskUtils.test.js      # Unit tests
│   ├── App.jsx                    # Main app component with routing
│   ├── main.jsx                   # Application entry point
│   └── index.css                  # Global styles and design system
├── index.html                     # HTML template
├── package.json                   # Dependencies and scripts
├── tailwind.config.js             # Tailwind configuration
├── vite.config.js                 # Vite configuration
└── README.md                      # This file
```

## 🎨 Design System

### Color Palette

#### Gradients
- **Primary:** Purple to Violet (`#667eea` → `#764ba2`)
- **Secondary:** Pink to Red (`#f093fb` → `#f5576c`)
- **Warm:** Pink to Yellow (`#fa709a` → `#fee140`)
- **Sunset:** Multi-color animated gradient

#### Priority Colors
- **High Priority:** Red gradient (`#ef4444` → `#dc2626`)
- **Medium Priority:** Amber gradient (`#f59e0b` → `#d97706`)
- **Low Priority:** Emerald gradient (`#10b981` → `#059669`)

### Typography
- **Primary Font:** Inter (with system fallbacks)
- **Gradient Text:** Available for headings and emphasis
- **Font Weights:** 400 (normal), 500 (medium), 600 (semibold), 700 (bold)

### Effects
- **Glassmorphism:** Semi-transparent backgrounds with backdrop blur
- **Shadows:** Multiple levels from subtle to dramatic
- **Transitions:** Smooth 300ms cubic-bezier animations
- **Hover Effects:** Scale, translate, and glow effects

## 🛠️ Available Scripts

### Development
```bash
npm run dev          # Start development server
```

### Production
```bash
npm run build        # Build for production
npm run preview      # Preview production build
```

### Testing
```bash
npm test            # Run unit tests with Vitest
```

## 📦 Dependencies

### Core
- **React** (^18.2.0) - UI library
- **React DOM** (^18.2.0) - React rendering
- **React Router DOM** (^6.20.0) - Client-side routing

### UI & Styling
- **Tailwind CSS** (^3.3.6) - Utility-first CSS framework
- **Lucide React** (^0.294.0) - Beautiful icon library
- **@hello-pangea/dnd** (^16.3.0) - Drag and drop functionality

### Build Tools
- **Vite** (^5.0.8) - Fast build tool and dev server
- **@vitejs/plugin-react** (^4.2.1) - React plugin for Vite

### Testing
- **Vitest** (^1.0.4) - Unit testing framework

## 🌟 Key Features Explained

### Drag & Drop
Tasks can be dragged between columns (Todo → Doing → Done) with smooth animations and visual feedback. The system automatically saves changes to local storage.

### Task Statistics
The header displays real-time counts of tasks in each column when viewing the task board, helping you track progress at a glance.

### User Profile Dropdown
Click on your profile avatar in the header to access:
- My Tasks (navigate to board)
- Settings (placeholder)
- Logout

### Activity Log
Every task action (create, edit, delete, move) is logged with timestamps. Access the activity log via the "Activity" button on the task board.

### Search & Filter
- **Search:** Find tasks by title or description
- **Filter:** View tasks by priority level (High, Med, Low, All)

### Responsive Navigation
The navigation bar adapts to screen size:
- **Desktop:** Full text labels with icons
- **Tablet:** Abbreviated labels
- **Mobile:** Icons only

## 🔒 Data Storage

TaskFlow uses browser **localStorage** to persist:
- User accounts and credentials
- Login sessions
- Task data
- Activity logs
- User preferences

**Note:** Data is stored locally in your browser and is not synced across devices.

## 🎯 Usage Guide

### Creating a Task
1. Click the floating **+** button (bottom right)
2. Fill in task details:
   - Title (required)
   - Description (optional)
   - Priority (High/Med/Low)
   - Due Date (optional)
   - Tags (optional)
3. Click "Create Task"

### Managing Tasks
- **Edit:** Double-click a task or click the "Edit" button
- **Delete:** Click the "Delete" button (with confirmation)
- **Move:** Drag and drop between columns
- **Search:** Use the search bar to find specific tasks
- **Filter:** Select a priority level from the dropdown

### Navigation
- **Home:** Landing page (redirects to board if logged in)
- **About:** Learn about TaskFlow features
- **Board:** Main task management interface
- **Login/Logout:** Access via navigation or profile dropdown

## 🚧 Future Enhancements

- [ ] Backend integration with database
- [ ] Multi-user collaboration
- [ ] Task assignments and sharing
- [ ] Email notifications
- [ ] Calendar integration
- [ ] Dark mode toggle
- [ ] Export/Import tasks
- [ ] Mobile app (React Native)
- [ ] Recurring tasks
- [ ] Task templates

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Harsh K**

Made with ❤️ using React, Vite & Tailwind CSS

## 🙏 Acknowledgments

- **React Team** - For the amazing UI library
- **Vite Team** - For the blazing-fast build tool
- **Tailwind CSS** - For the utility-first CSS framework
- **Lucide** - For the beautiful icon set
- **@hello-pangea/dnd** - For drag and drop functionality

## 📞 Support

For support, email support@taskflow.com or open an issue in the repository.

---

**⭐ If you find this project useful, please consider giving it a star!**

Built with passion for productivity 🚀
