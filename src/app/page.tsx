'use client';

import { useState } from 'react';
import JsonInput from '@/components/JsonInput';
import ChartConfigurator from '@/components/ChartConfigurator';
import ChartDisplay from '@/components/ChartDisplay';
import { ChartConfig, JsonData } from '@/types';

const DEFAULT_CONFIG: ChartConfig = {
  type: 'bar',
  xAxis: '',
  yAxis: [],
  colors: ['#2563eb', '#7c3aed', '#059669', '#dc2626', '#ea580c', '#0891b2', '#9333ea', '#ca8a04'],
  title: ''
};

export default function Home() {
  const [jsonData, setJsonData] = useState<JsonData[]>([]);
  const [jsonText, setJsonText] = useState<string>('');
  const [chartConfig, setChartConfig] = useState<ChartConfig>(DEFAULT_CONFIG);

  const handleDataChange = (data: JsonData[]) => {
    setJsonData(data);
    
    // Auto-configure chart when new data is loaded
    if (data.length > 0) {
      const keys = Object.keys(data[0]);
      const numericKeys = keys.filter(key => typeof data[0][key] === 'number');
      const stringKeys = keys.filter(key => typeof data[0][key] === 'string');
      
      setChartConfig({
        ...chartConfig,
        xAxis: stringKeys[0] || keys[0] || '',
        yAxis: numericKeys.slice(0, 1),
        title: 'Data Visualization Chart'
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-lg shadow-sm border-b border-slate-200/60 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-4">
              {/* Logo */}
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-violet-600 rounded-xl flex items-center justify-center shadow-lg">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full animate-pulse"></div>
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-slate-900 via-blue-900 to-violet-900 bg-clip-text text-transparent">
                    ChartCraft
                  </h1>
                  <p className="text-sm text-slate-600 font-medium">Professional Data Visualization</p>
                </div>
              </div>
            </div>
            
            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-slate-600 hover:text-blue-600 font-medium transition-colors duration-200">Features</a>
              <a href="#" className="text-slate-600 hover:text-blue-600 font-medium transition-colors duration-200">Templates</a>
              <a href="#" className="text-slate-600 hover:text-blue-600 font-medium transition-colors duration-200">Help</a>
              <button className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-violet-600 text-white font-medium rounded-xl hover:from-blue-700 hover:to-violet-700 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105">
                Export
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Transform Data into 
            <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent"> Beautiful Charts</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Professional data visualization made simple. Import your JSON data and create stunning, 
            interactive charts with our intuitive interface.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 min-h-[600px]">
          {/* Data Input Panel */}
          <div className="xl:col-span-4">
            <div className="bg-white rounded-2xl shadow-xl shadow-blue-500/5 border border-slate-200/60 p-8 h-full hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500">
              <JsonInput
                onDataChange={handleDataChange}
                jsonText={jsonText}
                setJsonText={setJsonText}
              />
            </div>
          </div>

          {/* Configuration Panel */}
          <div className="xl:col-span-3">
            <div className="bg-white rounded-2xl shadow-xl shadow-violet-500/5 border border-slate-200/60 p-8 h-full hover:shadow-2xl hover:shadow-violet-500/10 transition-all duration-500">
              <ChartConfigurator
                data={jsonData}
                config={chartConfig}
                onConfigChange={setChartConfig}
              />
            </div>
          </div>

          {/* Chart Display Panel */}
          <div className="xl:col-span-5">
            <div className="bg-white rounded-2xl shadow-xl shadow-emerald-500/5 border border-slate-200/60 p-8 h-full hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-500">
              <ChartDisplay
                data={jsonData}
                config={chartConfig}
              />
            </div>
          </div>
        </div>

        {/* Feature Highlights */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-violet-50 border border-blue-100">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-violet-600 rounded-xl mx-auto mb-4 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Easy Import</h3>
            <p className="text-slate-600">Drag & drop JSON files or paste data directly</p>
          </div>
          
          <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-emerald-50 to-cyan-50 border border-emerald-100">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-600 to-cyan-600 rounded-xl mx-auto mb-4 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Multiple Charts</h3>
            <p className="text-slate-600">Bar, line, pie, area, and scatter plot charts</p>
          </div>
          
          <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-violet-50 to-pink-50 border border-violet-100">
            <div className="w-12 h-12 bg-gradient-to-br from-violet-600 to-pink-600 rounded-xl mx-auto mb-4 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Export Ready</h3>
            <p className="text-slate-600">Download high-quality PNG charts instantly</p>
          </div>
        </div>

        {/* Mobile Responsive Message */}
        <div className="xl:hidden mt-12 text-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200/60">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-violet-600 rounded-2xl mx-auto mb-4 flex items-center justify-center">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-3">Better on Desktop</h3>
            <p className="text-slate-600 leading-relaxed">
              For the best experience with complex data visualization, we recommend using ChartCraft on a desktop or tablet device.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-slate-200 mt-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-violet-600 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <span className="text-xl font-bold text-slate-900">ChartCraft</span>
              </div>
              <p className="text-slate-600 mb-4 max-w-md">
                Professional data visualization platform that transforms your JSON data into beautiful, 
                interactive charts. Built for analysts, developers, and business professionals.
              </p>
              <div className="flex space-x-4">
                <div className="flex items-center space-x-2 text-sm text-slate-500">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                  <span>Live Preview</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-slate-500">
                  <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                  <span>Real-time Updates</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-slate-900 mb-4">Features</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>Multiple Chart Types</li>
                <li>Custom Styling</li>
                <li>Data Import/Export</li>
                <li>Responsive Design</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-slate-900 mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>Documentation</li>
                <li>API Reference</li>
                <li>Sample Data</li>
                <li>Support</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-200 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-slate-500">
              © 2025 ChartCraft. Crafted with precision for data visualization excellence.
            </p>
            <div className="flex items-center space-x-4 mt-4 md:mt-0">
              <span className="text-xs text-slate-400">Powered by</span>
              <div className="flex items-center space-x-2 text-xs text-slate-500">
                <span>React</span> • <span>Next.js</span> • <span>TypeScript</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}