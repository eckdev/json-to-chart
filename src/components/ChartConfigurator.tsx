'use client';

import React from 'react';
import { Settings, Palette } from 'lucide-react';
import { ChartConfig, JsonData } from '@/types';

interface ChartConfiguratorProps {
  data: JsonData[];
  config: ChartConfig;
  onConfigChange: (config: ChartConfig) => void;
}

const CHART_TYPES = [
  { value: 'bar', label: 'Bar Chart' },
  { value: 'line', label: 'Line Chart' },
  { value: 'pie', label: 'Pie Chart' },
  { value: 'area', label: 'Area Chart' },
  { value: 'scatter', label: 'Scatter Plot' }
] as const;

const DEFAULT_COLORS = [
  '#3b82f6', '#8b5cf6', '#06d6a0', '#f72585', '#fb8500', 
  '#219ebc', '#8338ec', '#ffbe0b', '#ff006e', '#8ecae6'
];

export default function ChartConfigurator({ data, config, onConfigChange }: ChartConfiguratorProps) {
  const availableKeys = data.length > 0 ? Object.keys(data[0]).filter(key => {
    const value = data[0][key];
    return typeof value === 'string' || typeof value === 'number';
  }) : [];

  const numericKeys = data.length > 0 ? Object.keys(data[0]).filter(key => {
    const value = data[0][key];
    return typeof value === 'number';
  }) : [];

  const handleConfigChange = (updates: Partial<ChartConfig>) => {
    onConfigChange({ ...config, ...updates });
  };

  const addYAxis = () => {
    const availableNumericKeys = numericKeys.filter(key => !config.yAxis.includes(key));
    if (availableNumericKeys.length > 0) {
      handleConfigChange({
        yAxis: [...config.yAxis, availableNumericKeys[0]]
      });
    }
  };

  const removeYAxis = (index: number) => {
    const newYAxis = config.yAxis.filter((_, i) => i !== index);
    handleConfigChange({ yAxis: newYAxis });
  };

  const updateColor = (index: number, color: string) => {
    const newColors = [...config.colors];
    newColors[index] = color;
    handleConfigChange({ colors: newColors });
  };

  if (data.length === 0) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center max-w-sm">
          <div className="w-16 h-16 bg-gradient-to-br from-violet-100 to-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Settings className="h-8 w-8 text-violet-600" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">Ready to Configure</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Import your JSON data to start customizing chart appearance and behavior.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-violet-600 to-purple-700 rounded-lg flex items-center justify-center shadow-sm">
            <Settings className="h-4 w-4 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-900">Configuration</h3>
            <p className="text-sm text-slate-500">Customize your chart</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-violet-400 rounded-full animate-pulse"></div>
          <span className="text-xs text-slate-500 font-medium">Live</span>
        </div>
      </div>

      {/* Configuration Options */}
      <div className="flex-1 overflow-y-auto space-y-6 pr-2 custom-scrollbar">

      {/* Chart Type */}
      <div className="space-y-3">
        <label className="block text-sm font-semibold text-slate-700">
          Chart Type
        </label>
        <select
          value={config.type}
          onChange={(e) => handleConfigChange({ type: e.target.value as ChartConfig['type'] })}
          className="w-full p-3 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all duration-200 hover:border-slate-300 bg-white shadow-sm text-slate-900"
        >
          {CHART_TYPES.map(type => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
      </div>

      {/* Chart Title */}
      <div className="space-y-3">
        <label className="block text-sm font-semibold text-slate-700">
          Chart Title
        </label>
        <input
          type="text"
          value={config.title}
          onChange={(e) => handleConfigChange({ title: e.target.value })}
          placeholder="Enter chart title..."
          className="w-full p-3 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all duration-200 hover:border-slate-300 bg-white shadow-sm placeholder-slate-400"
        />
      </div>

      {/* X Axis */}
      {config.type !== 'pie' && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            X Axis
          </label>
          <select
            value={config.xAxis}
            onChange={(e) => handleConfigChange({ xAxis: e.target.value })}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Select...</option>
            {availableKeys.map(key => (
              <option key={key} value={key}>
                {key}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Y Axis */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {config.type === 'pie' ? 'Value Fields' : 'Y Axis'}
        </label>
        <div className="space-y-2">
          {config.yAxis.map((yKey, index) => (
            <div key={index} className="flex items-center space-x-2">
              <select
                value={yKey}
                onChange={(e) => {
                  const newYAxis = [...config.yAxis];
                  newYAxis[index] = e.target.value;
                  handleConfigChange({ yAxis: newYAxis });
                }}
                className="flex-1 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select...</option>
                {numericKeys.map(key => (
                  <option key={key} value={key}>
                    {key}
                  </option>
                ))}
              </select>
              <button
                onClick={() => removeYAxis(index)}
                className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
              >
                ×
              </button>
            </div>
          ))}
          <button
            onClick={addYAxis}
            disabled={config.yAxis.length >= numericKeys.length}
            className="w-full p-2 border-2 border-dashed border-gray-300 rounded-md text-gray-600 hover:border-gray-400 hover:text-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            + Add Series
          </button>
        </div>
      </div>

      {/* Colors */}
      <div>
        <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
          <Palette className="h-4 w-4 mr-1" />
          Color Palette
        </label>
        <div className="grid grid-cols-5 gap-2">
          {config.colors.slice(0, Math.max(config.yAxis.length, 1)).map((color, index) => (
            <div key={index} className="relative">
              <input
                type="color"
                value={color}
                onChange={(e) => updateColor(index, e.target.value)}
                className="w-full h-10 border border-gray-300 rounded-md cursor-pointer"
              />
              <div className="text-xs text-center mt-1 text-gray-500">
                {index + 1}
              </div>
            </div>
          ))}
        </div>
        <button
          onClick={() => handleConfigChange({ colors: DEFAULT_COLORS })}
          className="mt-2 text-sm text-blue-600 hover:text-blue-700"
        >
          Reset to default colors
        </button>
      </div>
      </div>
    </div>
  );
}