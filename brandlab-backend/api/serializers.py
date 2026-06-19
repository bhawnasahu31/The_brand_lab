from rest_framework import serializers
from .models import Inquiry, Service, Project, Testimonial


class InquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = Inquiry
        fields = '__all__'

class ServiceSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = Service
        fields = '__all__'

    def get_image_url(self, obj):
        if obj.image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image.url)
            return obj.image.url
        return None
    
class ProjectSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()
    service_display = serializers.CharField(source='get_service_display', read_only=True)

    class Meta:
        model = Project
        fields = ['id', 'title', 'service', 'service_display', 'description',
                  'image', 'image_url', 'client_name', 'year', 'is_featured', 'created_at']

    def get_image_url(self, obj):
        if obj.image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image.url)
            return obj.image.url
        return None


class TestimonialSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = Testimonial
        fields = ['id', 'name', 'role', 'image', 'image_url',
                  'description', 'rating', 'is_active', 'created_at']

    def get_image_url(self, obj):
        if obj.image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image.url)
            return obj.image.url
        return None