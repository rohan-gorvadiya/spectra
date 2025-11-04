from django.urls import path
from .views import getAll, getInstance

urlpatterns = [
      path('api/v1/getall', getAll.as_view(), name="getall"),
      path('api/v1/getinstance', getInstance.as_view(), name="getinstance")
]
