# StudyStreak Backend Integration Notes

The local preview is dependency-free, but these are the intended production services:

- Node.js + Express API for assignments, study sessions, reminders, profile settings, and analytics.
- MongoDB collections: `users`, `assignments`, `studySessions`, `reminders`, `streakEvents`, `notes`.
- Firebase/Auth0 for email/password, Google authentication, forgot password, and profile identity.
- Service workers + Push API for browser reminders, with an email provider for fallback reminders.

Suggested endpoints:

```txt
POST   /api/tasks
GET    /api/tasks?userId=:id
PATCH  /api/tasks/:id
DELETE /api/tasks/:id
POST   /api/reminders/:taskId/snooze
GET    /api/analytics/weekly?userId=:id
POST   /api/study-sessions
```

The frontend already mirrors these flows with realistic dummy data and integration-ready controls.
