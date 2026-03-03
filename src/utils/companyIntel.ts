import type { CompanyIntel, CompanySize } from '../types/analysis';

// Known enterprise companies
const enterpriseCompanies = [
  'amazon', 'microsoft', 'google', 'apple', 'meta', 'facebook', 'netflix',
  'adobe', 'salesforce', 'oracle', 'ibm', 'intel', 'cisco', 'qualcomm',
  'infosys', 'tcs', 'wipro', 'hcl', 'tech mahindra', 'cognizant', 'accenture',
  'deloitte', 'ey', 'kpmg', 'pwc', 'capgemini', 'ibm', 'sap', 'vmware',
  'dell', 'hp', 'hewlett packard', 'lenovo', 'samsung', 'lg', 'sony',
  'toyota', 'honda', 'ford', 'gm', 'general motors', 'bmw', 'mercedes',
  'jpmorgan', 'goldman sachs', 'morgan stanley', 'bank of america', 'wells fargo',
  'citibank', 'hsbc', 'barclays', 'deutsche bank', 'ubs', 'credit suisse'
];

// Industry keywords
const industryKeywords: Record<string, string[]> = {
  'Technology Services': ['software', 'it services', 'consulting', 'solutions', 'digital', 'tech', 'technology'],
  'E-commerce': ['e-commerce', 'retail', 'shopping', 'marketplace', 'online store', 'delivery'],
  'Finance': ['bank', 'finance', 'fintech', 'insurance', 'investment', 'trading', 'payments'],
  'Healthcare': ['health', 'medical', 'pharma', 'biotech', 'clinical', 'hospital'],
  'Education': ['education', 'learning', 'training', 'academy', 'university', 'e-learning'],
  'Manufacturing': ['manufacturing', 'automotive', 'hardware', 'electronics', 'industrial'],
  'Media': ['media', 'entertainment', 'streaming', 'content', 'gaming', 'social network']
};

export function inferCompanySize(companyName: string): { size: CompanySize; label: string } {
  const normalizedName = companyName.toLowerCase().trim();
  
  // Check if it's a known enterprise company
  if (enterpriseCompanies.some(company => normalizedName.includes(company))) {
    return { size: 'enterprise', label: 'Enterprise (2000+)' };
  }
  
  // Check for size indicators in company name
  if (normalizedName.includes('startup') || normalizedName.includes('incubator')) {
    return { size: 'startup', label: 'Startup (<200)' };
  }
  
  // Default to startup for unknown companies
  return { size: 'startup', label: 'Startup (<200)' };
}

export function inferIndustry(jdText: string, companyName: string): string {
  const text = (jdText + ' ' + companyName).toLowerCase();
  
  for (const [industry, keywords] of Object.entries(industryKeywords)) {
    if (keywords.some(keyword => text.includes(keyword))) {
      return industry;
    }
  }
  
  return 'Technology Services';
}

export function getHiringFocus(companySize: CompanySize): string {
  switch (companySize) {
    case 'enterprise':
      return 'Structured DSA + Core Fundamentals. Enterprise companies typically emphasize strong computer science fundamentals, standardized coding assessments, and proven problem-solving methodologies.';
    case 'mid':
      return 'Balanced approach: DSA fundamentals + practical skills. Mid-size companies value both theoretical knowledge and hands-on experience with relevant technologies.';
    case 'startup':
      return 'Practical Problem Solving + Stack Depth. Startups prioritize immediate impact, full-stack capabilities, and deep expertise in their specific technology stack.';
    default:
      return 'Practical Problem Solving + Stack Depth';
  }
}

export function generateCompanyIntel(companyName: string, jdText: string): CompanyIntel | null {
  if (!companyName || companyName.trim() === '' || companyName === 'Unknown Company') {
    return null;
  }
  
  const { size, label } = inferCompanySize(companyName);
  const industry = inferIndustry(jdText, companyName);
  const hiringFocus = getHiringFocus(size);
  
  return {
    name: companyName,
    industry,
    size,
    sizeLabel: label,
    hiringFocus
  };
}
