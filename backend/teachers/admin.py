from django.contrib import admin
from .models import TeacherStudent


@admin.register(TeacherStudent)
class TeacherStudentAdmin(admin.ModelAdmin):
    list_display = ('teacher', 'student', 'created_at')
    list_filter = ('created_at',)
    search_fields = ('teacher__username', 'student__username')


