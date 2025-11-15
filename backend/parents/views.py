from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.db.models import Count, Sum, F
from .models import ParentStudent
from academics.models import AcademicRecord, AcademicAlert, TeacherRemark
from academics.serializers import AcademicRecordSerializer, AcademicAlertSerializer, TeacherRemarkSerializer


@api_view(['GET'])
def status_view(request):
    """GET /parents/status/"""
    # Get children assigned to this parent
    children_ids = ParentStudent.objects.filter(parent=request.user).values_list('student_id', flat=True)
    
    # Get recent academic records
    recent_records = AcademicRecord.objects.filter(student_id__in=children_ids).order_by('-date', '-created_at')[:10]
    
    # Get unread alerts
    unread_alerts = AcademicAlert.objects.filter(student_id__in=children_ids, is_read=False).count()
    
    return Response({
        'children_count': len(children_ids),
        'recent_records': AcademicRecordSerializer(recent_records, many=True).data,
        'unread_alerts_count': unread_alerts
    })


@api_view(['GET'])
def remarks(request):
    """GET /parents/remarks/"""
    # Get children assigned to this parent
    children_ids = ParentStudent.objects.filter(parent=request.user).values_list('student_id', flat=True)
    
    # Get all remarks for children
    remarks = TeacherRemark.objects.filter(student_id__in=children_ids).order_by('-created_at')
    serializer = TeacherRemarkSerializer(remarks, many=True)
    return Response(serializer.data)


@api_view(['GET'])
def performance_summary(request):
    """GET /parents/performance-summary/"""
    # Get children assigned to this parent
    children_ids = ParentStudent.objects.filter(parent=request.user).values_list('student_id', flat=True)
    
    # Get academic records for all children
    records = AcademicRecord.objects.filter(student_id__in=children_ids)
    
    # Calculate summary statistics
    if records.exists():
        # Better calculation
        total_score = sum(r.score for r in records)
        total_max = sum(r.max_score for r in records)
        overall_avg = (total_score / total_max * 100) if total_max > 0 else 0
        
        # Get subject-wise averages
        subject_stats = records.values('subject').annotate(
            avg_percentage=Sum(F('score')) / Sum(F('max_score')) * 100,
            count=Count('id')
        )
        
        # Get recent alerts
        alerts = AcademicAlert.objects.filter(student_id__in=children_ids).order_by('-created_at')[:5]
        
        return Response({
            'overall_average': round(overall_avg, 2),
            'total_records': records.count(),
            'subject_statistics': list(subject_stats),
            'recent_alerts': AcademicAlertSerializer(alerts, many=True).data
        })
    else:
        return Response({
            'overall_average': 0,
            'total_records': 0,
            'subject_statistics': [],
            'recent_alerts': []
        })


@api_view(['GET'])
def academic_alerts(request):
    """Get academic alerts for parent's children"""
    children_ids = ParentStudent.objects.filter(parent=request.user).values_list('student_id', flat=True)
    alerts = AcademicAlert.objects.filter(student_id__in=children_ids).order_by('-created_at')
    serializer = AcademicAlertSerializer(alerts, many=True)
    return Response(serializer.data)
