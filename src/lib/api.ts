export const getApiUrl = () => {
  if (typeof window === 'undefined') {
    // Server-side: In Docker, we must reach the host via host.docker.internal
    return process.env.BACKEND_API_URL || "http://localhost:8000/api";
  }
  // Client-side: Browser uses localhost
  return process.env.NEXT_PUBLIC_BACKEND_API_URL || "http://localhost:8000/api";
};

export interface PulseItemResponse {
  id: number;
  name: string;
  text: string;
  at_work: string;
}

export type EnquiryType = 'contact';

export interface EnquiryCreate {
  name: string;
  email: string;
  type?: EnquiryType;
  purpose: string;
  message?: string | null;
}

export interface EnquiryResponse {
  id: number;
  name: string;
  email: string;
  type: EnquiryType;
  purpose: string;
  message: string | null;
  created_at: string;
}

export async function fetchRandomPulse(): Promise<PulseItemResponse> {
  const baseUrl = getApiUrl();
  const res = await fetch(`${baseUrl}/pulse/random`, {
    headers: {
      'Accept': 'application/json',
    },
    // Prevent Next.js from caching indefinitely if needed, or allow standard revalidation
    next: { revalidate: 3600 },
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch random pulse: ${res.statusText}`);
  }
  return res.json();
}

export async function submitEnquiry(enquiry: EnquiryCreate): Promise<EnquiryResponse> {
  const baseUrl = getApiUrl();
  const res = await fetch(`${baseUrl}/enquiry`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify(enquiry),
  });
  if (!res.ok) {
    let errorMsg = `Server error: ${res.statusText}`;
    try {
      const errBody = await res.json();
      if (errBody.message) {
        errorMsg = errBody.message;
      }
    } catch {
      // ignore JSON parse error
    }
    throw new Error(errorMsg);
  }
  return res.json();
}