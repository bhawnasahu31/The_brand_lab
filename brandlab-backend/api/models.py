from django.db import models


class Inquiry(models.Model):
    STATUS_CHOICES = [
        ('new', 'New'),
        ('contacted', 'Contacted'),
        ('closed', 'Closed'),
    ]

    name = models.CharField(max_length=200)
    email = models.EmailField()
    phone = models.CharField(max_length=20, blank=True)
    service = models.CharField(max_length=100)
    message = models.TextField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='new')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.name} - {self.service}"


class Service(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    image = models.ImageField(upload_to='services/', null=True, blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['title']

    def __str__(self):
        return self.title


class Project(models.Model):
    SERVICE_CHOICES = [
        ('acp-elevation', 'ACP Elevation'),
        ('outdoor-advertising', 'Outdoor Advertising'),
        ('transit-media', 'Transit Media'),
        ('signage-work', 'Signage Work'),
        ('printing-solutions', 'Printing Solutions'),
        ('newspaper-advertising', 'Newspaper Advertising'),
        ('radio-ads', 'Radio Ads'),
        ('electronic-media', 'Electronic Media'),
        ('airport-branding', 'Airport Branding'),
        ('mall-branding', 'Mall Branding'),
        ('event-management', 'Event Management'),
        ('digital-marketing', 'Digital Marketing'),
        ('customize-work', 'Other Customize Work'),
    ]

    title = models.CharField(max_length=200)
    service = models.CharField(max_length=100, choices=SERVICE_CHOICES)
    description = models.TextField()
    image = models.ImageField(upload_to='projects/', null=True, blank=True)
    client_name = models.CharField(max_length=200, blank=True)
    year = models.CharField(max_length=10, blank=True, default='2024')
    is_featured = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.title


class Testimonial(models.Model):
    name = models.CharField(max_length=200)
    role = models.CharField(max_length=200, help_text="e.g., MD, SKYLINE REALTY")
    image = models.ImageField(upload_to='testimonials/', null=True, blank=True)
    description = models.TextField(help_text="The testimonial text")
    rating = models.IntegerField(default=5, help_text="Rating from 1-5")
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.name} - {self.role}"