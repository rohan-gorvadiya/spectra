from django.contrib import admin
from .models import CPU, GPU, Memory

# Register your models here.

admin.site.register(CPU)
admin.site.register(GPU)
admin.site.register(Memory)
