from io import BytesIO
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle


def _risk_color(prediction: str):
    if prediction == "Scam":
        return "#ef4444"
    if prediction == "Suspicious":
        return "#f59e0b"
    return "#10b981"


def generate_scan_report(scan: dict, user: dict) -> bytes:
    buffer = BytesIO()
    doc = SimpleDocTemplate(buffer, pagesize=A4, title="PlacementSafe AI Report")
    styles = getSampleStyleSheet()
    styles.add(ParagraphStyle(name="Subtle", textColor=colors.HexColor("#64748b"), fontSize=10))

    result = scan["result"]
    story = [
        Paragraph("PlacementSafe AI", styles["Title"]),
        Paragraph("Protecting Students from Fake Jobs, Internship Scams & Placement Fraud", styles["Subtle"]),
        Spacer(1, 16),
        Paragraph(f"Generated for: {user['name']} ({user['email']})", styles["Normal"]),
        Paragraph(f"Module: {scan['scan_type'].title()}", styles["Normal"]),
        Paragraph(f"Prediction: <font color='{_risk_color(result['prediction'])}'>{result['prediction']}</font>", styles["Heading2"]),
        Spacer(1, 12),
    ]

    details_table = Table([
        ["Scam Probability", f"{result['scam_probability']}%"],
        ["Trust Score", str(result['trust_score'])],
        ["Confidence", f"{result['confidence_score']}%"],
        ["Created At", scan['created_at'].strftime("%Y-%m-%d %H:%M UTC")],
    ], colWidths=[160, 300])
    details_table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#0f172a")),
        ("TEXTCOLOR", (0, 0), (-1, -1), colors.black),
        ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#cbd5e1")),
        ("BOX", (0, 0), (-1, -1), 1, colors.HexColor("#94a3b8")),
        ("ROWBACKGROUNDS", (0, 0), (-1, -1), [colors.whitesmoke, colors.HexColor("#f8fafc")]),
        ("FONTNAME", (0, 0), (-1, -1), "Helvetica"),
        ("PADDING", (0, 0), (-1, -1), 8),
    ]))
    story += [details_table, Spacer(1, 14)]

    story.append(Paragraph("Input Summary", styles["Heading2"]))
    for key, value in scan["input_data"].items():
        story.append(Paragraph(f"<b>{key.replace('_', ' ').title()}:</b> {value}", styles["Normal"]))
    story.append(Spacer(1, 12))

    story.append(Paragraph("Why this result?", styles["Heading2"]))
    for reason in result.get("reasons", []):
        story.append(Paragraph(f"• {reason}", styles["Normal"]))
    story.append(Spacer(1, 12))

    story.append(Paragraph("Recommendations", styles["Heading2"]))
    for reco in result.get("recommendations", []):
        story.append(Paragraph(f"• {reco}", styles["Normal"]))

    doc.build(story)
    return buffer.getvalue()
