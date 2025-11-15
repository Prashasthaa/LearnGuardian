from django.contrib import admin
from .models import ParentStudent


@admin.register(ParentStudent)
class ParentStudentAdmin(admin.ModelAdmin):
    list_display = ('parent', 'student', 'created_at')
    list_filter = ('created_at',)
    search_fields = ('parent__username', 'student__username')


