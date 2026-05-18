interface ClassificationResult {
  hs_code: string;
  confidence: number;
  reasoning: string;
}

/**
 * Mock classification service
 * In production, this would call an AI/LLM service
 */
export const classifyProduct = async (description: string): Promise<ClassificationResult> => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 500));

  // Mock classification logic based on keywords
  let hs_code = '8517.62'; // Default: wireless communication devices
  let confidence = 0.85;
  let reasoning = 'Matched to wireless communication devices category based on keywords.';

  if (description.toLowerCase().includes('cloth')) {
    hs_code = '6204.62';
    confidence = 0.92;
    reasoning = 'Matched to clothing category based on fabric mention.';
  } else if (description.toLowerCase().includes('food')) {
    hs_code = '1905.90';
    confidence = 0.88;
    reasoning = 'Matched to food products category.';
  } else if (description.toLowerCase().includes('chemical')) {
    hs_code = '2710.19';
    confidence = 0.90;
    reasoning = 'Matched to chemical products category.';
  }

  return {
    hs_code,
    confidence,
    reasoning,
  };
};
