// Fix: Import React to provide types for React.ReactNode.
import React from 'react';

export type ViewType = 
  | 'dashboard' 
  | 'drawing' 
  | 'gps' 
  | 'manual' 
  | 'irregular' 
  | 'reports' 
  | 'converter' 
  | 'traditional-converter'
  | 'pro-rata-calculator'
  | 'gov-portal'
  | 'legal-assistant'
  | 'about';

export interface NavItem {
  id: ViewType;
  label: string;
  icon: React.ReactNode;
}

export interface GovLink {
  title: string;
  description: string;
  url: string;
  icon: React.ReactNode;
}