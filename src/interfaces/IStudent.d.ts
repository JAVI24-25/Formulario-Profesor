export interface IStudentExcel {
    nombresEstudiante: string;
    apellidosEstudiante: string;
    primariaSecundaria: string;
    curso: number;
    fechaNacimiento: Date;
}
export interface IStudent extends IStudentExcel {
    id: string;
    teacherId: string;
    registrationDate: Date;
}
export interface IStudentValidationResult {
    isValid: boolean;
    errors: string[];
    validStudents: IStudentExcel[];
    invalidStudents: IStudentExcel[];
}
//# sourceMappingURL=IStudent.d.ts.map