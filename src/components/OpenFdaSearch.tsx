import React, { useState, useEffect } from 'react';
import { DrugInfo } from '../types/index.js';
import { safePrint } from '../lib/printUtils.js';
import {
  Search,
  Pill,
  AlertTriangle,
  AlertCircle,
  ShieldAlert,
  Info,
  CheckCircle2,
  Printer,
  Bookmark,
  BookmarkCheck,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Filter,
  X,
  Loader2,
  Building,
  Activity,
  FileText,
  History,
  Trash2
} from 'lucide-react';

interface OpenFdaSearchProps {
  initialQuery?: string;
}

export const OpenFdaSearch: React.FC<OpenFdaSearchProps> = ({ initialQuery = 'Aspirin' }) => {
  const [query, setQuery] = useState(initialQuery);
  const [drugs, setDrugs] = useState<DrugInfo[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchedTerm, setSearchedTerm] = useState(initialQuery);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);
  const [bookmarkedDrugs, setBookmarkedDrugs] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('carepulse_recent_fda_searches');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Popular medication quick chips
  const popularMedications = [
    { label: 'Aspirin', cat: 'Pain Relief' },
    { label: 'Ibuprofen', cat: 'Pain Relief' },
    { label: 'Amoxicillin', cat: 'Antibiotics' },
    { label: 'Lipitor', cat: 'Cardiovascular' },
    { label: 'Metformin', cat: 'Diabetes' },
    { label: 'Lisinopril', cat: 'Blood Pressure' },
    { label: 'Omeprazole', cat: 'Gastrointestinal' },
    { label: 'Tylenol', cat: 'Pain Relief' },
    { label: 'Cetirizine', cat: 'Allergy' }
  ];

  const categories = ['All', 'Black Box / High Alert', 'Pain Relief', 'Antibiotics', 'Cardiovascular', 'Gastrointestinal', 'Allergy'];

  const executeSearch = async (searchTerm: string) => {
    const term = searchTerm.trim();
    if (!term) return;

    setLoading(true);
    setSearchedTerm(term);

    // Persist in recent searches (keep last 5)
    setRecentSearches(prev => {
      const filtered = prev.filter(s => s.toLowerCase() !== term.toLowerCase());
      const updated = [term, ...filtered].slice(0, 5);
      try {
        localStorage.setItem('carepulse_recent_fda_searches', JSON.stringify(updated));
      } catch (err) {
        console.warn('Failed to persist recent searches:', err);
      }
      return updated;
    });

    try {
      const res = await fetch(`/api/external/fda?drug=${encodeURIComponent(term)}`);
      if (res.ok) {
        const data = await res.json();
        setDrugs(data.info || []);
        setExpandedIndex(0); // auto expand first result
      }
    } catch (err) {
      console.error('openFDA lookup error:', err);
    } finally {
      setLoading(false);
    }
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    try {
      localStorage.removeItem('carepulse_recent_fda_searches');
    } catch (err) {
      console.warn('Failed to clear recent searches:', err);
    }
  };

  useEffect(() => {
    executeSearch(initialQuery);
  }, []);

  const [selectedPrintDrug, setSelectedPrintDrug] = useState<DrugInfo | null>(null);

  const toggleBookmark = (brandName: string) => {
    setBookmarkedDrugs(prev =>
      prev.includes(brandName) ? prev.filter(b => b !== brandName) : [...prev, brandName]
    );
  };

  const handlePrintLeaflet = (drug: DrugInfo) => {
    setSelectedPrintDrug(drug);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Search Input Bar */}
      <div className="bg-gradient-to-r from-sky-900 via-slate-900 to-sky-950 p-6 sm:p-8 rounded-3xl text-white shadow-lg space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/20 border border-sky-400/30 text-sky-300 text-[10px] font-extrabold uppercase tracking-widest mb-2">
              <Pill className="w-3.5 h-3.5" />
              <span>openFDA Registered Drug Database</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Medication & Safety Warnings Lookup
            </h2>
            <p className="text-xs text-slate-300 max-w-2xl mt-1 leading-relaxed">
              Query U.S. Food & Drug Administration (openFDA) official monographs to verify generic equivalents, therapeutic indications, black-box warnings, and dosage precautions.
            </p>
          </div>

          {bookmarkedDrugs.length > 0 && (
            <div className="bg-white/10 backdrop-blur-xs px-3.5 py-2 rounded-2xl border border-white/10 flex items-center gap-2 text-xs font-semibold text-sky-200">
              <BookmarkCheck className="w-4 h-4 text-emerald-400" />
              <span>{bookmarkedDrugs.length} Saved Medication{bookmarkedDrugs.length > 1 ? 's' : ''}</span>
            </div>
          )}
        </div>

        {/* Search Input Form */}
        <form
          onSubmit={e => {
            e.preventDefault();
            executeSearch(query);
          }}
          className="flex flex-col sm:flex-row gap-2"
        >
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Enter brand name or generic medication (e.g., Aspirin, Lipitor, Ibuprofen)..."
              className="w-full pl-11 pr-10 py-3 text-xs text-slate-900 bg-white rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-400 font-medium shadow-inner"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            type="submit"
            disabled={loading || !query.trim()}
            className="px-6 py-3 bg-sky-500 hover:bg-sky-400 active:bg-sky-600 text-slate-950 font-extrabold text-xs rounded-2xl transition-all flex items-center justify-center gap-2 shadow-md shrink-0 disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Querying openFDA...</span>
              </>
            ) : (
              <>
                <Search className="w-4 h-4" />
                <span>Lookup Medication</span>
              </>
            )}
          </button>
        </form>

        {/* Quick Medication Suggestion Chips */}
        <div className="pt-2 border-t border-white/10 space-y-2.5">
          <div>
            <p className="text-[11px] text-sky-200 font-semibold mb-2 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Popular Prescription & OTC Quick Searches:</span>
            </p>
            <div className="flex flex-wrap gap-1.5">
              {popularMedications.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setQuery(item.label);
                    executeSearch(item.label);
                  }}
                  className={`text-[11px] px-3 py-1 rounded-full border transition-all ${
                    searchedTerm.toLowerCase() === item.label.toLowerCase()
                      ? 'bg-sky-400 text-slate-950 font-bold border-sky-300 shadow-xs'
                      : 'bg-white/10 hover:bg-white/20 text-slate-200 border-white/15'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Recent Searches Row */}
          {recentSearches.length > 0 && (
            <div className="pt-2.5 border-t border-white/10 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 overflow-x-auto text-[11px] py-0.5">
                <span className="text-sky-200 font-semibold flex items-center gap-1 shrink-0">
                  <History className="w-3.5 h-3.5 text-sky-300" />
                  <span>Recent Searches:</span>
                </span>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {recentSearches.map((sTerm, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setQuery(sTerm);
                        executeSearch(sTerm);
                      }}
                      className="px-2.5 py-0.5 rounded-full bg-sky-950/80 hover:bg-sky-900 border border-sky-400/30 text-sky-200 hover:text-white font-medium transition-colors"
                    >
                      {sTerm}
                    </button>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={clearRecentSearches}
                className="text-[10px] text-slate-400 hover:text-rose-300 flex items-center gap-1 shrink-0 transition-colors"
                title="Clear recent search history"
              >
                <Trash2 className="w-3 h-3" />
                <span className="hidden sm:inline">Clear History</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
        <span className="text-slate-500 font-bold flex items-center gap-1 shrink-0">
          <Filter className="w-3.5 h-3.5" /> Filter Category:
        </span>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-xl font-bold transition-colors whitespace-nowrap flex items-center gap-1.5 ${
              selectedCategory === cat
                ? cat === 'Black Box / High Alert'
                  ? 'bg-rose-600 text-white shadow-2xs'
                  : 'bg-sky-600 text-white shadow-2xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {cat === 'Black Box / High Alert' && <ShieldAlert className="w-3.5 h-3.5 text-rose-300" />}
            <span>{cat}</span>
          </button>
        ))}
      </div>

      {/* Search Results State */}
      {loading ? (
        <div className="bg-white p-12 rounded-3xl border border-slate-100 text-center space-y-3 shadow-xs">
          <Loader2 className="w-8 h-8 text-sky-600 animate-spin mx-auto" />
          <h4 className="text-sm font-bold text-slate-900">Fetching Monograph from openFDA Registry...</h4>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Accessing FDA drug labeling documentation and official safety warnings for "{searchedTerm}".
          </p>
        </div>
      ) : drugs.length === 0 ? (
        <div className="bg-white p-10 rounded-3xl border border-slate-100 text-center space-y-3 shadow-xs">
          <AlertCircle className="w-10 h-10 text-amber-500 mx-auto" />
          <h4 className="text-sm font-bold text-slate-900">No openFDA Monographs Found for "{searchedTerm}"</h4>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Try searching using the exact generic active ingredient name (e.g., Acetaminophen instead of Tylenol) or choose one of the quick search pills above.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500 px-1">
            <span>
              Showing <strong>{drugs.filter(d => {
                if (selectedCategory === 'All') return true;
                if (selectedCategory === 'Black Box / High Alert') return !!d.boxedWarning || d.warnings.toLowerCase().includes('warning');
                return true;
              }).length}</strong> FDA record(s) for "
              <strong className="text-slate-900">{searchedTerm}</strong>"
            </span>
            <span className="text-[11px] text-sky-700 bg-sky-50 px-2.5 py-1 rounded-full font-semibold border border-sky-100">
              U.S. FDA Dataset Verified
            </span>
          </div>

          {drugs
            .filter(drug => {
              if (selectedCategory === 'All') return true;
              if (selectedCategory === 'Black Box / High Alert') {
                return !!drug.boxedWarning || (drug.warnings && (
                  drug.warnings.toLowerCase().includes('warning') ||
                  drug.warnings.toLowerCase().includes('alert') ||
                  drug.warnings.toLowerCase().includes('risk') ||
                  drug.warnings.toLowerCase().includes('severe')
                ));
              }
              return true;
            })
            .map((drug, idx) => {
              const isExpanded = expandedIndex === idx;
              const isBookmarked = bookmarkedDrugs.includes(drug.brandName);

              const hasBoxedWarning = !!drug.boxedWarning;
              const hasHighPriorityWarning = !hasBoxedWarning && (
                drug.warnings?.toLowerCase().includes('warning') ||
                drug.warnings?.toLowerCase().includes('alert') ||
                drug.warnings?.toLowerCase().includes('risk') ||
                drug.warnings?.toLowerCase().includes('severe')
              );

              return (
                <div
                  key={idx}
                  className={`bg-white rounded-3xl shadow-xs transition-all overflow-hidden ${
                    hasBoxedWarning
                      ? 'border-2 border-rose-300 ring-4 ring-rose-100/60'
                      : hasHighPriorityWarning
                      ? 'border-2 border-amber-200'
                      : 'border border-slate-200/80 hover:border-slate-300'
                  }`}
                >
                  {/* Black Box Warning Banner Strip */}
                  {hasBoxedWarning && (
                    <div className="bg-rose-700 text-white text-[11px] font-black px-6 py-2 flex items-center justify-between tracking-wide">
                      <div className="flex items-center gap-2">
                        <ShieldAlert className="w-4 h-4 text-rose-200 animate-pulse" />
                        <span>FDA BLACK BOX WARNING DETECTED</span>
                      </div>
                      <span className="text-[10px] bg-rose-950/60 text-rose-100 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-widest border border-rose-500/40">
                        Critical Safety Alert
                      </span>
                    </div>
                  )}

                  {/* Header Strip */}
                  <div className="p-6 bg-slate-50/50 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-extrabold text-slate-900 text-lg">{drug.brandName}</h3>

                        {/* Visual Alert Badges */}
                        {hasBoxedWarning && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-rose-600 text-white font-extrabold text-[10px] uppercase tracking-wider rounded-full shadow-xs ring-2 ring-rose-400/40 animate-pulse">
                            <ShieldAlert className="w-3.5 h-3.5 text-rose-200" />
                            <span>Black Box Warning</span>
                          </span>
                        )}

                        {hasHighPriorityWarning && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-600 text-white font-extrabold text-[10px] uppercase tracking-wider rounded-full shadow-xs">
                            <AlertTriangle className="w-3.5 h-3.5 text-amber-200" />
                            <span>High Priority Alert</span>
                          </span>
                        )}

                        {drug.pharmClass && (
                          <span className="text-[10px] font-bold px-2.5 py-0.5 bg-sky-100 text-sky-800 rounded-full">
                            {drug.pharmClass}
                          </span>
                        )}
                        {drug.route && (
                          <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-200 text-slate-700 rounded-md uppercase">
                            Route: {drug.route}
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-semibold text-sky-700 flex items-center gap-1.5">
                        <Pill className="w-3.5 h-3.5 text-sky-600" />
                        <span>Generic Name: {drug.genericName}</span>
                      </p>
                      {drug.manufacturerName && (
                        <p className="text-[11px] text-slate-500 flex items-center gap-1">
                          <Building className="w-3 h-3 text-slate-400" />
                          <span>Registered Manufacturer: {drug.manufacturerName}</span>
                        </p>
                      )}
                    </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => toggleBookmark(drug.brandName)}
                      className={`p-2 rounded-xl border transition-colors ${
                        isBookmarked
                          ? 'bg-amber-50 border-amber-300 text-amber-700'
                          : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-100'
                      }`}
                      title={isBookmarked ? 'Remove Bookmark' : 'Bookmark Medication'}
                    >
                      {isBookmarked ? (
                        <BookmarkCheck className="w-4 h-4 fill-amber-500" />
                      ) : (
                        <Bookmark className="w-4 h-4" />
                      )}
                    </button>

                    <button
                      onClick={() => handlePrintLeaflet(drug)}
                      className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs font-bold hover:bg-slate-50 flex items-center gap-1.5 shadow-2xs"
                    >
                      <Printer className="w-3.5 h-3.5 text-slate-500" />
                      <span>Print Leaflet</span>
                    </button>

                    <button
                      onClick={() => setExpandedIndex(isExpanded ? null : idx)}
                      className="p-2 rounded-xl bg-slate-200/70 hover:bg-slate-200 text-slate-700 transition-colors"
                    >
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 space-y-5">
                  {/* Black Box Warning if present */}
                  {drug.boxedWarning && (
                    <div className="bg-rose-50 border-2 border-rose-200 rounded-2xl p-4 text-xs space-y-1.5 text-rose-950">
                      <div className="flex items-center gap-2 font-extrabold uppercase tracking-wide text-rose-700 text-xs">
                        <ShieldAlert className="w-4 h-4 text-rose-600 animate-pulse" />
                        <span>FDA Boxed Warning (Black Box Safety Alert)</span>
                      </div>
                      <p className="leading-relaxed font-medium">{drug.boxedWarning}</p>
                    </div>
                  )}

                  {/* Indications & Warnings Main Split */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    {/* Purpose / Indications */}
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-1.5">
                      <div className="flex items-center gap-1.5 font-bold text-slate-900">
                        <Info className="w-4 h-4 text-sky-600" />
                        <span>Therapeutic Purpose & Indications</span>
                      </div>
                      <p className="text-slate-600 leading-relaxed">{drug.purpose}</p>
                    </div>

                    {/* Standard Warnings */}
                    <div className="bg-amber-50/70 p-4 rounded-2xl border border-amber-200/80 space-y-1.5">
                      <div className="flex items-center gap-1.5 font-bold text-amber-900">
                        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                        <span>Safety Warnings & Precautions</span>
                      </div>
                      <p className="text-amber-900 leading-relaxed">{drug.warnings}</p>
                    </div>
                  </div>

                  {/* Expanded Monograph Details */}
                  {isExpanded && (
                    <div className="pt-4 border-t border-slate-100 space-y-4 text-xs">
                      {drug.dosageAndAdministration && (
                        <div className="bg-sky-50/60 p-4 rounded-2xl border border-sky-100 space-y-1">
                          <h5 className="font-bold text-sky-950 flex items-center gap-1.5">
                            <FileText className="w-4 h-4 text-sky-700" />
                            Dosage & Administration Instructions
                          </h5>
                          <p className="text-sky-900 leading-relaxed">{drug.dosageAndAdministration}</p>
                        </div>
                      )}

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {drug.doNotUse && (
                          <div className="bg-rose-50/50 p-3.5 rounded-2xl border border-rose-100 space-y-1">
                            <h5 className="font-bold text-rose-900">Do Not Use If:</h5>
                            <p className="text-rose-900/90 leading-relaxed">{drug.doNotUse}</p>
                          </div>
                        )}

                        {drug.askDoctor && (
                          <div className="bg-amber-50/50 p-3.5 rounded-2xl border border-amber-100 space-y-1">
                            <h5 className="font-bold text-amber-900">Ask a Doctor Before Use If:</h5>
                            <p className="text-amber-900/90 leading-relaxed">{drug.askDoctor}</p>
                          </div>
                        )}
                      </div>

                      {drug.activeIngredients && (
                        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60 text-slate-700">
                          <span className="font-bold text-slate-900 block mb-0.5">Active Ingredients:</span>
                          <p className="text-slate-600">{drug.activeIngredients}</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Official openFDA Disclaimer Footer Notice */}
      <div className="bg-slate-100 border border-slate-200 rounded-2xl p-4 flex items-start gap-3 text-xs text-slate-600">
        <ShieldAlert className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>Official openFDA Dataset Disclaimer:</strong> Medication monographs and warnings are retrieved directly from the U.S. Food and Drug Administration (FDA) open data API. This service is provided for educational and informational reference only. Always consult a qualified physician or pharmacist for medical advice, dosage modifications, or clinical care.
        </p>
      </div>

      {/* In-App Printable Medication Safety Leaflet Modal */}
      {selectedPrintDrug && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-200 my-8">
            <div className="flex items-start justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-sky-700 bg-sky-50 px-2.5 py-1 rounded-full border border-sky-200">
                  CarePulse Clinical Safety Monograph
                </span>
                <h3 className="text-2xl font-black text-slate-900 mt-2">{selectedPrintDrug.brandName}</h3>
                <p className="text-xs font-semibold text-slate-600">Generic Name: {selectedPrintDrug.genericName}</p>
              </div>
              <button
                onClick={() => setSelectedPrintDrug(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs max-h-[60vh] overflow-y-auto pr-2">
              {selectedPrintDrug.boxedWarning && (
                <div className="p-4 bg-rose-50 border-2 border-rose-200 rounded-2xl space-y-1 text-rose-950">
                  <div className="font-extrabold text-rose-700 uppercase flex items-center gap-1.5">
                    <ShieldAlert className="w-4 h-4 text-rose-600" />
                    <span>FDA Boxed Warning / Black Box Alert</span>
                  </div>
                  <p className="leading-relaxed font-medium">{selectedPrintDrug.boxedWarning}</p>
                </div>
              )}

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 space-y-1">
                <span className="font-bold text-slate-900 uppercase tracking-wide text-[11px]">Indications & Purpose:</span>
                <p className="text-slate-700 leading-relaxed">{selectedPrintDrug.purpose}</p>
              </div>

              <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 space-y-1 text-amber-950">
                <span className="font-bold text-amber-900 uppercase tracking-wide text-[11px]">Warnings & Precautions:</span>
                <p className="leading-relaxed">{selectedPrintDrug.warnings}</p>
              </div>

              {selectedPrintDrug.dosageAndAdministration && (
                <div className="bg-sky-50 p-4 rounded-2xl border border-sky-100 space-y-1 text-sky-950">
                  <span className="font-bold text-sky-900 uppercase tracking-wide text-[11px]">Dosage & Administration:</span>
                  <p className="leading-relaxed">{selectedPrintDrug.dosageAndAdministration}</p>
                </div>
              )}

              {selectedPrintDrug.activeIngredients && (
                <div className="p-3 bg-slate-100 rounded-xl text-slate-700">
                  <span className="font-bold text-slate-900">Active Ingredients:</span> {selectedPrintDrug.activeIngredients}
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <span className="text-[11px] text-slate-400">CarePulse Health Library Monograph</span>
              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedPrintDrug(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50"
                >
                  Close
                </button>
                <button
                  onClick={() => safePrint()}
                  className="px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold flex items-center gap-2 shadow-xs"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Monograph</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
