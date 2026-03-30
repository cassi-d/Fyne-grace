# Fyne Grace Health Services - PRD

## Original Problem Statement
Create a professional, modern website for Fyne Grace Health Services, a community‑focused healthcare support agency. The website should include a Home page, About Us page, Services page, and Contact page with services including Field Nursing, In‑Home Support, Transportation, Health Staffing, DDA Support, and Veteran Support.

## User Personas
1. **Care Seekers**: Individuals or families looking for healthcare support services
2. **Veterans/Families**: Those seeking veteran-specific healthcare support
3. **Healthcare Partners**: Organizations needing health staffing solutions

## Core Requirements (Static)
- Multi-page website: Home, About, Services, Contact
- Contact form with backend database storage
- Healthcare-friendly color scheme (sage green, sky blue, whites)
- Warm, trustworthy, supportive tone
- Mobile-responsive design
- Accessible navigation

## Architecture
- **Frontend**: React 19, React Router, Framer Motion, Tailwind CSS, Shadcn UI
- **Backend**: FastAPI with MongoDB (Motor async driver)
- **Database**: MongoDB for contact form submissions

## What's Been Implemented (December 2025)
- [x] Home page with hero section, stats, mission, services overview, CTA
- [x] About page with mission/vision, values, timeline, why choose us
- [x] Services page with all 6 services detailed
- [x] Contact page with working form (saves to MongoDB)
- [x] Responsive header with mobile menu
- [x] Footer with navigation, services, contact info
- [x] Backend API endpoints for contact form
- [x] Organic & Earthy design theme (Outfit + Manrope fonts)

## API Endpoints
- `GET /api/` - Health check
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Retrieve submissions

## Prioritized Backlog
### P0 (Critical) - DONE
- All core pages implemented and functional

### P1 (Important)
- Admin dashboard to view contact submissions
- Email notifications for form submissions (SendGrid/Resend integration)
- Testimonials section
- Team members section with photos

### P2 (Nice to Have)
- Newsletter signup
- FAQ accordion section
- Blog/News section
- Service-specific landing pages
- Live chat integration

## Next Tasks
1. Add admin dashboard for contact submissions
2. Integrate email notifications for new inquiries
3. Add testimonials/reviews section
4. Add team members section with photos
