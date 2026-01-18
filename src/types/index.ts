// Core data types for rental arrears processing

export interface RentalCharge {
  description: string;
  amount: number;
  date?: string;
}

export interface NonRentalCharge {
  description: string;
  amount: number;
  date?: string;
  category?: string; // e.g., 'maintenance', 'legal', 'insurance'
}

export interface ProcessedData {
  tenantName: string;
  propertyName: string;
  period: string;
  openingBalance: number;
  rentalCharges: RentalCharge[];
  nonRentalCharges: NonRentalCharge[];
  totalNonRental: number;
  finalRentalAmount: number;
}

export interface APIResponse {
  success: boolean;
  data?: ProcessedData;
  error?: string;
  extractedText?: string;
}

export interface HuggingFaceResponse {
  tenantName: string;
  propertyName: string;
  period: string;
  openingBalance: number;
  rentalCharges: RentalCharge[];
  nonRentalCharges: NonRentalCharge[];
}