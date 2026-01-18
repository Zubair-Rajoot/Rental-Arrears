# Rental Arrears Processor - Implementation Guide

## 🎯 Project Overview

This is a complete production-ready Next.js 14 application that processes rental arrears PDFs using AI. The system extracts text from PDFs, uses Hugging Face AI to understand and categorize charges, applies business logic, and generates Excel reports.

## 🏗 Architecture

### Frontend (Next.js 14 App Router)
- **Main Page** (`src/app/page.tsx`): Central application interface
- **Components**: Modular React components for upload, results, and error handling
- **Styling**: Tailwind CSS for professional, responsive design

### Backend (API Routes)
- **PDF Processing** (`/api/process-pdf`): Handles file upload and AI analysis
- **Excel Generation** (`/api/generate-excel`): Creates downloadable Excel reports

### AI Integration
- **Hugging Face Inference API**: Uses Mixtral/Mistral models for text analysis
- **Precise Prompting**: Structured prompts ensure accurate data extraction
- **Fallback Models**: Multiple model support for reliability

## 🔧 Core Components

### 1. PDF Processing (`src/lib/pdf-processor.ts`)
```typescript
// Key functions:
- extractPDFText(): Extracts and normalizes text from PDF buffer
- validatePDFFile(): Validates file type and size
```

**Features:**
- Removes PDF artifacts (page numbers, headers, footers)
- Normalizes whitespace and formatting
- Handles various PDF layouts (tables, paragraphs)

### 2. AI Analysis (`src/lib/huggingface-client.ts`)
```typescript
// Key functions:
- analyzeWithAI(): Sends text to Hugging Face for analysis
- validateHuggingFaceConfig(): Checks API key configuration
```

**AI Prompt Strategy:**
- Instructs AI to extract rental vs non-rental charges
- Requires strict JSON format response
- Handles edge cases (negative balances, missing data)

### 3. Business Logic (`src/lib/business-logic.ts`)
```typescript
// Key functions:
- calculateFinalAmount(): Applies core business calculation
- validateProcessedData(): Ensures data integrity
```

**Critical Calculation:**
```
Final Rental Amount = Opening Balance - Total Non-Rental Charges
```

### 4. Excel Generation (`src/lib/excel-generator.ts`)
```typescript
// Key functions:
- generateExcelFile(): Creates multi-sheet Excel workbook
- generateExcelFilename(): Creates descriptive filename
```

**Excel Structure:**
- Sheet 1: Rental Charges
- Sheet 2: Non-Rental Charges (highlighted as most important)
- Sheet 3: Summary with calculations and metadata

## 🎨 UI Components

### FileUpload Component
- Drag & drop functionality
- File validation (PDF only, 10MB max)
- Visual feedback during processing
- Error handling for invalid files

### ProcessingResults Component
- Structured data display
- Financial summary with color-coded amounts
- Expandable extracted text preview
- Excel download functionality

### ErrorDisplay Component
- User-friendly error messages
- Troubleshooting suggestions
- Retry functionality

## 🔒 Security & Validation

### File Security
- PDF type validation
- File size limits (10MB)
- Buffer handling for large files

### Data Validation
- Required field checking
- Numeric validation for amounts
- Array validation for charges
- Error aggregation and reporting

### API Security
- Environment variable validation
- Error message sanitization
- Graceful failure handling

## 📊 Data Flow

1. **Upload**: User selects PDF file
2. **Validation**: System validates file type/size
3. **Extraction**: PDF text extracted and normalized
4. **AI Analysis**: Text sent to Hugging Face API
5. **Processing**: AI response parsed and validated
6. **Calculation**: Business logic applied
7. **Display**: Results shown to user
8. **Export**: Excel file generated on demand

## 🚀 Deployment Checklist

### Environment Setup
- [ ] Hugging Face API key configured
- [ ] Node.js 18+ installed
- [ ] Dependencies installed (`npm install --legacy-peer-deps`)

### Production Deployment
- [ ] Environment variables set in deployment platform
- [ ] Build process tested (`npm run build`)
- [ ] Error handling verified
- [ ] File upload limits configured

### Testing
- [ ] PDF upload functionality
- [ ] AI processing with sample documents
- [ ] Excel generation and download
- [ ] Error scenarios (invalid files, API failures)

## 🔧 Configuration Options

### Hugging Face Models
Primary: `mistralai/Mixtral-8x7B-Instruct-v0.1`
Fallback: `microsoft/DialoGPT-medium`

### PDF Processing Limits
- Maximum file size: 10MB
- Supported format: PDF only
- Text extraction: pdf-parse library

### Excel Export Settings
- Format: .xlsx (Excel 2007+)
- Compression: Enabled
- Multiple sheets: 3 (Rental, Non-Rental, Summary)

## 🐛 Common Issues & Solutions

### 1. "Hugging Face API key not configured"
**Solution:** Create `.env.local` with valid `HUGGINGFACE_API_KEY`

### 2. "Could not extract meaningful text from PDF"
**Causes:**
- Scanned/image-based PDF
- Corrupted PDF file
- Password-protected PDF

**Solutions:**
- Use text-based PDFs
- Try different PDF files
- Ensure PDF is not corrupted

### 3. "AI analysis failed"
**Causes:**
- Invalid API key
- Rate limiting
- Model unavailability

**Solutions:**
- Verify API key validity
- Check Hugging Face status
- Wait and retry

### 4. Excel download issues
**Causes:**
- Browser popup blockers
- Invalid processed data
- Memory limitations

**Solutions:**
- Allow popups for the site
- Verify data processing completed
- Try smaller PDF files

## 📈 Performance Considerations

### PDF Processing
- Large files may take longer to process
- Text extraction is CPU-intensive
- Memory usage scales with file size

### AI Processing
- Network latency affects response time
- Model inference time varies
- Rate limits may cause delays

### Excel Generation
- Memory usage for large datasets
- File size affects download time
- Browser compatibility for downloads

## 🔮 Extension Opportunities

### Enhanced AI Features
- Multiple model comparison
- Confidence scoring
- Custom training data

### Advanced PDF Support
- OCR for scanned documents
- Multi-page processing
- Batch file processing

### Reporting Features
- Historical data tracking
- Advanced analytics
- Custom report templates

### Integration Options
- Database storage
- API endpoints for external systems
- Webhook notifications

## 📝 Code Quality

### TypeScript
- Full type safety throughout
- Interface definitions for all data structures
- Strict mode enabled

### Error Handling
- Comprehensive try-catch blocks
- User-friendly error messages
- Logging for debugging

### Code Organization
- Modular architecture
- Separation of concerns
- Reusable utility functions

This implementation provides a solid foundation for rental arrears processing with room for future enhancements and customization.