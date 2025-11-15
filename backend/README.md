# LearnGuardian Backend

Django REST Framework backend for LearnGuardian mobile app.

## Setup

1. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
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

6. Run server:
```bash
python manage.py runserver
```

## API Base URL

`http://localhost:8000/api/`

## Creating Test Data

Use Django admin or shell:

```python
python manage.py shell

from users.models import User
from teachers.models import TeacherStudent
from parents.models import ParentStudent
from academics.models import AcademicRecord

# Create users
student = User.objects.create_user('student1', password='pass123', role='student')
teacher = User.objects.create_user('teacher1', password='pass123', role='teacher')
parent = User.objects.create_user('parent1', password='pass123', role='parent')

# Link relationships
TeacherStudent.objects.create(teacher=teacher, student=student)
ParentStudent.objects.create(parent=parent, student=student)

# Create academic record
AcademicRecord.objects.create(
    student=student,
    subject='Mathematics',
    score=85,
    max_score=100
)
```


