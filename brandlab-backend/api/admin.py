from django.contrib import admin
from .models import Inquiry, Project, Testimonial

@admin.register(Inquiry)
class InquiryAdmin(admin.ModelAdmin):
    list_display = ('name', 'service', 'status', 'created_at')
    list_filter = ('status', 'service')
    search_fields = ('name', 'email')

@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ('title', 'service', 'client_name', 'year', 'is_featured')
    list_filter = ('service', 'is_featured')
    search_fields = ('title', 'client_name')

@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = ('name', 'role', 'rating', 'is_active')
    list_filter = ('is_active', 'rating')
    search_fields = ('name', 'role')