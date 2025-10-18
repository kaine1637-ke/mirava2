from django.urls import path
from . import views

urlpatterns = [
    path('health', views.health),
    path('workers', views.workers),
    path('jobs/video', views.queue_video_job),
]
