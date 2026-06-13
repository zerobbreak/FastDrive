import { prisma } from '../../src/lib/prisma';
import { onboardingSchema } from '../../src/lib/validators';
import { readMockDb, writeMockDb, MockUser, MockVehicle, MockPurse } from '../../src/lib/db-fallback';
import { randomUUID } from 'crypto';

interface ResponseShape<T> {
  data: T | null;
  error: { message: string; code: string } | null;
}

export async function POST(request: Request): Promise<Response> {
  try {
    // 1. Read and parse request body
    const body = await request.json();
    const result = onboardingSchema.safeParse(body);

    if (!result.success) {
      return new Response(
        JSON.stringify({
          data: null,
          error: {
            message: 'Validation failed: ' + result.error.issues.map((e: any) => e.message).join(', '),
            code: 'VALIDATION_ERROR',
          },
        }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const { personal, vehicle, purse } = result.data;
    const mockClerkId = 'user_1'; // Standard mock auth user ID

    // 2. Try running the Prisma transaction if prisma is initialized
    if (prisma) {
      try {
        const transactionResult = await prisma.$transaction(async (tx) => {
          // Upsert the user record
          const dbUser = await tx.user.upsert({
            where: { clerkId: mockClerkId },
            update: {
              name: `${personal.firstName} ${personal.lastName}`,
            },
            create: {
              clerkId: mockClerkId,
              name: `${personal.firstName} ${personal.lastName}`,
              email: `${personal.firstName.toLowerCase()}.${personal.lastName.toLowerCase()}@fairdrive.com`,
            },
          });

          // Create the vehicle record
          const dbVehicle = await tx.vehicle.create({
            data: {
              userId: dbUser.id,
              make: vehicle.make,
              model: vehicle.model,
              year: vehicle.year,
              licencePlate: vehicle.licencePlate.toUpperCase(),
            },
          });

          // Create the purse record
          const dbPurse = await tx.purse.create({
            data: {
              vehicleId: dbVehicle.id,
              balanceCents: 0, // starts empty
              monthlyContributionCents: purse.monthlyContributionCents,
              goalCents: purse.goalCents,
            },
          });

          return {
            user: dbUser,
            vehicle: dbVehicle,
            purse: dbPurse,
          };
        });

        // Return standard response shape
        const successResponse: ResponseShape<typeof transactionResult> = {
          data: transactionResult,
          error: null,
        };
        return new Response(JSON.stringify(successResponse), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      } catch (dbError: any) {
        console.warn('Prisma transaction failed, falling back to JSON db:', dbError.message);
      }
    }

    // 3. Fallback to mock JSON database if Prisma is not available or transaction fails
    const mockDb = readMockDb();

    // Check if user already exists in mock DB
    let userRecord = mockDb.users.find(u => u.clerkId === mockClerkId);
    if (!userRecord) {
      userRecord = {
        id: randomUUID(),
        clerkId: mockClerkId,
        name: `${personal.firstName} ${personal.lastName}`,
        email: `${personal.firstName.toLowerCase()}.${personal.lastName.toLowerCase()}@fairdrive.com`,
        createdAt: new Date().toISOString(),
      };
      mockDb.users.push(userRecord);
    } else {
      userRecord.name = `${personal.firstName} ${personal.lastName}`;
    }

    // Create mock vehicle
    const vehicleRecord: MockVehicle = {
      id: randomUUID(),
      userId: userRecord.id,
      make: vehicle.make,
      model: vehicle.model,
      year: vehicle.year,
      licencePlate: vehicle.licencePlate.toUpperCase(),
      registeredAt: new Date().toISOString(),
    };
    mockDb.vehicles.push(vehicleRecord);

    // Create mock purse
    const purseRecord: MockPurse = {
      id: randomUUID(),
      vehicleId: vehicleRecord.id,
      balanceCents: 0,
      monthlyContributionCents: purse.monthlyContributionCents,
      goalCents: purse.goalCents,
      createdAt: new Date().toISOString(),
    };
    mockDb.purses.push(purseRecord);

    // Save mock DB to file
    writeMockDb(mockDb);

    const fallbackResponse: ResponseShape<any> = {
      data: {
        user: userRecord,
        vehicle: vehicleRecord,
        purse: purseRecord,
      },
      error: null,
    };

    return new Response(JSON.stringify(fallbackResponse), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });

  } catch (error: any) {
    console.error('Onboarding API Route Error:', error);
    const errorResponse: ResponseShape<any> = {
      data: null,
      error: {
        message: error.message || 'An unexpected error occurred during onboarding',
        code: 'INTERNAL_SERVER_ERROR',
      },
    };
    return new Response(JSON.stringify(errorResponse), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
