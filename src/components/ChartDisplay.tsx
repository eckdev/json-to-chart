'use client';

import React, { useRef } from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  AreaChart,
  Area,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell
} from 'recharts';
import { Download, TrendingUp } from 'lucide-react';
import html2canvas from 'html2canvas';
import { saveAs } from 'file-saver';
import { ChartConfig, JsonData } from '@/types';

interface ChartDisplayProps {
  data: JsonData[];
  config: ChartConfig;
}

export default function ChartDisplay({ data, config }: ChartDisplayProps) {
  const chartRef = useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    if (chartRef.current) {
      try {
        const canvas = await html2canvas(chartRef.current, {
          backgroundColor: '#ffffff',
          scale: 2
        });
        canvas.toBlob((blob) => {
          if (blob) {
            saveAs(blob, `${config.title || 'chart'}.png`);
          }
        });
      } catch (error) {
        console.error('Error downloading chart:', error);
      }
    }
  };

  if (data.length === 0) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center max-w-sm">
          <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <TrendingUp className="h-8 w-8 text-emerald-600" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">Chart Preview</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Your chart will appear here once you import data and configure settings.
          </p>
        </div>
      </div>
    );
  }

  if (!config.yAxis.length || (config.type !== 'pie' && !config.xAxis)) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center max-w-sm">
          <div className="w-16 h-16 bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <TrendingUp className="h-8 w-8 text-amber-600" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">Configure Chart</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Please select the required fields in the configuration panel to generate your chart.
          </p>
        </div>
      </div>
    );
  }

  const renderChart = () => {
    const commonProps = {
      data,
      margin: { top: 5, right: 30, left: 20, bottom: 5 }
    };

    switch (config.type) {
      case 'bar':
        return (
          <BarChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={config.xAxis} />
            <YAxis />
            <Tooltip />
            <Legend />
            {config.yAxis.map((yKey, index) => (
              <Bar
                key={yKey}
                dataKey={yKey}
                fill={config.colors[index % config.colors.length]}
              />
            ))}
          </BarChart>
        );

      case 'line':
        return (
          <LineChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={config.xAxis} />
            <YAxis />
            <Tooltip />
            <Legend />
            {config.yAxis.map((yKey, index) => (
              <Line
                key={yKey}
                type="monotone"
                dataKey={yKey}
                stroke={config.colors[index % config.colors.length]}
                strokeWidth={2}
              />
            ))}
          </LineChart>
        );

      case 'area':
        return (
          <AreaChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={config.xAxis} />
            <YAxis />
            <Tooltip />
            <Legend />
            {config.yAxis.map((yKey, index) => (
              <Area
                key={yKey}
                type="monotone"
                dataKey={yKey}
                stackId="1"
                stroke={config.colors[index % config.colors.length]}
                fill={config.colors[index % config.colors.length]}
              />
            ))}
          </AreaChart>
        );

      case 'scatter':
        return (
          <ScatterChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={config.xAxis} />
            <YAxis />
            <Tooltip />
            <Legend />
            {config.yAxis.map((yKey, index) => (
              <Scatter
                key={yKey}
                dataKey={yKey}
                fill={config.colors[index % config.colors.length]}
              />
            ))}
          </ScatterChart>
        );

      case 'pie':
        // For pie chart, we'll use the first Y axis as values and X axis as labels
        const pieData = data.map(item => ({
          name: item[config.xAxis] || item[Object.keys(item)[0]],
          value: item[config.yAxis[0]]
        }));

        return (
          <PieChart {...commonProps}>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={config.colors[index % config.colors.length]}
                />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        );

      default:
        return null;
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-emerald-600 to-green-700 rounded-lg flex items-center justify-center shadow-sm">
            <TrendingUp className="h-4 w-4 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-900">
              {config.title || 'Chart Visualization'}
            </h3>
            <p className="text-sm text-slate-500">Interactive data chart</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
            <span className="text-xs text-slate-500 font-medium">Live</span>
          </div>
          <button
            onClick={handleDownload}
            className="flex items-center space-x-2 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-violet-600 text-white font-medium rounded-xl hover:from-blue-700 hover:to-violet-700 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105 group"
          >
            <Download className="h-4 w-4 group-hover:animate-bounce" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Chart Container */}
      <div ref={chartRef} className="flex-1 bg-gradient-to-br from-white to-slate-50/30 rounded-2xl border-2 border-slate-200/60 p-6 shadow-lg hover:shadow-xl transition-all duration-300">
        <ResponsiveContainer width="100%" height="100%">
          {renderChart()}
        </ResponsiveContainer>
      </div>

      {/* Chart Statistics */}
      <div className="mt-6 bg-slate-50 rounded-xl border border-slate-200 p-6">
        <h4 className="text-sm font-semibold text-slate-700 mb-4 flex items-center">
          <svg className="w-4 h-4 mr-2 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          Chart Details
        </h4>
        
        <div className="grid grid-cols-2 gap-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wide">Chart Type</p>
              <p className="text-sm font-medium text-slate-900 capitalize">{config.type}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
              <div className="w-3 h-3 bg-emerald-600 rounded-full"></div>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wide">Data Points</p>
              <p className="text-sm font-medium text-slate-900">{data.length}</p>
            </div>
          </div>
          
          {config.type !== 'pie' && (
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-violet-100 rounded-lg flex items-center justify-center">
                <div className="w-3 h-3 bg-violet-600 rounded-full"></div>
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wide">X-Axis</p>
                <p className="text-sm font-medium text-slate-900">{config.xAxis}</p>
              </div>
            </div>
          )}
          
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <div className="w-3 h-3 bg-orange-600 rounded-full"></div>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wide">Y-Axis</p>
              <p className="text-sm font-medium text-slate-900">{config.yAxis.join(', ')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}