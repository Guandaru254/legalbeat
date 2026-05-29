# legal_engine/serializers.py
from rest_framework import serializers
from .models import CreativeAsset, SplitAgreement

class SplitAgreementSerializer(serializers.ModelSerializer):
    class Meta:
        model = SplitAgreement
        fields = ['id', 'collaborator_email', 'share_percentage', 'role', 'is_signed', 'signed_at']

class CreativeAssetSerializer(serializers.ModelSerializer):
    splits = SplitAgreementSerializer(many=True, read_only=True)

    class Meta:
        model = CreativeAsset
        fields = ['id', 'title', 'isrc_code', 'integrity_hash', 'is_institutional_verified', 'splits', 'created_at']