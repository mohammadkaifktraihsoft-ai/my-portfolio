export type ContactPayload = {
  name: string;
  email: string;
  message: string;
  mobile: string;
  phone?: string | null;
};

const API_BASE = process.env.NEXT_PUBLIC_RAISUITE_API_BASE;
const TENANT_ID = process.env.NEXT_PUBLIC_TENANT_ID;

export async function submitContact(
  data: ContactPayload
): Promise<Response> {
  return fetch(`${API_BASE}/v1/crm/enquiries/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      ...data,
      tenant: Number(TENANT_ID),
    }),
  });
}