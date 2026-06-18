import { z } from "zod";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

const imageFileSchema = z
  .custom<File>((value) => value instanceof File, "Image upload is required.")
  .refine((file) => file.size <= MAX_FILE_SIZE, "Image must be 5MB or smaller.")
  .refine(
    (file) => ACCEPTED_IMAGE_TYPES.includes(file.type),
    "Only JPG, PNG, or WEBP images are allowed.",
  );

export const recruitmentSchema = z
  .object({
    fullName: z.string().trim().min(2, "Full name is required."),
    phone: z
      .string()
      .trim()
      .min(10, "Phone number is required.")
      .regex(/^[\d+\s()-]+$/, "Enter a valid phone number."),
    email: z.string().trim().email("Enter a valid email address."),
    university: z.string().trim().min(2, "University is required."),
    faculty: z.string().trim().min(2, "Faculty / College is required."),
    academicYear: z.string().min(1, "Academic year is required."),
    city: z.string().trim().min(2, "City / Governorate is required."),
    dateOfBirth: z.string().min(1, "Date of birth is required."),
    gender: z.enum(["male", "female"], { required_error: "Gender is required." }),
    nationalId: z
      .string()
      .trim()
      .regex(/^\d{14}$/, "National ID must be exactly 14 digits."),
    idFront: imageFileSchema,
    idBack: imageFileSchema,
    primaryCommittee: z.string().min(1, "Primary committee is required."),
    secondaryCommittee: z.string().min(1, "Secondary committee is required."),
    hasPreviousActivities: z.enum(["yes", "no"]).optional(),
    previousActivitiesDetails: z.string().optional(),
    motivation: z.string().optional(),
  })
  .refine((data) => data.primaryCommittee !== data.secondaryCommittee, {
    message: "Secondary committee must be different from the primary committee.",
    path: ["secondaryCommittee"],
  });

export type RecruitmentFormValues = z.infer<typeof recruitmentSchema>;

export const ACADEMIC_YEARS = [
  "السنة الأولى",
  "السنة الثانية",
  "السنة الثالثة",
  "السنة الرابعة",
  "السنة الخامسة",
  "السنة السادسة",
  "خريج",
];
