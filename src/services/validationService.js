"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateExcelHeaders = exports.validateTeacherData = void 0;
const ITeacher_1 = require("../interfaces/ITeacher");
const validateTeacherData = (teacher) => {
    const errors = [];
    if (!teacher.fullName || teacher.fullName.trim() === "") {
        errors.push("Full name is required");
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!teacher.email || !emailRegex.test(teacher.email)) {
        errors.push("Invalid email format");
    }
    if (!teacher.institutionName || teacher.institutionName.trim() === "") {
        errors.push("Institution name is required");
    }
    return {
        isValid: errors.length === 0,
        errors,
    };
};
exports.validateTeacherData = validateTeacherData;
const validateExcelHeaders = (headers) => {
    const requiredHeaders = [
        "Nombres estudiante",
        "Apellidos estudiante",
        "Primaria/secundaria",
        "Curso(numeral 1 a 6)",
        "Fecha de nacimiento",
    ];
    const errors = [];
    requiredHeaders.forEach((required) => {
        if (!headers.includes(required)) {
            errors.push(`Missing required header: ${required}`);
        }
    });
    return {
        isValid: errors.length === 0,
        errors,
    };
};
exports.validateExcelHeaders = validateExcelHeaders;
//# sourceMappingURL=validationService.js.map