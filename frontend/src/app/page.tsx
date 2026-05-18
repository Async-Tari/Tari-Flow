'use client';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <section className="max-w-7xl mx-auto px-6 py-20 text-center">
        <div className="space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900">
            Simplify Global Trade
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            AI-powered HS Code classification and tariff estimation for modern logistics
          </p>
          <div className="flex gap-4 justify-center pt-4">
            <a href="/classify" className="btn-primary">
              Start Classifying
            </a>
            <a href="/history" className="btn-secondary">
              View History
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20">
          <div className="card">
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="text-xl font-bold mb-2">AI Classification</h3>
            <p className="text-gray-600">Intelligent HS code prediction with high accuracy</p>
          </div>
          <div className="card">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="text-xl font-bold mb-2">Tariff Estimation</h3>
            <p className="text-gray-600">Accurate duty calculation for multiple countries</p>
          </div>
          <div className="card">
            <div className="text-4xl mb-4">⛓️</div>
            <h3 className="text-xl font-bold mb-2">Blockchain Audit</h3>
            <p className="text-gray-600">Immutable verification trail on Soroban</p>
          </div>
        </div>
      </section>
    </main>
  );
}
