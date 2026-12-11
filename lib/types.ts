//The Student interface is 1:1 Student Model
// Even though C# write GraduationYear ASPnet sends camelCase so graduationYear works

export interface Student {
    id: number;
    name: string;
    major: string;
    graduationYear: number;
}
export interface newStudent{
    name: string;
    major: string;
    graduationYear: number;
}