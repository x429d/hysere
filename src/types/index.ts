import type React from 'react';

export interface App {
  id: string;
  title: string;
  description: string;
  icon: string;
  component: React.ComponentType;
  defaultSize?: {
    width: number;
    height: number;
  };
  minSize?: {
    width: number;
    height: number;
  };
}

export interface WindowBounds {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface WindowInstance {
  id: string;
  app: App;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  isMinimized: boolean;
  isMaximized: boolean;
  prevBounds?: WindowBounds;
}

export interface IconPosition {
  x: number;
  y: number;
}

export type WallpaperId = 'obsidian' | 'aurora' | 'amber' | 'nordic';
