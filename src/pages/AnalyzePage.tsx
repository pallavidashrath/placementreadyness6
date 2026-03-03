import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Building2, Briefcase, FileText } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { extractSkills } from '../utils/skillExtractor';
import { generateChecklist, generate7DayPlan, generateQuestions, calculateReadinessScore } from '../utils/analysisEngine';
import { generateCompanyIntel } from '../utils/companyIntel';
import { generateRoundMapping } from '../utils/roundMapping';
import { saveAnalysis, generateId } from '../utils/storageService';
import type { AnalysisResult } from '../types/analysis';

export const AnalyzePage: React.FC = () => {
  const navigate = useNavigate();
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [jdText, setJdText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = async () => {
    if (!jdText.trim()) return;

    setIsAnalyzing(true);

    // Simulate analysis delay for UX
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Extract skills
    const extractedSkills = extractSkills(jdText);

    // Generate outputs
    const checklist = generateChecklist(extractedSkills);
    const plan = generate7DayPlan(extractedSkills);
    const questions = generateQuestions(extractedSkills);
    const readinessScore = calculateReadinessScore(extractedSkills, company, role, jdText);

    // Generate company intel and round mapping
    const companyIntel = generateCompanyIntel(company, jdText);
    const companySize = companyIntel?.size || 'startup';
    const roundMapping = generateRoundMapping(companySize, extractedSkills);

    // Create result
    const result: AnalysisResult = {
      id: generateId(),
      createdAt: new Date().toISOString(),
      company: company || 'Unknown Company',
      role: role || 'Unknown Role',
      jdText,
      extractedSkills,
      checklist,
      plan,
      questions,
      readinessScore,
      companyIntel: companyIntel || undefined,
      roundMapping,
    };

    // Save to localStorage
    saveAnalysis(result);

    setIsAnalyzing(false);

    // Navigate to results
    navigate('/dashboard/results');
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Analyze Job Description</h2>
        <p className="text-gray-600">
          Paste a job description to get personalized preparation recommendations.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="text-primary" size={24} />
            Job Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Company Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Building2 className="inline mr-2" size={16} />
              Company Name
            </label>
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g., Google, Microsoft, Amazon"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
            />
          </div>

          {/* Role */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Briefcase className="inline mr-2" size={16} />
              Role / Position
            </label>
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="e.g., Software Engineer, Full Stack Developer"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
            />
          </div>

          {/* JD Text */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <FileText className="inline mr-2" size={16} />
              Job Description
            </label>
            <textarea
              value={jdText}
              onChange={(e) => setJdText(e.target.value)}
              placeholder="Paste the full job description here..."
              rows={12}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all resize-none"
            />
            <p className="text-sm text-gray-500 mt-2">
              {jdText.length} characters
              {jdText.length > 800 && (
                <span className="text-green-600 ml-2">✓ Detailed JD detected (+10 readiness points)</span>
              )}
            </p>
          </div>

          {/* Analyze Button */}
          <button
            onClick={handleAnalyze}
            disabled={!jdText.trim() || isAnalyzing}
            className="w-full bg-primary hover:bg-primary-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-4 px-8 rounded-lg text-lg transition-colors flex items-center justify-center gap-2"
          >
            {isAnalyzing ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles size={20} />
                Analyze & Generate Plan
              </>
            )}
          </button>
        </CardContent>
      </Card>

      {/* Tips */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-primary-50 p-4 rounded-lg">
          <h4 className="font-semibold text-primary mb-2">Better Results</h4>
          <p className="text-sm text-gray-600">Include company and role for a more accurate readiness score.</p>
        </div>
        <div className="bg-primary-50 p-4 rounded-lg">
          <h4 className="font-semibold text-primary mb-2">Detailed JD</h4>
          <p className="text-sm text-gray-600">Longer job descriptions (&gt;800 chars) yield better skill detection.</p>
        </div>
        <div className="bg-primary-50 p-4 rounded-lg">
          <h4 className="font-semibold text-primary mb-2">History</h4>
          <p className="text-sm text-gray-600">All analyses are saved locally and persist after refresh.</p>
        </div>
      </div>
    </div>
  );
};
