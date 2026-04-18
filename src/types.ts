export interface Metric {
  value: string;
  unit?: string;
  label: string;
  description: string;
}

export interface Service {
  index: string;
  icon: string; // key of Lucide Icons
  name: string;
  description: string;
  tag: string;
}

export interface CaseStudy {
  country: string;
  type: string;
  text: string;
  result: string;
  quote: string;
}

export interface Plan {
  name: string;
  tagline: string;
  monthlyPrice: string;
  yearlyPrice: string;
  features: string[];
  featured?: boolean;
}
