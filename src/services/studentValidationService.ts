import { IStudentExcel } from "../interfaces/IStudent";

interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

export const validateCourseRange = (course: number): boolean => {
  return course >= 1 && course <= 6;
};

export const validateDateFormat = (date: Date): boolean => {
  return date instanceof Date && !isNaN(date.getTime());
};

export const validateStudentData = (student: IStudentExcel): ValidationResult => {
  const errors: string[] = [];

  if (!student.nombresEstudiante || student.nombresEstudiante.trim() === "") {
    errors.push("Student first name is required");
  }

  if (!student.apellidosEstudiante || student.apellidosEstudiante.trim() === "") {
    errors.push("Student last name is required");
  }

  if (!student.primariaSecundaria || student.primariaSecundaria.trim() === "") {
    errors.push("Education level is required");
  }

  if (!validateCourseRange(student.curso)) {
    errors.push("Course must be between 1 and 6");
  }

  if (!validateDateFormat(student.fechaNacimiento)) {
    errors.push("Invalid date format for birth date");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};
