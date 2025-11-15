# LearnGuardian - Project Structure

## Complete File Structure

```
LearnGuardian/
│
├── README.md                    # Main project documentation
├── SETUP.md                     # Quick setup guide
├── PROJECT_STRUCTURE.md        # This file
│
├── backend/                     # Django REST API
│   ├── manage.py
│   ├── requirements.txt
│   ├── README.md
│   ├── .gitignore
│   │
│   ├── learnguardian/          # Main Django project
│   │   ├── __init__.py
│   │   ├── settings.py         # Django settings with CORS, DRF, Token auth
│   │   ├── urls.py             # Main URL routing
│   │   ├── wsgi.py
│   │   └── asgi.py
│   │
│   ├── users/                  # User authentication app
│   │   ├── models.py           # Custom User model with role field
│   │   ├── views.py            # Login, profile endpoints
│   │   ├── serializers.py     # User, Login serializers
│   │   ├── urls.py             # /api/auth/login/, /api/auth/profile/
│   │   └── admin.py
│   │
│   ├── students/               # Student features app
│   │   ├── models.py           # StudentActivity, StudySession
│   │   ├── views.py            # Activity, session endpoints
│   │   ├── serializers.py
│   │   ├── urls.py             # /api/students/*
│   │   └── admin.py
│   │
│   ├── teachers/               # Teacher features app
│   │   ├── models.py           # TeacherStudent (relationships)
│   │   ├── views.py            # Monitoring, alerts endpoints
│   │   ├── serializers.py
│   │   ├── urls.py             # /api/teachers/*
│   │   └── admin.py
│   │
│   ├── parents/                # Parent features app
│   │   ├── models.py           # ParentStudent (relationships)
│   │   ├── views.py            # Status, remarks, performance endpoints
│   │   ├── serializers.py
│   │   ├── urls.py             # /api/parents/*
│   │   └── admin.py
│   │
│   └── academics/              # Academic records app
│       ├── models.py           # AcademicRecord, AcademicAlert, TeacherRemark
│       ├── serializers.py
│       ├── utils.py            # Academic drop detection logic
│       └── admin.py
│
└── frontend/                   # React Native (Expo) app
    ├── package.json
    ├── app.json
    ├── babel.config.js
    ├── App.js                  # Main app with navigation
    ├── README.md
    │
    ├── screens/                # All app screens
    │   ├── Login.js            # Authentication screen
    │   ├── StudentDashboard.js # Study timer, activities, exercises
    │   ├── TeacherDashboard.js # Student monitoring, alerts
    │   ├── ParentDashboard.js  # Performance summary, remarks
    │   └── AcademicDetails.js  # Academic trends/details
    │
    └── services/               # API integration
        └── api.js              # Axios setup, all API endpoints
```

## Key Features by Role

### Student
- ✅ Study timer with start/end session
- ✅ Notification blocking during study
- ✅ Activity logging
- ✅ Focus exercise suggestions
- ✅ Today's activities view

### Teacher
- ✅ View assigned students
- ✅ Monitor student activities
- ✅ Track academic trends
- ✅ Update student scores
- ✅ Receive academic drop alerts (≤80% rule)

### Parent
- ✅ View performance summary
- ✅ See teacher remarks
- ✅ Receive academic alerts
- ✅ Subject-wise statistics

## Database Models

1. **User** (users app)
   - Custom user with role: student/teacher/parent

2. **StudentActivity** (students app)
   - Daily activity logs

3. **StudySession** (students app)
   - Study timer sessions

4. **AcademicRecord** (academics app)
   - Academic scores and grades

5. **AcademicAlert** (academics app)
   - Alerts for score drops

6. **TeacherRemark** (academics app)
   - Teacher comments

7. **TeacherStudent** (teachers app)
   - Links teachers to students

8. **ParentStudent** (parents app)
   - Links parents to children

## API Endpoints Summary

### Authentication
- `POST /api/auth/login/`
- `GET /api/auth/profile/`

### Student (5 endpoints)
- `POST /api/students/activity/`
- `GET /api/students/activity/today/`
- `POST /api/students/start-session/`
- `POST /api/students/end-session/`
- `GET /api/students/exercise-suggestions/`

### Teacher (5 endpoints)
- `GET /api/teachers/students/`
- `GET /api/teachers/students/<id>/activities/`
- `GET /api/teachers/students/<id>/academic-trends/`
- `GET /api/teachers/academic-alerts/`
- `POST /api/teachers/update-score/`

### Parent (4 endpoints)
- `GET /api/parents/status/`
- `GET /api/parents/remarks/`
- `GET /api/parents/performance-summary/`
- `GET /api/parents/academic-alerts/`

## Technology Stack

### Backend
- Django 4.2.7
- Django REST Framework 3.14.0
- django-cors-headers 4.3.1
- Token Authentication

### Frontend
- React Native 0.72.6
- Expo ~49.0.0
- React Navigation 6.x
- Axios 1.6.2
- Expo Notifications (for blocking)

## Next Steps to Run

1. **Backend:**
   ```bash
   cd backend
   pip install -r requirements.txt
   python manage.py migrate
   python manage.py runserver
   ```

2. **Frontend:**
   ```bash
   cd frontend
   npm install
   # Update API_BASE_URL in services/api.js
   npm start
   ```

3. **Create test users** (see SETUP.md)

4. **Test the app** with different roles


