'use client';

import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, AlertCircle } from 'lucide-react';
import { JsonData } from '@/types';

interface JsonInputProps {
  onDataChange: (data: JsonData[]) => void;
  jsonText: string;
  setJsonText: (text: string) => void;
}

export default function JsonInput({ onDataChange, jsonText, setJsonText }: JsonInputProps) {
  const [error, setError] = useState<string>('');

  const parseAndValidateJson = useCallback((text: string) => {
    try {
      setError('');
      if (!text.trim()) {
        onDataChange([]);
        return;
      }

      const parsed = JSON.parse(text);
      const dataArray = Array.isArray(parsed) ? parsed : [parsed];
      
      if (dataArray.length === 0) {
        setError('JSON data cannot be empty');
        return;
      }

      onDataChange(dataArray);
    } catch {
      setError('Invalid JSON format');
      onDataChange([]);
    }
  }, [onDataChange]);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        setJsonText(content);
        parseAndValidateJson(content);
      };
      reader.readAsText(file);
    }
  }, [setJsonText, parseAndValidateJson]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/json': ['.json'],
      'text/plain': ['.txt']
    },
    maxFiles: 1
  });

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;
    setJsonText(text);
    parseAndValidateJson(text);
  };

  return (
    <div className="h-full flex flex-col space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center shadow-sm">
            <FileText className="h-4 w-4 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-900">Data Input</h3>
            <p className="text-sm text-slate-500">Import your JSON data</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
          <span className="text-xs text-slate-500 font-medium">Ready</span>
        </div>
      </div>
      
      {/* File Upload Area */}
      <div
        {...getRootProps()}
        className={`relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-300 group
          ${isDragActive 
            ? 'border-blue-400 bg-blue-50/50 shadow-lg ring-4 ring-blue-100' 
            : 'border-slate-300 hover:border-blue-400 hover:bg-slate-50/50'
          }`}
      >
        <input {...getInputProps()} />
        
        {/* Upload Icon */}
        <div className={`mb-4 transition-all duration-300 ${isDragActive ? 'scale-110' : 'group-hover:scale-105'}`}>
          <div className={`w-12 h-12 mx-auto rounded-xl flex items-center justify-center transition-all duration-300 ${
            isDragActive 
              ? 'bg-blue-100 text-blue-600' 
              : 'bg-slate-100 text-slate-600 group-hover:bg-blue-100 group-hover:text-blue-600'
          }`}>
            <Upload className="h-6 w-6" />
          </div>
        </div>
        
        {/* Upload Text */}
        <div className="space-y-2">
          <p className={`font-medium transition-colors duration-300 ${
            isDragActive ? 'text-blue-700' : 'text-slate-700 group-hover:text-blue-700'
          }`}>
            {isDragActive ? 'Drop your JSON file here' : 'Drag & drop JSON file'}
          </p>
          <p className="text-sm text-slate-500">
            or <button type="button" className="text-blue-600 hover:text-blue-700 font-medium">browse files</button>
          </p>
          <p className="text-xs text-slate-400">
            Supports: .json, .txt files up to 10MB
          </p>
        </div>

        {/* Visual Enhancement */}
        <div className={`absolute inset-0 rounded-xl bg-gradient-to-br from-blue-500/5 to-violet-500/5 opacity-0 transition-opacity duration-300 pointer-events-none ${
          isDragActive ? 'opacity-100' : 'group-hover:opacity-50'
        }`}></div>
      </div>

      {/* Text Area */}
      <div className="flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-medium text-slate-700 flex items-center">
            <div className="w-6 h-6 bg-gradient-to-br from-slate-600 to-slate-700 rounded-md flex items-center justify-center mr-2">
              <FileText className="h-3 w-3 text-white" />
            </div>
            JSON Editor
          </label>
          <button
            type="button"
            className="text-xs text-blue-600 hover:text-blue-700 font-medium px-3 py-1 rounded-md hover:bg-blue-50 transition-colors duration-200"
            onClick={() => {
              setJsonText('[\n  {"month": "January", "sales": 1200, "profit": 400},\n  {"month": "February", "sales": 1900, "profit": 600},\n  {"month": "March", "sales": 1500, "profit": 500}\n]');
              parseAndValidateJson('[\n  {"month": "January", "sales": 1200, "profit": 400},\n  {"month": "February", "sales": 1900, "profit": 600},\n  {"month": "March", "sales": 1500, "profit": 500}\n]');
            }}
          >
            Load Sample
          </button>
        </div>
        
        <div className="flex-1 relative">
          <textarea
            value={jsonText}
            onChange={handleTextChange}
            placeholder={`{
  "Sample JSON data structure"
  "month": "January",
  "sales": 1200,
  "profit": 400
}`}
            className="w-full h-full p-4 border-2 border-slate-200 rounded-xl resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-mono text-sm transition-all duration-200 hover:border-slate-300 placeholder-slate-400 bg-slate-50/50 focus:bg-white"
            spellCheck={false}
            style={{ minHeight: '200px' }}
          />
          
          {/* Character Count */}
          <div className="absolute bottom-3 right-3 text-xs text-slate-400 bg-white/80 backdrop-blur-sm px-2 py-1 rounded-md">
            {jsonText.length} chars
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="flex items-start space-x-3 p-4 bg-red-50 border border-red-200 rounded-xl">
          <div className="flex-shrink-0 w-6 h-6 bg-red-100 rounded-full flex items-center justify-center mt-0.5">
            <AlertCircle className="h-4 w-4 text-red-600" />
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-medium text-red-800">Invalid JSON Format</h4>
            <p className="text-sm text-red-700 mt-1">{error}</p>
          </div>
        </div>
      )}
    </div>
  );
}