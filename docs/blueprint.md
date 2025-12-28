# **App Name**: GST Recon Expert

## Core Features:

- File Upload and Parsing: Accepts and parses .xlsx, .xls, .csv, and PDF invoice files, including scanned documents, automatically detecting headers and relevant data fields using OCR technology and parsing.
- Data Normalization: Normalizes extracted data into a standard schema (Invoice Number, Date, Supplier, GSTIN, Taxable Value, etc.), handling different formats, naming conventions, and rounding differences, and identifying missing fields. Employs AI tool that recognizes and categorizes new and unusual data formats.
- Fuzzy Matching Engine: Applies multi-layer, invoice-centric fuzzy matching logic supporting one-to-one, one-to-many, and many-to-one scenarios. Uses primary keys (Invoice Number, GSTIN, Invoice Date) and secondary weighted fuzzy logic on vendor name, invoice number similarity, and value tolerance to identify potential matches. Every match shows matching fields used and weightage per field to explain acceptance or rejection. AI assists in normalization & schema inference, not final match acceptance. Detects and flags CGST/SGST vs IGST mismatch, interstate vs intrastate inconsistency using GSTIN state codes, Tax component sum ≠ total tax, Taxable value variance beyond tolerance. ITC status is treated as risk classification.
- Reconciliation Output: Categorizes invoices into Fully Matched, Partially Matched, Missing in File A/B, GST Classification Error, ITC Not Eligible, or Manual Review Required, providing clear reason codes, a numeric match score (0-100) and confidence level (90-100 Auto Matched, 70-89 Probable Match, <70 No Match). Thresholds are configurable with Indian GST–ready defaults.
- User Dashboard: Presents a clean, finance-friendly UI showing total invoices compared, matched counts, missing invoices, ITC risk/tax mismatch summaries (monetary impact and ITC at risk amount), with drill-down to invoice-level details and row-level comparison. Charts are optional. Minimal counts and totals only, no charts overload.
- Report Generation & Export: Generates and exports full reconciliation reports, exception-only reports, ITC risk reports, and CA working papers in Excel format. Exported Excel includes Original File A values, Original File B values, Difference columns, Match score, Reason code, and Final status. Sheet structure resembles CA working papers, not app logs.
- Configurable Settings: Offers configurable tolerance thresholds, date variance windows, match score thresholds, and GST logic modes for customized reconciliation, with defaults for Indian GST compliance.
- Manual Review Workflow: Provides a Manual Review screen where users can accept a suggested match, reject a match, or override GST classification. Manual decisions are exportable and logged.
- Performance and Scale: Must handle 50,000+ invoices, mixed formats in a single run. Processing should be local, memory-efficient, and deterministic.
- Deployment: Final deliverable must be a Windows .exe desktop application. Web stack may be used internally, but app must run fully offline with no browser dependency. Packaging strategy must be clearly defined (Electron / Tauri / PyInstaller equivalent).
- Future-Proofing: Architecture should allow future integration of: GST portal APIs, Vendor master data, and Historical learning from past reconciliations. (But do not implement now.)

## Style Guidelines:

- Primary color: Deep Indigo (#3F51B5) to convey professionalism and trust. Its rich hue provides a strong, reliable feel suitable for financial applications.
- Background color: Very light desaturated Indigo (#F0F2F9). This creates a clean and calming backdrop that reduces eye strain during long hours of reconciliation work.
- Accent color: Violet (#9575CD), to highlight key actions and important data points. Its brightness creates emphasis without being overly aggressive.
- Body and headline font: 'Inter', a grotesque-style sans-serif, for its modern, machined, objective, and neutral appearance, ensuring legibility and a professional aesthetic.
- Use minimalist icons that are universally understandable in a financial context, focusing on clarity and ease of interpretation. Each icon should contribute to the intuitive nature of the UI.
- Maintain a clean and structured layout, using clear visual hierarchies to guide the user through the reconciliation process. Focus on a balanced distribution of elements to avoid clutter and ensure key information is easily accessible.
- Employ subtle animations to provide feedback during interactions, such as loading or data processing. The goal is to enhance the user experience without distracting from the primary task of reconciliation.