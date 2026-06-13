import { z } from 'zod';

export const personalSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, 'First name is required')
    .max(50, 'First name cannot exceed 50 characters'),
  lastName: z
    .string()
    .trim()
    .min(1, 'Last name is required')
    .max(50, 'Last name cannot exceed 50 characters'),
});

export const vehicleSchema = z.object({
  make: z
    .string()
    .trim()
    .min(1, 'Make is required')
    .max(50, 'Make cannot exceed 50 characters'),
  model: z
    .string()
    .trim()
    .min(1, 'Model is required')
    .max(50, 'Model cannot exceed 50 characters'),
  year: z
    .number()
    .int('Year must be an integer')
    .min(1980, 'Year must be 1980 or later')
    .max(new Date().getFullYear(), 'Year cannot be in the future'),
  licencePlate: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z]{2,3} \d{3} [A-Z]{2,3}$/, 'Must be a valid SA licence plate (e.g. GP 234 JHB)'),
});

export const purseSchema = z
  .object({
    monthlyContributionCents: z
      .number()
      .int('Contribution must be an integer')
      .min(5000, 'Minimum monthly contribution is R50')
      .max(1000000, 'Maximum monthly contribution is R10,000'),
    goalCents: z
      .number()
      .int('Goal must be an integer')
      .min(50000, 'Minimum savings goal is R500')
      .max(50000000, 'Maximum savings goal is R500,000'),
  })
  .refine((data) => data.goalCents > data.monthlyContributionCents, {
    message: 'Savings goal must be greater than monthly contribution',
    path: ['goalCents'],
  });

export const onboardingSchema = z.object({
  personal: personalSchema,
  vehicle: vehicleSchema,
  purse: purseSchema,
});

export type PersonalInput = z.infer<typeof personalSchema>;
export type VehicleInput = z.infer<typeof vehicleSchema>;
export type PurseInput = z.infer<typeof purseSchema>;
export type OnboardingInput = z.infer<typeof onboardingSchema>;
