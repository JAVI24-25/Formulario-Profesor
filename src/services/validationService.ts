import type { ITeacherRegistration } from "../interfaces/ITeacher";

interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

export const validateTeacherData = (teacher: ITeacherRegistration): ValidationResult => {
  const errors: string[] = [];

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

export const validateExcelHeaders = (headers: string[]): ValidationResult => {
  const requiredHeaders = [
    "Nombres estudiante",
    "Apellidos estudiante",
    "Primaria/secundaria",
    "Curso(numeral 1 a 6)",
    "Fecha de nacimiento",
  ];

  const errors: string[] = [];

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
