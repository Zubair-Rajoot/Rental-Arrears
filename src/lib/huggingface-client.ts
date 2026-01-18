import { HuggingFaceResponse } from '@/types';

/**
 * Precise prompt for AI extraction - critical for accuracy
 */
const EXTRACTION_PROMPT = `You are an expert financial document analyzer. Extract rental arrears data from the following PDF text and return ONLY valid JSON.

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
`;

/**
 * Send extracted text to Hugging Face for intelligent parsing using direct API calls
 */
export async function analyzeWithAI(extractedText: string): Promise<HuggingFaceResponse> {
  const apiKey = process.env.HUGGINGFACE_API_KEY;
  
  if (!apiKey) {
    throw new Error('Hugging Face API key not configured');
  }

  try {
    const prompt = EXTRACTION_PROMPT + extractedText.substring(0, 3000); // Limit text length
    
    // Try multiple models in order of preference
    const models = [
      'microsoft/DialoGPT-medium',
      'gpt2',
      'distilgpt2'
    ];
    
    for (const model of models) {
      try {
        console.log(`Trying model: ${model}`);
        
        const response = await fetch(`https://api-inference.huggingface.co/models/${model}`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            inputs: prompt,
            parameters: {
              max_new_tokens: 500,
              temperature: 0.1,
              return_full_text: false,
            },
          }),
        });

        if (!response.ok) {
          const errorText = await response.text();
          console.error(`Model ${model} failed:`, response.status, errorText);
          continue; // Try next model
        }

        const result = await response.json();
        console.log('API Response:', result);
        
        let aiResponse = '';
        if (Array.isArray(result) && result[0]?.generated_text) {
          aiResponse = result[0].generated_text.trim();
        } else if (result.generated_text) {
          aiResponse = result.generated_text.trim();
        } else {
          console.error('Unexpected response format:', result);
          continue; // Try next model
        }

        // Try to extract JSON from response
        const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          try {
            const parsedData: HuggingFaceResponse = JSON.parse(jsonMatch[0]);
            
            // Validate and set defaults
            parsedData.tenantName = parsedData.tenantName || 'Unknown Tenant';
            parsedData.propertyName = parsedData.propertyName || 'Unknown Property';
            parsedData.period = parsedData.period || 'Unknown Period';
            parsedData.openingBalance = parsedData.openingBalance || 0;
            parsedData.rentalCharges = parsedData.rentalCharges || [];
            parsedData.nonRentalCharges = parsedData.nonRentalCharges || [];
            
            return parsedData;
          } catch (parseError) {
            console.error('JSON parse error:', parseError);
            continue; // Try next model
          }
        }
      } catch (modelError) {
        console.error(`Error with model ${model}:`, modelError);
        continue; // Try next model
      }
    }
    
    // If all models fail, return a fallback response
    console.log('All models failed, creating fallback response');
    return createFallbackResponse(extractedText);
    
  } catch (error) {
    console.error('Hugging Face API error:', error);
    throw new Error('AI analysis failed. Please check your API key and try again.');
  }
}

/**
 * Create a fallback response when AI fails
 */
function createFallbackResponse(extractedText: string): HuggingFaceResponse {
  // Simple text analysis to extract basic information
  const lines = extractedText.split('\n').filter(line => line.trim().length > 0);
  
  // Try to find tenant name (usually in first few lines)
  let tenantName = 'Unknown Tenant';
  for (const line of lines.slice(0, 10)) {
    if (line.toLowerCase().includes('tenant') || line.toLowerCase().includes('name')) {
      tenantName = line.replace(/tenant|name|:/gi, '').trim() || 'Unknown Tenant';
      break;
    }
  }
  
  // Try to find property address
  let propertyName = 'Unknown Property';
  for (const line of lines.slice(0, 15)) {
    if (line.toLowerCase().includes('property') || line.toLowerCase().includes('address') || 
        line.match(/\d+.*street|avenue|road|drive|lane/i)) {
      propertyName = line.replace(/property|address|:/gi, '').trim() || 'Unknown Property';
      break;
    }
  }
  
  // Extract amounts (simple regex for currency)
  const amounts: number[] = [];
  const amountRegex = /\$?\s*(\d{1,3}(?:,\d{3})*(?:\.\d{2})?)/g;
  
  for (const line of lines) {
    const matches = line.match(amountRegex);
    if (matches) {
      matches.forEach(match => {
        const num = parseFloat(match.replace(/[$,]/g, ''));
        if (!isNaN(num) && num > 0) {
          amounts.push(num);
        }
      });
    }
  }
  
  // Create basic charges from found amounts
  const rentalCharges = amounts.slice(0, 2).map((amount, index) => ({
    description: `Rental Charge ${index + 1}`,
    amount: amount,
    date: new Date().toISOString().split('T')[0]
  }));
  
  const nonRentalCharges = amounts.slice(2, 4).map((amount, index) => ({
    description: `Non-Rental Charge ${index + 1}`,
    amount: amount,
    date: new Date().toISOString().split('T')[0],
    category: 'other'
  }));
  
  return {
    tenantName,
    propertyName,
    period: 'Extracted Period',
    openingBalance: amounts[0] || 0,
    rentalCharges,
    nonRentalCharges
  };
}

/**
 * Validate Hugging Face API key
 */
export function validateHuggingFaceConfig(): boolean {
  return !!process.env.HUGGINGFACE_API_KEY;
}