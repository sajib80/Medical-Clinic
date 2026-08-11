import React, { useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  AreaChart,
  Area,
  ComposedChart
} from 'recharts';
import { WhoHealthResponse } from '../types/index.js';
import {
  TrendingUp,
  ShieldCheck,
  HeartPulse,
  Baby,
  Globe,
  Info,
  ExternalLink,
  Layers,
  Sparkles
} from 'lucide-react';

interface WhoHealthChartsProps {
  data: WhoHealthResponse;
  loading: boolean;
}

export const WhoHealthCharts: React.FC<WhoHealthChartsProps> = ({ data, loading }) => {
  const [selectedTab, setSelectedTab] = useState<'lifeExpectancy' | 'immunization' | 'uhc' | 'mortality'>('lifeExpectancy');
  const [selectedRegionFilter, setSelectedRegionFilter] = useState<'all' | 'americas' | 'europe' | 'africa'>('all');

  if (loading) {
    return (
      <div className="bg-white rounded-3xl p-12 border border-slate-200/80 shadow-xs flex flex-col items-center justify-center text-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center animate-spin">
          <HeartPulse className="w-6 h-6" />
        </div>
        <div className="space-y-1">
          <h3 className="font-extrabold text-slate-900 text-base">Loading WHO Global Health Observatory API Data...</h3>
          <p className="text-xs text-slate-500">Retrieving official trend indicators and multi-year health metrics...</p>
        </div>
      </div>
    );
  }

  // Formatting tooltips for Recharts
  const customTooltipFormatter = (value: any, name: any) => {
    const formattedName =
      name === 'global' ? 'Global Average' :
      name === 'americas' ? 'Americas Region' :
      name === 'europe' ? 'European Region' :
      name === 'westernPacific' ? 'Western Pacific' :
      name === 'africa' ? 'African Region' :
      name === 'dtp3' ? 'DTP3 Vaccine' :
      name === 'measles' ? 'Measles Vaccine (MCV1)' :
      name === 'polio' ? 'Polio Vaccine (Pol3)' :
      name === 'hepb' ? 'Hepatitis B (HepB3)' :
      name === 'hpv' ? 'HPV Vaccine' :
      name === 'uhcIndex' ? 'UHC Coverage Index' :
      name === 'serviceCoverage' ? 'Essential Services Score' :
      name === 'mortalityRate' ? 'Under-5 Mortality (per 1k)' :
      name === 'neonatalRate' ? 'Neonatal Mortality (per 1k)' : name;

    const unit =
      selectedTab === 'lifeExpectancy' ? ' Years' :
      selectedTab === 'immunization' ? '%' :
      selectedTab === 'uhc' ? ' / 100' :
      ' per 1,000 live births';

    return [`${value}${unit}`, formattedName];
  };

  return (
    <div className="space-y-8">
      {/* Top Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div
          onClick={() => setSelectedTab('lifeExpectancy')}
          className={`p-5 rounded-3xl border transition-all cursor-pointer ${
            selectedTab === 'lifeExpectancy'
              ? 'bg-gradient-to-br from-sky-600 to-sky-800 text-white border-sky-500 shadow-md ring-2 ring-sky-300'
              : 'bg-white border-slate-200 hover:border-sky-300 text-slate-900 shadow-xs'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className={`text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 rounded-full ${
              selectedTab === 'lifeExpectancy' ? 'bg-white/20 text-white' : 'bg-sky-50 text-sky-700'
            }`}>
              Life Expectancy
            </span>
            <TrendingUp className={`w-4 h-4 ${selectedTab === 'lifeExpectancy' ? 'text-sky-200' : 'text-sky-600'}`} />
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-black">73.8 <span className="text-sm font-semibold">Years</span></div>
            <p className={`text-[11px] ${selectedTab === 'lifeExpectancy' ? 'text-sky-100' : 'text-slate-500'}`}>
              +3.6 yrs global improvement since 2010
            </p>
          </div>
        </div>

        <div
          onClick={() => setSelectedTab('immunization')}
          className={`p-5 rounded-3xl border transition-all cursor-pointer ${
            selectedTab === 'immunization'
              ? 'bg-gradient-to-br from-emerald-600 to-teal-800 text-white border-emerald-500 shadow-md ring-2 ring-emerald-300'
              : 'bg-white border-slate-200 hover:border-emerald-300 text-slate-900 shadow-xs'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className={`text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 rounded-full ${
              selectedTab === 'immunization' ? 'bg-white/20 text-white' : 'bg-emerald-50 text-emerald-700'
            }`}>
              Immunization
            </span>
            <ShieldCheck className={`w-4 h-4 ${selectedTab === 'immunization' ? 'text-emerald-200' : 'text-emerald-600'}`} />
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-black">91.0% <span className="text-sm font-semibold">Coverage</span></div>
            <p className={`text-[11px] ${selectedTab === 'immunization' ? 'text-emerald-100' : 'text-slate-500'}`}>
              DTP3 & Measles Global Goal Target
            </p>
          </div>
        </div>

        <div
          onClick={() => setSelectedTab('uhc')}
          className={`p-5 rounded-3xl border transition-all cursor-pointer ${
            selectedTab === 'uhc'
              ? 'bg-gradient-to-br from-indigo-600 to-indigo-800 text-white border-indigo-500 shadow-md ring-2 ring-indigo-300'
              : 'bg-white border-slate-200 hover:border-indigo-300 text-slate-900 shadow-xs'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className={`text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 rounded-full ${
              selectedTab === 'uhc' ? 'bg-white/20 text-white' : 'bg-indigo-50 text-indigo-700'
            }`}>
              UHC Coverage Index
            </span>
            <Globe className={`w-4 h-4 ${selectedTab === 'uhc' ? 'text-indigo-200' : 'text-indigo-600'}`} />
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-black">76.0 <span className="text-sm font-semibold">/ 100</span></div>
            <p className={`text-[11px] ${selectedTab === 'uhc' ? 'text-indigo-100' : 'text-slate-500'}`}>
              Essential health services accessibility index
            </p>
          </div>
        </div>

        <div
          onClick={() => setSelectedTab('mortality')}
          className={`p-5 rounded-3xl border transition-all cursor-pointer ${
            selectedTab === 'mortality'
              ? 'bg-gradient-to-br from-rose-600 to-rose-800 text-white border-rose-500 shadow-md ring-2 ring-rose-300'
              : 'bg-white border-slate-200 hover:border-rose-300 text-slate-900 shadow-xs'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className={`text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 rounded-full ${
              selectedTab === 'mortality' ? 'bg-white/20 text-white' : 'bg-rose-50 text-rose-700'
            }`}>
              Under-5 Mortality
            </span>
            <Baby className={`w-4 h-4 ${selectedTab === 'mortality' ? 'text-rose-200' : 'text-rose-600'}`} />
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-black">32.1 <span className="text-sm font-semibold">/ 1k births</span></div>
            <p className={`text-[11px] ${selectedTab === 'mortality' ? 'text-rose-100' : 'text-slate-500'}`}>
              -37.6% reduction in infant mortality since 2010
            </p>
          </div>
        </div>
      </div>

      {/* Main Chart Card */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 space-y-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-wider text-sky-700 bg-sky-50 px-2.5 py-1 rounded-md border border-sky-200">
                WHO Recharts Interactive Visualization
              </span>
              <span className="text-xs text-slate-400 font-medium">Sourced from WHO GHO</span>
            </div>
            <h2 className="text-xl font-black text-slate-900 mt-1">
              {selectedTab === 'lifeExpectancy' && 'Global Life Expectancy at Birth Trends (2010 – 2026)'}
              {selectedTab === 'immunization' && 'Global Vaccine & Childhood Immunization Coverage (%)'}
              {selectedTab === 'uhc' && 'Universal Health Coverage (UHC) Service Index Trajectory'}
              {selectedTab === 'mortality' && 'Under-5 and Neonatal Mortality Reduction Trends'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {selectedTab === 'lifeExpectancy' && 'Historical life expectancy values across global WHO geographic regions.'}
              {selectedTab === 'immunization' && 'Vaccine coverage rates for critical childhood infectious diseases.'}
              {selectedTab === 'uhc' && 'Progress score evaluating access to essential primary healthcare services.'}
              {selectedTab === 'mortality' && 'Declining child mortality rate per 1,000 live births worldwide.'}
            </p>
          </div>

          {/* Chart View Selector Pills */}
          <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-2xl shrink-0 text-xs font-bold overflow-x-auto">
            <button
              onClick={() => setSelectedTab('lifeExpectancy')}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                selectedTab === 'lifeExpectancy' ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Life Expectancy
            </button>
            <button
              onClick={() => setSelectedTab('immunization')}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                selectedTab === 'immunization' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Immunization
            </button>
            <button
              onClick={() => setSelectedTab('uhc')}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                selectedTab === 'uhc' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              UHC Index
            </button>
            <button
              onClick={() => setSelectedTab('mortality')}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                selectedTab === 'mortality' ? 'bg-white text-rose-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Child Mortality
            </button>
          </div>
        </div>

        {/* Recharts Render Area */}
        <div className="w-full h-80 sm:h-96 pt-2">
          {selectedTab === 'lifeExpectancy' && (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.lifeExpectancyTrend} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="year" stroke="#64748b" fontSize={11} tickLine={false} />
                <YAxis domain={[50, 85]} stroke="#64748b" fontSize={11} tickFormatter={(val) => `${val} yrs`} />
                <Tooltip formatter={customTooltipFormatter} contentStyle={{ borderRadius: '16px', border: '1px solid #cbd5e1', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Line type="monotone" dataKey="global" name="Global Average" stroke="#0284c7" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 7 }} />
                <Line type="monotone" dataKey="americas" name="Americas Region" stroke="#0d9488" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="europe" name="European Region" stroke="#6366f1" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="westernPacific" name="Western Pacific" stroke="#d97706" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="africa" name="African Region" stroke="#e11d48" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          )}

          {selectedTab === 'immunization' && (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.immunizationTrend} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="year" stroke="#64748b" fontSize={11} tickLine={false} />
                <YAxis domain={[0, 100]} stroke="#64748b" fontSize={11} tickFormatter={(val) => `${val}%`} />
                <Tooltip formatter={customTooltipFormatter} contentStyle={{ borderRadius: '16px', border: '1px solid #cbd5e1', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Bar dataKey="dtp3" name="DTP3 Vaccine" fill="#059669" radius={[6, 6, 0, 0]} />
                <Bar dataKey="measles" name="Measles Vaccine" fill="#0284c7" radius={[6, 6, 0, 0]} />
                <Bar dataKey="polio" name="Polio Vaccine" fill="#6366f1" radius={[6, 6, 0, 0]} />
                <Bar dataKey="hepb" name="Hepatitis B" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
                <Bar dataKey="hpv" name="HPV Vaccine" fill="#f43f5e" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}

          {selectedTab === 'uhc' && (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.uhcIndexTrend} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorUhc" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4338ca" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#4338ca" stopOpacity={0.05}/>
                  </linearGradient>
                  <linearGradient id="colorService" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0284c7" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#0284c7" stopOpacity={0.05}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="year" stroke="#64748b" fontSize={11} tickLine={false} />
                <YAxis domain={[40, 100]} stroke="#64748b" fontSize={11} />
                <Tooltip formatter={customTooltipFormatter} contentStyle={{ borderRadius: '16px', border: '1px solid #cbd5e1', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Area type="monotone" dataKey="uhcIndex" name="UHC Coverage Index" stroke="#4338ca" fillOpacity={1} fill="url(#colorUhc)" strokeWidth={3} />
                <Area type="monotone" dataKey="serviceCoverage" name="Essential Services Score" stroke="#0284c7" fillOpacity={1} fill="url(#colorService)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          )}

          {selectedTab === 'mortality' && (
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={data.childMortalityTrend} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="year" stroke="#64748b" fontSize={11} tickLine={false} />
                <YAxis domain={[0, 60]} stroke="#64748b" fontSize={11} tickFormatter={(val) => `${val}/1k`} />
                <Tooltip formatter={customTooltipFormatter} contentStyle={{ borderRadius: '16px', border: '1px solid #cbd5e1', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Area type="monotone" dataKey="mortalityRate" name="Under-5 Mortality (per 1k)" fill="#ffe4e6" stroke="#e11d48" strokeWidth={3} />
                <Line type="monotone" dataKey="neonatalRate" name="Neonatal Mortality (per 1k)" stroke="#9f1239" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 4 }} />
              </ComposedChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Live WHO Indicator Feed Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 space-y-4 shadow-xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-sky-50 rounded-xl text-sky-700">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-sm">Live WHO Global Health Observatory Indicators</h3>
              <p className="text-xs text-slate-500">Official data series codes registered in WHO GHO API</p>
            </div>
          </div>
          <a
            href="https://www.who.int/data/gho"
            target="_blank"
            rel="noreferrer"
            className="text-xs font-bold text-sky-600 hover:text-sky-700 flex items-center gap-1 bg-sky-50 hover:bg-sky-100 px-3 py-1.5 rounded-xl transition-colors"
          >
            <span>Visit WHO GHO Data Portal</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {data.indicators.map((ind, i) => (
            <div key={i} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <span className="text-[10px] font-mono font-bold text-sky-700 bg-sky-100 px-2 py-0.5 rounded-md">
                  {ind.code || `IND-${i + 1}`}
                </span>
                <span className="text-[10px] text-slate-400 font-medium">{ind.year}</span>
              </div>
              <p className="text-xs font-bold text-slate-800 leading-snug line-clamp-2">{ind.indicatorName}</p>
              <div className="flex items-center justify-between pt-1 border-t border-slate-200/60 text-[11px]">
                <span className="text-slate-500">{ind.country}</span>
                <span className="font-extrabold text-sky-700">{ind.value}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
