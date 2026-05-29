# legal_engine/models.py
import uuid
from django.db import models

class CreativeAsset(models.Model):
    """The auditable unit of cultural sovereignty."""
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    title = models.CharField(max_length=255)
    isrc_code = models.CharField(max_length=12, unique=True, null=True, blank=True)
    
    # Audit & Compliance fields
    integrity_hash = models.CharField(max_length=64, help_text="HMAC-SHA256 Signature")
    is_institutional_verified = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

class SplitAgreement(models.Model):
    """The 'Handshake' that de-risks the asset for Equity Bank."""
    asset = models.ForeignKey(CreativeAsset, on_delete=models.CASCADE, related_name='splits')
    collaborator_email = models.EmailField()
    share_percentage = models.DecimalField(max_digits=5, decimal_places=2)
    role = models.CharField(max_length=100) # Producer, Lyricist, etc.
    is_signed = models.BooleanField(default=False)
    signed_at = models.DateTimeField(null=True, blank=True)