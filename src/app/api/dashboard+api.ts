import { prisma } from '../../lib/prisma';
import { readMockDb } from '../../lib/db-fallback';

export async function GET(): Promise<Response> {
  const mockClerkId = 'user_1';

  try {
    // 1. Try Prisma first if available
    if (prisma) {
      try {
        const dbUser = await prisma.user.findUnique({
          where: { clerkId: mockClerkId },
          include: {
            vehicles: {
              include: {
                purse: true,
              },
            },
          },
        });

        if (dbUser && dbUser.vehicles.length > 0) {
          const vehicle = dbUser.vehicles[0];
          const purse = vehicle.purse;
          return new Response(
            JSON.stringify({
              data: {
                name: dbUser.name,
                vehicle: {
                  make: vehicle.make,
                  model: vehicle.model,
                  year: vehicle.year,
                  licencePlate: vehicle.licencePlate,
                },
                purse: purse
                  ? {
                      balanceCents: purse.balanceCents,
                      monthlyContributionCents: purse.monthlyContributionCents,
                      goalCents: purse.goalCents,
                    }
                  : null,
              },
              error: null,
            }),
            { status: 200, headers: { 'Content-Type': 'application/json' } }
          );
        }
      } catch (dbError: any) {
        console.warn('Prisma dashboard query failed, falling back to JSON:', dbError.message);
      }
    }

    // 2. Fallback to mock JSON DB
    const mockDb = readMockDb();
    const user = mockDb.users.find((u) => u.clerkId === mockClerkId);

    if (user) {
      const userVehicles = mockDb.vehicles.filter((v) => v.userId === user.id);
      if (userVehicles.length > 0) {
        const vehicle = userVehicles[0];
        const purse = mockDb.purses.find((p) => p.vehicleId === vehicle.id);
        return new Response(
          JSON.stringify({
            data: {
              name: user.name,
              vehicle: {
                make: vehicle.make,
                model: vehicle.model,
                year: vehicle.year,
                licencePlate: vehicle.licencePlate,
              },
              purse: purse
                ? {
                    balanceCents: purse.balanceCents,
                    monthlyContributionCents: purse.monthlyContributionCents,
                    goalCents: purse.goalCents,
                  }
                : null,
            },
            error: null,
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }
    }

    // Return empty state if no user or no vehicles registered
    return new Response(
      JSON.stringify({
        data: null,
        error: null,
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error: any) {
    console.error('Dashboard API Error:', error);
    return new Response(
      JSON.stringify({
        data: null,
        error: { message: error.message || 'Server error', code: 'SERVER_ERROR' },
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
