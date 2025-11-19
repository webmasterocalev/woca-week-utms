import React from 'react';

export interface UtmRow {
  channel: string;
  source: string;
  medium: string;
  campaign: string;
  content: string;
  isShortened: boolean; // Flag for the "balloon" visual cue
  icon?: React.ReactNode; // Optional icon for the channel
}

export interface CampaignPhase {
  id: string;
  title: string;
  dateRange: string;
  description: string;
  themeColor: string; // e.g., 'orange', 'amber'
  data: UtmRow[];
}