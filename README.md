# ThorodinMail - Temporary Email Mobile App

A modern, feature-rich mobile application for temporary/disposable email services built with React Native and Expo.

## 🎯 Features

### Authentication
- **Onboarding** - 3-slide introduction to the app
- **Login/Register** - Full authentication with plan selection (Free/Pro/Premium)
- **Forgot Password** - Complete password reset flow with OTP verification

### Core Functionality
- **Inbox** - View received emails with real-time updates (auto-polls every 15 seconds)
- **Email Management** - Generate, view, copy, and delete temporary emails
- **Email Detail** - Read full emails with HTML/plain text toggle and attachment support
- **My Emails** - Manage all your temporary emails with filters (active/expired)
- **Statistics** - View usage stats and plan information
- **Profile** - Account settings, theme toggle, and logout

### Key Features
✅ Pull-to-refresh on all lists
✅ Auto-polling inbox every 15 seconds
✅ Copy email to clipboard with feedback
✅ Expiry countdown timers
✅ Swipe actions for quick operations
✅ Unread email indicators
✅ Dark mode (with light mode toggle ready)
✅ Plan-based features (Free/Pro/Premium)
✅ Beautiful gradient UI with glassmorphism effects

## 🛠 Tech Stack

- **Framework**: React Native + Expo Router (file-based routing)
- **State Management**: Zustand
- **Navigation**: React Navigation (Bottom Tabs)
- **Styling**: StyleSheet with custom theme
- **HTTP Client**: Axios
- **Storage**: AsyncStorage (for secure token storage)
- **Date Handling**: date-fns
- **Icons**: Expo Vector Icons (Ionicons)
- **UI Components**: Custom components with gradient buttons

## 📁 Project Structure

```
frontend/
├── app/
│   ├── _layout.tsx                 # Root layout
│   ├── index.tsx                   # Entry point with auth routing
│   ├── (auth)/                     # Auth screens
│   │   ├── onboarding.tsx
│   │   ├── login.tsx
│   │   ├── register.tsx
│   │   └── forgot-password.tsx
│   └── (tabs)/                     # Main app screens
│       ├── inbox.tsx
│       ├── my-emails.tsx
│       ├── generate.tsx
│       ├── stats.tsx
│       ├── profile.tsx
│       └── email-detail.tsx
├── components/
│   ├── Button.tsx
│   ├── Input.tsx
│   └── Card.tsx
├── store/
│   ├── authStore.ts               # Zustand auth state
│   └── emailStore.ts              # Zustand email state
└── constants/
    └── theme.ts                   # Colors, sizes, fonts
```

## 🎨 Design

- **Color Scheme**:
  - Primary: #6C63FF (purple)
  - Secondary: #00D9FF (cyan)
  - Background: #0D0D0D (dark)
  - Card Background: #1A1A1A
  
- **Typography**: System fonts with sizes from 12px to 32px
- **Spacing**: 8pt grid system (8, 16, 24, 32, 40px)
- **Touch Targets**: Minimum 44x44 points

## 🔌 API Integration

Connects to: `https://tempmail.thorodin.in`

### Key Endpoints Used
- Authentication (register, login, logout, password reset)
- Email generation and management
- Inbox retrieval and email details
- Statistics and user profile

## 🚀 Getting Started

```bash
cd frontend
yarn install
yarn start
```

## 📱 Screens
1. Onboarding → 2. Login/Register → 3. Inbox → 4. Generate Email → 5. My Emails → 6. Stats → 7. Profile
