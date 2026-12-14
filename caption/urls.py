from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='home'),
    path("transcribe/", views.transcribe_file, name="transcribe"),
]