from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'inquiries', views.InquiryViewSet)
router.register(r'services', views.ServiceViewSet)   # ✅ NEW
router.register(r'projects', views.ProjectViewSet)
router.register(r'testimonials', views.TestimonialViewSet)

urlpatterns = [
    path('auth/login/', views.login_view, name='login'),
    path('dashboard/stats/', views.dashboard_stats, name='dashboard-stats'),
    path('', include(router.urls)),
]