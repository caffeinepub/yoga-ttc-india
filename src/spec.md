# Specification

## Summary
**Goal:** Build a public directory website for yoga teacher training schools in India, with searchable/filterable listings, school detail pages, basic informational pages, a consistent yoga-appropriate theme, and seeded example data.

**Planned changes:**
- Create frontend pages: Home, Schools Directory, School Detail, About, Contact, with top-level navigation across the site.
- Implement Schools Directory listing UI with client-side search by name, filters for program hours (100/200/300/500), and basic sorting (e.g., name A–Z), showing each school’s offered hour programs.
- Implement School Detail page showing full school profile (name, city/state location in India, description, programs offered, website/contact if present) and handling missing optional fields gracefully.
- Build a single-canister Motoko backend model for schools (India location fields + offered program hours set) with endpoints to list schools, get by id, and filter by hour(s) + name search.
- Seed the backend with several example India-based schools spanning a mix of 100/200/300/500 hour offerings.
- Apply a coherent visual theme (colors/typography/spacing/components) suitable for a yoga/training directory, avoiding blue/purple as primary colors.
- Add generated static images under `frontend/public/assets/generated` and render them in the Home page and/or shared layout (e.g., header/logo + hero/banner).

**User-visible outcome:** Users can browse an India yoga TTC schools directory, search and filter by certification hours, view detailed school profiles, navigate Home/About/Contact pages, and submit a basic contact form that confirms submission without sending email.
