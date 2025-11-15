from django.db import models
from django.conf import settings


class ParentStudent(models.Model):
    """Link parents to their children (students)"""
    parent = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='children')
    student = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='parents_link')
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        unique_together = ('parent', 'student')
    
    def __str__(self):
        return f"{self.parent.username} -> {self.student.username}"


