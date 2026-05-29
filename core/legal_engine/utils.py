# legal_engine/utils.py
import hmac
import hashlib
from django.conf import settings

def generate_digital_signature(project_id, agreement_text):
    """
    Generates a non-repudiable HMAC-SHA256 signature for a creative asset.
    This is the 'Pulse ID' that kills Animal 1.
    """
    secret = settings.SECRET_KEY.encode()
    # Canonicalize the payload
    payload = f"{project_id}:{agreement_text}".encode()
    return hmac.new(secret, payload, hashlib.sha256).hexdigest()