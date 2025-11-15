from rest_framework import serializers
from .models import StudentActivity, StudySession


class StudentActivitySerializer(serializers.ModelSerializer):
    class Meta:
        model = StudentActivity
        fields = ('id', 'student', 'activity_type', 'description', 'duration_minutes', 'date', 'created_at')
        read_only_fields = ('id', 'student', 'created_at')


class StudySessionSerializer(serializers.ModelSerializer):
    duration_minutes = serializers.ReadOnlyField()
    
    class Meta:
        model = StudySession
        fields = ('id', 'student', 'start_time', 'end_time', 'is_active', 'duration_minutes', 'created_at')
        read_only_fields = ('id', 'student', 'created_at')


