import { z } from "zod";
export const personalInfoFields = z.object({
  firstName: z.string().trim().min(1, "First name is required."),

  lastName: z.string().trim().min(1, "Last name is required."),
  dob: z
    .string()
    .min(1, "Date of birth is required.")
    .refine((val) => new Date(val) <= new Date(), {
message: "Date of birth can't be in the future.",
    }),
});
export const accountDetailsFields = z.object({
  email: z
     .string()
    .min(1, "Email is required.")
    .email("Enter a valid email with an @ symbol."),
  password: z.string().min(8, "Password must be at least 8 characters."),
  confirmPassword: z.string().min(1, "Confirm your password."),
}
);
export const personalInfoSchema = personalInfoFields;
export const accountDetailsSchema = accountDetailsFields.refine(
  (data) => data.password === data.confirmPassword,
  { message: "Passwords don't match.", path: ["confirmPassword"] }
);
export const onboardingSchema = personalInfoFields
  .merge(accountDetailsFields)
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match.",
path: ["confirmPassword"],
  });
export type PersonalInfo = z.infer<typeof personalInfoFields>;
 export type AccountDetails = z.infer<typeof accountDetailsFields>;
export type OnboardingPayload = PersonalInfo & AccountDetails;