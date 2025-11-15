from django.contrib import admin
from .models import AcademicRecord, AcademicAlert, TeacherRemark


@admin.register(AcademicRecord)
class AcademicRecordAdmin(admin.ModelAdmin):
    list_display = ('student', 'subject', 'score', 'max_score', 'date', 'created_at')
    list_filter = ('subject', 'date')
    search_fields = ('student__username', 'subject')


@admin.register(AcademicAlert)
class AcademicAlertAdmin(admin.ModelAdmin):
    list_display = ('student', 'subject', 'previous_score', 'current_score', 'created_at', 'is_read')
    list_filter = ('is_read', 'created_at')
    search_fields = ('student__username', 'subject')


@admin.register(TeacherRemark)
class TeacherRemarkAdmin(admin.ModelAdmin):
    list_display = ('student', 'teacher', 'created_at')
    list_filter = ('created_at',)
    search_fields = ('student__username', 'teacher__username', 'remark')


