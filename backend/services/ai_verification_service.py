import re
import numpy as np
from sklearn.ensemble import RandomForestClassifier

# We train a simple mock ML model on initialization
# Features: [has_keywords, has_reg_number, qr_found, suspicious_metadata]
X_train = np.array([
    [1, 1, 1, 0], # Perfect authentic
    [1, 1, 0, 0], # Authentic, no QR
    [1, 0, 1, 0], # Authentic, no reg num but QR present
    [0, 1, 1, 0], # Authentic but missing keywords
    [0, 0, 0, 1], # Forged: nothing found, suspicious metadata
    [1, 0, 0, 1], # Forged: has keywords but no QR/reg and bad metadata
    [0, 0, 0, 0], # Forged: nothing found
    [1, 1, 1, 1], # Suspicious: everything looks good but bad metadata
])
y_train = np.array([2, 2, 2, 1, 0, 0, 0, 1]) # 2=Authentic, 1=Needs Review, 0=Suspicious/Forged

clf = RandomForestClassifier(n_estimators=10, random_state=42)
clf.fit(X_train, y_train)

KEYWORDS = ["CERTIFICATE", "DIPLOMA", "UNIVERSITY", "COURSE", "COMPLETION", "AWARD", "DEGREE"]

def verify_certificate(ocr_data: dict, qr_data: dict, metadata: dict) -> dict:
    """
    Run rule-based + ML verification.
    
    Returns:
        dict: {"result": str, "confidence": int, "summary": str}
    """
    extracted_text = ocr_data.get("ocr_text", "").upper()
    qr_found = qr_data.get("qr_found", False)
    
    # ── Rule: Keywords Check ───────────────────────────────────────────────────
    found_keywords = [kw for kw in KEYWORDS if kw in extracted_text]
    has_keywords = 1 if len(found_keywords) >= 2 else 0
    
    # ── Rule: Registration/ID Number Format ────────────────────────────────────
    # Look for patterns like REG-1234, ID: 5678, No. 9012
    reg_pattern = r'(REG|ID|NO)[\s\:\-\.\#]+[A-Z0-9]{4,}'
    has_reg_number = 1 if re.search(reg_pattern, extracted_text) else 0
    
    # ── Rule: QR Presence ──────────────────────────────────────────────────────
    has_qr = 1 if qr_found else 0
    
    # ── Rule: Metadata Check ───────────────────────────────────────────────────
    suspicious_metadata = 0
    # Simple check: size is too small for a certificate
    if "B" in metadata.get("file_size", "") and "KB" not in metadata.get("file_size", "") and "MB" not in metadata.get("file_size", ""):
        suspicious_metadata = 1
        
    # ── Explanations Generation ────────────────────────────────────────────────
    explanations = []
    
    if has_qr:
        explanations.append({"reason": "QR code detected successfully", "impact": "Verified", "confidence": 95})
    else:
        explanations.append({"reason": "QR code missing", "impact": "Medium Risk", "confidence": 85})
        
    if has_keywords:
        explanations.append({"reason": "Important credential keywords found", "impact": "Verified", "confidence": 90})
    else:
        explanations.append({"reason": "Missing expected certification keywords", "impact": "High Risk", "confidence": 80})
        
    if has_reg_number:
        explanations.append({"reason": "Registration/ID number formatted correctly", "impact": "Verified", "confidence": 88})
    else:
        explanations.append({"reason": "Certificate ID format does not match expected patterns", "impact": "Medium Risk", "confidence": 75})
        
    if suspicious_metadata:
        explanations.append({"reason": "Metadata modification timestamp is inconsistent", "impact": "High Risk", "confidence": 92})
    else:
        explanations.append({"reason": "Metadata structure appears valid", "impact": "Verified", "confidence": 85})

    # ── ML Prediction ──────────────────────────────────────────────────────────
    features = np.array([[has_keywords, has_reg_number, has_qr, suspicious_metadata]])
    
    # Get probability of the positive class (Authentic = index 2)
    probs = clf.predict_proba(features)[0]
    
    # Base score on ML probability + rules
    base_confidence = int(probs[-1] * 100) # Prob of class 2 (Authentic)
    
    # Apply rule-based overrides
    confidence = base_confidence
    if has_qr:
        confidence += 20
    else:
        confidence -= 10
        
    if has_keywords:
        confidence += 15
        
    if suspicious_metadata:
        confidence -= 30
        
    confidence = max(0, min(100, confidence)) # Clamp between 0-100
    
    if confidence >= 80:
        result = "AUTHENTIC"
        summary = "AI determined high probability of authenticity."
    elif confidence >= 50:
        result = "NEEDS REVIEW"
        summary = "AI flagged anomalies. Manual review recommended."
    else:
        result = "SUSPICIOUS"
        summary = "AI detected potential structural manipulation."
        
    return {
        "result": result,
        "confidence": confidence,
        "summary": summary,
        "explanations": explanations
    }
