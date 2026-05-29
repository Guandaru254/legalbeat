# legal_engine/urls.py
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import CreativeAssetViewSet
from .views import generate_certificate

router = DefaultRouter()
router.register(r'assets', CreativeAssetViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('assets/<uuid:asset_id>/certificate/', generate_certificate, name='get_certificate'),
]