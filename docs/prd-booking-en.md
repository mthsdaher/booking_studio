# PRD: Intelligent Scheduling System with AI

## 1. Product Overview

### 1.1 Executive Summary
Full-stack web application for appointment scheduling that leverages artificial intelligence to optimize how users manage their time. The platform combines Node.js, React, and Supabase with Google Gemini AI to enable traditional and natural-language scheduling, smart time suggestions, and automated reminders.

### 1.2 Product Objectives
- Simplify scheduling through conversational AI
- Reduce time conflicts with intelligent suggestions
- Increase productivity with automated reminders
- Deliver a responsive experience across devices

### 1.3 Target Audience
- Professionals managing multiple commitments
- Companies coordinating team meetings
- Service providers (doctors, consultants, coaches)
- Anyone seeking better time organization

---

## 2. Product Scope

### 2.1 Core Features

#### 2.1.1 Authentication and User Management
- **Registration and Login**
  - Email/password via Supabase Auth
  - Optional social login (Google, GitHub)
  - Password recovery
  - Email verification

- **User Profile**
  - Edit personal information
  - Notification settings
  - Time zone preferences

#### 2.1.2 Dashboard and Visualization
- **Calendar View**
  - Monthly, weekly, and daily views
  - Navigation between periods
  - Visual indicators for appointments
  - Color coding by event type

- **Appointment List**
  - Filters by date, status, or type
  - Search by title/description
  - Proximity indicators (upcoming soon)

#### 2.1.3 Appointment Management (CRUD)
- **Create Appointment**
  - Traditional form (title, description, date/time, duration)
  - Natural language entry (Gemini AI)
  - Participant selection
  - Optional attachments

- **View Appointment**
  - Complete details
  - Participant list
  - Change history

- **Edit Appointment**
  - Update any field
  - Automatic participant notifications

- **Cancel Appointment**
  - Cancellation confirmation
  - Optional reason
  - Participant notification

#### 2.1.4 AI Capabilities (Gemini)
- **Natural Language Scheduling**
  - Process commands like “Schedule a meeting with Dr. Smith next Friday at 3pm”
  - Extract title, participants, date, time, duration
  - Ask for confirmation before saving

- **Intelligent Time Suggestions**
  - Analyze user availability
  - Consider historical patterns
  - Suggest 3–5 optimal slots
  - Avoid conflicts and overload

- **Automated Reminders**
  - Generate contextual messages
  - Support email and in-app channels
  - Configure lead time (1h, 1 day, etc.)

#### 2.1.5 Invites and Collaboration
- **Invite System**
  - Send invitations via email
  - Track status: pending, accepted, declined
  - Notify when guests respond
  - (Future) Sync availability across users

---

## 3. Technical Requirements

### 3.1 Technology Stack

#### Backend (Node.js)
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Language**: TypeScript
- **Authentication**: Supabase Auth + JWT
- **Validation**: Zod or Joi
- **ORM/Query Builder**: Supabase Client SDK
- **Scheduler**: node-cron (reminders)
- **Email**: Nodemailer or Supabase Email
- **Logger**: Winston or Pino

#### Frontend (React)
- **Framework**: React 18+
- **Build Tool**: Vite
- **Language**: TypeScript
- **Routing**: React Router v6
- **State Management**: 
  - Zustand or Context API (global state)
  - React Query / TanStack Query (cache and sync)
- **Styling**: Tailwind CSS + shadcn/ui
- **Calendar**: react-big-calendar or FullCalendar
- **Forms**: React Hook Form + Zod
- **HTTP Client**: Axios

#### External Services
- **BaaS**: Supabase
  - Authentication
  - Database (PostgreSQL)
  - Storage (optional for attachments)
  - Real-time subscriptions

- **AI**: Google Gemini AI API
  - Natural language processing
  - Time slot optimization
  - Reminder generation

#### DevOps & Infrastructure
- **Backend Hosting**: Railway, Render, or Fly.io
- **Frontend Hosting**: Vercel, Netlify, or Cloudflare Pages
- **Database**: Supabase (PostgreSQL)
- **Environment Variables**: .env files
- **CI/CD**: GitHub Actions

### 3.2 Project Architecture

```
appointment-booking-app/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.ts
│   │   │   ├── supabase.ts
│   │   │   └── gemini.ts
│   │   ├── middleware/
│   │   │   ├── auth.ts
│   │   │   ├── errorHandler.ts
│   │   │   ├── validation.ts
│   │   │   └── rateLimiter.ts
│   │   ├── routes/
│   │   │   ├── auth.routes.ts
│   │   │   ├── appointments.routes.ts
│   │   │   ├── invites.routes.ts
│   │   │   ├── ai.routes.ts
│   │   │   └── users.routes.ts
│   │   ├── controllers/
│   │   │   ├── auth.controller.ts
│   │   │   ├── appointments.controller.ts
│   │   │   ├── invites.controller.ts
│   │   │   └── ai.controller.ts
│   │   ├── services/
│   │   │   ├── appointment.service.ts
│   │   │   ├── invite.service.ts
│   │   │   ├── gemini.service.ts
│   │   │   ├── reminder.service.ts
│   │   │   └── email.service.ts
│   │   ├── models/
│   │   │   └── types.ts
│   │   ├── utils/
│   │   │   ├── validators.ts
│   │   │   ├── dateHelpers.ts
│   │   │   └── logger.ts
│   │   ├── jobs/
│   │   │   └── reminderCron.ts
│   │   └── server.ts
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   │   ├── Button.tsx
│   │   │   │   ├── Input.tsx
│   │   │   │   ├── Modal.tsx
│   │   │   │   └── ... (shadcn components)
│   │   │   ├── layout/
│   │   │   │   ├── Navbar.tsx
│   │   │   │   ├── Sidebar.tsx
│   │   │   │   └── Layout.tsx
│   │   │   ├── calendar/
│   │   │   │   ├── Calendar.tsx
│   │   │   │   ├── CalendarView.tsx
│   │   │   │   └── AppointmentCard.tsx
│   │   │   ├── appointments/
│   │   │   │   ├── AppointmentForm.tsx
│   │   │   │   ├── AppointmentList.tsx
│   │   │   │   ├── AppointmentDetail.tsx
│   │   │   │   └── TimeSuggestions.tsx
│   │   │   ├── ai/
│   │   │   │   ├── AIAssistant.tsx
│   │   │   │   └── NaturalLanguageInput.tsx
│   │   │   └── invites/
│   │   │       ├── InviteManager.tsx
│   │   │       └── InviteCard.tsx
│   │   ├── pages/
│   │   │   ├── Landing.tsx
│   │   │   ├── Login.tsx
│   │   │   ├── Signup.tsx
│   │   │   ├── ForgotPassword.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   ├── AppointmentNew.tsx
│   │   │   ├── AppointmentEdit.tsx
│   │   │   └── Settings.tsx
│   │   ├── hooks/
│   │   │   ├── useAuth.ts
│   │   │   ├── useAppointments.ts
│   │   │   ├── useAI.ts
│   │   │   └── useInvites.ts
│   │   ├── services/
│   │   │   ├── api.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── appointment.service.ts
│   │   │   └── supabase.ts
│   │   ├── store/
│   │   │   ├── authStore.ts
│   │   │   └── appointmentStore.ts
│   │   ├── types/
│   │   │   └── index.ts
│   │   ├── utils/
│   │   │   ├── dateHelpers.ts
│   │   │   └── validators.ts
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── routes.tsx
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── .env.example
│
└── README.md
```

### 3.3 Database Schema (Supabase)

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users (handled by Supabase Auth)
-- Profiles table extends auth.users
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  timezone TEXT DEFAULT 'America/Sao_Paulo',
  notification_preferences JSONB DEFAULT '{"email": true, "inApp": true, "reminderTime": "1h"}',
  ai_preferences JSONB DEFAULT '{"enabled": true, "suggestTimes": true, "naturalLanguage": true}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Appointments
CREATE TABLE appointments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  start_time TIMESTAMPTZ NOT NULL,
  end_time TIMESTAMPTZ NOT NULL,
  location TEXT,
  type TEXT DEFAULT 'meeting', -- meeting, call, personal, event, other
  status TEXT DEFAULT 'scheduled', -- scheduled, completed, cancelled, rescheduled
  color TEXT DEFAULT '#3B82F6',
  created_by_ai BOOLEAN DEFAULT FALSE,
  ai_context JSONB DEFAULT '{}', -- stores AI creation context
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Invites
CREATE TABLE invites (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  appointment_id UUID NOT NULL REFERENCES appointments(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  invited_user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  status TEXT DEFAULT 'pending', -- pending, accepted, declined
  invited_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
  message TEXT,
  responded_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(appointment_id, email)
);

-- Reminders
CREATE TABLE reminders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  appointment_id UUID NOT NULL REFERENCES appointments(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  reminder_time TIMESTAMPTZ NOT NULL,
  message TEXT,
  channel TEXT DEFAULT 'email', -- email, inApp, both
  sent BOOLEAN DEFAULT FALSE,
  sent_at TIMESTAMPTZ,
  error TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Appointment History (for auditing)
CREATE TABLE appointment_history (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  appointment_id UUID NOT NULL REFERENCES appointments(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id),
  action TEXT NOT NULL, -- created, updated, cancelled, rescheduled
  changes JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- AI Interactions (for improving the model)
CREATE TABLE ai_interactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  interaction_type TEXT NOT NULL, -- natural_language, suggest_times, generate_reminder
  input TEXT NOT NULL,
  output JSONB,
  success BOOLEAN DEFAULT TRUE,
  feedback_rating INTEGER, -- 1-5 stars
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX idx_appointments_user_id ON appointments(user_id);
CREATE INDEX idx_appointments_start_time ON appointments(start_time);
CREATE INDEX idx_appointments_status ON appointments(status);
CREATE INDEX idx_appointments_user_start ON appointments(user_id, start_time);
CREATE INDEX idx_invites_appointment_id ON invites(appointment_id);
CREATE INDEX idx_invites_email ON invites(email);
CREATE INDEX idx_invites_user_id ON invites(invited_user_id);
CREATE INDEX idx_reminders_appointment_id ON reminders(appointment_id);
CREATE INDEX idx_reminders_user_id ON reminders(user_id);
CREATE INDEX idx_reminders_time_sent ON reminders(reminder_time) WHERE NOT sent;

-- RLS (Row Level Security) Policies
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE invites ENABLE ROW LEVEL SECURITY;
ALTER TABLE reminders ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointment_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_interactions ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view own profile" 
  ON profiles FOR SELECT 
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" 
  ON profiles FOR UPDATE 
  USING (auth.uid() = id);

-- Appointments policies
CREATE POLICY "Users can view own appointments" 
  ON appointments FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can view appointments they're invited to" 
  ON appointments FOR SELECT 
  USING (
    EXISTS (
      SELECT 1 FROM invites 
      WHERE invites.appointment_id = appointments.id 
      AND invites.email = auth.email()
    )
  );

CREATE POLICY "Users can create appointments" 
  ON appointments FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own appointments" 
  ON appointments FOR UPDATE 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own appointments" 
  ON appointments FOR DELETE 
  USING (auth.uid() = user_id);

-- Invites policies
CREATE POLICY "Users can view invites for their appointments" 
  ON invites FOR SELECT 
  USING (
    EXISTS (
      SELECT 1 FROM appointments 
      WHERE appointments.id = invites.appointment_id 
      AND appointments.user_id = auth.uid()
    )
    OR invites.email = auth.email()
    OR invites.invited_user_id = auth.uid()
  );

CREATE POLICY "Users can create invites for their appointments" 
  ON invites FOR INSERT 
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM appointments 
      WHERE appointments.id = appointment_id 
      AND appointments.user_id = auth.uid()
    )
  );

CREATE POLICY "Invited users can update their invite status" 
  ON invites FOR UPDATE 
  USING (
    invites.email = auth.email() 
    OR invites.invited_user_id = auth.uid()
  )
  WITH CHECK (
    invites.email = auth.email() 
    OR invites.invited_user_id = auth.uid()
  );

-- Reminders policies
CREATE POLICY "Users can view own reminders" 
  ON reminders FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create reminders for their appointments" 
  ON reminders FOR INSERT 
  WITH CHECK (
    auth.uid() = user_id 
    AND EXISTS (
      SELECT 1 FROM appointments 
      WHERE appointments.id = appointment_id 
      AND appointments.user_id = auth.uid()
    )
  );

-- History policies
CREATE POLICY "Users can view history of their appointments" 
  ON appointment_history FOR SELECT 
  USING (
    EXISTS (
      SELECT 1 FROM appointments 
      WHERE appointments.id = appointment_history.appointment_id 
      AND appointments.user_id = auth.uid()
    )
  );

-- AI Interactions policies
CREATE POLICY "Users can view own AI interactions" 
  ON ai_interactions FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create AI interactions" 
  ON ai_interactions FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

-- Trigger to update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_updated_at 
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_appointments_updated_at 
  BEFORE UPDATE ON appointments
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to create default reminder
CREATE OR REPLACE FUNCTION create_default_reminder()
RETURNS TRIGGER AS $$
DECLARE
  reminder_minutes INTEGER;
  user_prefs JSONB;
BEGIN
  -- Fetch user preferences
  SELECT notification_preferences INTO user_prefs
  FROM profiles WHERE id = NEW.user_id;
  
  -- Default lead time (1 hour before)
  reminder_minutes := 60;
  
  -- Create reminder if notifications are enabled
  IF (user_prefs->>'email')::BOOLEAN = TRUE OR (user_prefs->>'inApp')::BOOLEAN = TRUE THEN
    INSERT INTO reminders (appointment_id, user_id, reminder_time, channel)
    VALUES (
      NEW.id,
      NEW.user_id,
      NEW.start_time - (reminder_minutes || ' minutes')::INTERVAL,
      CASE 
        WHEN (user_prefs->>'email')::BOOLEAN AND (user_prefs->>'inApp')::BOOLEAN THEN 'both'
        WHEN (user_prefs->>'email')::BOOLEAN THEN 'email'
        ELSE 'inApp'
      END
    );
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER create_appointment_reminder
  AFTER INSERT ON appointments
  FOR EACH ROW EXECUTE FUNCTION create_default_reminder();

-- Function to log appointment changes
CREATE OR REPLACE FUNCTION log_appointment_changes()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    INSERT INTO appointment_history (appointment_id, user_id, action, changes)
    VALUES (NEW.id, NEW.user_id, 'created', to_jsonb(NEW));
  ELSIF TG_OP = 'UPDATE' THEN
    INSERT INTO appointment_history (appointment_id, user_id, action, changes)
    VALUES (
      NEW.id, 
      NEW.user_id, 
      CASE 
        WHEN NEW.status = 'cancelled' THEN 'cancelled'
        WHEN OLD.start_time != NEW.start_time OR OLD.end_time != NEW.end_time THEN 'rescheduled'
        ELSE 'updated'
      END,
      jsonb_build_object(
        'old', to_jsonb(OLD),
        'new', to_jsonb(NEW)
      )
    );
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER log_appointment_changes_trigger
  AFTER INSERT OR UPDATE ON appointments
  FOR EACH ROW EXECUTE FUNCTION log_appointment_changes();
```

---

## 4. API Endpoints (Backend)

### 4.1 Authentication

#### POST /api/auth/signup
```json
Request:
{
  "email": "user@example.com",
  "password": "SecurePass123!",
  "fullName": "John Smith"
}

Response: 201
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "fullName": "John Smith"
  },
  "session": {
    "accessToken": "jwt_token",
    "refreshToken": "refresh_token"
  }
}
```

#### POST /api/auth/login
```json
Request:
{
  "email": "user@example.com",
  "password": "SecurePass123!"
}

Response: 200
{
  "user": { ... },
  "session": { ... }
}
```

#### POST /api/auth/logout
```json
Headers: Authorization: Bearer <token>

Response: 200
{
  "message": "Logout successful"
}
```

#### POST /api/auth/forgot-password
```json
Request:
{
  "email": "user@example.com"
}

Response: 200
{
  "message": "Password reset email sent"
}
```

#### POST /api/auth/reset-password
```json
Request:
{
  "token": "reset_token",
  "password": "NewSecurePass123!"
}

Response: 200
{
  "message": "Password reset successful"
}
```

### 4.2 Appointments

#### GET /api/appointments
```json
Headers: Authorization: Bearer <token>
Query: ?startDate=2025-11-01&endDate=2025-11-30&status=scheduled&type=meeting

Response: 200
{
  "appointments": [
    {
      "id": "uuid",
      "title": "Planning Meeting",
      "description": "Sprint planning Q4",
      "startTime": "2025-11-15T14:00:00Z",
      "endTime": "2025-11-15T15:30:00Z",
      "location": "Meeting Room",
      "type": "meeting",
      "status": "scheduled",
      "color": "#3B82F6",
      "createdByAI": false,
      "invites": [
        {
          "email": "maria@example.com",
          "status": "accepted"
        }
      ]
    }
  ],
  "total": 15,
  "page": 1,
  "pageSize": 20
}
```

#### GET /api/appointments/:id
```json
Headers: Authorization: Bearer <token>

Response: 200
{
  "appointment": { ... },
  "invites": [ ... ],
  "reminders": [ ... ],
  "history": [ ... ]
}
```

#### POST /api/appointments
```json
Headers: Authorization: Bearer <token>

Request:
{
  "title": "Doctor Appointment",
  "description": "Annual checkup",
  "startTime": "2025-11-20T09:00:00Z",
  "endTime": "2025-11-20T10:00:00Z",
  "location": "Clinic XYZ",
  "type": "personal",
  "color": "#10B981",
  "invites": [
    { "email": "dr.smith@clinic.com" }
  ]
}

Response: 201
{
  "appointment": { ... },
  "reminders": [ ... ]
}
```

#### PUT /api/appointments/:id
```json
Headers: Authorization: Bearer <token>

Request:
{
  "title": "Doctor Appointment - Updated",
  "startTime": "2025-11-20T10:00:00Z",
  "endTime": "2025-11-20T11:00:00Z"
}

Response: 200
{
  "appointment": { ... },
  "notificationsSent": true
}
```

#### DELETE /api/appointments/:id
```json
Headers: Authorization: Bearer <token>

Response: 200
{
  "message": "Appointment deleted successfully",
  "notificationsSent": true
}
```

### 4.3 AI Integration

#### POST /api/ai/parse-natural-language
```json
Headers: Authorization: Bearer <token>

Request:
{
  "input": "Schedule a meeting with Dr. Smith next Friday at 3pm to discuss exam results",
  "currentDate": "2025-11-09T10:00:00Z"
}

Response: 200
{
  "success": true,
  "appointment": {
    "title": "Meeting with Dr. Smith",
    "description": "Discuss exam results",
    "startTime": "2025-11-15T15:00:00Z",
    "endTime": "2025-11-15T16:00:00Z",
    "participants": ["Dr. Smith"],
    "confidence": 0.95,
    "needsConfirmation": false
  },
  "suggestions": [
    "Would you like to add a location?",
    "Should we invite Dr. Smith via email?"
  ]
}
```

#### POST /api/ai/suggest-times
```json
Headers: Authorization: Bearer <token>

Request:
{
  "duration": 60,
  "dateRange": {
    "start": "2025-11-10",
    "end": "2025-11-17"
  },
  "preferences": {
    "preferredHours": [9, 17],
    "avoidDays": ["saturday", "sunday"],
    "minimumGap": 30
  },
  "context": "Important meeting that requires preparation"
}

Response: 200
{
  "suggestions": [
    {
      "startTime": "2025-11-12T14:00:00Z",
      "endTime": "2025-11-12T15:00:00Z",
      "score": 0.95,
      "reason": "Ideal time: no conflicts, 2h after previous appointment",
      "conflictsWith": []
    },
    {
      "startTime": "2025-11-13T10:00:00Z",
      "endTime": "2025-11-13T11:00:00Z",
      "score": 0.88,
      "reason": "Productive morning slot",
      "conflictsWith": []
    },
    {
      "startTime": "2025-11-14T16:00:00Z",
      "endTime": "2025-11-14T17:00:00Z",
      "score": 0.82,
      "reason": "Late afternoon but still within preferred window",
      "conflictsWith": []
    }
  ],
  "analysisContext": {
    "totalFreeSlots": 25,
    "userPatterns": "User prefers meetings between 10am–4pm",
    "upcomingLoad": "Moderately busy week"
  }
}
```

#### POST /api/ai/generate-reminder
```json
Headers: Authorization: Bearer <token>

Request:
{
  "appointmentId": "uuid",
  "reminderTime": "2025-11-15T14:00:00Z",
  "context": {
    "title": "Meeting with Dr. Smith",
    "location": "Clinic XYZ",
    "description": "Exam results discussion"
  }
}

Response: 200
{
  "message": "🔔 Reminder: Meeting with Dr. Smith in 1 hour (15:00)\n\n📍 Location: Clinic XYZ\n📋 Topic: Exam results\n\nTip: Reserve 10 minutes beforehand to review your notes.",
  "subject": "Reminder: Meeting with Dr. Smith at 15:00",
  "priority": "high"
}
```

#### POST /api/ai/feedback
```json
Headers: Authorization: Bearer <token>

Request:
{
  "interactionId": "uuid",
  "rating": 5,
  "comment": "Perfect time suggestion!"
}

Response: 200
{
  "message": "Feedback received, thank you!"
}
```

### 4.4 Invites

#### GET /api/invites
```json
Headers: Authorization: Bearer <token>
Query: ?status=pending

Response: 200
{
  "invites": [
    {
      "id": "uuid",
      "appointment": {
        "id": "uuid",
        "title": "Planning Meeting",
        "startTime": "2025-11-15T14:00:00Z",
        "endTime": "2025-11-15T15:00:00Z"
      },
      "invitedBy": {
        "name": "John Smith",
        "email": "john@example.com"
      },
      "status": "pending",
      "createdAt": "2025-11-10T10:00:00Z"
    }
  ]
}
```

#### PUT /api/invites/:id/respond
```json
Headers: Authorization: Bearer <token>

Request:
{
  "status": "accepted", // or "declined"
  "message": "Count me in!"
}

Response: 200
{
  "invite": { ... },
  "notificationSent": true
}
```

### 4.5 Users/Profile

#### GET /api/users/profile
```json
Headers: Authorization: Bearer <token>

Response: 200
{
  "profile": {
    "id": "uuid",
    "email": "user@example.com",
    "fullName": "John Smith",
    "avatarUrl": "https://...",
    "timezone": "America/Sao_Paulo",
    "notificationPreferences": {
      "email": true,
      "inApp": true,
      "reminderTime": "1h"
    },
    "aiPreferences": {
      "enabled": true,
      "suggestTimes": true,
      "naturalLanguage": true
    },
    "createdAt": "2025-01-15T10:00:00Z"
  }
}
```

#### PUT /api/users/profile
```json
Headers: Authorization: Bearer <token>

Request:
{
  "fullName": "John Peter Smith",
  "timezone": "America/Sao_Paulo",
  "notificationPreferences": {
    "email": true,
    "inApp": false,
    "reminderTime": "30m"
  }
}

Response: 200
{
  "profile": { ... }
}
```

#### GET /api/users/stats
```json
Headers: Authorization: Bearer <token>

Response: 200
{
  "stats": {
    "totalAppointments": 45,
    "upcomingAppointments": 8,
    "completedAppointments": 32,
    "cancelledAppointments": 5,
    "thisWeek": 3,
    "thisMonth": 12,
    "aiCreatedAppointments": 15,
    "averageAppointmentsPerWeek": 2.5,
    "mostCommonType": "meeting",
    "busiestDayOfWeek": "tuesday"
  }
}
```

---

## 5. Detailed User Stories

### 5.1 Authentication (Priority: HIGH)
- **US-001**: As a new user, I want to register with email and password so I can create an account  
  - **Acceptance Criteria:**
    - Unique email validation
    - Minimum password length of 8 characters
    - Confirmation email sent
    - Automatic redirect after registration

- **US-002**: As a user, I want to log in with Google for faster access  
  - **Acceptance Criteria:**
    - OAuth working correctly
    - Automatic profile creation
    - Redirect to dashboard

- **US-003**: As a user, I want to recover my password if I forget it  
  - **Acceptance Criteria:**
    - Email with recovery link
    - Link expires within 1 hour
    - Password updated successfully

- **US-004**: As a user, I want to log out to protect my privacy  
  - **Acceptance Criteria:**
    - Session invalidated
    - Redirect to landing page
    - Token removed

### 5.2 Calendar Visualization (Priority: HIGH)
- **US-005**: As a user, I want to see my monthly calendar for an overview  
  - **Acceptance Criteria:**
    - All appointments visible for the month
    - Navigation between months
    - Current day highlighted
    - Color coding by appointment type

- **US-006**: As a user, I want to switch between weekly and daily views  
  - **Acceptance Criteria:**
    - Toggle between views works
    - Hours displayed correctly
    - Scroll support for off-screen times

- **US-007**: As a user, I want to view appointment details when I click  
  - **Acceptance Criteria:**
    - Modal with full details
    - List of participants
    - Edit/cancel options
    - Close button

- **US-008**: As a user, I want to filter appointments by type and status  
  - **Acceptance Criteria:**
    - Filters applied in real time
    - Combine multiple filters
    - Result count displayed
    - Clear filters option

### 5.3 Appointment Management (Priority: HIGH)
- **US-009**: As a user, I want to create an appointment with a traditional form  
  - **Acceptance Criteria:**
    - Required fields validated
    - Intuitive date/time selection
    - Preview before saving
    - Success confirmation

- **US-010**: As a user, I want to say “Schedule a meeting with John tomorrow at 2pm” and let the system handle it  
  - **Acceptance Criteria:**
    - Processing within 3 seconds
    - Correct extraction of title, date, time, participants
    - Confirmation prior to saving
    - Option to adjust manually
    - Feedback if command is ambiguous

- **US-011**: As a user, I want to edit the date/time of existing appointments  
  - **Acceptance Criteria:**
    - Prefilled form
    - Conflict validation
    - Participant notifications
    - Change history

- **US-012**: As a user, I want to cancel appointments and notify participants  
  - **Acceptance Criteria:**
    - Cancellation confirmation
    - Optional reason
    - Automatic email to participants
    - Status updated to “cancelled”

### 5.4 AI and Optimization (Priority: MEDIUM)
- **US-013**: As a user, I want suggested time slots when creating an appointment  
  - **Acceptance Criteria:**
    - Display 3–5 suggestions
    - Score and rationale for each suggestion
    - Single-click selection
    - Respect user preferences

- **US-014**: As a user, I want the AI to consider my patterns (e.g., avoid 9am meetings)  
  - **Acceptance Criteria:**
    - Analyze scheduling history
    - Respect configured preferences
    - Continuous learning
    - Explain suggestions

- **US-015**: As a user, I want reminders one hour before an appointment  
  - **Acceptance Criteria:**
    - Email sent on time
    - In-app notification (if online)
    - Include appointment details
    - Snooze option

- **US-016**: As a user, I want reminders personalized by context  
  - **Acceptance Criteria:**
    - Message reflects appointment type
    - Useful tips (e.g., review documents)
    - Appropriate tone
    - Highlight relevant information

### 5.5 Collaboration (Priority: MEDIUM)
- **US-017**: As a user, I want to invite people via email  
  - **Acceptance Criteria:**
    - Multiple emails accepted
    - Email format validation
    - Invitation email sent
    - Link to respond

- **US-018**: As an invitee, I want to accept or decline invites  
  - **Acceptance Criteria:**
    - Clear buttons in the email
    - Response recorded
    - Organizer notified
    - Appointment added if accepted

- **US-019**: As an organizer, I want to view invite statuses  
  - **Acceptance Criteria:**
    - List of participants with statuses
    - Visual indicators (accepted/pending/declined)
    - Option to resend invite
    - Confirmation counter

### 5.6 Settings and Profile (Priority: LOW)
- **US-020**: As a user, I want to configure my time zone  
  - **Acceptance Criteria:**
    - List of available time zones
    - Automatic detection
    - Applied to all appointments
    - Automatic conversion

- **US-021**: As a user, I want to disable email notifications  
  - **Acceptance Criteria:**
    - Simple toggle
    - Saved immediately
    - Visual confirmation
    - Keep in-app notifications enabled

- **US-022**: As a user, I want to see appointment statistics  
  - **Acceptance Criteria:**
    - Dashboard with charts
    - Relevant metrics
    - Monthly comparison
    - Productivity insights

---

## 6. Primary User Flows

### 6.1 Registration and Onboarding
```
1. Landing Page
   └─> Click “Start for Free”
2. Registration Page
   ├─> Enter email/password/name
   └─> Or click “Continue with Google”
3. Confirmation Email
   └─> Click the verification link
4. Onboarding (first login)
   ├─> Optional guided tour
   ├─> Configure time zone
   ├─> Configure AI preferences
   └─> Optionally create first appointment
5. Dashboard
```

### 6.2 Traditional Appointment Creation
```
1. Dashboard
   └─> Click “+ New Appointment”
2. Modal/Page Form
   ├─> Enter title
   ├─> Enter description
   ├─> Select date/time
   ├─> Choose duration
   ├─> Add location (optional)
   ├─> Select type and color
   ├─> Add participants (optional)
   └─> Click “View Time Suggestions” (optional)
3. AI Suggestions (if requested)
   ├─> Review 3–5 suggestions
   ├─> Click a suggestion
   └─> Auto-fill date/time
4. Preview and Confirmation
   └─> Click “Create Appointment”
5. Success
   ├─> Success toast
   ├─> Reminder created automatically
   ├─> Invites sent to participants
   └─> Redirect back to calendar
```

### 6.3 AI-Driven Creation (Natural Language)
```
1. Dashboard
   └─> Click AI icon or use shortcut (Ctrl+K)
2. AI Assistant Modal
   └─> Type: “Schedule a meeting with Maria next Tuesday at 10am”
3. AI Processing (2–3 seconds)
   ├─> Extracts information
   ├─> Checks for conflicts
   └─> Generates preview
4. Confirmation
   ├─> Review extracted appointment
   ├─> Adjust manually if needed
   └─> Click “Confirm and Create”
5. Success
   └─> Appointment created
```

### 6.4 Invitation Response Flow
```
1. Invitation Email
   └─> Click “View Details” or “Accept”
2. Invite Page
   ├─> View full details
   ├─> See organizer information
   └─> See other participants
3. Decision
   ├─> Click “Accept”
   │   ├─> Appointment added to calendar
   │   └─> Organizer notified
   ├─> Click “Decline”
   │   ├─> Optional message
   │   └─> Organizer notified
   └─> Click “Maybe” (future)
4. Confirmation
   └─> Success message
```

---

## 7. Non-Functional Requirements

### 7.1 Performance
- **Backend:**
  - API response time: < 200ms (95th percentile)
  - AI endpoints: < 3 seconds
  - Handle 100 requests/second
  - Database queries: < 100ms

- **Frontend:**
  - First Contentful Paint: < 1.5s
  - Time to Interactive: < 3s
  - Bundle size: < 500KB (gzipped)
  - Lazy-load heavy components

### 7.2 Security
- **Authentication:**
  - JWT expires in 1 hour
  - Refresh tokens expire in 7 days
  - HTTPS enforced
  - Rate limiting: 5 login attempts/minute

- **Data:**
  - Encryption in transit (TLS 1.3)
  - Encryption at rest (Supabase)
  - Row Level Security enabled
  - Input sanitization

- **API:**
  - Proper CORS configuration
  - Validate all inputs
  - Protect against SQL injection
  - Prevent XSS

### 7.3 Scalability
- **Backend:**
  - Stateless (horizontal scaling)
  - Redis caching (future)
  - CDN for static assets
  - Database connection pooling

- **Frontend:**
  - Code splitting
  - Route-level lazy loading
  - Image optimization
  - Service Worker (PWA - future)

### 7.4 Availability
- **Uptime:** Target 99.5%
- **Backups:** Daily (Supabase)
- **Monitoring:** Centralized logging
- **Error tracking:** Sentry or equivalent

### 7.5 Usability
- **Responsiveness:** Mobile-first
- **Accessibility:** WCAG 2.1 AA
- **Internationalization:** EN (initial), PT-BR (future)
- **Navigation:** Max 3 clicks to reach any core function
- **Feedback:** Max 2 seconds for visible feedback

### 7.6 Maintainability
- **Code:**
  - TypeScript strict mode
  - ESLint + Prettier
  - Unit test coverage > 70%
  - Inline documentation

- **Architecture:**
  - Clear separation of concerns
  - Reusable components
  - Isolated services
  - Versioned API (v1)

---

## 8. Gemini AI Integration — Technical Details

### 8.1 Gemini Client Setup

```typescript
// backend/src/config/gemini.ts
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export const geminiModel = genAI.getGenerativeModel({ 
  model: 'gemini-pro' 
});

export const geminiConfig = {
  temperature: 0.7,
  topK: 40,
  topP: 0.95,
  maxOutputTokens: 1024,
};
```

### 8.2 Prompt Templates

#### Prompt: Parse Natural Language
```typescript
const systemPrompt = `
You are an intelligent scheduling assistant. Your job is to extract information from natural language commands to create appointments.

Current Date/Time: ${currentDate}
Time Zone: ${userTimezone}

Extract the following information:
- title: appointment title
- description: detailed description (if mentioned)
- startTime: start date/time (ISO 8601)
- endTime: end date/time (ISO 8601, infer 1h if unspecified)
- participants: list of names/emails mentioned
- location: location mentioned
- type: infer type (meeting, call, personal, event)

Rules:
- "tomorrow" = ${tomorrow}
- "next Monday" = upcoming Monday
- "at 2pm" or "at 14h" = 14:00
- If only time is mentioned, use current date or next business day
- Default duration: 1 hour
- Be conservative: if ambiguous, return null and ask for clarification

Return ONLY valid JSON (no markdown):
{
  "title": string,
  "description": string | null,
  "startTime": string (ISO 8601),
  "endTime": string (ISO 8601),
  "participants": string[],
  "location": string | null,
  "type": "meeting" | "call" | "personal" | "event",
  "confidence": number (0-1),
  "needsClarification": boolean,
  "clarificationNeeded": string[]
}
`;

const userInput = `Command: "${input}"`;
```

#### Prompt: Suggest Times
```typescript
const systemPrompt = `
You are a scheduling optimization assistant. Analyze the user's availability and suggest the best time slots.

Existing appointments:
${JSON.stringify(existingAppointments)}

User preferences:
- Preferred hours: ${preferences.preferredHours[0]}h to ${preferences.preferredHours[1]}h
- Days to avoid: ${preferences.avoidDays.join(', ')}
- Minimum gap between appointments: ${preferences.minimumGap} minutes

Requirements:
- Required duration: ${duration} minutes
- Period: ${dateRange.start} to ${dateRange.end}
- Context: ${context}

Analyze and return 3-5 suggestions with:
- Specific time (ISO 8601)
- Score from 0-1 (1 = ideal)
- Reason for the recommendation
- Conflicts (if any)

Consider:
1. Avoiding schedule overload
2. Respecting user patterns
3. Optimizing productivity (e.g., important meetings in the morning)
4. Leaving reasonable gaps between appointments
5. Avoiding late-day slots for long meetings

Return ONLY valid JSON:
{
  "suggestions": [
    {
      "startTime": string,
      "endTime": string,
      "score": number,
      "reason": string,
      "conflictsWith": string[]
    }
  ],
  "analysis": string
}
`;
```

#### Prompt: Generate Reminder
```typescript
const systemPrompt = `
You generate contextual, helpful reminders for upcoming appointments.

Appointment:
- Title: ${appointment.title}
- Description: ${appointment.description}
- Time: ${appointment.startTime}
- Location: ${appointment.location}
- Type: ${appointment.type}

Time until appointment: ${timeUntil}

Create a reminder that:
1. Is concise but informative
2. Includes appropriate emojis
3. Offers helpful tips (e.g., "block 10 minutes to review documents")
4. Uses a motivating, positive tone
5. Adapts to the appointment type

Return JSON:
{
  "message": string (full reminder text),
  "subject": string (email subject),
  "priority": "low" | "medium" | "high",
  "suggestions": string[] (preparation tips)
}
`;
```

### 8.3 Error Handling for AI

```typescript
// backend/src/services/gemini.service.ts
async function callGeminiWithRetry(prompt: string, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      const result = await geminiModel.generateContent(prompt);
      const response = result.response.text();
      
      // Strip markdown if present
      const cleaned = response.replace(/```json\n?|\n?```/g, '').trim();
      
      return JSON.parse(cleaned);
    } catch (error) {
      if (i === maxRetries - 1) {
        logger.error('Gemini API failed after retries', error);
        throw new Error('AI service temporarily unavailable');
      }
      
      // Exponential backoff
      await new Promise(resolve => setTimeout(resolve, Math.pow(2, i) * 1000));
    }
  }
}
```

---

## 9. Environment Variables

### 9.1 Backend (.env)
```bash
# Server
NODE_ENV=development
PORT=5000
API_VERSION=v1
CORS_ORIGIN=http://localhost:5173

# Supabase
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Gemini AI
GEMINI_API_KEY=your-gemini-api-key

# JWT (if using custom JWT instead of Supabase)
JWT_SECRET=your-jwt-secret-key
JWT_EXPIRES_IN=1h
REFRESH_TOKEN_EXPIRES_IN=7d

# Email (Nodemailer)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
EMAIL_FROM=noreply@yourapp.com

# Redis (future, for caching)
REDIS_URL=redis://localhost:6379

# Monitoring
SENTRY_DSN=your-sentry-dsn
LOG_LEVEL=info

# Rate Limiting
RATE_LIMIT_WINDOW_MS=60000
RATE_LIMIT_MAX_REQUESTS=100
```

### 9.2 Frontend (.env)
```bash
# API
VITE_API_URL=http://localhost:5000/api/v1
VITE_API_TIMEOUT=30000

# Supabase
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key

# Feature Flags
VITE_ENABLE_AI_FEATURES=true
VITE_ENABLE_SOCIAL_LOGIN=true
VITE_ENABLE_FILE_UPLOADS=false

# Analytics (future)
VITE_GOOGLE_ANALYTICS_ID=GA-XXXXXXXXX

# Environment
VITE_APP_ENV=development
VITE_APP_VERSION=1.0.0
```

---

## 10. Development Timeline

### Phase 1: Foundation (Weeks 1–2)
- **Backend:**
  - Configure Node.js + Express + TypeScript project
  - Configure Supabase and database schemas
  - Basic authentication (signup/login/logout)
  - Auth and error handling middleware
  
- **Frontend:**
  - Set up React + Vite + TypeScript
  - Configure Tailwind + shadcn/ui
  - Landing page
  - Auth pages (login/signup)
  - Basic routing

### Phase 2: Appointment CRUD (Weeks 3–4)
- **Backend:**
  - Complete CRUD endpoints
  - Validation and business logic
  - Basic invite system
  
- **Frontend:**
  - Dashboard layout
  - Calendar component
  - Create/edit form
  - Appointment list
  - API integration

### Phase 3: AI Integration (Weeks 5–6)
- **Backend:**
  - Gemini AI integration
  - Natural language endpoint
  - Suggestion endpoint
  - Reminder generation endpoint
  
- **Frontend:**
  - AI assistant modal
  - Natural language input
  - Suggestions component
  - Loading and feedback states

### Phase 4: Reminder System (Week 7)
- **Backend:**
  - Cron job for reminders
  - Email service
  - Smart sending logic
  
- **Frontend:**
  - Notification settings
  - In-app notifications
  - Toast feedback

### Phase 5: Polish & Testing (Week 8)
- Unit and integration tests
- Robust error handling
- Loading states and skeletons
- Mobile responsiveness
- Accessibility
- Performance optimization

### Phase 6: Deployment & Documentation (Week 9)
- Deploy backend (Railway/Render)
- Deploy frontend (Vercel/Netlify)
- Domain configuration
- API documentation
- Full README
- Demo video

---

## 11. Success Metrics

### 11.1 Technical Metrics
- **Performance:**
  - API response time < 200ms
  - Lighthouse score > 90
  - Uptime > 99%
  
- **Quality:**
  - Test coverage > 70%
  - Zero critical bugs
  - Code review approval rate > 90%

### 11.2 Product Metrics
- **Engagement:**
  - Activation rate (first appointment) > 80%
  - Weekly active users
  - Average appointments per user/week > 3
  
- **AI:**
  - Natural language parsing success rate > 85%
  - Time suggestion acceptance rate > 60%
  - Positive reminder feedback > 70%

### 11.3 Business Metrics (Future)
- 30-day retention rate > 40%
- NPS > 40
- Conversion rate (free → paid) > 5%

---

## 12. Risks and Mitigations

### 12.1 Technical Risks

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Gemini API downtime | Medium | High | Fallback to manual mode + cache successful responses |
| Supabase rate limits | Low | Medium | Implement caching + batch requests |
| Poor mobile performance | Medium | High | Code splitting + lazy loading + continuous testing |
| Time zone bugs | High | High | Robust library (date-fns-tz) + extensive testing |
| Scheduling conflicts | Medium | Medium | Strict validation + optimistic locking |

### 12.2 Product Risks

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| AI fails to understand commands | Medium | High | Train with examples + feedback loop |
| Users do not trust AI | Medium | Medium | Preview before saving + clear explanations |
| High learning curve | Low | Medium | Guided onboarding + tooltips + documentation |
| Strong competition | High | High | Focus on differentiated UX and superior AI |

---

## 13. Future Roadmap (Post-MVP)

### Phase 2.0 (Q1 2026)
- [ ] Google Calendar integration
- [ ] Zoom/Meet integration
- [ ] Recurring appointments
- [ ] Appointment templates
- [ ] Mobile app (React Native)

### Phase 3.0 (Q2 2026)
- [ ] Team workspaces
- [ ] Shared calendars
- [ ] Availability sync between users
- [ ] Advanced analytics dashboard
- [ ] Public API for integrations

### Phase 4.0 (Q3 2026)
- [ ] Native video conferencing
- [ ] Smart scheduling (find common availability)
- [ ] AI voice assistant
- [ ] Automations (Zapier-like)
- [ ] White-label solution

---

## 14. Appendices

### 14.1 Glossary
- **Appointment**: Scheduled commitment
- **Invite**: Invitation to join an appointment
- **Reminder**: Notification about an upcoming appointment
- **AI Context**: Information used by AI to generate responses
- **Time Slot**: Available time window
- **RLS**: Row Level Security (Supabase)

### 14.2 References
- Supabase Docs: https://supabase.com/docs
- Gemini AI Docs: https://ai.google.dev/docs
- React Query: https://tanstack.com/query
- Tailwind CSS: https://tailwindcss.com
- shadcn/ui: https://ui.shadcn.com

### 14.3 Contacts
- Product Owner: [Name]
- Tech Lead: [Name]
- Designer: [Name]
- QA Lead: [Name]

---

## 15. Approvals

| Stakeholder | Role | Date | Signature |
|-------------|------|------|-----------|
| [Name] | Product Owner | | |
| [Name] | Tech Lead | | |
| [Name] | Engineering Manager | | |
| [Name] | CTO | | |

---

**Document Version:** 1.0  
**Creation Date:** 2025-11-09  
**Last Update:** 2025-11-09  
**Status:** DRAFT → APPROVED  
**Next Review:** Sprint Review (every 2 weeks)

