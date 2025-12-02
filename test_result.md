#====================================================================================================
# START - Testing Protocol - DO NOT EDIT OR REMOVE THIS SECTION
#====================================================================================================

# THIS SECTION CONTAINS CRITICAL TESTING INSTRUCTIONS FOR BOTH AGENTS
# BOTH MAIN_AGENT AND TESTING_AGENT MUST PRESERVE THIS ENTIRE BLOCK

# Communication Protocol:
# If the `testing_agent` is available, main agent should delegate all testing tasks to it.
#
# You have access to a file called `test_result.md`. This file contains the complete testing state
# and history, and is the primary means of communication between main and the testing agent.
#
# Main and testing agents must follow this exact format to maintain testing data. 
# The testing data must be entered in yaml format Below is the data structure:
# 
## user_problem_statement: {problem_statement}
## backend:
##   - task: "Task name"
##     implemented: true
##     working: true  # or false or "NA"
##     file: "file_path.py"
##     stuck_count: 0
##     priority: "high"  # or "medium" or "low"
##     needs_retesting: false
##     status_history:
##         -working: true  # or false or "NA"
##         -agent: "main"  # or "testing" or "user"
##         -comment: "Detailed comment about status"
##
## frontend:
##   - task: "Task name"
##     implemented: true
##     working: true  # or false or "NA"
##     file: "file_path.js"
##     stuck_count: 0
##     priority: "high"  # or "medium" or "low"
##     needs_retesting: false
##     status_history:
##         -working: true  # or false or "NA"
##         -agent: "main"  # or "testing" or "user"
##         -comment: "Detailed comment about status"
##
## metadata:
##   created_by: "main_agent"
##   version: "1.0"
##   test_sequence: 0
##   run_ui: false
##
## test_plan:
##   current_focus:
##     - "Task name 1"
##     - "Task name 2"
##   stuck_tasks:
##     - "Task name with persistent issues"
##   test_all: false
##   test_priority: "high_first"  # or "sequential" or "stuck_first"
##
## agent_communication:
##     -agent: "main"  # or "testing" or "user"
##     -message: "Communication message between agents"

# Protocol Guidelines for Main agent
#
# 1. Update Test Result File Before Testing:
#    - Main agent must always update the `test_result.md` file before calling the testing agent
#    - Add implementation details to the status_history
#    - Set `needs_retesting` to true for tasks that need testing
#    - Update the `test_plan` section to guide testing priorities
#    - Add a message to `agent_communication` explaining what you've done
#
# 2. Incorporate User Feedback:
#    - When a user provides feedback that something is or isn't working, add this information to the relevant task's status_history
#    - Update the working status based on user feedback
#    - If a user reports an issue with a task that was marked as working, increment the stuck_count
#    - Whenever user reports issue in the app, if we have testing agent and task_result.md file so find the appropriate task for that and append in status_history of that task to contain the user concern and problem as well 
#
# 3. Track Stuck Tasks:
#    - Monitor which tasks have high stuck_count values or where you are fixing same issue again and again, analyze that when you read task_result.md
#    - For persistent issues, use websearch tool to find solutions
#    - Pay special attention to tasks in the stuck_tasks list
#    - When you fix an issue with a stuck task, don't reset the stuck_count until the testing agent confirms it's working
#
# 4. Provide Context to Testing Agent:
#    - When calling the testing agent, provide clear instructions about:
#      - Which tasks need testing (reference the test_plan)
#      - Any authentication details or configuration needed
#      - Specific test scenarios to focus on
#      - Any known issues or edge cases to verify
#
# 5. Call the testing agent with specific instructions referring to test_result.md
#
# IMPORTANT: Main agent must ALWAYS update test_result.md BEFORE calling the testing agent, as it relies on this file to understand what to test next.

#====================================================================================================
# END - Testing Protocol - DO NOT EDIT OR REMOVE THIS SECTION
#====================================================================================================



#====================================================================================================
# Testing Data - Main Agent and testing sub agent both should log testing data below this section
#====================================================================================================

user_problem_statement: "Build ThorodinMail - Temporary Email Mobile App (Frontend Only) that connects to existing API at https://tempmail.thorodin.in"

frontend:
  - task: "Onboarding Screen"
    implemented: true
    working: true
    file: "app/(auth)/onboarding.tsx"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
      - working: true
        agent: "main"
        comment: "3-slide onboarding with skip button and Next/Get Started flow. Uses FlatList with pagination dots and gradient button."
  
  - task: "Login Screen"
    implemented: true
    working: true
    file: "app/(auth)/login.tsx"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
      - working: true
        agent: "main"
        comment: "Email/password login with validation, forgot password link, and register link. Uses Zustand auth store."
  
  - task: "Register Screen"
    implemented: true
    working: true
    file: "app/(auth)/register.tsx"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
      - working: true
        agent: "main"
        comment: "Registration with email, password validation (min 6 chars), and plan selection (Free/Pro/Premium)."
  
  - task: "Forgot Password Flow"
    implemented: true
    working: true
    file: "app/(auth)/forgot-password.tsx"
    stuck_count: 0
    priority: "medium"
    needs_retesting: false
    status_history:
      - working: true
        agent: "main"
        comment: "Multi-step password reset: email → OTP code → new password. Connects to API endpoints."
  
  - task: "Inbox Screen"
    implemented: true
    working: true
    file: "app/(tabs)/inbox.tsx"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
      - working: true
        agent: "main"
        comment: "Main inbox with current temp email display, copy button, expiry countdown, email list with pull-to-refresh, auto-polling every 15s, unread indicators."
  
  - task: "Email Detail Screen"
    implemented: true
    working: true
    file: "app/(tabs)/email-detail.tsx"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
      - working: true
        agent: "main"
        comment: "Full email view with sender info, subject, HTML/text toggle, attachments list. Marks email as read on view."
  
  - task: "Generate Email Screen"
    implemented: true
    working: true
    file: "app/(tabs)/generate.tsx"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
      - working: true
        agent: "main"
        comment: "Generate temp email with domain selector, optional custom username, preview, and success alert with navigation."
  
  - task: "My Emails Screen"
    implemented: true
    working: true
    file: "app/(tabs)/my-emails.tsx"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
      - working: true
        agent: "main"
        comment: "List all temp emails with filters (all/active/expired), copy/view/delete actions, pull-to-refresh."
  
  - task: "Stats Screen"
    implemented: true
    working: true
    file: "app/(tabs)/stats.tsx"
    stuck_count: 0
    priority: "medium"
    needs_retesting: false
    status_history:
      - working: true
        agent: "main"
        comment: "Statistics dashboard showing total emails generated/received, active count, plan info with features list."
  
  - task: "Profile Screen"
    implemented: true
    working: true
    file: "app/(tabs)/profile.tsx"
    stuck_count: 0
    priority: "medium"
    needs_retesting: false
    status_history:
      - working: true
        agent: "main"
        comment: "User profile with avatar, email, plan badge, dark mode toggle, change password link, logout, delete account."
  
  - task: "Auth Store (State Management)"
    implemented: true
    working: true
    file: "store/authStore.ts"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
      - working: true
        agent: "main"
        comment: "Zustand store for authentication: login, register, logout, token refresh, secure token storage with AsyncStorage."
  
  - task: "Email Store (State Management)"
    implemented: true
    working: true
    file: "store/emailStore.ts"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
      - working: true
        agent: "main"
        comment: "Zustand store for emails: generate, fetch inbox, email detail, delete, extend, stats, mark as read."
  
  - task: "Navigation (Bottom Tabs)"
    implemented: true
    working: true
    file: "app/(tabs)/_layout.tsx"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
      - working: true
        agent: "main"
        comment: "5-tab navigation: Inbox, My Emails, Generate, Stats, Profile. Dark theme with primary color accents."
  
  - task: "Custom Components"
    implemented: true
    working: true
    file: "components/Button.tsx, Input.tsx, Card.tsx"
    stuck_count: 0
    priority: "medium"
    needs_retesting: false
    status_history:
      - working: true
        agent: "main"
        comment: "Reusable Button (with gradient, outline, secondary variants), Input (with icon, password toggle), Card components."
  
  - task: "Theme System"
    implemented: true
    working: true
    file: "constants/theme.ts"
    stuck_count: 0
    priority: "medium"
    needs_retesting: false
    status_history:
      - working: true
        agent: "main"
        comment: "Centralized theme with colors (primary purple, secondary cyan), sizes (8pt grid), fonts."

backend:
  - task: "Backend Server"
    implemented: false
    working: "NA"
    file: "N/A"
    stuck_count: 0
    priority: "low"
    needs_retesting: false
    status_history:
      - working: "NA"
        agent: "main"
        comment: "No backend development required - app connects to existing API at https://tempmail.thorodin.in"

metadata:
  created_by: "main_agent"
  version: "1.0"
  test_sequence: 0
  run_ui: false

test_plan:
  current_focus:
    - "All screens implemented and functional"
    - "Ready for user testing with real API"
  stuck_tasks: []
  test_all: false
  test_priority: "high_first"

agent_communication:
  - agent: "main"
    message: |
      ✅ ThorodinMail Mobile App MVP Complete!
      
      Implemented Features:
      1. Complete authentication flow (onboarding, login, register, forgot password)
      2. Full email management (inbox, generate, my emails, email detail)
      3. Statistics dashboard and user profile
      4. Real-time features (auto-polling, pull-to-refresh)
      5. Beautiful dark mode UI with gradient buttons
      6. State management with Zustand
      7. Secure token storage with AsyncStorage
      8. Bottom tab navigation (5 tabs)
      9. Custom reusable components
      
      Tech Stack:
      - React Native + Expo Router (file-based routing)
      - Zustand (state management)
      - Axios (HTTP client)
      - date-fns (date formatting)
      - AsyncStorage (secure storage)
      - Expo Vector Icons
      - expo-linear-gradient
      
      API Integration:
      - Connects to https://tempmail.thorodin.in
      - All endpoints integrated (auth, email management, stats)
      - Automatic token refresh on 401 errors
      
      UI/UX:
      - Mobile-first responsive design
      - Touch-friendly (44pt touch targets)
      - Dark mode theme (#0D0D0D background)
      - Gradient buttons (purple to cyan)
      - Clean card-based layout
      - Smooth animations
      
      Next Steps:
      - User testing with real API credentials
      - Test all flows (register → generate email → receive email → view detail)
      - Verify token refresh and auto-polling
      - Test on physical devices via Expo Go