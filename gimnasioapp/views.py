
from django.http import HttpResponse
from django.shortcuts import render
from rest_framework import viewsets
from .models import Usuario
from .models import (
    Usuario, 
    Ejercicio 

)
from .serializers import (
    EjercicioSerializer, 

)

def home(request):
    return render(request, 'home.html')
def vista_maquinas(request):
    return render(request, 'maquinas_list.html')




class EjercicioViewSet(viewsets.ModelViewSet):
    queryset = Ejercicio.objects.all()
    serializer_class = EjercicioSerializer




