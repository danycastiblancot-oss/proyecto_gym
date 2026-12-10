#como responde djamgp em json
from rest_framework import serializers
from .models import (
    Ejercicio
)

class EjercicioSerializer(serializers.ModelSerializer):
    class Meta:
        model = Ejercicio
        fields = [
            "id_ejercicio",
            "nombre_ejercicio",
            "grupo_muscular",
            "tipo_ejercicio",
            "descripcion_tecnica"
        ]




