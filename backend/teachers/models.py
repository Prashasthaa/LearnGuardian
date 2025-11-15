from django.db import models
from django.conf import settings


class TeacherStudent(models.Model):
    """Link teachers to their assigned students"""
    teacher = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='assigned_students')
    student = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='assigned_teachers')
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        unique_together = ('teacher', 'student')
    
    def __str__(self):
        return f"{self.teacher.username} -> {self.student.username}"


