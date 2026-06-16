# API Contracts & Integration Guide

This document describes the API endpoints exposed by the backend for the frontend developer.

- **Base URL**: `http://localhost:8000/api` (or `process.env.NEXT_PUBLIC_BACKEND_API_URL` in Next.js)

---

## 1. Pulse Rotation API

Fetches the current active pulse item. The item rotates every 12 hours at **3:00 AM** and **3:00 PM IST** (Indian Standard Time).

### Request

- **Method**: `GET`
- **Path**: `/pulse/random`
- **Headers**:
  - `Accept: application/json`

### Response

- **Status Code**: `200 OK`
- **Body (`application/json`)**:
  ```json
  {
    "id": 1,
    "name": "Simon Sinek",
    "text": "Open with why before what...",
    "at_work": "Focus on the purpose of your presentations first."
  }
  ```

### TypeScript Interface

```typescript
export interface PulseItemResponse {
  id: number;
  name: string;
  text: string;
  at_work: string;
}
```

---

## 2. Submit Contact Enquiry API

Submits a user enquiry from the contact form.

### Request

- **Method**: `POST`
- **Path**: `/enquiry`
- **Headers**:
  - `Content-Type: application/json`
  - `Accept: application/json`
- **Body (`application/json`)**:
  ```json
  {
    "name": "Jane Doe",
    "email": "jane@company.com",
    "type": "contact",
    "purpose": "Speaking",
    "message": "We would love to invite you to speak at our next annual conference."
  }
  ```
  *(Note: `message` is optional and can be `null` or omitted).*

### Response

- **Status Code**: `201 Created`
- **Body (`application/json`)**:
  ```json
  {
    "id": 3,
    "name": "Jane Doe",
    "email": "jane@company.com",
    "type": "contact",
    "purpose": "Speaking",
    "message": "We would love to invite you to speak at our next annual conference.",
    "created_at": "2026-06-16T17:40:00.123456"
  }
  ```

### TypeScript Interfaces

```typescript
export type EnquiryType = 'contact';

export interface EnquiryCreate {
  name: string;
  email: string;
  type?: EnquiryType; // Defaults to 'contact'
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
  created_at: string; // ISO 8601 string
}
```

---

## Error Handling

Standard validation errors (e.g. missing fields, invalid email format) return a `422 Unprocessable Entity` status code:

```json
{
  "status": "error",
  "message": "Validation Error: body.email - value is not a valid email address",
  "details": [
    {
      "type": "value_error",
      "loc": ["body", "email"],
      "msg": "value is not a valid email address",
      "input": "invalid-email"
    }
  ],
  "code": 422
}
```
