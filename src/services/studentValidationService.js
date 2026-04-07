"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateStudentData = exports.validateDateFormat = exports.validateCourseRange = void 0;
const IStudent_1 = require("../interfaces/IStudent");
const validateCourseRange = (course) => {
    return course >= 1 && course <= 6;
};
exports.validateCourseRange = validateCourseRange;
const validateDateFormat = (date) => {
    return date instanceof Date && !isNaN(date.getTime());
};
exports.validateDateFormat = validateDateFormat;
const validateStudentData = (student) => {
    const errors = [];
    if (!student.nombresEstudiante || student.nombresEstudiante.trim() === "") {
        errors.push("Student first name is required");
    }
    if (!student.apellidosEstudiante || student.apellidosEstudiante.trim() === "") {
        errors.push("Student last name is required");
    }
    if (!student.primariaSecundaria || student.primariaSecundaria.trim() === "") {
        errors.push("Education level is required");
    }
    if (!(0, exports.validateCourseRange)(student.curso)) {
        errors.push("Course must be between 1 and 6");
    }
    if (!(0, exports.validateDateFormat)(student.fechaNacimiento)) {
        errors.push("Invalid date format for birth date");
    }
    return {
        isValid: errors.length === 0,
        errors,
    };
};
exports.validateStudentData = validateStudentData;
//# sourceMappingURL=studentValidationService.js.map