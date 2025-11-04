from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework import status, permissions
from rest_framework.authentication import TokenAuthentication
from .models import CPU, GPU, Memory
from .serializers import CPUSerializer, GPUSerializer, MemorySerializer

class getAll(APIView):
    authentication_classes = [TokenAuthentication]
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request, *args, **kwargs):
        user_id = request.user.id  # ✅ use .id, not the object

        cpu = CPU.objects.filter(user_id=user_id)
        gpu = GPU.objects.filter(user_id=user_id)
        memory = Memory.objects.filter(user_id=user_id)

        cpu_data = CPUSerializer(cpu, many=True).data
        gpu_data = GPUSerializer(gpu, many=True).data
        memory_data = MemorySerializer(memory, many=True).data

        data = {
            'cpu': cpu_data,
            'gpu': gpu_data,
            'memory': memory_data
        }

        return Response(data, status=status.HTTP_200_OK)


class getInstance(APIView):
    authentication_classes = [TokenAuthentication]
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request, *args, **kwargs):
        user_id = request.user.id

        cpu = CPU.objects.filter(user_id=user_id).last()
        gpu = GPU.objects.filter(user_id=user_id).last()
        memory = Memory.objects.filter(user_id=user_id).last()

        cpu_data = CPUSerializer(cpu).data if cpu else None
        gpu_data = GPUSerializer(gpu).data if gpu else None
        memory_data = MemorySerializer(memory).data if memory else None

        data = {
            'cpu': cpu_data,
            'gpu': gpu_data,
            'memory': memory_data
        }

        return Response(data, status=status.HTTP_200_OK)
