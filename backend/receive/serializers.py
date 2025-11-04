from rest_framework import serializers
from .models import CPU, GPU, Memory, User

class UserSerializer(serializers.ModelSerializer):
    firstName = serializers.CharField(source = 'first_name')
    lastName = serializers.CharField(source = 'last_name')
    userName = serializers.CharField(source = 'username')
    class Meta:
        model = User
        fields = ['userName', 'password', 'firstName', 'lastName']

    def create(self, validated_data):
        user = User(
            username=validated_data['username'],
            first_name=validated_data.get('first_name', ''),
            last_name=validated_data.get('last_name', '')
        )
        user.set_password(validated_data['password'])
        user.save()
        return user

class CPUSerializer(serializers.ModelSerializer):
    class Meta:
        model = CPU
        fields = "__all__"
        read_only_fields = ['user_id']


class GPUSerializer(serializers.ModelSerializer):
    class Meta:
        model = GPU
        read_only_fields = ['user_id']
        fields = "__all__"


class MemorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Memory
        fields = "__all__"
        read_only_fields = ['user_id']


class SystemSerializer(serializers.Serializer):
    cpu = CPUSerializer()
    gpu = GPUSerializer()
    memory = MemorySerializer()

    def create(self, validated_data):
        user = self.context.get("user")

        print(validated_data)
        cpu_data = validated_data.pop("cpu")
        gpu_data = validated_data.pop("gpu")
        memory_data = validated_data.pop("memory")

        cpu = CPU.objects.create(user_id = user, **cpu_data)
        gpu = GPU.objects.create(user_id = user, **gpu_data)
        memory = Memory.objects.create(user_id = user, **memory_data)

        return {"cpu": cpu, "gpu": gpu, "memory": memory}
