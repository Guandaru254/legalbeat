from django.http import HttpResponse
from django.db import transaction
from rest_framework import viewsets
from rest_framework.response import Response
from rest_framework.exceptions import ValidationError
from .models import CreativeAsset, SplitAgreement
from .serializers import CreativeAssetSerializer
from .utils import generate_digital_signature
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
import uuid

class CreativeAssetViewSet(viewsets.ModelViewSet):
    queryset = CreativeAsset.objects.all()
    serializer_class = CreativeAssetSerializer

    def create(self, request):
        title = request.data.get('title')
        splits_data = request.data.get('splits', [])
        
        if not title:
            raise ValidationError({"title": "Asset title is required."})
            
        # 1. Enforce Mathematical Integrity (Total Split Share MUST Equal 100%)
        total_share = sum(float(s.get('share', 0)) for s in splits_data)
        if total_share != 100.0:
            raise ValidationError({
                "splits": f"The aggregate split shares must equal exactly 100%. Provided total: {total_share}%"
            })
        
        asset_id = str(uuid.uuid4())
        agreement_summary = f"{title}_stakeholders_{len(splits_data)}"
        integrity_hash = generate_digital_signature(asset_id, agreement_summary)
        
        # 2. Use an Atomic Transaction Matrix to guarantee data safety
        with transaction.atomic():
            asset = CreativeAsset.objects.create(
                id=asset_id,
                title=title,
                integrity_hash=integrity_hash
            )
            
            # 3. Batch insert split records natively to eradicate N+1 performance lag
            split_instances = [
                SplitAgreement(
                    asset=asset,
                    collaborator_email=s.get('email', 'anonymous@legalbeat.ai'),
                    share_percentage=s.get('share', 0),
                    role=s.get('role', 'Contributor')
                ) for s in splits_data
            ]
            SplitAgreement.objects.bulk_create(split_instances)
            
        return Response(CreativeAssetSerializer(asset).data, status=201)


def generate_certificate(request, asset_id):
    try:
        # Optimization: Prefetch split agreements to reduce secondary db hits
        asset = CreativeAsset.objects.prefetch_related('splitagreement_set').get(id=asset_id)
        
        response = HttpResponse(content_type='application/pdf')
        response['Content-Disposition'] = f'attachment; filename="LegalBeat_{asset.title}.pdf"'
        
        p = canvas.Canvas(response, pagesize=A4)
        
        # --- Top Branding Block ---
        p.setFont("Helvetica-Bold", 22)
        p.setFillColorRGB(1, 0.29, 0.24)  # Sovereign Coral Accent Color
        p.drawString(70, 770, "LEGALBEAT DIGITAL AFFIDAVIT")
        
        p.setFont("Helvetica", 9)
        p.setFillColorRGB(0.4, 0.4, 0.4)
        p.drawString(70, 750, "Protocol: HMAC-SHA256 // System Node: Nairobi_Sovereign_01")
        p.setStrokeColorRGB(0.8, 0.8, 0.8)
        p.line(70, 740, 520, 740)
        
        # --- Metadata Block ---
        p.setFillColorRGB(0.1, 0.1, 0.1)
        p.setFont("Helvetica-Bold", 14)
        p.drawString(70, 705, f"ASSET WORK: {asset.title.upper()}")
        
        p.setFont("Helvetica", 10)
        p.drawString(70, 685, f"TIMESTAMP: {asset.created_at.strftime('%Y-%m-%d %H:%M:%S UTC')}")
        p.drawString(70, 670, f"SOVEREIGN ID: {asset.id}")
        
        # --- Dynamic Stakeholder Split Block ---
        p.setFont("Helvetica-Bold", 12)
        p.drawString(70, 630, "VERIFIED STAKEHOLDER SHARE DISTRIBUTION:")
        p.line(70, 620, 520, 620)
        
        y_position = 600
        p.setFont("Helvetica", 10)
        
        # Loop through splits dynamic allocation layout
        for agreement in asset.splitagreement_set.all():
            p.drawString(70, y_position, f"• {agreement.collaborator_email}")
            p.drawString(320, y_position, f"Role: {agreement.role}")
            p.drawRightString(520, y_position, f"{agreement.share_percentage}%")
            y_position -= 20
            
            # Prevent page overflow clip out
            if y_position < 180:
                p.showPage()
                y_position = 750
                p.setFont("Helvetica", 10)

        # --- Cryptographic Integrity Footer ---
        p.setStrokeColorRGB(0.8, 0.8, 0.8)
        p.line(70, 150, 520, 150)
        
        p.setFont("Helvetica-Bold", 10)
        p.drawString(70, 130, "INTEGRITY PULSE (HMAC-SHA256):")
        p.setFont("Courier", 8.5)
        p.setFillColorRGB(0.2, 0.2, 0.2)
        p.drawString(70, 115, asset.integrity_hash)
        
        p.setFont("Helvetica-Oblique", 8)
        p.setFillColorRGB(0.5, 0.5, 0.5)
        p.drawString(70, 80, "This digital affidavit constitutes non-repudiable proof of system genesis.")
        p.drawString(70, 70, "Generated autonomously by LegalBeat Infrastructure System.")
        
        p.showPage()
        p.save()
        return response
        
    except CreativeAsset.DoesNotExist:
        return HttpResponse("Asset Not Found", status=404)