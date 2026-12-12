export interface EvidenceItem {
  detector?: string;
  provenance?: string;
  file?: string;
  line?: number;
  column?: number;
  method?: string;
  confidence?: string;
  detail?: string;
}

export interface RelioNode {
  id: string;
  name: string;
  type: string;
  kind?: string;
  role?: string;
  file?: string;
  line?: number;
  endLine?: number;
  className?: string;
  method?: string;
  path?: string;
  summary?: string;
  tags?: string[];
  metadata?: Record<string, unknown>;
}

export interface RelioEdge {
  source: string;
  target: string;
  label: string;
  provenance: string;
  detector?: string;
  file?: string;
  line?: number;
  confidence?: string;
  metadata?: Record<string, unknown>;
  evidence?: EvidenceItem[];
}

export interface GraphStats {
  nodeCount: number;
  edgeCount: number;
  fileCount: number;
  unresolvedCount: number;
  nodesByType: Record<string, number>;
  edgesByLabel: Record<string, number>;
  edgesByProvenance: Record<string, number>;
}

export interface GraphResponse {
  revision: string;
  schemaVersion: number;
  pipelineVersion: number | null;
  phase: string;
  nodes: RelioNode[];
  edges: RelioEdge[];
  stats: GraphStats | null;
  unresolvedCount: number;
  unresolved: Array<Record<string, unknown>>;
  diagnostics: Array<Record<string, unknown> | string>;
  detectors: Record<string, unknown> | null;
  fileCount: number;
}

export interface RevisionMeta {
  revision: string;
  createdAt?: string;
  updatedAt?: string;
  nodeCount?: number | null;
  edgeCount?: number | null;
  fileCount?: number | null;
  unresolvedCount?: number | null;
  schemaVersion?: number;
}

export interface ImpactResult {
  id: string;
  name: string;
  type: string;
  file: string | null;
  line: number | null;
  hops: number;
  isTest: boolean;
  path: string[];
  relations: Array<{ from: string; to: string; label: string; provenance: string; evidence?: EvidenceItem | null }>;
}

export interface NodeDetailResponse {
  node: RelioNode;
  nodeMeta: { group: string; lod: number; label: string };
  dependencies: Array<{ edge: RelioEdge; node: RelioNode; edgeMeta: { group: string; impactDirection: string; description: string } }>;
  dependents: Array<{ edge: RelioEdge; node: RelioNode; edgeMeta: { group: string; impactDirection: string; description: string } }>;
}

export interface DiffResponse {
  from: string;
  to: string;
  summary: {
    addedNodes: number;
    removedNodes: number;
    changedNodes: number;
    addedEdges: number;
    removedEdges: number;
  };
  addedNodes: RelioNode[];
  removedNodes: RelioNode[];
  changedNodes: Array<{ id: string; node: RelioNode; changes: string[] }>;
  addedEdges: RelioEdge[];
  removedEdges: RelioEdge[];
}

export type ThemeMode = 'dark' | 'light';
export type LodLevel = 'overview' | 'architecture' | 'modules' | 'symbols' | 'all';
