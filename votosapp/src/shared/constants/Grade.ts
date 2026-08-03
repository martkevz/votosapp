export const GRADES = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9",] as const;

export type Grade = typeof GRADES[number];