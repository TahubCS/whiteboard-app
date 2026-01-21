export interface Point {
    x: number;
    y: number;
}

export interface DrawLine {
    points: Point[];
    color: string;
    width: number;
}

export type Tool = 'pen' | 'eraser';