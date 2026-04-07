import { ITeacherRegistration } from "../interfaces/ITeacher";
interface ValidationResult {
    isValid: boolean;
    errors: string[];
}
export declare const validateTeacherData: (teacher: ITeacherRegistration) => ValidationResult;
export declare const validateExcelHeaders: (headers: string[]) => ValidationResult;
export {};
//# sourceMappingURL=validationService.d.ts.map