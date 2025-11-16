from django.db import models

class Auto(models.Model):
    marca = models.CharField(max_length=100)
    modelo = models.CharField(max_length=100)
    year = models.IntegerField(null=True, blank=True)
    
    def __str__(self):
        return f"{self.marca} ({self.modelo})"