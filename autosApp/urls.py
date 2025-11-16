from django.urls import path
from . import views

app_name="autos"

urlpatterns=[
    #path('',views.index,name="agregar"),
    #path('autos/',views.listar_autos,name='autos'),
    #path('actualizarAuto/<int:id>',views.editar_auto,name="editar"),
    #path('eliminarAuto/<int:id>',views.eliminar_auto,name='eliminar'),

    path('autos/', views.lista_autos),
    path("autos/<int:pk>",views.detalle_auto),
]
