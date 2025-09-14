# Branding Pioneers — Agency Management System (AMS)

Product Requirements Document (PRD) — v0.1

Codename: PioneerOS

Prepared for: Branding Pioneers (Digital Marketing Agency)

Date: 04 Sep 2025

# 1) Product Vision & Goals

Vision: One hub to run the entire agency—centralizing employee data, client data, operations, sales pipeline, accounts/compliance, and performance management—to enable transparent communication, faster decisions, and genuinely data-driven appraisals.

# Primary Goals

1. Single Source of Truth (SSOT): All employee and client data lives in one place with searchable, role-based access.
2. Operational Clarity: Track who is doing what, for which client, with what results and satisfaction.
3. Performance & Appraisals: Score monthly performance using objective metrics and proofs, roll up to quarterly "Strategic" and annual appraisal decisions.
4. Financial Hygiene: Visibility on payments (recurring and one-time) and compliance status (GST filing, books closed), with proof links.
5. Sales Rigor: Pipeline stages, conversion analytics, lead source mix (inbound/outbound/cold calls), and velocity tracking.
6. Culture & Learning: Enforce mandatory learning (≥ 6 hrs/month) with proof; non-compliance delays appraisal by 1 month.

# Success Metrics (post-launch)

● 90%+ monthly Tactical Report completion by client-facing and MASH roles.
● 100% of invoices tracked with status & proof by Month 2.
● 95% of client projects have monthly NPS recorded by Ops Head by Month 3.
● 100% of learning proofs attached for active employees by Month 2.
● Appraisal cycles automated with <2 days manual effort.

# 2) Users & Roles (Personas)

● Super Admin (Founder/Director): Full visibility and control; can export, edit, audit, and configure.
● Admin (Ops/HR/IT): Manages onboarding, permissions, master data, and approvals.
● Operations Head (Manager): Views client health (NPS, scope progress, results), runs monthly check-ins, validates proofs.
● MASH (Manager, Accountant, Sales, HR):
○ Manager (Ops Head): see above.
○ Accountant: tracks payments, compliance (GST, books), proof URLs; visible status dashboard.
○ Sales: manages leads pipeline end-to-end; source/category analytics.
○ HR: hiring pipeline, onboarding, culture programs, attendance/discipline inputs.
● Department Leads & Executives (Client-Facing): Web, SEO, Social (Client Servicing, Designer, Video Editor, YouTube SEO), Ads (Meta/Google), Graphics, etc.—submit Tactical Reports and proofs monthly.
● Client (External) [Limited Scope]: Fills Client Onboarding form; (future) optional access to view project summary.

[Content continues with full PRD...]

# Tech Stack Implementation

## Frontend
- React (Vite) + TypeScript + TailwindCSS
- Recharts for data visualization
- React Router for navigation
- Supabase client for authentication

## Backend
- Serverless API (Express/TypeScript)
- Supabase (PostgreSQL) for database
- Row Level Security (RLS) policies

## Development Tools
- ESLint, Prettier for code quality
- Husky pre-commit hooks
- commitlint for conventional commits
- Vitest for unit testing
- Storybook for component development

## Deployment
- Vercel/Netlify functions for serverless API
- GitHub Actions for CI/CD
- Supabase for database hosting