import * as fs from 'fs';
import * as path from 'path';

// Define the path for the JSON database file inside the workspace
const MOCK_DB_PATH = path.join(process.cwd(), 'src', 'lib', 'mock-db.json');

export interface MockUser {
  id: string;
  clerkId: string | null;
  name: string;
  email: string | null;
  createdAt: string;
}

export interface MockVehicle {
  id: string;
  userId: string;
  make: string;
  model: string;
  year: number;
  licencePlate: string;
  registeredAt: string;
}

export interface MockPurse {
  id: string;
  vehicleId: string;
  balanceCents: number;
  monthlyContributionCents: number;
  goalCents: number;
  createdAt: string;
}

export interface MockDatabase {
  users: MockUser[];
  vehicles: MockVehicle[];
  purses: MockPurse[];
}

const DEFAULT_DB: MockDatabase = {
  users: [
    // Pre-populate a mock user for testing if empty
    {
      id: 'mock-user-id',
      clerkId: 'user_1',
      name: 'Alex Morgan',
      email: 'alex.morgan@fairdrive.com',
      createdAt: new Date().toISOString(),
    }
  ],
  vehicles: [],
  purses: [],
};

export function readMockDb(): MockDatabase {
  try {
    const dir = path.dirname(MOCK_DB_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    if (!fs.existsSync(MOCK_DB_PATH)) {
      fs.writeFileSync(MOCK_DB_PATH, JSON.stringify(DEFAULT_DB, null, 2), 'utf-8');
      return DEFAULT_DB;
    }
    const content = fs.readFileSync(MOCK_DB_PATH, 'utf-8');
    return JSON.parse(content);
  } catch (error) {
    console.warn('Warning: Failed to read mock-db.json, using fallback defaults.', error);
    return DEFAULT_DB;
  }
}

export function writeMockDb(data: MockDatabase): void {
  try {
    const dir = path.dirname(MOCK_DB_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(MOCK_DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error: Failed to write to mock-db.json', error);
  }
}
