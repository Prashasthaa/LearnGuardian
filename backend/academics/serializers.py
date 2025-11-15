from rest_framework import serializers
from .models import AcademicRecord, AcademicAlert, TeacherRemark


class AcademicRecordSerializer(serializers.ModelSerializer):
    percentage = serializers.ReadOnlyField()
    
    class Meta:
        model = AcademicRecord
        fields = ('id', 'student', 'subject', 'score', 'max_score', 'date', 'percentage', 'created_at')
        read_only_fields = ('id', 'created_at')


class AcademicAlertSerializer(serializers.ModelSerializer):
    student_name = serializers.CharField(source='student.username', read_only=True)
    
    class Meta:
        model = AcademicAlert
        fields = ('id', 'student', 'student_name', 'subject', 'previous_score', 'current_score', 'created_at', 'is_read')
        read_only_fields = ('id', 'created_at')


class TeacherRemarkSerializer(serializers.ModelSerializer):
    teacher_name = serializers.CharField(source='teacher.username', read_only=True)
    student_name = serializers.CharField(source='student.username', read_only=True)
    
    class Meta:
        model = TeacherRemark
        fields = ('id', 'student', 'student_name', 'teacher', 'teacher_name', 'remark', 'created_at')
        read_only_fields = ('id', 'created_at')


