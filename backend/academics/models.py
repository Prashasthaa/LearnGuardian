from django.db import models
from django.conf import settings
from django.utils import timezone


class AcademicRecord(models.Model):
    student = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='academic_records')
    subject = models.CharField(max_length=100)
    score = models.FloatField()
    max_score = models.FloatField(default=100)
    date = models.DateField(default=timezone.now)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-date', '-created_at']
    
    def __str__(self):
        return f"{self.student.username} - {self.subject}: {self.score}/{self.max_score}"
    
    @property
    def percentage(self):
        return (self.score / self.max_score) * 100


class AcademicAlert(models.Model):
    student = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='academic_alerts')
    previous_score = models.FloatField()
    current_score = models.FloatField()
    subject = models.CharField(max_length=100)
    created_at = models.DateTimeField(auto_now_add=True)
    is_read = models.BooleanField(default=False)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return f"Alert: {self.student.username} - {self.subject} dropped from {self.previous_score}% to {self.current_score}%"


class TeacherRemark(models.Model):
    student = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='teacher_remarks')
    teacher = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='remarks_given')
    remark = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return f"Remark for {self.student.username} by {self.teacher.username}"


