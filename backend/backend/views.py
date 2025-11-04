from rest_framework.response import Response
from rest_framework.views import APIView
from receive.serializers import SystemSerializer, UserSerializer
from rest_framework import status
from rest_framework.authtoken.models import Token
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.authentication import TokenAuthentication
from django.contrib.auth import authenticate
# Create your views here


class receive_stats(APIView):
    authentication_classes = [TokenAuthentication]
    permission_classes = [IsAuthenticated]

    def post(self, request, *args, **kwargs):
        serializer = SystemSerializer(data=request.data, context={'user': request.user})
        if serializer.is_valid():
            serializer.save()
            return Response({"ans": "Data is saved"}, status=status.HTTP_201_CREATED)
        else:
            print(serializer.errors)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class signup(APIView):
    permission_classes = [AllowAny]

    def post(self, request, *args, **kwargs):
        # data = request.data
        serializer = UserSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            token, create = Token.objects.get_or_create(user=user)
            return Response({"Token": token.key}, status=status.HTTP_200_OK)
        else:
            return Response(serializer.errors, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

class signin(APIView):
    permission_classes = [AllowAny]

    def post(self, request, *args, **kwargs):
        userName = request.data.get("userName")
        password = request.data.get('password')

        user = authenticate(username = userName, password = password)

        if user is not None:
            token, created = Token.objects.get_or_create(user = user)
            return Response({'token': token.key}, status=status.HTTP_200_OK)
        else:
            return Response({"error": "Invalid Credentials"}, status=status.HTTP_401_UNAUTHORIZED)