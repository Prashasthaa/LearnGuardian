from django.urls import path
from .views import status_view, remarks, performance_summary, academic_alerts

urlpatterns = [
    path('status/', status_view, name='parent_status'),
    path('remarks/', remarks, name='parent_remarks'),
    path('performance-summary/', performance_summary, name='parent_performance_summary'),
    path('academic-alerts/', academic_alerts, name='parent_academic_alerts'),
]


