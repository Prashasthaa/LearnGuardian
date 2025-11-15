from .models import AcademicRecord, AcademicAlert


def check_academic_drop(student, subject, new_score):
    """
    Check if academic score dropped and create alert if needed.
    Rule: If latest score <= 80% of previous score, create alert.
    """
    # Get the last two records for this student and subject
    records = AcademicRecord.objects.filter(
        student=student,
        subject=subject
    ).order_by('-date', '-created_at')[:2]
    
    if records.count() >= 2:
        previous_record = records[1]
        previous_percentage = previous_record.percentage
        current_percentage = (new_score / previous_record.max_score) * 100
        
        # Check if drop occurred (current <= 80% of previous)
        if current_percentage <= (previous_percentage * 0.8):
            AcademicAlert.objects.create(
                student=student,
                subject=subject,
                previous_score=previous_percentage,
                current_score=current_percentage
            )
            return True
    return False


