from django.contrib import admin
from .models import StudentActivity, StudySession


@admin.register(StudentActivity)
class StudentActivityAdmin(admin.ModelAdmin):
    list_display = ('student', 'activity_type', 'date', 'duration_minutes', 'created_at')
    list_filter = ('activity_type', 'date')
    search_fields = ('student__username', 'activity_type', 'description')


@admin.register(StudySession)
class StudySessionAdmin(admin.ModelAdmin):
    list_display = ('student', 'start_time', 'end_time', 'is_active', 'created_at')
    list_filter = ('is_active', 'start_time')
    search_fields = ('student__username',)


