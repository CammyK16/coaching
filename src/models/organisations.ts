import { getDB } from '@/models/db';
import { users } from '@/models/schema';
import { eq } from 'drizzle-orm';
import type { Env } from '@/interfaces';

export const updateOrganizationDetails = async (
  orgId: string,
  leadership: string,
  beneficiaries: string,
  legalStructure: string,
  env: Env,
): Promise<boolean> => {
  try {
    const db = getDB(env);

    await db
      .update(users)
      .set({
        leadership: leadership,
        beneficiaries: beneficiaries,
        legal_structure: legalStructure,
      })
      .where(eq(users.org_id, orgId));

    return true;
  } catch (error) {
    console.error('Error updating organization details:', error);
    return false;
  }
};
