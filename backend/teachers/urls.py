from django.urls import path
from .views import (
    get_students,
    student_activities,
    academic_alerts,
    update_score,
    student_academic_trends
)

urlpatterns = [
    path('students/', get_students, name='get_students'),
    path('students/<int:student_id>/activities/', student_activities, name='student_activities'),
    path('students/<int:student_id>/academic-trends/', student_academic_trends, name='student_academic_trends'),
    path('academic-alerts/', academic_alerts, name='academic_alerts'),
    path('update-score/', update_score, name='update_score'),
]


