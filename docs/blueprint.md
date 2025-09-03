# **App Name**: Hady's Hub

## Core Features:

- Profile Display: Displays Hady's personal information, including name, title, photo, and contact details.
- Dynamic Bio: Renders Hady's biography from Firestore, allowing easy content updates. Support Markdown formatting for a rich text experience.
- Interactive Portfolio: Showcases projects with titles, descriptions, technologies, and links. Embed video and PDF previews, all pulled dynamically from Firestore.
- Experience Timeline: Presents work experience, volunteer roles, and education in a clear, chronological order fetched from Firestore.
- Contact Form: A simple contact form that saves messages to a Firestore collection for later review.
- CV Insights Tool: Allows admins to upload a CV in PDF format and then, uses generative AI to generate the 'profile/hady' document with name, email, phone, education blocks, experience blocks and skills
- Dynamic nav: Generate a navigation with anchor links based on the section on the home page.

## Style Guidelines:

- Primary color: Light, desaturated cyan (#A7C8D9) for a calm and professional feel.
- Background color: Very light cyan (#F0F8FF). Background of same hue as primary, but desaturated almost to white.
- Accent color: A more saturated blue (#74A9C7) as a complement to the primary, useful for buttons and links.
- Body and headline font: 'Inter', sans-serif. A clean, readable system font as per the user's request.
- Note: currently only Google Fonts are supported.
- Modern, clean layout, mobile-first, accessible, single-page design. Use rounded cards for content blocks and ensure good contrast.
- Use simple, consistent icons for contact details and section navigation.