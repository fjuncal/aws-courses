import React from 'react';

export interface Section {
  id: string;
  title: string;
  content: React.ReactNode;
}

export interface Domain {
  id: string;
  title: string;
  icon: React.ElementType;
  sections: Section[];
}
