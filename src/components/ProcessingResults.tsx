'use client';

import { useState } from 'react';
import { ProcessedData } from '@/types';
import { Download, Eye, EyeOff, AlertTriangle, CheckCircle, TrendingUp, DollarSign, FileSpreadsheet, Calendar } from 'lucide-react';

interface ProcessingResultsProps {
  data: ProcessedData;
  extractedText?: string;
  onDownloadExcel: () => void;
  isGeneratingExcel: boolean;
}

export default function ProcessingResults({ 
  data, 
  extractedText, 
  onDownloadExcel, 
  isGeneratingExcel 
}: ProcessingResultsProps) {
  const [showExtractedText, setShowExtractedText] = useState(false);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const getFinalAmountColor = () => {
    if (data.finalRentalAmount > 0) return 'text-red-600';
    if (data.finalRentalAmount < 0) return 'text-emerald-600';
    return 'text-slate-600';
  };

  const getFinalAmountBgColor = () => {
    if (data.finalRentalAmount > 0) return 'from-red-50 to-rose-50 border-red-200';
    if (data.finalRentalAmount < 0) return 'from-emerald-50 to-teal-50 border-emerald-200';
    return 'from-slate-50 to-gray-50 border-slate-200';
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8">
      {/* Success Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center space-x-3 px-6 py-3 bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-2xl mb-4">
          <CheckCircle className="w-6 h-6 text-emerald-600" />
          <span className="text-lg font-semibold text-emerald-800">Processing Complete</span>
        </div>
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Analysis Results</h2>
        <p className="text-lg text-slate-600">Your rental arrears document has been successfully processed</p>
      </div>

      {/* Summary Card */}
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-white/50">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl font-bold text-slate-800">Financial Overview</h3>
          <div className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-full border border-blue-200">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            <span className="text-sm font-semibold text-blue-700">Professional Analysis</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Property Information */}
          <div className="space-y-6">
            <h4 className="text-xl font-bold text-slate-800 flex items-center space-x-2">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <span>Property Details</span>
            </h4>
            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-r from-slate-50 to-gray-50 rounded-xl border border-slate-200">
                <span className="text-sm font-semibold text-slate-600 uppercase tracking-wide">Tenant</span>
                <p className="text-lg font-bold text-slate-900 mt-1">{data.tenantName}</p>
              </div>
              <div className="p-4 bg-gradient-to-r from-slate-50 to-gray-50 rounded-xl border border-slate-200">
                <span className="text-sm font-semibold text-slate-600 uppercase tracking-wide">Property</span>
                <p className="text-lg font-bold text-slate-900 mt-1">{data.propertyName}</p>
              </div>
              <div className="p-4 bg-gradient-to-r from-slate-50 to-gray-50 rounded-xl border border-slate-200">
                <span className="text-sm font-semibold text-slate-600 uppercase tracking-wide">Period</span>
                <p className="text-lg font-bold text-slate-900 mt-1">{data.period}</p>
              </div>
            </div>
          </div>

          {/* Financial Summary */}
          <div className="space-y-6">
            <h4 className="text-xl font-bold text-slate-800 flex items-center space-x-2">
              <div className="p-2 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg">
                <DollarSign className="w-5 h-5 text-white" />
              </div>
              <span>Financial Summary</span>
            </h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
                <span className="font-semibold text-slate-700">Opening Balance:</span>
                <span className="text-lg font-bold text-slate-900">{formatCurrency(data.openingBalance)}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl border border-orange-200">
                <span className="font-semibold text-slate-700">Non-Rental Charges:</span>
                <span className="text-lg font-bold text-orange-700">{formatCurrency(data.totalNonRental)}</span>
              </div>
              <div className={`flex justify-between items-center p-6 bg-gradient-to-r ${getFinalAmountBgColor()} rounded-xl border-2`}>
                <span className="text-xl font-bold text-slate-800">Final Rental Amount:</span>
                <span className={`text-2xl font-bold ${getFinalAmountColor()}`}>
                  {formatCurrency(data.finalRentalAmount)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Calculation Logic */}
        <div className="p-6 bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 rounded-2xl border border-blue-200">
          <div className="flex items-start space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <h4 className="text-lg font-bold text-blue-800 mb-2">Calculation Methodology</h4>
              <p className="text-blue-700 mb-3 text-lg">
                Final Rental Amount = Opening Balance - Total Non-Rental Charges
              </p>
              <div className="bg-white/60 backdrop-blur-sm p-4 rounded-xl border border-blue-200">
                <p className="text-blue-800 font-mono text-lg">
                  {formatCurrency(data.finalRentalAmount)} = {formatCurrency(data.openingBalance)} - {formatCurrency(data.totalNonRental)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charges Breakdown */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Rental Charges */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 border border-white/50">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-slate-800">Rental Charges</h3>
            <div className="px-4 py-2 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-full border border-blue-200">
              <span className="text-sm font-bold text-blue-700">{data.rentalCharges.length} Items</span>
            </div>
          </div>
          
          {data.rentalCharges.length > 0 ? (
            <div className="space-y-4">
              {data.rentalCharges.map((charge, index) => (
                <div key={index} className="group p-4 bg-gradient-to-r from-slate-50 to-gray-50 hover:from-blue-50 hover:to-indigo-50 rounded-xl border border-slate-200 hover:border-blue-300 transition-all duration-200">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <p className="font-semibold text-slate-900 group-hover:text-blue-900 transition-colors">
                        {charge.description}
                      </p>
                      {charge.date && (
                        <p className="text-sm text-slate-600 mt-1 flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{charge.date}</span>
                        </p>
                      )}
                    </div>
                    <div className="ml-4">
                      <span className="text-lg font-bold text-slate-900 group-hover:text-blue-900 transition-colors">
                        {formatCurrency(charge.amount)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="p-4 bg-slate-100 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <DollarSign className="w-8 h-8 text-slate-400" />
              </div>
              <p className="text-slate-500 italic text-lg">No rental charges found</p>
            </div>
          )}
        </div>

        {/* Non-Rental Charges - MOST IMPORTANT */}
        <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-3xl shadow-xl p-8 border-2 border-orange-200">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-orange-800">Non-Rental Charges</h3>
              <span className="inline-block px-3 py-1 bg-gradient-to-r from-orange-200 to-red-200 text-orange-800 text-sm font-bold rounded-full mt-2">
                MOST IMPORTANT
              </span>
            </div>
            <div className="px-4 py-2 bg-gradient-to-r from-orange-200 to-red-200 rounded-full border border-orange-300">
              <span className="text-sm font-bold text-orange-800">{data.nonRentalCharges.length} Items</span>
            </div>
          </div>
          
          {data.nonRentalCharges.length > 0 ? (
            <div className="space-y-4">
              {data.nonRentalCharges.map((charge, index) => (
                <div key={index} className="group p-4 bg-white/70 backdrop-blur-sm hover:bg-white/90 rounded-xl border border-orange-200 hover:border-orange-300 transition-all duration-200 hover:shadow-lg">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <p className="font-semibold text-slate-900 group-hover:text-orange-900 transition-colors">
                        {charge.description}
                      </p>
                      <div className="flex items-center space-x-4 mt-2 text-sm text-slate-600">
                        {charge.date && (
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-4 h-4" />
                            <span>{charge.date}</span>
                          </div>
                        )}
                        {charge.category && (
                          <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-medium">
                            {charge.category}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="ml-4">
                      <span className="text-lg font-bold text-orange-800 group-hover:text-orange-900 transition-colors">
                        {formatCurrency(charge.amount)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
              <div className="border-t-2 border-orange-300 pt-4 mt-6">
                <div className="flex justify-between items-center p-4 bg-gradient-to-r from-orange-200 to-red-200 rounded-xl">
                  <span className="text-xl font-bold text-orange-900">Total Non-Rental:</span>
                  <span className="text-2xl font-bold text-orange-900">
                    {formatCurrency(data.totalNonRental)}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="p-4 bg-orange-100 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <DollarSign className="w-8 h-8 text-orange-400" />
              </div>
              <p className="text-orange-600 italic text-lg">No non-rental charges found</p>
            </div>
          )}
        </div>
      </div>

      {/* Extracted Text Preview */}
      {extractedText && (
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 border border-white/50">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-slate-800">Document Text Preview</h3>
            <button
              onClick={() => setShowExtractedText(!showExtractedText)}
              className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-slate-100 to-gray-100 hover:from-slate-200 hover:to-gray-200 rounded-xl transition-all duration-200 border border-slate-300"
            >
              {showExtractedText ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              <span className="font-medium">{showExtractedText ? 'Hide Text' : 'Show Text'}</span>
            </button>
          </div>
          
          {showExtractedText && (
            <div className="bg-gradient-to-br from-slate-50 to-gray-50 p-6 rounded-2xl border border-slate-200 max-h-80 overflow-y-auto">
              <pre className="text-sm text-slate-700 whitespace-pre-wrap font-mono leading-relaxed">
                {extractedText}
              </pre>
            </div>
          )}
        </div>
      )}

      {/* Download Excel Button */}
      <div className="text-center">
        <button
          onClick={onDownloadExcel}
          disabled={isGeneratingExcel}
          className="group inline-flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 disabled:from-slate-400 disabled:to-gray-400 text-white font-bold text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 disabled:hover:scale-100"
        >
          {isGeneratingExcel ? (
            <>
              <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              <span>Generating Excel Report...</span>
            </>
          ) : (
            <>
              <div className="p-2 bg-white/20 rounded-lg group-hover:bg-white/30 transition-colors">
                <FileSpreadsheet className="w-6 h-6" />
              </div>
              <span>Download Professional Excel Report</span>
              <Download className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
            </>
          )}
        </button>
        <p className="text-slate-600 mt-4 text-sm">
          Complete analysis with rental charges, non-rental charges, and summary sheets
        </p>
      </div>
    </div>
  );
}