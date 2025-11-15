# LearnGuardian - Quick Setup Guide

## Prerequisites

- Python 3.8+
- Node.js 14+
- npm or yarn
- Expo CLI (install globally: `npm install -g expo-cli`)

## Backend Setup

1. **Navigate to backend:**

```bash
cd LearnGuardian/backend
```

2. **Create and activate virtual environment:**

```bash
# Windows
python -m venv venv
venv\Scripts\activate

# macOS/Linux
python3 -m venv venv
source venv/bin/activate
```

3. **Install dependencies:**

```bash
pip install -r requirements.txt
```

4. **Create environment file:**
   Create a `.env` file in the backend directory:

```
SECRET_KEY=django-insecure-learnguardian-dev-key-change-in-production
DEBUG=True
```

5. **Run migrations:**

```bash
python manage.py makemigrations
python manage.py migrate
```

6. **Create superuser:**

```bash
python manage.py createsuperuser
```

7. **Start Django server:**

```bash
python manage.py runserver
```

Backend will run at `http://localhost:8000`

## Frontend Setup

1. **Navigate to frontend:**

```bash
cd LearnGuardian/frontend
```

2. **Install dependencies:**

```bash
npm install
```

3. **Update API URL:**
   Edit `services/api.js` and update the `API_BASE_URL`:

```javascript
// For physical device, replace with your computer's IP address
const API_BASE_URL = "http://192.168.1.XXX:8000/api";

// For Android emulator:
// const API_BASE_URL = 'http://10.0.2.2:8000/api';

// For iOS simulator:
// const API_BASE_URL = 'http://localhost:8000/api';
```

4. **Start Expo:**

```bash
npm start
```

5. **Run on device:**

- Install Expo Go app on your phone
- Scan the QR code
- Or press `a` for Android emulator / `i` for iOS simulator

## Creating Test Users

1. **Access Django admin:**

   - Go to `http://localhost:8000/admin`
   - Login with superuser credentials

2. **Or use Django shell:**

```bash
python manage.py shell
```

```python
from users.models import User
from teachers.models import TeacherStudent
from parents.models import ParentStudent

# Create users
student = User.objects.create_user('student1', password='pass123', role='student', email='student@test.com')
teacher = User.objects.create_user('teacher1', password='pass123', role='teacher', email='teacher@test.com')
parent = User.objects.create_user('parent1', password='pass123', role='parent', email='parent@test.com')

# Link relationships
TeacherStudent.objects.create(teacher=teacher, student=student)
ParentStudent.objects.create(parent=parent, student=student)

# Create sample academic record
from academics.models import AcademicRecord
AcademicRecord.objects.create(
    student=student,
    subject='Mathematics',
    score=90,
    max_score=100
)
```

## Testing the App

1. **Login as Student:**

   - Username: `student1`
   - Password: `pass123`
   - Features: Study timer, activity logging, exercises

2. **Login as Teacher:**

   - Username: `teacher1`
   - Password: `pass123`
   - Features: View students, monitor activities, academic alerts

3. **Login as Parent:**
   - Username: `parent1`
   - Password: `pass123`
   - Features: Performance summary, teacher remarks, alerts

## Troubleshooting

### Backend Issues

- **Port already in use:** Change port: `python manage.py runserver 8001`
- **Migration errors:** Delete `db.sqlite3` and run migrations again
- **CORS errors:** Check `CORS_ALLOWED_ORIGINS` in `settings.py`

### Frontend Issues

- **Cannot connect to API:**
  - Check if backend is running
  - Verify API URL in `services/api.js`
  - For physical device, ensure phone and computer are on same network
- **Expo errors:** Clear cache: `expo start -c`
- **Module not found:** Run `npm install` again

## API Endpoints

All endpoints require authentication (Token in header).

### Auth

- `POST /api/auth/login/` - Login
- `GET /api/auth/profile/` - Get profile

### Students

- `POST /api/students/activity/` - Create activity
- `GET /api/students/activity/today/` - Today's activities
- `POST /api/students/start-session/` - Start study session
- `POST /api/students/end-session/` - End study session
- `GET /api/students/exercise-suggestions/` - Get exercises

### Teachers

- `GET /api/teachers/students/` - Get students
- `GET /api/teachers/students/<id>/activities/` - Student activities
- `GET /api/teachers/students/<id>/academic-trends/` - Academic trends
- `GET /api/teachers/academic-alerts/` - Get alerts
- `POST /api/teachers/update-score/` - Update score

### Parents

- `GET /api/parents/status/` - Status summary
- `GET /api/parents/remarks/` - Teacher remarks
- `GET /api/parents/performance-summary/` - Performance summary
- `GET /api/parents/academic-alerts/` - Academic alerts

## Next Steps

1. Customize the UI styling
2. Add more features as needed
3. Deploy backend to production (Heroku, AWS, etc.)
4. Build production APK/IPA with `expo build`

