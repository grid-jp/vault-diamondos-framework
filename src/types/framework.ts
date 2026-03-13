/**
 * Diamond OS — Vault Protocol
 * South Africa Sovereign Operating System
 * Shared type definitions for GDP Framework Architecture
 */

export interface FrameworkNode {
  id: string;
  label: string;
  description: string;
  tags: string[];
  color?: string;
}

export interface FrameworkEdge {
  from: string;
  to: string;
  label?: string;
}

export interface ConvergencePoint {
  id: string;
  label: string;
  description: string;
}

export interface GDPFramework {
  id: string;
  title: string;
  subtitle: string;
  architecture: string;
  tagline: string;
  nodes: FrameworkNode[];
  edges: FrameworkEdge[];
  convergence: ConvergencePoint;
}
