from django.db import models
from django.contrib.auth.models import User

# Create your models here.
class Memory(models.Model):
    user_id = models.ForeignKey(User, on_delete=models.CASCADE)
    total = models.CharField(max_length=100)
    used = models.CharField(max_length=100)
    free = models.CharField(max_length=100)
    percentUsed = models.CharField(max_length=100)
    created_at = models.DateTimeField(auto_now_add=True)


class CPU(models.Model):
    user_id = models.ForeignKey(User, on_delete=models.CASCADE)
    name = models.CharField(max_length=150)
    currentSpeed = models.CharField(max_length=150)
    maxSpeed = models.CharField(max_length=150)
    utilization = models.CharField(max_length=150)
    cores = models.IntegerField()
    logicalProcessors = models.IntegerField()
    created_at = models.DateTimeField(auto_now_add=True)


class GPU(models.Model):
    user_id = models.ForeignKey(User, on_delete=models.CASCADE)
    name = models.CharField(max_length=100)
    version = models.CharField(max_length=100)
    videoProcessor = models.CharField(max_length=100)
    ram = models.CharField(max_length=100)
    created_at = models.DateTimeField(auto_now_add=True)
