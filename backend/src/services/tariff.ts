/**
 * Tariff/Duty calculation service
 * Mock implementation for demonstration
 */
export const calculateDuty = (hsCode: string): string => {
  // Base duty rates (simplified)
  const dutyMap: Record<string, string> = {
    '8517.62': '5-10%',    // Wireless devices
    '6204.62': '12-18%',   // Clothing
    '1905.90': '2-8%',     // Food products
    '2710.19': '3-7%',     // Chemical products
  };

  return dutyMap[hsCode] || '0-15%'; // Default range
};

/**
 * Calculate estimated duty amount
 */
export const estimateDutyAmount = (hsCode: string, value: number): number => {
  const duties: Record<string, number> = {
    '8517.62': 0.075,
    '6204.62': 0.15,
    '1905.90': 0.05,
    '2710.19': 0.05,
  };

  const rate = duties[hsCode] || 0.075;
  return value * rate;
};
