# Data Flow Diagram (DFD) - Sumbong Legal System

## Overview
This document provides a comprehensive Data Flow Diagram for the Sumbong Legal Incident Classification System, showing how data flows through the system from input to storage and analysis.

---

## Level 0 - Context Diagram

```mermaid
graph TB
    subgraph External["External Entities"]
        User["👤 System User<br/>(Teachers/Admin)"]
        Kaggle["📊 Kaggle Dataset<br/>(Education in Danger)"]
    end
    
    subgraph System["Sumbong Legal System"]
        App["📱 Sumbong Legal<br/>Classification System"]
    end
    
    subgraph Storage["Data Storage"]
        DB["🗄️ Firebase/Local<br/>Database"]
    end
    
    User -->|Submit Incident Reports| App
    User -->|Login/Authentication| App
    User -->|View Reports & Analytics| App
    App -->|Display Classifications| User
    App -->|Show Statistics| User
    
    Kaggle -->|Training Data| App
    App -->|Store Reports| DB
    DB -->|Retrieve Reports| App
    
    style User fill:#e1f5ff
    style Kaggle fill:#fff4e1
    style App fill:#e8f5e9
    style DB fill:#f3e5f5
```

---

## Level 1 - Main System Processes

```mermaid
graph TB
    subgraph Input["Data Input Layer"]
        User["👤 User"]
        KaggleData["📊 Kaggle Dataset<br/>(CSV Files)"]
    end
    
    subgraph Processing["Processing Layer"]
        Auth["1.0<br/>🔐 Authentication<br/>Process"]
        DataProc["2.0<br/>📥 Data Processing<br/>(Python Script)"]
        Classify["3.0<br/>🤖 ML Classification<br/>(Naive Bayes)"]
        ReportMgmt["4.0<br/>📝 Report<br/>Management"]
        Analytics["5.0<br/>📊 Analytics<br/>Engine"]
    end
    
    subgraph Storage["Data Stores"]
        TrainingData["D1: Training Data<br/>(JSON)"]
        UserData["D2: User Data<br/>(Firebase/Auth)"]
        ReportData["D3: Report Data<br/>(Local/Firebase)"]
        Categories["D4: Offense<br/>Categories"]
    end
    
    subgraph Output["Output Layer"]
        UI["📱 User Interface<br/>(React Components)"]
    end
    
    %% Authentication Flow
    User -->|Login Credentials| Auth
    Auth -->|Verify| UserData
    Auth -->|Session Token| UI
    
    %% Data Processing Flow
    KaggleData -->|Raw CSV Data| DataProc
    DataProc -->|Processed Scenarios| TrainingData
    
    %% Classification Flow
    User -->|New Report| ReportMgmt
    ReportMgmt -->|Text Data| Classify
    Classify -->|Load Keywords| Categories
    Classify -->|Load Training Data| TrainingData
    Classify -->|Classification Result| ReportMgmt
    ReportMgmt -->|Save Report| ReportData
    
    %% Analytics Flow
    ReportData -->|Aggregate Data| Analytics
    Analytics -->|Statistics| UI
    
    %% Display Flow
    ReportData -->|Case Data| UI
    UI -->|Display| User
    
    style User fill:#e1f5ff
    style KaggleData fill:#fff4e1
    style Auth fill:#fff9c4
    style DataProc fill:#c8e6c9
    style Classify fill:#ffccbc
    style ReportMgmt fill:#b3e5fc
    style Analytics fill:#f8bbd0
    style TrainingData fill:#d1c4e9
    style UserData fill:#d1c4e9
    style ReportData fill:#d1c4e9
    style Categories fill:#d1c4e9
    style UI fill:#c5e1a5
```

---

## Level 2 - Detailed Classification Process

```mermaid
graph TB
    subgraph UserInput["User Input"]
        IncidentReport["📝 Incident Report<br/>(Text Description)"]
    end
    
    subgraph ClassificationEngine["3.0 Classification Engine (Naive Bayes)"]
        Tokenize["3.1<br/>🔤 Text Tokenization<br/>(Lowercase, Remove Special Chars)"]
        CalcFreq["3.2<br/>🔢 Calculate Word<br/>Frequencies"]
        CalcProb["3.3<br/>📐 Calculate<br/>Probabilities"]
        DetermineCategory["3.4<br/>🎯 Determine<br/>Category"]
        EnhanceResult["3.5<br/>✨ Enhance with<br/>NY State Definitions"]
    end
    
    subgraph DataSources["Data Sources"]
        Keywords["D4.1: Category<br/>Keywords"]
        NYState["D4.2: NY State<br/>Incident Definitions"]
        TrainingSet["D1: Training<br/>Data"]
    end
    
    subgraph Output["Classification Output"]
        Result["📊 Classification Result<br/>(Category, Confidence, Keywords)"]
    end
    
    %% Flow
    IncidentReport -->|Raw Text| Tokenize
    Tokenize -->|Token Array| CalcFreq
    CalcFreq -->|Frequency Map| CalcProb
    
    Keywords -->|Predefined Keywords| CalcProb
    TrainingSet -->|Word Probabilities| CalcProb
    
    CalcProb -->|P(Category|Words)| DetermineCategory
    DetermineCategory -->|Top Category| EnhanceResult
    
    NYState -->|Additional Context| EnhanceResult
    EnhanceResult -->|Final Result| Result
    
    style IncidentReport fill:#e1f5ff
    style Tokenize fill:#fff9c4
    style CalcFreq fill:#fff9c4
    style CalcProb fill:#ffccbc
    style DetermineCategory fill:#ffccbc
    style EnhanceResult fill:#c8e6c9
    style Keywords fill:#d1c4e9
    style NYState fill:#d1c4e9
    style TrainingSet fill:#d1c4e9
    style Result fill:#c5e1a5
```

---

## Level 2 - Report Management Flow

```mermaid
graph TB
    subgraph UserActions["User Actions"]
        Submit["📤 Submit Report"]
        View["👁️ View Reports"]
        Update["✏️ Update Status"]
        Archive["📦 Archive Case"]
    end
    
    subgraph ReportMgmt["4.0 Report Management"]
        Validate["4.1<br/>✅ Validate Input"]
        Classify["4.2<br/>🤖 Classify Report<br/>(Call ML Engine)"]
        Store["4.3<br/>💾 Store Report"]
        Retrieve["4.4<br/>🔍 Retrieve Reports"]
        Filter["4.5<br/>🔎 Filter & Search"]
        UpdateStatus["4.6<br/>🔄 Update Status"]
    end
    
    subgraph DataStore["Data Storage"]
        ReportDB["D3: Report Database<br/>(Active Cases)"]
        ArchiveDB["D3.1: Archive Database<br/>(Closed Cases)"]
    end
    
    subgraph Display["Display Components"]
        Dashboard["📊 Dashboard"]
        ReportsPage["📋 Reports Page"]
        ArchivePage["📦 Archive Page"]
    end
    
    %% Submit Flow
    Submit -->|Form Data| Validate
    Validate -->|Valid Data| Classify
    Classify -->|Classified Report| Store
    Store -->|Save| ReportDB
    
    %% View Flow
    View -->|Request| Retrieve
    Retrieve -->|Query| ReportDB
    ReportDB -->|Results| Filter
    Filter -->|Filtered Data| Dashboard
    Filter -->|Filtered Data| ReportsPage
    
    %% Update Flow
    Update -->|New Status| UpdateStatus
    UpdateStatus -->|Update| ReportDB
    
    %% Archive Flow
    Archive -->|Case ID| UpdateStatus
    UpdateStatus -->|Move| ArchiveDB
    ArchiveDB -->|Display| ArchivePage
    
    style Submit fill:#e1f5ff
    style View fill:#e1f5ff
    style Update fill:#e1f5ff
    style Archive fill:#e1f5ff
    style Validate fill:#fff9c4
    style Classify fill:#ffccbc
    style Store fill:#c8e6c9
    style Retrieve fill:#b3e5fc
    style Filter fill:#b3e5fc
    style UpdateStatus fill:#fff9c4
    style ReportDB fill:#d1c4e9
    style ArchiveDB fill:#d1c4e9
    style Dashboard fill:#c5e1a5
    style ReportsPage fill:#c5e1a5
    style ArchivePage fill:#c5e1a5
```

---

## Level 2 - Analytics & Statistics Flow

```mermaid
graph TB
    subgraph DataSources["Data Sources"]
        Reports["D3: All Reports"]
        Classifications["D3.1: Classifications"]
    end
    
    subgraph AnalyticsEngine["5.0 Analytics Engine"]
        Aggregate["5.1<br/>📊 Aggregate Data"]
        CountByCategory["5.2<br/>🔢 Count by<br/>Category"]
        CountBySchool["5.3<br/>🏫 Count by<br/>School"]
        TrendAnalysis["5.4<br/>📈 Trend<br/>Analysis"]
        Generate["5.5<br/>📋 Generate<br/>Statistics"]
    end
    
    subgraph Output["Visual Output"]
        Charts["📊 Charts & Graphs"]
        Tables["📋 Statistical Tables"]
        Dashboards["🎯 Dashboard Cards"]
    end
    
    Reports -->|Raw Data| Aggregate
    Classifications -->|Category Data| Aggregate
    
    Aggregate -->|Grouped Data| CountByCategory
    Aggregate -->|Grouped Data| CountBySchool
    Aggregate -->|Time Series| TrendAnalysis
    
    CountByCategory -->|Category Stats| Generate
    CountBySchool -->|School Stats| Generate
    TrendAnalysis -->|Trend Data| Generate
    
    Generate -->|Visual Data| Charts
    Generate -->|Tabular Data| Tables
    Generate -->|Summary Data| Dashboards
    
    style Reports fill:#d1c4e9
    style Classifications fill:#d1c4e9
    style Aggregate fill:#fff9c4
    style CountByCategory fill:#b3e5fc
    style CountBySchool fill:#b3e5fc
    style TrendAnalysis fill:#b3e5fc
    style Generate fill:#c8e6c9
    style Charts fill:#c5e1a5
    style Tables fill:#c5e1a5
    style Dashboards fill:#c5e1a5
```

---

## Complete Data Flow Sequence

```mermaid
sequenceDiagram
    participant U as 👤 User
    participant UI as 📱 UI (React)
    participant Auth as 🔐 Auth System
    participant RM as 📝 Report Manager
    participant ML as 🤖 ML Classifier
    participant DB as 🗄️ Database
    participant AN as 📊 Analytics
    
    %% Authentication
    U->>UI: Login
    UI->>Auth: Verify Credentials
    Auth->>DB: Check User Data
    DB-->>Auth: User Info
    Auth-->>UI: Session Token
    UI-->>U: Dashboard Access
    
    %% Report Submission
    U->>UI: Submit Incident Report
    UI->>RM: Validate Report Data
    RM->>ML: Classify Text
    
    ML->>ML: Tokenize Text
    ML->>ML: Calculate Word Frequencies
    ML->>ML: Apply Naive Bayes
    ML->>ML: Determine Category
    
    ML-->>RM: Classification Result
    RM->>DB: Save Report + Classification
    DB-->>RM: Confirmation
    RM-->>UI: Success + Result
    UI-->>U: Display Classification
    
    %% View Reports
    U->>UI: View Reports Page
    UI->>RM: Request Reports
    RM->>DB: Query Reports
    DB-->>RM: Report Data
    RM-->>UI: Formatted Reports
    UI-->>U: Display Reports
    
    %% Analytics
    U->>UI: View Analytics
    UI->>AN: Request Statistics
    AN->>DB: Query All Reports
    DB-->>AN: Aggregate Data
    AN->>AN: Calculate Statistics
    AN->>AN: Generate Charts
    AN-->>UI: Visual Data
    UI-->>U: Display Analytics
```

---

## Data Store Descriptions

| Store ID | Name | Description | Type | Content |
|----------|------|-------------|------|---------|
| **D1** | Training Data | Processed Kaggle dataset for ML training | JSON | Incident scenarios with categories |
| **D2** | User Data | User authentication and profile information | Firebase Auth | User credentials, roles, permissions |
| **D3** | Report Data | Active incident reports and classifications | Local/Firebase | Case details, classifications, status |
| **D3.1** | Archive Data | Closed/resolved cases | Local/Firebase | Historical case records |
| **D4** | Offense Categories | Predefined offense types and keywords | JavaScript Object | Category definitions, keywords |
| **D4.1** | Category Keywords | Keyword lists for each offense category | JavaScript Array | Keywords in English & Tagalog |
| **D4.2** | NY State Definitions | NY State Education Department incident definitions | JavaScript Object | Official incident definitions |

---

## External Data Sources

```mermaid
graph LR
    subgraph External["External Data Sources"]
        Kaggle["📊 Kaggle Dataset<br/>education-in-danger-incident-data"]
        NYState["📚 NY State Education<br/>Department Definitions"]
    end
    
    subgraph Processing["Data Processing"]
        PyScript["🐍 process_kaggle_data.py"]
        JSModule["📦 nyStateIncidentDefinitions.js"]
    end
    
    subgraph System["System Data Stores"]
        Training["D1: trainingData.js"]
        Categories["D4: offenseCategories.js"]
    end
    
    Kaggle -->|CSV Files| PyScript
    PyScript -->|Processed JSON| Training
    
    NYState -->|Manual Integration| JSModule
    JSModule -->|Export| Categories
    
    style Kaggle fill:#fff4e1
    style NYState fill:#e1f5ff
    style PyScript fill:#c8e6c9
    style JSModule fill:#c8e6c9
    style Training fill:#d1c4e9
    style Categories fill:#d1c4e9
```

---

## Key Processes Summary

### 1.0 Authentication Process
- **Input**: User credentials (email, password)
- **Processing**: Verify against Firebase Auth
- **Output**: Session token, user role
- **Data Stores**: D2 (User Data)

### 2.0 Data Processing (Python)
- **Input**: Kaggle CSV files
- **Processing**: Parse, clean, categorize incidents
- **Output**: Training scenarios in JSON format
- **Data Stores**: D1 (Training Data)

### 3.0 ML Classification (Naive Bayes)
- **Input**: Incident description text
- **Processing**: 
  - Tokenize text
  - Calculate word frequencies
  - Apply Bayes theorem with category probabilities
  - Match against keywords (English & Tagalog)
  - Enhance with NY State definitions
- **Output**: Category, confidence score, matched keywords
- **Data Stores**: D1 (Training Data), D4 (Categories)

### 4.0 Report Management
- **Input**: Incident reports, status updates, filters
- **Processing**: CRUD operations, filtering, searching
- **Output**: Formatted reports for display
- **Data Stores**: D3 (Report Data), D3.1 (Archive)

### 5.0 Analytics Engine
- **Input**: All report data
- **Processing**: Aggregate, count, trend analysis
- **Output**: Charts, statistics, dashboards
- **Data Stores**: D3 (Report Data)

---

## Technology Stack Data Flow

```mermaid
graph TB
    subgraph Frontend["Frontend Layer (React)"]
        Components["React Components<br/>(Dashboard, Reports, Analytics)"]
        Hooks["Custom Hooks<br/>(useClassifier)"]
        Router["React Router<br/>(Navigation)"]
    end
    
    subgraph Services["Service Layer"]
        Classifier["naiveBayesClassifier.js<br/>(ML Engine)"]
    end
    
    subgraph Data["Data Layer"]
        StaticData["Static Data<br/>(JS Modules)"]
        LocalStorage["Browser Storage<br/>(Optional)"]
        Firebase["Firebase<br/>(Optional)"]
    end
    
    subgraph External["External Processing"]
        Python["Python Scripts<br/>(Data Processing)"]
    end
    
    Components -->|Use| Hooks
    Components -->|Navigate| Router
    Hooks -->|Call| Classifier
    Components -->|Read| StaticData
    
    Classifier -->|Load| StaticData
    Components -->|Store| LocalStorage
    Components -->|Store| Firebase
    
    Python -->|Generate| StaticData
    
    style Components fill:#e1f5ff
    style Hooks fill:#b3e5fc
    style Router fill:#b3e5fc
    style Classifier fill:#ffccbc
    style StaticData fill:#d1c4e9
    style LocalStorage fill:#c8e6c9
    style Firebase fill:#c8e6c9
    style Python fill:#fff4e1
```

---

## Notes

- **Current State**: The system uses mostly static/dummy data for demonstration
- **Firebase**: Authentication and data storage are prepared but commented out
- **Classification**: Real-time ML classification using Naive Bayes algorithm
- **Multilingual**: Supports English and Filipino/Tagalog keywords
- **Offline-First**: Can operate without backend (data stored locally)
- **Scalability**: Architecture supports adding Firebase backend

---

Generated: February 9, 2026
