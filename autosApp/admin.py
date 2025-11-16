from django.contrib import admin
from .models import Auto

@admin.register(Auto)
class AutoAdmin(admin.ModelAdmin):
    list_display = ("id", "marca", "modelo", "year")
    search_fields = ("marca", "modelo")