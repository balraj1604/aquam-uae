#!/usr/bin/env python3
import os
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.lib.units import mm
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle

OUT_DIR = "/Users/a44/Documents/ChatGPT/AQUAM/aquam-uae/public/datasheets"
os.makedirs(OUT_DIR, exist_ok=True)

STONE = colors.HexColor("#F4F1EC")
WARM = colors.HexColor("#EAE4DA")
INK = colors.HexColor("#171513")
MUTED = colors.HexColor("#59534C")
BRONZE = colors.HexColor("#8C6849")
RULE = colors.HexColor("#D2C9BC")

MODELS = [
    {
        "file": "AQUAM-AQ-20X-UAE.pdf",
        "name": "AQ-20X",
        "subtitle": "Home & Office Atmospheric Water Generator · Wood-Panel Architecture (UAE Bronze Concept Finish Shown)",
        "category": "RESIDENTIAL & EXECUTIVE SUITE",
        "price": "AED 28,900 (25% refundable deposit: AED 7,225)",
        "lead": "~3-month Tokyo engineering & UAE export fulfillment",
        "summary": "Flagship furniture-grade atmospheric water generator engineered by AQUAM, Inc. (Tokyo). Official Japanese edition features wood-panel finishing; UAE brushed-bronze architectural monolith finish is shown as a concept edition in development with AQUAM, Inc. Produces chilled, bio-mineralized drinking water directly from ambient air without plumbing or plastic bottles.",
        "specs": [
            ("Maximum Daily Yield", "Up to 22 L/day (at 27°C / 60% RH)"),
            ("Typical Indoor AC Yield", "~12 L/day (at 25°C / 50% RH typical air-conditioned room)"),
            ("Water Temperature", "4–10°C chilled dispense (no hot water)"),
            ("Dimensions (W × D × H)", "W480 × D390 × H1,035 mm (H1,335 mm incl. gooseneck faucet)"),
            ("Dry Weight", "70 kg"),
            ("Internal Storage Tank", "9 L with UV-C continuous circulation sterilization"),
            ("Power Supply", "Japan domestic 100V single-phase · UAE 230V / 50Hz Type G export build confirmed per order"),
            ("Power Consumption", "35 W (eco standby) / 520 W (50Hz) · 640 W (60Hz) generating"),
            ("Operating Climate Window", "Optimal above 15°C and 40% RH (generation may pause at ≤15°C or ≤40% RH)"),
            ("Placement & Clearance", "Indoor use only · Minimum 20 cm clearance from walls/furniture · Level floor"),
            ("Filter Replacement", "Annual (1× per year) · AF-1 / AF-2 / AF-3 user-replaceable 3-filter set (Complimentary 1st-year UAE Dubai dust pack included)"),
            ("Warranty & Service Life", "1-year standard warranty (extendable to 5 years · AED 2,400) · 7-year design service life"),
            ("Water Quality Standard", "Verified against Japan's 51 Water Supply Act criteria (MHLW) · Safe for small children & pregnant women"),
            ("Recommended Capacity", "~10–25 people/day · Displaces up to ~44 × 500 ml bottles/day at rated output"),
        ],
    },
    {
        "file": "AQUAM-AQ-20XR-UAE.pdf",
        "name": "AQ-20XR",
        "subtitle": "Compact Made-in-Japan Atmospheric Water Generator · Architectural White",
        "category": "APARTMENTS, PRIVATE OFFICES & STUDIOS",
        "price": "AED 21,900 (25% refundable deposit: AED 5,475)",
        "lead": "~3-month Tokyo build & UAE export fulfillment",
        "summary": "Compact Made-in-Japan atmospheric water generator engineered for apartments, boutique studios, and executive offices. Combines HEPA + activated carbon air intake (filtering PM2.5 and fine dust) with 3-stage water filtration, natural mineral-stone conditioning, and UV-C sterilization.",
        "specs": [
            ("Origin", "Made in Japan (AQUAM, Inc., Tokyo)"),
            ("Maximum Daily Yield", "Up to 22 L/day (at 27°C / 60% RH)"),
            ("Typical Indoor AC Yield", "~12 L/day (at 25°C / 50% RH typical air-conditioned room)"),
            ("Water Temperature", "4–10°C chilled dispense (no hot water)"),
            ("Dimensions (W × D × H)", "W455 × D333 × H923 mm"),
            ("Dry Weight", "45 kg"),
            ("Internal Storage Tank", "9 L with UV-C continuous circulation sterilization"),
            ("Power Supply", "Japan domestic 100V single-phase · UAE 230V / 50Hz Type G export build confirmed per order"),
            ("Power Consumption", "35 W (eco standby) / 520 W (50Hz) · 640 W (60Hz) generating"),
            ("Operating Climate Window", "Optimal above 15°C and 40% RH (generation may pause at ≤15°C or ≤40% RH)"),
            ("Placement & Clearance", "Indoor use only · Minimum 20 cm clearance from walls/furniture · Level floor"),
            ("Filter Replacement", "Annual (1× per year) · AF-1 / AF-2 / AF-3 user-replaceable set (Complimentary 1st-year UAE Dubai dust pack included)"),
            ("Warranty & Service Life", "1-year standard warranty (extendable to 5 years · AED 2,400) · 7-year design service life"),
            ("Water Quality Standard", "Verified against Japan's 51 Water Supply Act criteria (MHLW) · Safe for small children & pregnant women"),
        ],
    },
    {
        "file": "AQUAM-AQ-80V-UAE.pdf",
        "name": "AQ-80V",
        "subtitle": "Indoor / Outdoor High-Capacity Stand Model · 80 L/day",
        "category": "CORPORATE OFFICES, ESTATES, COURTYARDS & CLINICS",
        "price": "AED 89,000 (25% refundable deposit: AED 22,250)",
        "lead": "Made to order · ~3-month Tokyo production & UAE export fulfillment",
        "summary": "Versatile stand-type commercial atmospheric water generator engineered for both indoor and sheltered outdoor placement. Features a 40 L internal storage tank, 3-stage water filtration plus ceramic filter, and automatic UV lamp circulation sterilization every 2 hours.",
        "specs": [
            ("Maximum Daily Yield", "Up to 80 L/day (at 30°C / 80% RH)"),
            ("Water Temperature", "Room-temperature dispense (ambient drinking water)"),
            ("Placement Versatility", "Indoor & outdoor capable (unique in the AQUAM lineup)"),
            ("Dimensions (W × D × H)", "W531 × D587 × H1,160 mm"),
            ("Dry Weight", "102 kg"),
            ("Internal Storage Tank", "40 L storage tank"),
            ("Filtration & Sterilization", "3-stage water filters + ceramic filter · Automatic UV lamp circulation every 2 hours"),
            ("Power Supply", "AC 100V / 220V single-phase, 50Hz / 60Hz (UAE 230V/50Hz export confirmed per order)"),
            ("Power Consumption", "1,250 W rated input"),
            ("Operating Climate Window", "Optimal above 15°C and 40% RH (coastal UAE summer/evening humidity yields near-peak output)"),
            ("Filter Replacement", "Every 6 months (2× per year) · AF-1 / AF-2 / AF-3 filter kit (Complimentary 1st-year Dubai filter pack included)"),
            ("Warranty & Service Life", "1-year standard warranty (extendable to 5 years · AED 2,400) · 7-year design service life"),
            ("Recommended Capacity", "~40–80 people/day · Displaces up to ~160 × 500 ml bottles/day"),
        ],
    },
    {
        "file": "AQUAM-AQ-60V-UAE.pdf",
        "name": "AQ-60V",
        "subtitle": "Commercial Digital-Signage Atmospheric Water Station · 27-Inch Vertical Display",
        "category": "COMMERCIAL TOWERS, HOTEL LOBBIES, VENUES & CAMPUSES",
        "price": "AED 135,000 (25% refundable deposit: AED 33,750)",
        "lead": "Made to order · ~3-month Tokyo production & UAE export fulfillment",
        "summary": "Public-facing architectural water station combining up to 60 L/day of chilled drinking water with an integrated 27-inch vertical LCD digital signage display for brand storytelling, ESG metrics, or venue announcements. Deployed in municipal and high-traffic commercial demonstrations across Japan.",
        "specs": [
            ("Maximum Daily Yield", "Up to 60 L/day (at 30°C / 80% RH)"),
            ("Typical Indoor AC Yield", "~24 L/day (at 25°C / 50% RH)"),
            ("Water Temperature", "4–10°C chilled dispense"),
            ("Integrated Display", "27-inch vertical LCD digital signage (W336 × H597 mm)"),
            ("Dimensions (W × D × H)", "W740 × D660 × H1,798 mm"),
            ("Weight", "165 kg dry / ~200 kg full (verify floor load & delivery route)"),
            ("Internal Storage Tank", "35 L chilled storage tank"),
            ("Power Supply", "AC 100V / 200V–230V single-phase, 50Hz / 60Hz (UAE export confirmed per order)"),
            ("Power Consumption", "70–150 W (eco / cooling standby) · 870 W (active generation)"),
            ("Filter Replacement", "Every 6 months (2× per year) · AF-1 / AF-2 / AF-3 filter kit (Complimentary 1st-year Dubai filter pack included)"),
            ("Smart Telemetry", "IoT monitoring capability (output, storage, usage & CO₂ tracking)"),
            ("Warranty & Service Life", "1-year standard warranty (extendable to 5 years · AED 2,400) · 7-year design service life"),
            ("Recommended Capacity", "~30–60 people/day · Displaces up to ~120 × 500 ml bottles/day"),
        ],
    },
    {
        "file": "AQUAM-AQ-200-UAE.pdf",
        "name": "AQ-200",
        "subtitle": "High-Output Commercial & Resilience Atmospheric Water Plant · 200 L/day",
        "category": "LUXURY RESORTS, HOSPITALS, ESTATES & BCP HUBS",
        "price": "AED 229,000 (25% refundable deposit: AED 57,250)",
        "lead": "Made to order · ~3-month Tokyo production & UAE export fulfillment",
        "summary": "Heavy-duty commercial atmospheric water generator producing up to 200 L/day (8 L/hour) for luxury hospitality, private hospitals, corporate campuses, and disaster-resilience hubs. Field-proven at Shibuya's Air Drip Coffee flagship and deployed during the 2024 Noto Peninsula earthquake relief effort.",
        "specs": [
            ("Maximum Daily Yield", "Up to 200 L/day · 8 L/hour (at 27°C / 60% RH)"),
            ("Water Temperature", "Chilled & ambient commercial dispense (4–10°C)"),
            ("Dimensions (W × D × H)", "W1,250 × D900 × H1,600 mm"),
            ("Dry Weight", "380 kg (verify floor load & freight access)"),
            ("Internal Storage Tank", "46 L total (16 L chilled + 30 L reserve storage)"),
            ("Power Supply", "Japan domestic 200V 3-phase (18.5 A) · UAE 400V 3-phase export build subject to factory confirmation"),
            ("Operating Climate Window", "Optimal above 15°C and 40% RH · Sheltered, ventilated commercial room or plant area"),
            ("Filtration & Sterilization", "HEPA + carbon air intake, multi-stage water filtration, natural mineral-stone filter & UV-C circulation"),
            ("Field Provenance", "Operated daily at Air Drip Coffee (Shibuya, Tokyo) & deployed for Noto Peninsula earthquake relief"),
            ("Warranty & Service Life", "1-year standard warranty (extendable to 5 years · AED 2,400) · 7-year design service life"),
            ("Recommended Capacity", "~100–200+ people/day · Displaces up to ~400 × 500 ml bottles/day"),
        ],
    },
    {
        "file": "AQUAM-AQ-1000-UAE.pdf",
        "name": "AQ-1000",
        "subtitle": "Industrial & Community-Scale Containerized Atmospheric Water Plant · 1,000 L/day",
        "category": "ISLAND RESORTS, ECO-RETREATS & MASTER COMMUNITIES",
        "price": "Custom Proposal (25% deposit upon engineered specification)",
        "lead": "Custom made-to-order engineering · Lead time confirmed at site survey",
        "summary": "Industrial-scale atmospheric water plant housed in a 10 ft to 20 ft containerized architecture producing up to 1,000 L/day (40 L/hour). Designed for off-grid island resorts, eco-retreats, industrial compounds, and municipal disaster-resilience hubs; pairs with external storage tanks and solar/generator microgrids.",
        "specs": [
            ("Maximum Daily Yield", "Up to 1,000 L/day · 40 L/hour (at 27°C / 60% RH)"),
            ("Form Factor", "10 ft – 20 ft containerized architecture (customizable to site)"),
            ("Estimated Weight", "~3.5 tonnes (provisional, configuration dependent)"),
            ("External Storage", "Separate external potable storage tank required (sized to site demand)"),
            ("Power Supply", "Japan domestic 200V 3-phase · Custom UAE 400V 3-phase / solar-hybrid or generator integration"),
            ("Rated Power Input", "~24 kW (provisional, final electrical schedule confirmed in proposal)"),
            ("Operating Climate Window", "Optimal above 15°C and 40% RH · Engineered for coastal Gulf ambient conditions"),
            ("Filtration & Sterilization", "Industrial HEPA + carbon intake, multi-stage filtration, mineral conditioning & UV-C sterilization"),
            ("Compliance & Site Survey", "Site engineering, floor/pad loading, MoIAT conformity & commissioning managed per project"),
            ("Recommended Capacity", "~500–1,000+ people/day · Displaces up to ~2,000 × 500 ml bottles/day"),
        ],
    },
]

styles = getSampleStyleSheet()
eyebrow_s = ParagraphStyle("eyebrow", parent=styles["Normal"], fontName="Helvetica-Bold", fontSize=8, leading=11, textColor=BRONZE, spaceAfter=4)
title_s = ParagraphStyle("title", parent=styles["Normal"], fontName="Helvetica-Bold", fontSize=24, leading=28, textColor=INK, spaceAfter=4)
sub_s = ParagraphStyle("sub", parent=styles["Normal"], fontName="Helvetica", fontSize=10, leading=14, textColor=MUTED, spaceAfter=10)
body_s = ParagraphStyle("body", parent=styles["Normal"], fontName="Helvetica", fontSize=9.2, leading=13.5, textColor=INK, spaceAfter=10)
th_s = ParagraphStyle("th", parent=styles["Normal"], fontName="Helvetica-Bold", fontSize=8.5, leading=11, textColor=MUTED)
td_k = ParagraphStyle("tdk", parent=styles["Normal"], fontName="Helvetica-Bold", fontSize=8.5, leading=12, textColor=INK)
td_v = ParagraphStyle("tdv", parent=styles["Normal"], fontName="Helvetica", fontSize=8.5, leading=12, textColor=INK)
foot_s = ParagraphStyle("foot", parent=styles["Normal"], fontName="Helvetica", fontSize=7.5, leading=10.5, textColor=MUTED)

for m in MODELS:
    path = os.path.join(OUT_DIR, m["file"])
    doc = SimpleDocTemplate(path, pagesize=A4, leftMargin=18*mm, rightMargin=18*mm, topMargin=16*mm, bottomMargin=16*mm, title=f"AQUAM {m['name']} UAE Technical Datasheet", author="AQUAM UAE")
    story = []
    # Top brand header
    hdr = Table([
        [Paragraph("<b>AQUAM</b>  <font color='#8C6849'>UAE</font>", ParagraphStyle("b", fontName="Helvetica-Bold", fontSize=13, textColor=INK)),
         Paragraph("TECHNICAL SPECIFICATION SHEET · 2026 UAE EDITION", ParagraphStyle("r", fontName="Helvetica", fontSize=8, alignment=2, textColor=MUTED))]
    ], colWidths=[70*mm, 104*mm])
    hdr.setStyle(TableStyle([("VALIGN", (0,0), (-1,-1), "MIDDLE"), ("BOTTOMPADDING", (0,0), (-1,-1), 6)]))
    story.append(hdr)
    story.append(HRFlowable(width="100%", thickness=0.8, color=INK, spaceAfter=10))

    story.append(Paragraph(m["category"], eyebrow_s))
    story.append(Paragraph(f"AQUAM {m['name']}", title_s))
    story.append(Paragraph(m["subtitle"], sub_s))
    story.append(Paragraph(m["summary"], body_s))

    # Key commercial bar
    bar = Table([
        [Paragraph("<b>UAE LANDED PRICE</b><br/>" + m["price"], td_v),
         Paragraph("<b>FULFILLMENT PATHWAY</b><br/>" + m["lead"], td_v)]
    ], colWidths=[87*mm, 87*mm])
    bar.setStyle(TableStyle([
        ("BACKGROUND", (0,0), (-1,-1), STONE),
        ("BOX", (0,0), (-1,-1), 0.5, RULE),
        ("INNERGRID", (0,0), (-1,-1), 0.5, RULE),
        ("TOPPADDING", (0,0), (-1,-1), 7),
        ("BOTTOMPADDING", (0,0), (-1,-1), 7),
        ("LEFTPADDING", (0,0), (-1,-1), 8),
        ("RIGHTPADDING", (0,0), (-1,-1), 8),
    ]))
    story.append(bar)
    story.append(Spacer(1, 6*mm))

    # Specs table
    rows = [[Paragraph("SPECIFICATION", th_s), Paragraph("VERIFIED PARAMETER", th_s)]]
    for k, v in m["specs"]:
        rows.append([Paragraph(k, td_k), Paragraph(v, td_v)])
    tbl = Table(rows, colWidths=[56*mm, 118*mm], repeatRows=1)
    tbl.setStyle(TableStyle([
        ("BACKGROUND", (0,0), (-1,0), WARM),
        ("LINEBELOW", (0,0), (-1,0), 0.8, INK),
        ("LINEBELOW", (0,1), (-1,-1), 0.4, RULE),
        ("VALIGN", (0,0), (-1,-1), "TOP"),
        ("TOPPADDING", (0,0), (-1,-1), 5),
        ("BOTTOMPADDING", (0,0), (-1,-1), 5),
        ("LEFTPADDING", (0,0), (-1,-1), 6),
        ("RIGHTPADDING", (0,0), (-1,-1), 6),
    ]))
    story.append(tbl)
    story.append(Spacer(1, 6*mm))
    story.append(HRFlowable(width="100%", thickness=0.5, color=RULE, spaceAfter=5))
    story.append(Paragraph(
        "<b>Important UAE Export & Regulatory Notice:</b> Published performance data sourced from AQUAM, Inc. (aquam.jp, Tokyo, est. 2019). "
        "Actual daily water output varies with ambient temperature, relative humidity, and indoor air-conditioning levels. "
        "UAE electrical export configuration (230V/50Hz Type G or 400V 3-phase) and MoIAT ECAS/G-Mark conformity under a UAE-licensed importer are confirmed per order with AQUAM Tokyo. "
        "Concierge & technical inquiries: https://aquam-uae.netlify.app",
        foot_s
    ))
    doc.build(story)
    print("Generated", path, os.path.getsize(path))
