from django.urls import path
from .views import (
    create_activity,
    today_activities,
    start_session,
    end_session,
    exercise_suggestions
)

urlpatterns = [
    path('activity/', create_activity, name='create_activity'),
    path('activity/today/', today_activities, name='today_activities'),
    path('start-session/', start_session, name='start_session'),
    path('end-session/', end_session, name='end_session'),
    path('exercise-suggestions/', exercise_suggestions, name='exercise_suggestions'),
]


