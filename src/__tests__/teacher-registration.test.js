"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const validationService_1 = require("../services/validationService");
const ITeacher_1 = require("../interfaces/ITeacher");
describe("Teacher Registration Tests", () => {
    describe("validateTeacherData", () => {
        it("should validate correct teacher data", () => {
            const validTeacher = {
                fullName: "Juan Pérez",
                email: "juan@example.com",
                institutionName: "Colegio San José",
            };
            const result = (0, validationService_1.validateTeacherData)(validTeacher);
            expect(result.isValid).toBe(true);
            expect(result.errors).toHaveLength(0);
        });
        it("should reject empty fullName", () => {
            const invalidTeacher = {
                fullName: "",
                email: "juan@example.com",
                institutionName: "Colegio San José",
            };
            const result = (0, validationService_1.validateTeacherData)(invalidTeacher);
            expect(result.isValid).toBe(false);
            expect(result.errors).toContain("Full name is required");
        });
        it("should reject invalid email", () => {
            const invalidTeacher = {
                fullName: "Juan Pérez",
                email: "invalid-email",
                institutionName: "Colegio San José",
            };
            const result = (0, validationService_1.validateTeacherData)(invalidTeacher);
            expect(result.isValid).toBe(false);
            expect(result.errors).toContain("Invalid email format");
        });
        it("should reject empty institution name", () => {
            const invalidTeacher = {
                fullName: "Juan Pérez",
                email: "juan@example.com",
                institutionName: "",
            };
            const result = (0, validationService_1.validateTeacherData)(invalidTeacher);
            expect(result.isValid).toBe(false);
            expect(result.errors).toContain("Institution name is required");
        });
    });
    describe("validateExcelHeaders", () => {
        it("should validate correct Excel headers", () => {
            const validHeaders = [
                "Nombres estudiante",
                "Apellidos estudiante",
                "Primaria/secundaria",
                "Curso(numeral 1 a 6)",
                "Fecha de nacimiento",
            ];
            const result = (0, validationService_1.validateExcelHeaders)(validHeaders);
            expect(result.isValid).toBe(true);
            expect(result.errors).toHaveLength(0);
        });
        it("should reject missing headers", () => {
            const invalidHeaders = [
                "Nombres estudiante",
                "Apellidos estudiante",
                "Curso(numeral 1 a 6)",
            ];
            const result = (0, validationService_1.validateExcelHeaders)(invalidHeaders);
            expect(result.isValid).toBe(false);
            expect(result.errors).toContain("Missing required header: Primaria/secundaria");
            expect(result.errors).toContain("Missing required header: Fecha de nacimiento");
        });
    });
});
//# sourceMappingURL=teacher-registration.test.js.map