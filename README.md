# Weekly Status Tracker – Frontend Application

A web application for collecting and viewing weekly project status updates from team members.  
Built using Firebase (Spark / Free plan) with no backend server.

---

## Purpose

This application replaces manual Google Sheets used for weekly status updates by providing:

- Structured weekly submissions
- One submission per user per week
- Support for internal and external users
- A sheet-like weekly overview for managers and teams

---

## Tech Stack

- **Frontend Framework**: React (or any JS framework)
- **Authentication**: Firebase Authentication
- **Database**: Firebase Cloud Firestore
- **Hosting**: Firebase Hosting
- **Backend**: None (client-only app)

---

## Firebase Products Used

- Firebase Authentication
- Cloud Firestore
- Firebase Hosting

> No Cloud Functions, no Firebase Studio, no paid services.

---

## Application Pages / Views

### 1. Login
- Google Sign-In (internal users)
- Email/Password (external users)
- Auth state persisted via Firebase Auth

Route:
/login


---

### 2. Weekly Status Submission
Allows a user to submit their weekly update.

Features:
- Automatically detects current week
- Prevents multiple submissions for the same week
- Four structured sections:
  1. Tasks Performed
  2. Challenges Faced
  3. Next Week’s Plan
  4. Challenges to Discuss in Sync Call
- Each section supports multiple projects and multi-line text

Route:
/status/submit


---

### 3. Weekly Status Overview (Read-only)
Displays all users’ submissions for a selected week.

Features:
- Week selector
- Table-style layout (similar to Google Sheets)
- Rows = Users
- Columns = Status sections
- Optional filters (team, user)

Route:
/status/week/:weekStartDate

---

### 4. User Profile (Optional)
Basic profile details for the logged-in user.

Fields:
- Name
- Email
- Team
- Role (employee / intern / consultant)

Route:
/profile

---

## Firestore Data Model (Read Only Reference)

### Users
users/{uid}
```json
{
  "name": "User Name",
  "email": "user@company.com",
  "team": "Backend",
  "isInternal": true,
  "createdAt": "timestamp"
}
```
weekly status:
weekly_status/{uid}_{weekStartDate}

{
  "userId": "uid123",
  "weekStart": "2026-01-19",
  "weekEnd": "2026-01-25",

  "tasksPerformed": [
    { "project": "Project A", "text": "Did X and Y" }
  ],
  "challengesFaced": [
    { "project": "Project A", "text": "Issue with Z" }
  ],
  "nextWeekPlans": [
    { "project": "Project B", "text": "Plan to do X" }
  ],
  "syncCallTopics": [
    { "project": "Project A", "text": "Need clarification on Y" }
  ],

  "createdAt": "timestamp"
}

Weekly Submission Rule:
- One document per user per week

- Document ID format:

{userId}_{weekStartDate}
This guarantees:

- No duplicate weekly submissions

- No backend validation required

### Security Model (Frontend Assumptions)

- Users can only create their own weekly status

- All authenticated users can read weekly statuses

- Weekly status documents are immutable after creation

All enforcement is handled by Firestore Security Rules.


### Folder Structure (suggested):
src/
├── components/
│   ├── StatusForm/
│   ├── StatusTable/
│   └── Navbar/
├── pages/
│   ├── Login.tsx
│   ├── SubmitStatus.tsx
│   ├── WeeklyView.tsx
│   └── Profile.tsx
├── firebase/
│   ├── config.ts
│   ├── auth.ts
│   └── firestore.ts
├── utils/
│   └── weekUtils.ts
└── App.tsx


### Deployment:

- Build the frontend as a static site

- Deploy using Firebase Hosting

firebase deploy


### notes:
- before proceeding, critique the document, and answer the following:
- how to handle who creates projects?
- projects need to be optional for each update
- there needs to be a day which is set for status meeting (e.g friday)
- weeks should be starting and ending in weekdays (monday - friday)
- use sheet.png as reference for the document that is currently being managed for this
