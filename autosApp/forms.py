from django import forms
from django.core import validators
from autosApp.models import Auto

class AutoForm(forms.ModelForm):
    class Meta:
        model = Auto
        fields = ['marca', 'modelo', 'year']
        widgets = {
            'marca': forms.TextInput(attrs={'class': 'form-control'}),
            'modelo': forms.TextInput(attrs={'class': 'form-control'}),
            'year': forms.NumberInput(attrs={'class': 'form-control'}),
        }

marca = forms.CharField(
    min_length=3,
    max_length=20,
    validators=[
    validators.MinLengthValidator(3),
    validators.MaxLengthValidator(20),
    ],
    widget=forms.TextInput(attrs={'class': 'form-control'})
 )
 
def clean_marca(self):
    inputMarca = self.cleaned_data['marca']
    if inputMarca == "Nissan":
        raise forms.ValidationError("No se aceptan Nissan")
    return inputMarca