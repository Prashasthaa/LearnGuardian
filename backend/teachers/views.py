from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.contrib.auth import get_user_model
from django.db.models import Q
from .models import TeacherStudent
from .serializers import StudentListSerializer, AcademicRecordWithTrendSerializer
from students.models import StudentActivity
from students.serializers import StudentActivitySerializer
from academics.models import AcademicRecord, AcademicAlert
from academics.serializers import AcademicAlertSerializer
from academics.utils import check_academic_drop

User = get_user_model()


@api_view(['GET'])
def get_students(request):
    """GET /teachers/students/"""
    # Get all students assigned to this teacher
    assigned_students = TeacherStudent.objects.filter(teacher=request.user).values_list('student_id', flat=True)
    students = User.objects.filter(id__in=assigned_students, role='student')
    serializer = StudentListSerializer(students, many=True)
    return Response(serializer.data)


@api_view(['GET'])
def student_activities(request, student_id):
    """GET /teachers/students/<id>/activities/"""
    # Verify teacher has access to this student
    if not TeacherStudent.objects.filter(teacher=request.user, student_id=student_id).exists():
        return Response({'error': 'Student not assigned to you'}, status=status.HTTP_403_FORBIDDEN)
    
    activities = StudentActivity.objects.filter(student_id=student_id).order_by('-date', '-created_at')
    serializer = StudentActivitySerializer(activities, many=True)
    return Response(serializer.data)


@api_view(['GET'])
def academic_alerts(request):
    """GET /teachers/<id>/academic-alerts/"""
    # Get alerts for students assigned to this teacher
    assigned_students = TeacherStudent.objects.filter(teacher=request.user).values_list('student_id', flat=True)
    alerts = AcademicAlert.objects.filter(student_id__in=assigned_students).order_by('-created_at')
    serializer = AcademicAlertSerializer(alerts, many=True)
    return Response(serializer.data)


@api_view(['POST'])
def update_score(request):
    """POST /teachers/update-score/"""
    student_id = request.data.get('student_id')
    subject = request.data.get('subject')
    score = request.data.get('score')
    max_score = request.data.get('max_score', 100)
    
    # Validate input
    if not all([student_id, subject, score is not None]):
        return Response({'error': 'Missing required fields: student_id, subject, score'}, 
                       status=status.HTTP_400_BAD_REQUEST)
    
    # Verify teacher has access to this student
    if not TeacherStudent.objects.filter(teacher=request.user, student_id=student_id).exists():
        return Response({'error': 'Student not assigned to you'}, status=status.HTTP_403_FORBIDDEN)
    
    try:
        student = User.objects.get(id=student_id, role='student')
    except User.DoesNotExist:
        return Response({'error': 'Student not found'}, status=status.HTTP_404_NOT_FOUND)
    
    # Create academic record
    record = AcademicRecord.objects.create(
        student=student,
        subject=subject,
        score=float(score),
        max_score=float(max_score)
    )
    
    # Check for academic drop
    check_academic_drop(student, subject, float(score))
    
    serializer = AcademicRecordWithTrendSerializer(record)
    return Response(serializer.data, status=status.HTTP_201_CREATED)


@api_view(['GET'])
def student_academic_trends(request, student_id):
    """Get academic trends for a student"""
    # Verify teacher has access to this student
    if not TeacherStudent.objects.filter(teacher=request.user, student_id=student_id).exists():
        return Response({'error': 'Student not assigned to you'}, status=status.HTTP_403_FORBIDDEN)
    
    records = AcademicRecord.objects.filter(student_id=student_id).order_by('-date', '-created_at')
    serializer = AcademicRecordWithTrendSerializer(records, many=True)
    return Response(serializer.data)


