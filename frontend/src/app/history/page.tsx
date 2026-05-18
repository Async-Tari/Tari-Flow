'use client';

import { useState, useEffect } from 'react';
import { getHistory } from '@/services/api';

interface HistoryItem {
  id: string;
  description: string;
  hs_code: string;
  confidence: number;
  created_at: string;
}

export default function History() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await getHistory();
        setHistory(response.data);
      } catch (err: any) {
        setError(err.message || 'Failed to load history');
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 py-12">
        <div className="max-w-4xl mx-auto px-6">
          <div className="card text-center">
            <p className="text-gray-600">Loading history...</p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 py-12">
      <div className="max-w-4xl mx-auto px-6">
        <div className="card">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Classification History</h2>
          
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 mb-6">
              {error}
            </div>
          )}

          {history.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No classifications yet</p>
              <a href="/classify" className="btn-primary inline-block mt-4">
                Start Classifying
              </a>
            </div>
          ) : (
            <div className="space-y-4">
              {history.map((item) => (
                <div key={item.id} className="border-l-4 border-blue-500 p-4 bg-gray-50 rounded">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-gray-900">{item.hs_code}</h3>
                    <span className="text-sm text-gray-500">{new Date(item.created_at).toLocaleDateString()}</span>
                  </div>
                  <p className="text-gray-700 text-sm mb-2">{item.description}</p>
                  <p className="text-sm text-cyan-600 font-medium">
                    Confidence: {(item.confidence * 100).toFixed(1)}%
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
