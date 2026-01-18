# AI Prompt Documentation - Rental Arrears Processor

## 🎯 Overview

This document details the AI prompt strategy used in the Rental Arrears Processor. The prompt is critical for accurate extraction of rental and non-rental charges from PDF documents.

## 📝 Complete AI Prompt

```text
You are an expert financial document analyzer. Extract rental arrears data from the following PDF text and return ONLY valid JSON.

CRITICAL REQUIREMENTS:
1. Extract ALL rental charges (rent, utilities included in rent, etc.)
2. Extract ALL non-rental charges (maintenance, repairs, legal fees, insurance, admin fees, etc.)
3. Identify opening balance (can be negative, zero, or positive)
4. Use exact amounts from the document
5. Return ONLY JSON - no explanations or additional text

JSON FORMAT (STRICT):
{
  "tenantName": "string",
  "propertyName": "string", 
  "period": "string (e.g., 'Jan 2024 - Dec 2024')",
  "openingBalance": number,
  "rentalCharges": [
    {
      "description": "string",
      "amount": number,
      "date": "string (optional)"
    }
  ],
  "nonRentalCharges": [
    {
      "description": "string", 
      "amount": number,
      "date": "string (optional)",
      "category": "string (optional)"
    }
  ]
}

PDF TEXT TO ANALYZE:
[EXTRACTED_PDF_TEXT_GOES_HERE]
```

## 🔍 Prompt Design Principles

### 1. Clear Role Definition
- **"You are an expert financial document analyzer"**
- Establishes the AI's expertise and context
- Sets expectations for domain knowledge

### 2. Explicit Output Format
- **"return ONLY valid JSON"**
- Prevents explanatory text that could break parsing
- Ensures consistent, machine-readable output

### 3. Critical Requirements List
- Numbered list of essential tasks
- Emphasizes the most important aspects (non-rental charges)
- Covers edge cases (negative balances)

### 4. Strict JSON Schema
- Provides exact structure expected
- Includes data types for each field
- Shows optional fields clearly

## 🎯 Key Prompt Elements

### Rental Charges Identification
```text
"Extract ALL rental charges (rent, utilities included in rent, etc.)"
```
**Purpose:** Ensures comprehensive capture of rent-related items
**Examples:** Monthly rent, utilities, parking fees included in rent

### Non-Rental Charges (MOST IMPORTANT)
```text
"Extract ALL non-rental charges (maintenance, repairs, legal fees, insurance, admin fees, etc.)"
```
**Purpose:** Critical for accurate final calculation
**Examples:** Maintenance costs, legal fees, insurance, administrative charges

### Opening Balance Handling
```text
"Identify opening balance (can be negative, zero, or positive)"
```
**Purpose:** Handles various starting scenarios
**Edge Cases:** Credit balances, zero starts, debt carryovers

### Accuracy Emphasis
```text
"Use exact amounts from the document"
```
**Purpose:** Prevents AI from approximating or rounding
**Critical:** Financial accuracy is paramount

## 🔧 Model Configuration

### Primary Model: Mixtral-8x7B-Instruct-v0.1
```typescript
{
  model: 'mistralai/Mixtral-8x7B-Instruct-v0.1',
  parameters: {
    max_new_tokens: 1000,
    temperature: 0.1,      // Low for consistency
    top_p: 0.9,
    return_full_text: false
  }
}
```

### Fallback Model: DialoGPT-medium
```typescript
{
  model: 'microsoft/DialoGPT-medium',
  parameters: {
    max_new_tokens: 500,
    temperature: 0.1
  }
}
```

## 📊 Response Processing

### JSON Extraction
```typescript
// Extract JSON from AI response
const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
if (!jsonMatch) {
  throw new Error('AI did not return valid JSON format');
}
```

### Data Validation
```typescript
// Validate required fields
if (!parsedData.tenantName || !parsedData.propertyName) {
  throw new Error('Missing required fields in AI response');
}

// Ensure arrays exist
parsedData.rentalCharges = parsedData.rentalCharges || [];
parsedData.nonRentalCharges = parsedData.nonRentalCharges || [];
parsedData.openingBalance = parsedData.openingBalance || 0;
```

## 🎯 Expected JSON Response Format

### Complete Example
```json
{
  "tenantName": "John Smith",
  "propertyName": "123 Main Street, Apt 4B",
  "period": "January 2024 - December 2024",
  "openingBalance": -500.00,
  "rentalCharges": [
    {
      "description": "Monthly Rent - January 2024",
      "amount": 1200.00,
      "date": "2024-01-01"
    },
    {
      "description": "Utilities (included in rent)",
      "amount": 150.00,
      "date": "2024-01-01"
    }
  ],
  "nonRentalCharges": [
    {
      "description": "Maintenance - Plumbing Repair",
      "amount": 250.00,
      "date": "2024-01-15",
      "category": "maintenance"
    },
    {
      "description": "Legal Fees - Eviction Notice",
      "amount": 300.00,
      "date": "2024-02-01",
      "category": "legal"
    },
    {
      "description": "Administrative Fee",
      "amount": 50.00,
      "date": "2024-01-01",
      "category": "administrative"
    }
  ]
}
```

## 🔍 Common AI Response Issues

### Issue 1: Extra Text
**Problem:** AI includes explanations before/after JSON
**Solution:** Regex extraction to find JSON block only

### Issue 2: Invalid JSON
**Problem:** Malformed JSON syntax
**Solution:** Try-catch parsing with fallback model

### Issue 3: Missing Required Fields
**Problem:** AI doesn't extract tenant/property names
**Solution:** Validation with specific error messages

### Issue 4: Incorrect Data Types
**Problem:** Numbers as strings, missing arrays
**Solution:** Type coercion and default value assignment

## 🎯 Prompt Optimization Strategies

### 1. Specificity
- Use concrete examples in requirements
- Specify exact field names and types
- Include edge case handling

### 2. Constraints
- Limit response to JSON only
- Set clear boundaries on what to extract
- Emphasize accuracy over completeness

### 3. Structure
- Use numbered lists for clarity
- Separate requirements from format specification
- Provide complete schema example

### 4. Error Prevention
- Address common failure modes
- Include validation requirements
- Specify fallback behaviors

## 🔧 Testing the Prompt

### Test Cases
1. **Simple rental statement** - Basic rent and utilities
2. **Complex arrears document** - Multiple charges, negative balance
3. **Maintenance-heavy statement** - Many non-rental charges
4. **Minimal information** - Missing optional fields
5. **Edge cases** - Zero balances, single charges

### Validation Criteria
- JSON validity
- Required field presence
- Numeric accuracy
- Charge categorization correctness
- Date format consistency

## 🚀 Future Improvements

### Enhanced Prompting
- Few-shot examples in prompt
- Domain-specific terminology
- Multi-language support

### Model Optimization
- Fine-tuning on rental documents
- Custom model training
- Ensemble model approaches

### Response Enhancement
- Confidence scoring
- Alternative interpretations
- Uncertainty flagging

This prompt design ensures reliable, accurate extraction of rental arrears data while maintaining the flexibility to handle various document formats and edge cases.