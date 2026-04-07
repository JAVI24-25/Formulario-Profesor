import { IStudentExcel } from "../interfaces/IStudent";
interface ValidationResult {
    isValid: boolean;
    errors: string[];
}
export declare const validateCourseRange: (course: number) => boolean;
export declare const validateDateFormat: (date: Date) => boolean;
export declare const validateStudentData: (student: IStudentExcel) => ValidationResult;
export {};
//# sourceMappingURL=studentValidationService.d.ts.map