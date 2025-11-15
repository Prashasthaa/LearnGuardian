# LearnGuardian

A comprehensive academic monitoring and productivity platform for Students, Teachers, and Parents.

## Project Structure

```
LearnGuardian/
├── backend/          # Django REST API
│   ├── learnguardian/    # Main project settings
│   ├── users/            # User authentication & roles
│   ├── students/         # Student activities & study sessions
│   ├── teachers/         # Teacher monitoring & alerts
│   ├── parents/          # Parent dashboard
│   └── academics/        # Academic records & drop detection
│
└── frontend/         # React Native (Expo) mobile app
    ├── screens/          # All app screens
    ├── services/         # API integration
    └── App.js            # Main app component
```

## Features

### Student Features

- Record daily academic activities
- Start/end study timer with notification blocking
- View focus exercises
- Track study sessions

### Teacher Features

- View assigned students
- Monitor student activities
- Track academic score trends
- Receive alerts when academic scores drop (≤80% of previous)

### Parent Features

- View academic performance summary
- View teacher remarks
- Receive academic performance alerts

## Backend Setup (Django)

1. Navigate to backend directory:

```bash
cd LearnGuardian/backend
```

2. Create virtual environment:

```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:

```bash
pip install -r requirements.txt
```

4. Run migrations:

```bash
python manage.py makemigrations
python manage.py migrate
```

5. Create superuser:

```bash
python manage.py createsuperuser
```

6. Run development server:

```bash
python manage.py runserver
```

The API will be available at `http://localhost:8000/api/`

## Frontend Setup (React Native Expo)

1. Navigate to frontend directory:

```bash
cd LearnGuardian/frontend
```

2. Install dependencies:

```bash
npm install
```

3. Update API URL in `services/api.js`:

```javascript
const API_BASE_URL = "http://YOUR_IP_ADDRESS:8000/api";
// For Android emulator, use: http://10.0.2.2:8000/api
// For iOS simulator, use: http://localhost:8000/api
```

4. Start Expo:

```bash
npm start
```

5. Scan QR code with Expo Go app or press `a` for Android / `i` for iOS

## API Endpoints

### Authentication

- `POST /api/auth/login/` - Login with username and password
- `GET /api/auth/profile/` - Get current user profile

### Student Endpoints

- `POST /api/students/activity/` - Create activity log
- `GET /api/students/activity/today/` - Get today's activities
- `POST /api/students/start-session/` - Start study session
- `POST /api/students/end-session/` - End study session
- `GET /api/students/exercise-suggestions/` - Get focus exercises

### Teacher Endpoints

- `GET /api/teachers/students/` - Get assigned students
- `GET /api/teachers/students/<id>/activities/` - Get student activities
- `GET /api/teachers/students/<id>/academic-trends/` - Get academic trends
- `GET /api/teachers/academic-alerts/` - Get academic alerts
- `POST /api/teachers/update-score/` - Update student score

### Parent Endpoints

- `GET /api/parents/status/` - Get status summary
- `GET /api/parents/remarks/` - Get teacher remarks
- `GET /api/parents/performance-summary/` - Get performance summary
- `GET /api/parents/academic-alerts/` - Get academic alerts

## Academic Drop Detection

The system automatically detects academic drops when:

- Latest score ≤ 80% of previous score for the same subject
- Creates an `AcademicAlert` that teachers and parents can view

## Database Models

- **User**: Custom user with role (student/teacher/parent)
- **StudentActivity**: Daily activity logs
- **StudySession**: Study timer sessions
- **AcademicRecord**: Academic scores and grades
- **AcademicAlert**: Alerts for score drops
- **TeacherRemark**: Teacher comments for students
- **TeacherStudent**: Links teachers to assigned students
- **ParentStudent**: Links parents to their children

## Testing

### Create Test Users

Use Django admin or shell to create test users:

```python
python manage.py shell

from users.models import User
from teachers.models import TeacherStudent
from parents.models import ParentStudent

# Create student
student = User.objects.create_user('student1', password='pass123', role='student')

# Create teacher
teacher = User.objects.create_user('teacher1', password='pass123', role='teacher')

# Create parent
parent = User.objects.create_user('parent1', password='pass123', role='parent')

# Link teacher to student
TeacherStudent.objects.create(teacher=teacher, student=student)

# Link parent to student
ParentStudent.objects.create(parent=parent, student=student)
```

## Notes

- Token authentication is used for API security
- CORS is enabled for development (update for production)
- Notification blocking works during study sessions
- Academic drop detection runs automatically when scores are updated

## License

This project is for educational purposes.
