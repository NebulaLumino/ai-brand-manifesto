'use client';

import { useState } from 'react';

const PROMPT_TEMPLATE = `You are a brand strategist. Generate a powerful brand manifesto:

BRAND NAME: {brandName}
FOUNDING STORY: {foundingStory}
TARGET AUDIENCE: {audience}
CORE BELIEFS: {beliefs}
WHAT THE BRAND IS FIGHTING FOR: {fightingFor}

Generate a brand manifesto (500-800 words) with:
1. A bold opening statement
2. Belief-driven narrative sections
3. Authentic, passionate voice
4. Emotional core that guides all communications
5. A memorable closing statement

Make it inspiring, genuine, and actionable as a brand guide.`;

export default function BrandManifesto() {
  const [brandName, setBrandName] = useState('');
  const [foundingStory, setFoundingStory] = useState('');
  const [audience, setAudience] = useState('');
  const [beliefs, setBeliefs] = useState('');
  const [fightingFor, setFightingFor] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!brandName || !foundingStory) { setError('Please fill in brand name and founding story.'); return; }
    setLoading(true); setError('');
    const prompt = PROMPT_TEMPLATE.replace('{brandName}', brandName).replace('{foundingStory}', foundingStory).replace('{audience}', audience).replace('{beliefs}', beliefs).replace('{fightingFor}', fightingFor);
    try {
      const res = await fetch('/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt }) });
      const data = await res.json();
      setOutput(data.result || 'No output generated.');
    } catch { setError('Failed to generate.'); }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400 mb-2">Brand Manifesto Generator</h1>
        <p className="text-slate-400 mb-8">Generate belief-driven brand manifestos with authentic, emotional narratives.</p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 space-y-4">
            <div><label className="block text-sm text-slate-300 mb-1">Brand Name *</label><input value={brandName} onChange={e => setBrandName(e.target.value)} placeholder="e.g., Acme" className="w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500" /></div>
            <div><label className="block text-sm text-slate-300 mb-1">Founding Story *</label><textarea value={foundingStory} onChange={e => setFoundingStory(e.target.value)} placeholder="How and why this brand was created..." rows={4} className="w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 resize-none" /></div>
            <div><label className="block text-sm text-slate-300 mb-1">Target Audience</label><input value={audience} onChange={e => setAudience(e.target.value)} placeholder="e.g., Ambitious professionals aged 25-40" className="w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500" /></div>
            <div><label className="block text-sm text-slate-300 mb-1">Core Beliefs</label><textarea value={beliefs} onChange={e => setBeliefs(e.target.value)} placeholder="e.g., People deserve better tools, Simplicity beats complexity..." rows={2} className="w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 resize-none" /></div>
            <div><label className="block text-sm text-slate-300 mb-1">What the Brand is Fighting For</label><textarea value={fightingFor} onChange={e => setFightingFor(e.target.value)} placeholder="e.g., Against bloated enterprise software, For the underdog entrepreneur..." rows={2} className="w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 resize-none" /></div>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button onClick={handleGenerate} disabled={loading} className="w-full bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-all">{loading ? 'Generating...' : 'Generate Manifesto'}</button>
          </div>
          <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-indigo-300 mb-4">Generated Manifesto</h2>
            {output ? <div className="prose prose-invert prose-sm max-w-none text-slate-200 whitespace-pre-wrap overflow-auto max-h-[600px]">{output}</div> : <p className="text-slate-500 italic">Your manifesto will appear here.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
