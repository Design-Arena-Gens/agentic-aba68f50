'use client';

import { useState } from 'react';

export default function Home() {
  const [idea, setIdea] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleGenerate = async () => {
    if (!idea.trim()) {
      alert('Please enter a video idea');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ idea }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate video');
      }

      setResult(data);
    } catch (error: any) {
      alert(error.message || 'Error generating video');
    } finally {
      setLoading(false);
    }
  };

  const downloadJSON = () => {
    if (!result) return;
    const blob = new Blob([JSON.stringify(result, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'viral-video-script.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-black text-white p-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
            🎬 Viral YouTube Video Creator AI
          </h1>
          <p className="text-xl text-gray-300">
            Generate 15-minute cinematic, algorithm-optimized YouTube videos
          </p>
          <p className="text-sm text-gray-400 mt-2">
            100% Copyright-Safe • Family-Friendly • Monetization-Ready
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20">
          <label className="block text-lg font-semibold mb-3">
            Enter Your Video Idea:
          </label>
          <textarea
            className="w-full h-32 p-4 bg-black/50 border border-purple-500/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            placeholder="Example: Create a superhero story where a father saves his family from an alien invasion..."
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            disabled={loading}
          />

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="mt-6 w-full bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 hover:from-pink-600 hover:via-purple-600 hover:to-cyan-600 text-white font-bold py-4 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin h-6 w-6 mr-3" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Generating Viral Video Script...
              </span>
            ) : (
              '🚀 Generate Viral Video Script'
            )}
          </button>
        </div>

        {result && (
          <div className="mt-8 bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold">Generated Video Script</h2>
              <button
                onClick={downloadJSON}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-lg transition-all"
              >
                📥 Download JSON
              </button>
            </div>

            <div className="space-y-6">
              <Section title="🎯 VIRAL VIDEO STRATEGY" content={result.strategy} />
              <Section title="🎬 FULL CINEMATIC SCRIPT" content={result.script} />
              <Section title="🎥 SCENE-BY-SCENE VISUAL PROMPTS" content={result.visualPrompts} />
              <Section title="🗣️ CHARACTER VOICE DESIGN" content={result.voiceDesign} />
              <Section title="🔊 SOUND DESIGN" content={result.soundDesign} />
              <Section title="⚡ VIRAL RETENTION BOOSTERS" content={result.retentionBoosters} />
              <Section title="💰 MONETIZATION OPTIMIZATION" content={result.monetization} />
              <Section title="🚫 COPYRIGHT SAFETY" content={result.copyrightSafety} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Section({ title, content }: { title: string; content: string }) {
  return (
    <div className="border-l-4 border-purple-500 pl-6 py-2">
      <h3 className="text-xl font-bold mb-3 text-purple-300">{title}</h3>
      <div className="text-gray-200 whitespace-pre-wrap leading-relaxed">
        {content}
      </div>
    </div>
  );
}
