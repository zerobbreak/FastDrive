import { POST as postHandler } from '../../../api/onboarding/route';

export async function POST(request: Request): Promise<Response> {
  return postHandler(request);
}
