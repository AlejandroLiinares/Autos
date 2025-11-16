from autosApp.models import Auto
from django.shortcuts import render,redirect
from . import forms

#def index(request):
#     form =forms.AutoForm()
#     if request.method=='POST':
#         form=forms.AutoForm(request.POST)
#         if form.is_valid():
#             print("Formulario OK")
#             print("Nombre: ",form.cleaned_data['nombre'])
#             form.save()
#             return listar_autos(request)
#     data={'form':form}
#     return render(request,'autosApp/index.html',data)

#def listar_autos(request):
#     autos = Auto.objects.all()
#     data={'autos':autos}
#     return render(request,'autosApp/autos.html',data)

#def editar_auto(request, id):
#     auto = Auto.objects.get(id=id)
#     form = forms.AutoForm(instance=auto)
#     if request.method == 'POST':
#         form = forms.AutoForm(request.POST, instance=auto)
#         if form.is_valid():
#             form.save() 
#         return listar_autos(request)
#     else:
#         data = {'form':form}
#         return render(request, 'autosApp/index.html', data)

#def eliminar_auto(request,id):
#     auto=Auto.objects.get(id=id)
#     auto.delete()
#     return redirect('autosApp:autos')

from .serializers import AutoSerializer
from .models import Auto
from rest_framework.response import Response
from rest_framework import status
from rest_framework.decorators import api_view

@api_view(['GET','POST'])
def lista_autos(request):
    if request.method=='GET':
        autos=Auto  .objects.all()
        serializer=AutoSerializer(autos,many=True)
        return Response(serializer.data)

    if request.method=='POST':
        serializer=AutoSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data,status=status.HTTP_201_CREATED)
        return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET','PUT','DELETE'])
def detalle_auto(request, pk):
    try:
        auto=Auto.objects.get(pk=pk)
    except Auto.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)
        
    if request.method == 'GET':
            serializer = AutoSerializer(auto)
            return Response(serializer.data)

    if request.method=='PUT':
        serializer = AutoSerializer(auto, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    if request.method=='DELETE':
        auto.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)