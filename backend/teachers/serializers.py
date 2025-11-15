from rest_framework import serializers
from django.contrib.auth import get_user_model
from students.models import StudentActivity
from students.serializers import StudentActivitySerializer
from academics.models import AcademicRecord, AcademicAlert
from academics.serializers import AcademicRecordSerializer, AcademicAlertSerializer

User = get_user_model()


class StudentListSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'username', 'email', 'first_name', 'last_name')


class AcademicRecordWithTrendSerializer(serializers.ModelSerializer):
    percentage = serializers.ReadOnlyField()
    
    class Meta:
        model = AcademicRecord
        fields = ('id', 'subject', 'score', 'max_score', 'date', 'percentage', 'created_at')


