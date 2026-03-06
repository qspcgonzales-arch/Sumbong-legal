# Visual Guide: Naive Bayes Classifier for Sumbong Legal

## System Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        SUMBONG LEGAL SYSTEM                             │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                ┌───────────────────┼───────────────────┐
                │                   │                   │
        ┌───────▼────────┐   ┌──────▼──────┐   ┌──────▼──────┐
        │   Reports Page │   │   Archives  │   │ Dashboard   │
        └───────┬────────┘   └─────────────┘   └─────────────┘
                │
        ┌───────▼──────────────────────────────────┐
        │  ML Classification Button (Toggle)        │
        └───────┬──────────────────────────────────┘
                │
        ┌───────▼──────────────────────────────────┐
        │   Naive Bayes Classifier Module          │
        │  (src/services/naiveBayesClassifier.js)  │
        └───────┬──────────────────────────────────┘
                │
    ┌───────────┼───────────┬────────────────┐
    │           │           │                │
┌───▼────┐ ┌───▼────┐ ┌───▼─────┐ ┌───────▼─────┐
│Tokenize│ │Frequency│ │Compute  │ │ Laplace     │
│Text    │ │Count    │ │Prob.    │ │Smoothing    │
└────────┘ └────────┘ └─────────┘ └─────────────┘
    │           │           │                │
    └───────────┼───────────┼────────────────┘
                │
        ┌───────▼──────────────────────────────────┐
        │   Classification Result                  │
        │  - Predicted Category                    │
        │  - Confidence Score (%)                  │
        │  - Top Predictions                       │
        │  - Extracted Tokens                      │
        └───────┬──────────────────────────────────┘
                │
        ┌───────▼──────────────────────────────────┐
        │  ClassificationResults Component         │
        │  (src/components/ClassificationResults.jsx)
        └───────┬──────────────────────────────────┘
                │
        ┌───────▼──────────────────────────────────┐
        │   Visual Display in Report Modal         │
        │  - Confidence Meter                      │
        │  - Probability Charts                    │
        │  - Category Badges                       │
        │  - Detailed Analysis                     │
        └───────────────────────────────────────────┘
```

## Workflow Diagram

```
User Views Report
       │
       ▼
[ML Classification Enabled?]
       │
   ┌───┴───┐
   │       │
  NO      YES
   │       │
   │       ▼
   │   Click "View" Button
   │       │
   │       ▼
   │   Classify Report
   │       │
   │       ▼
   │   [Confidence Score]
   │       │
   │   ┌───┴─────────────┬───────────────┐
   │   │                 │               │
   │ 80%+            60%-80%          <60%
   │   │                 │               │
   │   ▼                 ▼               ▼
   │ High Confidence   Review       Manual Review
   │ Prediction        Needed       Required
   │   │                 │               │
   │   ▼                 ▼               ▼
   │  Display in       Display with   Display with
   │  Modal            Warning        Alert
   │
   └──────────────────────────────┐
                                  │
                                  ▼
                        User Reviews Analysis
                                  │
                                  ▼
                        [Take Action]
                        │
      ┌─────────┬──────┴────────┬──────────┐
      │         │               │          │
      ▼         ▼               ▼          ▼
    Accept   Refer        Update      Archive
    Result   Case         Status      Case
```

## Classification Process (Detailed)

```
┌────────────────────────────────────────┐
│          Input Report                  │
│  ┌──────────────────────────────────┐  │
│  │ Description: "Student involved  │  │
│  │ in physical altercation with    │  │
│  │ another student in hallway"     │  │
│  │                                  │  │
│  │ offenseType: "Fighting/Brawling"│  │
│  └──────────────────────────────────┘  │
└────────────────────────────────────────┘
              │
              ▼
    ┌──────────────────────┐
    │   TOKENIZATION       │
    │                      │
    │ Text → Words         │
    │ Remove: special chars│
    │ Lowercase text       │
    │ Filter: short words  │
    │                      │
    │ Result: ["student",  │
    │          "physical", │
    │          "altercation",
    │          "hallway"]  │
    └──────────────────────┘
              │
              ▼
    ┌──────────────────────────┐
    │ WORD FREQUENCY COUNT     │
    │                          │
    │ student: 1               │
    │ physical: 1              │
    │ altercation: 1           │
    │ hallway: 1               │
    │ fight: 0 (not in text)   │
    │ assault: 0 (not in text) │
    └──────────────────────────┘
              │
              ▼
    ┌─────────────────────────────────┐
    │  NAIVE BAYES CALCULATION        │
    │                                 │
    │  For each category, calculate:  │
    │                                 │
    │  P(VIOLENCE|doc) =              │
    │  P(VIOLENCE) ×                  │
    │  P(student|VIOLENCE) ×          │
    │  P(physical|VIOLENCE) ×         │
    │  P(altercation|VIOLENCE) ×      │
    │  P(hallway|VIOLENCE)            │
    │                                 │
    │  P(BULLYING|doc) =              │
    │  P(BULLYING) ×                  │
    │  P(student|BULLYING) ×          │
    │  ... (similar calculation)      │
    │                                 │
    │  ... (for all 8 categories)     │
    └─────────────────────────────────┘
              │
              ▼
    ┌────────────────────────┐
    │ SOFTMAX NORMALIZATION  │
    │                        │
    │ Convert log probs to   │
    │ percentages 0-100%     │
    │                        │
    │ VIOLENCE:    89.5%     │
    │ BULLYING:     7.2%     │
    │ SEXUAL:       1.8%     │
    │ CRIMINAL:     0.8%     │
    │ DRUGS:        0.4%     │
    │ ABUSE:        0.2%     │
    │ PROPERTY:     0.1%     │
    │ WEAPONS:      0.0%     │
    └────────────────────────┘
              │
              ▼
    ┌──────────────────────────┐
    │  RESULT ASSEMBLY         │
    │                          │
    │ predictedCategory:       │
    │    VIOLENCE              │
    │                          │
    │ confidence: 89.5         │
    │                          │
    │ probabilities: {         │
    │   VIOLENCE: 89.5,        │
    │   BULLYING: 7.2,        │
    │   ...                   │
    │ }                        │
    │                          │
    │ tokens: ["student",      │
    │          "physical",     │
    │          "altercation"]  │
    └──────────────────────────┘
              │
              ▼
    ┌──────────────────────────┐
    │  DISPLAY IN UI           │
    │                          │
    │ Primary Prediction:      │
    │ ████████████ 89.5%       │
    │ VIOLENCE                 │
    │                          │
    │ Top Predictions:         │
    │ 1. VIOLENCE    89.5%     │
    │ 2. BULLYING     7.2%     │
    │ 3. SEXUAL       1.8%     │
    │                          │
    │ Keywords: student,       │
    │ physical, altercation    │
    └──────────────────────────┘
```

## Confidence Score Interpretation

```
Confidence Score Range:
┌──────────────────────────────────────────────┐
│                                              │
│  0%                                      100%│
│  ├─────────────────────────────────────────┤│
│  │ 0-40% │ 40-60% │ 60-80% │  80-100%    ││
│  │ CRITICAL MANUAL REVIEW MEDIUM   HIGH   ││
│  │        │        │        │            ││
│  └──────────────────────────────────────────┘
│
│ COLOR CODING:
│ 🔴 RED     (0-40%)   - Very Low Confidence
│ 🟠 ORANGE  (40-80%)  - Low to Medium Confidence  
│ 🟢 GREEN   (80-100%) - High Confidence
```

## Reports Page UI Layout

```
┌─────────────────────────────────────────────────────┐
│          Legal Case Reports - DepEd Antipolo City   │
├─────────────────────────────────────────────────────┤
│                                                      │
│ ┌──────────────────────────────────────────────┐   │
│ │ Search Reports...        [🤖 ML Classific.] │   │
│ └──────────────────────────────────────────────┘   │
│                                                      │
│ Filter by Offense Category:                        │
│ [All] [Violence] [Sexual] [Bullying] [Drugs] ...  │
│                                                      │
│ Filter by Status:                                  │
│ [All Active] [New] [Under Investigation] ...      │
│                                                      │
│ Filter by Offense Type: [All ▼]                    │
│                                                      │
│ ┌─────────────────────────────────────────────┐   │
│ │ Showing 45 case(s)                          │   │
│ ├─────────────────────────────────────────────┤   │
│ │ Case ID │ LRN │ Student │ Grade │ Offense │   │
│ │────────────────────────────────────────────│   │
│ │ LC-2025 │ ... │ Cruz, A │ 10-B  │ Physical   │
│ │ 1001    │     │         │       │ Violence   │
│ │ [View] [Edit] [Status] [Refer]             │   │
│ │                                             │   │
│ │ LC-2025 │ ... │ Santos,M│ 9-A   │ Bullying   │
│ │ 1002    │     │         │       │            │
│ │ [View] [Edit] [Status] [Refer]             │   │
│ └─────────────────────────────────────────────┘   │
│                                                      │
└─────────────────────────────────────────────────────┘
```

## Report View Modal with Classification

```
┌───────────────────────────────────────────────────┐
│ Case Details                            [Close ✕] │
├───────────────────────────────────────────────────┤
│                                                    │
│ Case ID: LC-20251001                             │
│ LRN: LRN-400000                                  │
│ Student Name: Student A. Cruz                    │
│ Grade-Section: Grade 10-B                        │
│ Offense Type: Physical Violence/Assault          │
│ Category: VIOLENCE                               │
│ Description: Incident involving physical         │
│             violence reported by school          │
│ Date Filed: 2025-10-15                          │
│ Status: Under Investigation                      │
│ Photo Evidence: ✓ 2 Photos Attached             │
│ Video Evidence: ✓ 1 Video Attached              │
│ Location: Gymnasium                              │
│ Coordinates: 14.5995, 121.0794                  │
│                                                    │
│ ┌─────── Classification Analysis ───────┐       │
│ │                                        │       │
│ │ Primary Prediction    Confidence Meter│       │
│ │ ┌────────────────┐   ██████████ 92.3%│       │
│ │ │ VIOLENCE       │   VIOLENCE        │       │
│ │ └────────────────┘                   │       │
│ │                                       │       │
│ │ Top Predictions                      │       │
│ │ #1 VIOLENCE     92.3% █████████     │       │
│ │ #2 BULLYING      5.1% ██            │       │
│ │ #3 CRIMINAL      2.1% █             │       │
│ │                                       │       │
│ │ Key Terms Found: violence physical   │       │
│ │                  assault fighting    │       │
│ │                                       │       │
│ │ [View All Probabilities ▼]          │       │
│ └────────────────────────────────────┘       │
│                                                    │
├───────────────────────────────────────────────────┤
│ [Close]                            [Edit] [Save] │
└───────────────────────────────────────────────────┘
```

## Data Flow Diagram

```
┌─────────────────────┐
│  User Action        │
│  - Click "View"     │
│  - Report Opens     │
└──────────┬──────────┘
           │
           ▼
┌──────────────────────────────┐
│  Check Classification Enabled?│
└──────────┬──────────┬────────┘
           │          │
         YES         NO
           │          │
           ▼          └──────────┐
┌─────────────────────┐          │
│ Classify Report     │          │
│  - Get Description  │          │
│  - Get Offense Type │          │
│  - Run Algorithm    │          │
└──────────┬──────────┘          │
           │                     │
           ▼                     │
┌──────────────────────────────────┐
│  Store Classification Result      │
│  classificationResults[reportId]  │
└──────────┬───────────────────────┘
           │
           ▼
┌──────────────────────────────────┐
│  Display Report Modal            │
│  - Basic Information             │
│  - Media Gallery (if available)  │
│  - Classification Results (if    │
│    available and enabled)        │
└──────────────────────────────────┘
           │
           ▼
┌──────────────────────────────────┐
│  User Reviews Results            │
│  - Reads Prediction              │
│  - Checks Confidence             │
│  - Reviews Top Predictions       │
└──────────────────────────────────┘
           │
           ▼
┌──────────────────────────────────┐
│  User Takes Action               │
│  - Proceeds with action          │
│  - Requests manual review        │
│  - Escalates if needed           │
└──────────────────────────────────┘
```

## Category Hierarchy

```
OFFENSE CATEGORIES (8)
│
├── VIOLENCE (5 subtypes)
│   ├─ Physical Violence/Assault
│   ├─ Serious Physical Injury
│   ├─ Armed Violence
│   ├─ Fighting/Brawling
│   └─ Gang-related Violence
│
├── SEXUAL (3 subtypes)
│   ├─ Sexual Harassment
│   ├─ Sexual Assault/Abuse
│   └─ Rape/Sexual Violence
│
├── BULLYING (4 subtypes)
│   ├─ Bullying (Repeated/Severe)
│   ├─ Cyberbullying (Severe)
│   ├─ Threats and Intimidation
│   └─ Extortion
│
├── DRUGS (2 subtypes)
│   ├─ Drug-related Offenses (Possession)
│   └─ Drug Trafficking
│
├── WEAPONS (1 subtype)
│   └─ Possession of Weapons
│
├── PROPERTY (4 subtypes)
│   ├─ Theft/Robbery
│   ├─ Destruction of Property
│   ├─ Vandalism (Major)
│   └─ Arson
│
├── ABUSE (2 subtypes)
│   ├─ Child Abuse Cases
│   └─ Hazing
│
└── CRIMINAL (5 subtypes)
    ├─ Organized Criminal Activity
    ├─ Kidnapping/Abduction
    ├─ Murder/Homicide Attempt
    ├─ Human Trafficking
    └─ Gambling
```

## Color Scheme

```
UI Color Palette:
┌──────────────────────────────────────────────┐
│ Primary Blue    #1976D2 (Buttons, Headers)   │
│ Success Green   #4CAF50 (High Confidence)    │
│ Warning Orange  #FF9800 (Medium Confidence)  │
│ Error Red       #F44336 (Low Confidence)     │
│ Light Gray      #F5F7FA (Backgrounds)        │
│ Dark Gray       #333333 (Text)               │
│ Accent Yellow   #FFB703 (Search Bar Border)  │
└──────────────────────────────────────────────┘

Confidence Meter Colors:
80-100% ▓▓▓▓▓▓▓▓▓▓  🟢 GREEN  (High)
60-80%  ▓▓▓▓▓▓░░░░  🟠 ORANGE (Medium)
40-60%  ▓▓▓░░░░░░░  🟠 ORANGE (Low)
0-40%   ▓░░░░░░░░░  🔴 RED    (Critical)
```

This visual guide provides a comprehensive overview of the classifier system architecture, workflow, and UI presentation.
