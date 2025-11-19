import React, { useState, useRef } from 'react';
import { analyzeImage } from '../services/geminiService';
import { ScanEye, Upload, Loader2 } from 'lucide-react';

const ImageAnalyzer: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('');
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setMimeType(file.type);
        setAnalysis(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!image) return;
    setLoading(true);
    const result = await analyzeImage(image, mimeType, "Where in the world could this be? Give me a fun travel vibe analysis of this photo for Lolo and Loly.");
    setAnalysis(result);
    setLoading(false);
  };

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-lulu-teal/30 mt-12 max-w-4xl mx-auto">
      <h3 className="text-xl font-bold text-lulu-teal mb-4 flex items-center gap-2">
        <ScanEye /> Memory Analyzer
      </h3>
      <p className="text-gray-600 mb-4 text-sm">
        Upload a past photo and let AI guess the vibe or suggest where it belongs!
      </p>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1">
          <div 
            onClick={() => inputRef.current?.click()}
            className="border-2 border-dashed border-lulu-pink/50 rounded-xl h-48 flex flex-col items-center justify-center cursor-pointer hover:bg-pink-50 transition-colors"
          >
            {image ? (
              <img src={image} alt="To Analyze" className="h-full w-full object-contain rounded-lg p-2" />
            ) : (
              <div className="text-gray-400 text-center">
                <Upload className="mx-auto mb-2" />
                <span>Upload Memory</span>
              </div>
            )}
            <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
          </div>
          
          <button
            onClick={handleAnalyze}
            disabled={!image || loading}
            className="w-full mt-3 bg-lulu-teal text-white py-2 rounded-lg font-bold hover:bg-teal-600 disabled:bg-gray-300 transition-colors"
          >
            {loading ? <Loader2 className="animate-spin mx-auto" /> : "Analyze with AI"}
          </button>
        </div>

        <div className="flex-1 bg-gray-50 rounded-xl p-4 min-h-[12rem] border border-gray-200">
          {analysis ? (
            <div className="prose prose-sm text-gray-700 animate-fade-in">
                <p>{analysis}</p>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-gray-400 text-sm italic text-center">
              AI analysis will appear here...
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageAnalyzer;