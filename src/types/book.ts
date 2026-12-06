export type PartId = 'part-1' | 'part-2' | 'part-3' | 'part-4' | 'part-5';

export type TextSegment =
  | string
  | {
      type: 'strong' | 'em' | 'br';
      text?: string;
    };

export type ContentBlock =
  | { type: 'h3'; text: string }
  | { type: 'p'; segments: TextSegment[] }
  | { type: 'blockquote'; text: string }
  | { type: 'ul'; items: TextSegment[][] }
  | { type: 'ol'; items: TextSegment[][] }
  | {
      type: 'table';
      headers: string[];
      rows: TextSegment[][][];
    };

export interface Chapter {
  id: string;
  number: number;
  partId: PartId;
  partRoman: string;
  partTitle: string;
  title: string;
  readTimeMinutes: number;
  blocks: ContentBlock[];
  doThisNow: string[];
}

export interface BookPart {
  id: PartId;
  roman: string;
  title: string;
  subtitle: string;
  image?: string;
  imageCaption?: string;
}

export interface AppendixInfo {
  id: string;
  letter: string;
  title: string;
  shortTitle: string;
  summary: string;
  relatedChapter: number;
}

export interface SprintWeek {
  id: string;
  weeksLabel: string;
  focus: string;
  chapterNumbers: number[];
  summary: string;
  deliverables: string[];
}

export type AppView = 'overview' | 'chapters' | 'actions' | 'appendices' | 'roadmap' | 'accounting';
export type BookLanguage = 'am' | 'en';
