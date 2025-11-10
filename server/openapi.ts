import type { OpenAPIV3_1 } from "openapi-types";

const localServerUrl = "http://localhost:5001";
const productionServerUrl = "https://api.booking.app";

export const openApiDocument: OpenAPIV3_1.Document = {
  openapi: "3.0.3",
  info: {
    title: "Booking Platform API",
    version: "1.0.0",
    description:
      "REST API powering the Booking platform, covering authentication, appointments, invites, AI assistance, reminders, and user settings.",
  },
  servers: [
    { url: localServerUrl, description: "Local development" },
    { url: productionServerUrl, description: "Production" },
  ],
  tags: [
    { name: "Auth", description: "Authentication and session management" },
    { name: "Appointments", description: "Create, update, and manage appointments" },
    { name: "Invites", description: "Invitation workflows for collaborators" },
    { name: "AI", description: "AI-powered helpers (Gemini)" },
    { name: "Users", description: "Profile and configuration endpoints" },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
      },
    },
    schemas: {
      AuthSession: {
        type: "object",
        properties: {
          access_token: { type: "string" },
          refresh_token: { type: "string" },
          expires_in: { type: "integer" },
          token_type: { type: "string" },
        },
      },
      Profile: {
        type: "object",
        properties: {
          id: { type: "string", format: "uuid" },
          email: { type: "string", format: "email" },
          fullName: { type: "string" },
          timezone: { type: "string" },
          notificationPreferences: {
            type: "object",
            properties: {
              email: { type: "boolean" },
              inApp: { type: "boolean" },
              reminderTime: { type: "string" },
            },
          },
          aiPreferences: {
            type: "object",
            properties: {
              enabled: { type: "boolean" },
              suggestTimes: { type: "boolean" },
              naturalLanguage: { type: "boolean" },
            },
          },
        },
      },
      Appointment: {
        type: "object",
        properties: {
          id: { type: "string", format: "uuid" },
          userId: { type: "string", format: "uuid" },
          title: { type: "string" },
          description: { type: "string" },
          startTime: { type: "string", format: "date-time" },
          endTime: { type: "string", format: "date-time" },
          location: { type: "string" },
          type: {
            type: "string",
            enum: ["meeting", "call", "personal", "event", "other"],
          },
          status: {
            type: "string",
            enum: ["scheduled", "completed", "cancelled", "rescheduled"],
          },
          color: { type: "string" },
          createdByAI: { type: "boolean" },
        },
      },
      Invite: {
        type: "object",
        properties: {
          id: { type: "string", format: "uuid" },
          appointmentId: { type: "string", format: "uuid" },
          email: { type: "string", format: "email" },
          status: { type: "string", enum: ["pending", "accepted", "declined"] },
          invitedBy: { type: "string", format: "uuid" },
          message: { type: "string" },
        },
      },
      Reminder: {
        type: "object",
        properties: {
          id: { type: "string", format: "uuid" },
          reminderTime: { type: "string", format: "date-time" },
          message: { type: "string" },
          channel: { type: "string", enum: ["email", "inApp", "both"] },
          sent: { type: "boolean" },
        },
      },
      ErrorResponse: {
        type: "object",
        properties: {
          message: { type: "string" },
          details: { type: "object" },
        },
      },
    },
  },
  paths: {
    "/api/v1/auth/signup": {
      post: {
        tags: ["Auth"],
        summary: "Create a new user account",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["email", "password", "fullName"],
                properties: {
                  email: { type: "string", format: "email" },
                  password: { type: "string", minLength: 8 },
                  fullName: { type: "string" },
                },
              },
            },
          },
        },
        responses: {
          "201": {
            description: "User created and session returned",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    user: { $ref: "#/components/schemas/Profile" },
                    session: { $ref: "#/components/schemas/AuthSession" },
                  },
                },
              },
            },
          },
          "400": {
            description: "Validation error",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
        },
      },
    },
    "/api/v1/appointments": {
      get: {
        tags: ["Appointments"],
        security: [{ bearerAuth: [] }],
        summary: "List appointments for the authenticated user",
        responses: {
          "200": {
            description: "Appointments returned",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    appointments: {
                      type: "array",
                      items: { $ref: "#/components/schemas/Appointment" },
                    },
                    total: { type: "integer" },
                    page: { type: "integer" },
                    pageSize: { type: "integer" },
                  },
                },
              },
            },
          },
        },
      },
      post: {
        tags: ["Appointments"],
        security: [{ bearerAuth: [] }],
        summary: "Create an appointment",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: [
                  "title",
                  "startTime",
                  "endTime",
                ],
                properties: {
                  title: { type: "string" },
                  description: { type: "string" },
                  startTime: { type: "string", format: "date-time" },
                  endTime: { type: "string", format: "date-time" },
                  location: { type: "string" },
                  type: {
                    type: "string",
                    enum: ["meeting", "call", "personal", "event", "other"],
                  },
                  invites: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        email: { type: "string", format: "email" },
                        message: { type: "string" },
                      },
                    },
                  },
                },
              },
            },
          },
        },
        responses: {
          "201": {
            description: "Appointment created",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    appointment: { $ref: "#/components/schemas/Appointment" },
                    reminders: {
                      type: "array",
                      items: { $ref: "#/components/schemas/Reminder" },
                    },
                  },
                },
              },
            },
          },
          "409": {
            description: "Scheduling conflict detected",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
        },
      },
    },
    "/api/v1/invites": {
      get: {
        tags: ["Invites"],
        security: [{ bearerAuth: [] }],
        summary: "List invites for the authenticated user",
        responses: {
          "200": {
            description: "Invites returned",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    invites: {
                      type: "array",
                      items: { $ref: "#/components/schemas/Invite" },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/api/v1/ai/parse-natural-language": {
      post: {
        tags: ["AI"],
        security: [{ bearerAuth: [] }],
        summary: "Use Gemini to parse a natural language scheduling command",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  input: { type: "string" },
                  currentDate: { type: "string", format: "date-time" },
                },
              },
            },
          },
        },
        responses: {
          "200": {
            description: "AI response",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: { type: "boolean" },
                    appointment: { type: "object" },
                    suggestions: {
                      type: "array",
                      items: { type: "string" },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/api/v1/users/profile": {
      get: {
        tags: ["Users"],
        security: [{ bearerAuth: [] }],
        summary: "Retrieve the authenticated user's profile",
        responses: {
          "200": {
            description: "Profile returned",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    profile: { $ref: "#/components/schemas/Profile" },
                  },
                },
              },
            },
          },
        },
      },
      put: {
        tags: ["Users"],
        security: [{ bearerAuth: [] }],
        summary: "Update profile preferences",
        requestBody: {
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/Profile" },
            },
          },
        },
        responses: {
          "200": {
            description: "Profile updated",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    profile: { $ref: "#/components/schemas/Profile" },
                  },
                },
              },
            },
          },
        },
      },
    },
  },
};

export type OpenApiDocument = typeof openApiDocument;
