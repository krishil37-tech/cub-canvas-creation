# Architecture
- Keep the student-achievement announcement in its own component because its dismissal and reduced-motion behavior are independent of the existing marquee.
- Keep public `site_content` reads limited to visitor-facing sections; contact notification-email settings remain administrator-only.
- Public admissions, inquiry, and chatbot logging inserts remain available to visitors but must validate their expected fields and initial statuses.