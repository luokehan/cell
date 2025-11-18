export enum ModuleType {
    MINDMAP = 'MINDMAP',
    PLANT = 'PLANT',
    ANIMAL = 'ANIMAL'
}

export interface KnowledgePoint {
    title: string;
    tags: string[];
    content: string[];
    importance: 'High' | 'Medium' | 'Low';
}

export interface Chapter {
    id: string;
    title: string;
    points: KnowledgePoint[];
}

export interface MindMapNode {
    id: string;
    label: string;
    children?: MindMapNode[];
}