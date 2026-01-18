import { HuggingFaceResponse, ProcessedData } from '@/types';

/**
 * Apply core business logic for rental arrears calculation
 * CRITICAL: Start from opening balance, subtract non-rental charges first
 */
export function calculateFinalAmount(aiData: HuggingFaceResponse): ProcessedData {
  // Calculate total non-rental charges
  const totalNonRental = aiData.nonRentalCharges.reduce(
    (sum, charge) => sum + Math.abs(charge.amount), 
    0
  );
  
  // Business Logic: finalRentalAmount = openingBalance - totalNonRental
  // This handles negative balances correctly
  const finalRentalAmount = aiData.openingBalance - totalNonRental;
  
  return {
    tenantName: aiData.tenantName,
    propertyName: aiData.propertyName,
    period: aiData.period,
    openingBalance: aiData.openingBalance,
    rentalCharges: aiData.rentalCharges,
    nonRentalCharges: aiData.nonRentalCharges,
    totalNonRental,
    finalRentalAmount,
  };
}

/**
 * Validate processed data for completeness and accuracy
 */
export function validateProcessedData(data: ProcessedData): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  if (!data.tenantName?.trim()) {
    errors.push('Tenant name is required');
  }
  
  if (!data.propertyName?.trim()) {
    errors.push('Property name is required');
  }
  
  if (!data.period?.trim()) {
    errors.push('Period is required');
  }
  
  if (typeof data.openingBalance !== 'number') {
    errors.push('Opening balance must be a number');
  }
  
  if (!Array.isArray(data.rentalCharges)) {
    errors.push('Rental charges must be an array');
  }
  
  if (!Array.isArray(data.nonRentalCharges)) {
    errors.push('Non-rental charges must be an array');
  }
  
  // Validate charge amounts
  data.rentalCharges.forEach((charge, index) => {
    if (typeof charge.amount !== 'number' || charge.amount < 0) {
      errors.push(`Rental charge ${index + 1} has invalid amount`);
    }
    if (!charge.description?.trim()) {
      errors.push(`Rental charge ${index + 1} missing description`);
    }
  });
  
  data.nonRentalCharges.forEach((charge, index) => {
    if (typeof charge.amount !== 'number' || charge.amount < 0) {
      errors.push(`Non-rental charge ${index + 1} has invalid amount`);
    }
    if (!charge.description?.trim()) {
      errors.push(`Non-rental charge ${index + 1} missing description`);
    }
  });
  
  return {
    valid: errors.length === 0,
    errors
  };
}