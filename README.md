# Women Safety Analytics Dashboard

A comprehensive real-time surveillance and threat detection system built with React, TypeScript, and Tailwind CSS. This application provides a modern, responsive interface for monitoring women's safety through various analytics tools and alert systems.

## 🚀 Features

### 🎯 Core Functionality
- **Real-time Dashboard** - Live monitoring with key metrics and alerts
- **Camera Feed Management** - Multi-camera surveillance with controls
- **Alert System** - Intelligent threat detection and notification system
- **Analytics & Reports** - Comprehensive data analysis and reporting
- **Hotspot Mapping** - Geographic visualization of safety incidents
- **Settings Management** - Comprehensive system configuration

### 🎨 User Experience
- **Dark/Light Theme** - Complete theme switching with system preference support
- **Responsive Design** - Optimized for all device sizes
- **Interactive Notifications** - Real-time feedback system
- **Modern UI Components** - Clean, professional interface design

### 🛠️ Technical Features
- **TypeScript** - Full type safety and better development experience
- **React Hooks** - Modern state management with custom hooks
- **Tailwind CSS** - Utility-first styling with dark mode support
- **Lucide Icons** - Beautiful, consistent iconography
- **Vite** - Fast development and build tooling

## 🏗️ Project Structure

```
src/
├── components/           # React components
│   ├── Dashboard.tsx    # Main dashboard view
│   ├── CameraFeed.tsx   # Camera management
│   ├── AlertPanel.tsx   # Alert system
│   ├── Analytics.tsx    # Data analytics
│   ├── HotspotMap.tsx   # Geographic mapping
│   ├── Settings.tsx     # System settings
│   ├── Header.tsx       # App header
│   ├── Sidebar.tsx      # Navigation sidebar
│   ├── NotificationSystem.tsx # Notifications
│   └── Modal.tsx        # Modal dialogs
├── hooks/               # Custom React hooks
│   ├── useNotifications.ts # Notification management
│   └── useTheme.ts      # Theme management
├── App.tsx             # Main application component
├── main.tsx            # Application entry point
└── index.css           # Global styles
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd WomenSafety
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Theme System

The application supports three theme modes:
- **Dark Mode** - Default dark theme
- **Light Mode** - Clean light theme with high contrast
- **Auto Mode** - Follows system preference

Theme preferences are automatically saved and persist across sessions.

## Configuration

### Tailwind CSS
The project uses Tailwind CSS with dark mode support enabled via class strategy. Configuration can be found in `tailwind.config.js`.

### TypeScript
Full TypeScript configuration with strict type checking enabled. See `tsconfig.json` for details.

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Security

This application is designed with security in mind for women's safety monitoring. Please ensure proper authentication and authorization are implemented before deploying to production.

## Support

For support and questions, please open an issue in the GitHub repository.
