export interface Student {
    id: string;
    name: string;
    age: number;
    grade: string; // ex: "10A1"
}

export interface StudentState {
    student: Student[];
}