import { validateStudentData, validateCourseRange, validateDateFormat } from "../services/studentValidationService";
import type { IStudentExcel } from "../interfaces/IStudent";

describe("Student Data Validation Tests", () => {
  describe("validateCourseRange", () => {
    it("should accept courses from 1 to 6", () => {
      for (let course = 1; course <= 6; course++) {
        expect(validateCourseRange(course)).toBe(true);
      }
    });

    it("should reject courses outside 1-6 range", () => {
      expect(validateCourseRange(0)).toBe(false);
      expect(validateCourseRange(7)).toBe(false);
      expect(validateCourseRange(-1)).toBe(false);
    });
  });

  describe("validateDateFormat", () => {
    it("should validate correct date format", () => {
      const validDate = new Date("2000-01-01");
      expect(validateDateFormat(validDate)).toBe(true);
    });

    it("should reject invalid dates", () => {
      const invalidDate = new Date("invalid");
      expect(validateDateFormat(invalidDate)).toBe(false);
    });
  });

  describe("validateStudentData", () => {
    it("should validate complete and correct student data", () => {
      const validStudent: IStudentExcel = {
        nombresEstudiante: "María",
        apellidosEstudiante: "González",
        primariaSecundaria: "Primaria",
        curso: 5,
        fechaNacimiento: new Date("2010-05-15"),
      };

      const result = validateStudentData(validStudent);
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it("should reject empty student names", () => {
      const invalidStudent: IStudentExcel = {
        nombresEstudiante: "",
        apellidosEstudiante: "González",
        primariaSecundaria: "Primaria",
        curso: 5,
        fechaNacimiento: new Date("2010-05-15"),
      };

      const result = validateStudentData(invalidStudent);
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain("Student first name is required");
    });
  });
});
