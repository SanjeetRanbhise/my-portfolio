# Certificates & Achievements

## Section Overview
Create a professional Certificates & Achievements section showcasing my completed certifications, examinations, workshops, and technical learning achievements.

## Certificate Categories

Organize certificates into these categories:

1. **Programming & Development**
   - Programming certifications
   - JavaScript Global Certification (Certiport)
   - Other programming-related certificates

2. **Cybersecurity**
   - *(No verified certificate PDF currently in `assets/certificates/`. NSDC Cybersecurity Examination is withheld until its result or certificate is verified. Do not render an empty category tab.)*

3. **Cloud & Technology**
   - AWS-related certifications
   - Cloud computing and technology learning certificates

4. **Workshops & Events**
   - WordCamp participation certificates
   - AWS community events
   - Technical workshops and seminars
   - Hackathon participation certificates

5. **Other Achievements**
   - Any additional verified certificates or achievements.

## Functional Requirements

- Automatically identify and organize available certificate files from the assets/certificates/ directory.
- Generate a structured certificate inventory using the actual files.
- Do not create fictional certificates, titles, issuing organizations, dates, or credential IDs.
- Display certificate title, issuing organization, issue date, and credential ID only when this information is available.
- Provide category-based filtering.
- Include a search option to find certificates by title or issuing organization.
- Display certificates in a clean, responsive card layout.
- Allow visitors to preview certificates in a larger view.
- Provide an option to download the original certificate file.
- Support PDF and image formats.
- Show a suitable fallback when certificate details or dates are unavailable.
- Make the section easy to update when new certificates are added.

## Design Direction

- Professional developer portfolio aesthetic.
- Clean cards with subtle hover animations.
- Consistent spacing and typography.
- Avoid excessive decoration.
- Use subtle Naruto-inspired design details only where they fit the overall portfolio.
- Ensure the section works well on mobile, tablet, and desktop.

## Important Rules

- Only display certificates whose files actually exist.
- Never generate fake certificate previews.
- Do not confuse event photographs with certificates.
- Keep workshops and participation certificates separate from formal professional certifications where appropriate.
- Do not display empty categories.
- Keep the section maintainable and easy to expand.