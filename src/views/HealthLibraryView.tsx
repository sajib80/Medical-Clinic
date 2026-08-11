import React, { useState, useEffect } from 'react';
import { MedlineTopic, WhoHealthResponse } from '../types/index.js';
import { OpenFdaSearch } from '../components/OpenFdaSearch.js';
import { WhoHealthCharts } from '../components/WhoHealthCharts.js';
import { Search, BookOpen, Pill, Globe2, ExternalLink, Activity, Loader2 } from 'lucide-react';

export const HealthLibraryView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'fda' | 'medline' | 'who'>('fda');
  
  // MedlinePlus State
  const [medlineQuery, setMedlineQuery] = useState('heart');
  const [medlineTopics, setMedlineTopics] = useState<MedlineTopic[]>([]);
  const [loadingMedline, setLoadingMedline] = useState(false);

  // WHO Global Data State
  const [whoResponse, setWhoResponse] = useState<WhoHealthResponse>({
    indicators: [],
    lifeExpectancyTrend: [],
    immunizationTrend: [],
    uhcIndexTrend: [],
    childMortalityTrend: []
  });
  const [loadingWho, setLoadingWho] = useState(false);

  // 1. Fetch Medline
  const searchMedline = async (queryStr: string) => {
    setLoadingMedline(true);
    try {
      const res = await fetch(`/api/external/medline?q=${encodeURIComponent(queryStr)}`);
      if (res.ok) {
        const data = await res.json();
        setMedlineTopics(data.topics || []);
      }
    } catch (err) {
      console.error('Medline error:', err);
    } finally {
      setLoadingMedline(false);
    }
  };

  // 2. Fetch WHO
  useEffect(() => {
    async function loadWho() {
      setLoadingWho(true);
      try {
        const res = await fetch('/api/external/who');
        if (res.ok) {
          const data = await res.json();
          if (data.indicators && Array.isArray(data.indicators)) {
            // New WhoHealthResponse structure or backward compatible
            setWhoResponse({
              indicators: data.indicators || [],
              lifeExpectancyTrend: data.lifeExpectancyTrend || [],
              immunizationTrend: data.immunizationTrend || [],
              uhcIndexTrend: data.uhcIndexTrend || [],
              childMortalityTrend: data.childMortalityTrend || []
            });
          }
        }
      } catch (err) {
        console.error('WHO error:', err);
      } finally {
        setLoadingWho(false);
      }
    }
    loadWho();
    searchMedline('heart');
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-sky-950 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-2xl space-y-2">
          <span className="text-[10px] font-bold text-sky-300 uppercase tracking-widest px-3 py-1 bg-sky-500/20 rounded-full border border-sky-400/30">
            Open Medical Data Integrations
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Health & Drug Resource Center
          </h1>
          <p className="text-xs text-slate-300 leading-relaxed">
            Access verified clinical information from openFDA medication labels, MedlinePlus (US NLM) health topics, and World Health Organization global metrics.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 gap-4 text-xs font-bold">
        <button
          onClick={() => setActiveTab('fda')}
          className={`pb-3 flex items-center gap-2 border-b-2 transition-colors ${
            activeTab === 'fda'
              ? 'border-sky-600 text-sky-700'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Pill className="w-4 h-4" />
          <span>openFDA Drug Search & Safety Warnings</span>
        </button>

        <button
          onClick={() => setActiveTab('medline')}
          className={`pb-3 flex items-center gap-2 border-b-2 transition-colors ${
            activeTab === 'medline'
              ? 'border-sky-600 text-sky-700'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>MedlinePlus Health Topics</span>
        </button>

        <button
          onClick={() => setActiveTab('who')}
          className={`pb-3 flex items-center gap-2 border-b-2 transition-colors ${
            activeTab === 'who'
              ? 'border-sky-600 text-sky-700'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Globe2 className="w-4 h-4" />
          <span>WHO Global Health Metrics</span>
        </button>
      </div>

      {/* TAB 1: openFDA Search Component */}
      {activeTab === 'fda' && (
        <OpenFdaSearch initialQuery="Aspirin" />
      )}

      {/* TAB 2: MedlinePlus */}
      {activeTab === 'medline' && (
        <div className="space-y-6">
          <form
            onSubmit={e => {
              e.preventDefault();
              searchMedline(medlineQuery);
            }}
            className="flex gap-2 max-w-xl"
          >
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={medlineQuery}
                onChange={e => setMedlineQuery(e.target.value)}
                placeholder="Search health condition (e.g. Hypertension, Diabetes, Asthma)..."
                className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500/30"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 bg-sky-600 hover:bg-sky-500 text-white font-semibold text-xs rounded-full transition-colors shrink-0"
            >
              Search Topics
            </button>
          </form>

          {loadingMedline ? (
            <div className="flex items-center gap-2 text-xs text-slate-500 py-8">
              <Loader2 className="w-4 h-4 animate-spin text-sky-600" />
              <span>Fetching MedlinePlus Topics...</span>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {medlineTopics.map(topic => (
                <div key={topic.id} className="bg-white p-5 rounded-2xl border border-slate-100 space-y-2 shadow-sm">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-slate-900 text-sm">{topic.title}</h3>
                    <a
                      href={topic.fullUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sky-600 hover:text-sky-700 p-1 rounded-lg hover:bg-sky-50"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{topic.snippet}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: WHO */}
      {activeTab === 'who' && (
        <WhoHealthCharts data={whoResponse} loading={loadingWho} />
      )}
    </div>
  );
};
