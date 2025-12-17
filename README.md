- Crowd Management System – Frontend Application

//Project Overview

This project is a frontend implementation of a Crowd Management System, built as part of a hiring assignment.
It provides a clean and intuitive interface to monitor crowd-related analytics such as live occupancy, footfall, dwell time, and individual entry/exit records.

The application is designed to integrate with backend APIs while remaining robust and reviewable even when backend access is restricted, which is common in evaluation environments.

// How to Run the Project Locally
// Prerequisites

1. Node.js (v18 or later)
2. npm

//Installation

1. npm install

//Start the development server

1. npm run dev

//The application will be available locally at:

http://localhost:5173

//Authentication

The app includes a login screen integrated with the provided authentication API.
Demo Credentials (as shared in the assignment):

Email: test@test.com
Password: 1234567890

On successful login:

1. An authentication token is stored in localStorage
2. Protected routes become accessible
3. Users are redirected to the dashboard

Implemented Features

1. Login & Route Protection

   1.1 Email/password authentication

   1.2 Inline error handling for invalid credentials

   1.3 Protected routes for authenticated users only

   1.4 Logout functionality

2. Dashboard

The dashboard provides an overview of crowd analytics:

Summary Metrics

    2.1 Live Occupancy

    2.2 Today’s Footfall

    2.3 Average Dwell Time

Visualizations

    2.4 Occupancy Over Time (Line Chart)

    2.5 Visitor Demographics (Pie Chart)

The dashboard layout follows the structure provided in the design reference (Figma).

3. Entries Page

The entries page displays individual crowd records in a tabular format:

3.1 Time

3.2 Camera ID

3.3 Entry / Exit type

3.4 Gender

3.5 Age Group

Additional features:

3.6 Pagination

3.7 Clean, readable table UI

3.8 Protected access (requires login)

Users can navigate between Dashboard and Entries using the in-app navigation bar.

// Real-Time Readiness (Socket.IO)

The application includes a Socket.IO client setup to support real-time updates such as:

1.  Live occupancy changes

2.  Entry/exit alerts

While the backend socket endpoint is not publicly accessible in this environment, the frontend is fully prepared to consume live events when available.
This demonstrates real-time readiness without tightly coupling the UI to backend availability.

// Backend API Failures & Demo Mode

Some analytics APIs return 400 / 403 responses in the provided environment due to restricted backend context.

How this is handled:

1. All API calls are wrapped in error handling

2. When APIs fail, the UI automatically switches to demo fallback data

3. A clear message is shown to indicate demo mode

This ensures:

4. The application remains functional

5. UI and data handling logic can be evaluated

6. The frontend remains backend-agnostic

This behavior is intentional and documented, not hardcoded silently.

> Note: Some analytics APIs are restricted in the evaluation environment.  
> When unavailable, the application automatically switches to demo data to ensure uninterrupted user experience.

// Application Routes

1. / → Login

2. /dashboard → Dashboard (protected)

3. /entries → Entries table (protected)

Navigation between pages is available via the top navigation bar after login.

// Project Structure

src/
├── api/ # API service files
├── charts/ # Chart.js components and config
├── components/ # Navbar, ProtectedRoute
├── pages/ # Login, Dashboard, Entries
├── socket/ # Socket.IO client setup
├── App.jsx
├── main.jsx

// Alignment with Assignment Requirements

Requirement Status

1. Login & authentication ✅ Implemented
2. Dashboard summary metrics ✅ Implemented
3. Charts & visualizations ✅ Implemented
4. Entries table with pagination ✅ Implemented
5. API integration ✅ Implemented
6. Graceful error handling ✅ Implemented
7. Socket.IO readiness ✅ Implemented
8. Navigation flow ✅ Implemented

// Notes for Reviewers

1. This project focuses strictly on frontend responsibilities

2. Backend behavior is treated as an external dependency

3. Demo fallback ensures consistent UX during API unavailability

4. Code structure emphasizes clarity, scalability, and production-readiness

// Conclusion

This application demonstrates:

1. Strong React fundamentals

2. Clean routing and state management

3. Practical API integration patterns

4. Defensive UI design

5. Readiness for real-time data

Thank you for reviewing this submission.

<!-- Trigger Vercel deployment -->

## Live Demo

The application is deployed on Vercel and can be accessed here:

🔗 https://crowd-management-ui-react-58vluy1rn.vercel.app
