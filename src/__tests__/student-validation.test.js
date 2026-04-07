"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const studentValidationService_1 = require("../services/studentValidationService");
const IStudent_1 = require("../interfaces/IStudent");
describe("Student Data Validation Tests", () => {
    describe("validateCourseRange", () => {
        it("should accept courses from 1 to 6", () => {
            for (let course = 1; course <= 6; course++) {
                expect((0, studentValidationService_1.validateCourseRange)(course)).toBe(true);
            }
        });
        it("should reject courses outside 1-6 range", () => {
            expect((0, studentValidationService_1.validateCourseRange)(0)).toBe(false);
            expect((0, studentValidationService_1.validateCourseRange)(7)).toBe(false);
            expect((0, studentValidationService_1.validateCourseRange)(-1)).toBe(false);
        });
    });
    describe("validateDateFormat", () => {
        it("should validate correct date format", () => {
            const validDate = new Date("2000-01-01");
            expect((0, studentValidationService_1.validateDateFormat)(validDate)).toBe(true);
        });
        it("should reject invalid dates", () => {
            const invalidDate = new Date("invalid");
            expect((0, studentValidationService_1.validateDateFormat)(invalidDate)).toBe(false);
        });
    });
    describe("validateStudentData", () => {
        it("should validate complete and correct student data", () => {
            const validStudent = {
                nombresEstudiante: "María",
                apellidosEstudiante: "González",
                primariaSecundaria: "Primaria",
                curso: 5,
                fechaNacimiento: new Date("2010-05-15"),
            };
            const result = (0, studentValidationService_1.validateStudentData)(validStudent);
            expect(result.isValid).toBe(true);
            expect(result.errors).toHaveLength(0);
        });
        it("should reject empty student names", () => {
            const invalidStudent = {
                nombresEstudiante: "",
                apellidosEstudiante: "González",
                primariaSecundaria: "Primaria",
                curso: 5,
                fechaNacimiento: new Date("2010-05-15"),
            };
            const result = (0, studentValidationService_1.validateStudentData)(invalidStudent);
            expect(result.isValid).toBe(false);
            expect(result.errors).toContain("Student first name is required");
        });
    });
});
//# sourceMappingURL=student-validation.test.js.map