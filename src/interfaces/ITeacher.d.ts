export interface ITeacher {
    id: string;
    fullName: string;
    email: string;
    institutionId: string;
    registrationDate: Date;
}
export interface ITeacherRegistration {
    fullName: string;
    email: string;
    institutionName: string;
}
export interface ITeacherResponse {
    success: boolean;
    message: string;
    teacherId?: string;
    errors?: string[];
}
//# sourceMappingURL=ITeacher.d.ts.map