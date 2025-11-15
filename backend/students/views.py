from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.utils import timezone
from datetime import date
from .models import StudentActivity, StudySession
from .serializers import StudentActivitySerializer, StudySessionSerializer


@api_view(['POST'])
def create_activity(request):
    """POST /students/activity/"""
    serializer = StudentActivitySerializer(data=request.data)
    if serializer.is_valid():
        serializer.save(student=request.user)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
def today_activities(request):
    """GET /students/activity/today/"""
    today = date.today()
    activities = StudentActivity.objects.filter(student=request.user, date=today)
    serializer = StudentActivitySerializer(activities, many=True)
    return Response(serializer.data)


@api_view(['POST'])
def start_session(request):
    """POST /students/start-session/"""
    # End any active sessions first
    StudySession.objects.filter(student=request.user, is_active=True).update(
        is_active=False,
        end_time=timezone.now()
    )
    
    session = StudySession.objects.create(
        student=request.user,
        start_time=timezone.now(),
        is_active=True
    )
    serializer = StudySessionSerializer(session)
    return Response(serializer.data, status=status.HTTP_201_CREATED)


@api_view(['POST'])
def end_session(request):
    """POST /students/end-session/"""
    session = StudySession.objects.filter(student=request.user, is_active=True).first()
    if not session:
        return Response({'error': 'No active session found'}, status=status.HTTP_404_NOT_FOUND)
    
    session.end_time = timezone.now()
    session.is_active = False
    session.save()
    
    serializer = StudySessionSerializer(session)
    return Response(serializer.data)


@api_view(['GET'])
def exercise_suggestions(request):
    """GET /students/exercise-suggestions/"""
    exercises = [
        {
            'id': 1,
            'title': 'Deep Breathing',
            'description': 'Take 5 deep breaths: inhale for 4 seconds, hold for 4, exhale for 4.',
            'duration': '2 minutes'
        },
        {
            'id': 2,
            'title': 'Pomodoro Technique',
            'description': 'Study for 25 minutes, then take a 5-minute break. Repeat.',
            'duration': '25 minutes'
        },
        {
            'id': 3,
            'title': 'Mindful Meditation',
            'description': 'Close your eyes and focus on your breath for 3 minutes.',
            'duration': '3 minutes'
        },
        {
            'id': 4,
            'title': 'Quick Stretch',
            'description': 'Stand up and stretch your arms, neck, and back for 2 minutes.',
            'duration': '2 minutes'
        },
        {
            'id': 5,
            'title': 'Focus Music',
            'description': 'Listen to instrumental music or nature sounds to improve concentration.',
            'duration': '10 minutes'
        },
    ]
    return Response(exercises)


