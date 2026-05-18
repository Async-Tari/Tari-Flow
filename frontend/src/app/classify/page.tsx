'use client';

import { useState } from 'react';
import { classifyProduct } from '@/services/api';

interface Classification {
  hs_code: string;
  confidence: number;
  reasoning: string;
  estimated_duty: string;
}

export default function Classify() {
  const [description, setDescription] = useState('');
  const [result, setResult] = useState<Classification | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleClassify = async () => {
    if (!description.trim()) {
      setError('Please enter a product description');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await classifyProduct(description);
      setResult(response.data);
    } catch (err: any) {
      setError(err.message || 'Classification failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 py-12">
      <div className="max-w-4xl mx-auto px-6">
        <div className="card mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Classify Your Product</h2>
          
          <div className="space-y-4">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter product description (e.g., 'Bluetooth wireless headphones with charging case')"
              className="input-field min-h-32 resize-none"
            />
            
            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                {error}
              </div>
            )}

            <button
              onClick={handleClassify}
              disabled={loading}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed w-full"
            >
              {loading ? 'Classifying...' : 'Classify Product'}
            </button>
          </div>
        </div>

        {result && (
          <div className="card space-y-4">
            <h3 className="text-2xl font-bold text-gray-900">Classification Result</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">HS Code</p>
                <p className="text-2xl font-bold text-blue-600">{result.hs_code}</p>
              </div>
              <div className="bg-cyan-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Confidence</p>
                <p className="text-2xl font-bold text-cyan-600">{(result.confidence * 100).toFixed(1)}%</p>
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-2">Reasoning</p>
              <p className="text-gray-800">{result.reasoning}</p>
            </div>

            <div className="bg-green-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Estimated Duty Range</p>
              <p className="text-lg font-semibold text-green-700">{result.estimated_duty}</p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
