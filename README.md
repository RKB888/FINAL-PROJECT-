# GYM FITNESS — Premium Commercial Gym Website

**Live Website:** https://rkb888.github.io/FINAL-PROJECT-/

A modern, responsive commercial gym and fitness website built exclusively with **HTML5**, **CSS3**, and **Vanilla JavaScript** using a sleek black, crimson red, dark grey, and white visual theme.

## Features

- **Sticky Navigation Bar:** Logo, quick links (`Home`, `About Us`, `Services`, `Programs`, `Trainers`, `Membership`, `Contact Us`), `JOIN NOW` CTA, active section highlighting, and responsive mobile drawer menu.
- **Hero Section:** Full-bleed gym background, headline *"BUILD YOUR BODY. TRANSFORM YOUR LIFE."*, action buttons, and animated gym statistics (`500+ Happy Members`, `15+ Expert Trainers`, `10+ Fitness Programs`, `5+ Years Experience`).
- **About Us:** Gym introduction, Mission & Vision cards, equipment/facility highlights, and "Why Choose GYM FITNESS?" section.
- **Our Services:** 8 service cards (`Weight Training`, `Personal Training`, `Cardio Training`, `Muscle Building`, `Weight Loss`, `Strength Training`, `Yoga and Flexibility`, `CrossFit Training`) with interactive **Learn More** detail modals.
- **Fitness Programs:** 5 structured programs (`Beginner Fitness`, `Muscle Building`, `Fat Loss`, `Strength Training`, `Advanced Bodybuilding`) with interactive category filter tabs.
- **Expert Trainers:** Demo trainer profile cards with photos, specialisations, experience, biographies, and social placeholders.
- **Membership Plans:** `BASIC PLAN`, `STANDARD PLAN`, and `PREMIUM PLAN` pricing cards with editable sample prices and interactive `JOIN NOW` plan pre-fill.
- **Interactive BMI Calculator:** Accepts height (`cm`) and weight (`kg`), calculates BMI, displays category (`Underweight`, `Normal weight`, `Overweight`, `Obesity`) on a visual scale, and gives a plain-language recommendation.
- **Testimonials & Gallery:** Fictional member testimonials with star ratings, plus a responsive 6-photo gallery with hover effects and an interactive keyboard-friendly lightbox modal.
- **Contact Us & Footer:** Client-side validated demo contact form, placeholder contact info, opening hours, Google Maps embed placeholder, and full footer.

## Project Structure

```text
gym-fitness-website/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
└── README.md
```

## Customization Notes

- **Prices, Trainers & Testimonials:** Sample prices (`$29`, `$49`, `$79`), trainer profiles, and member testimonials are clearly marked as demo/sample content in `index.html` and can be updated directly.
- **Google Maps:** Replace the `.map-placeholder` block inside `#contact` in `index.html` with your live Google Maps `<iframe>` embed code.
- **Contact Form Backend:** Currently runs client-side validation and displays a demo confirmation message. Connect a backend API or static form provider (e.g., Formspree or EmailJS) to receive live messages.

## Deploying to GitHub Pages

1. Open your GitHub repository **Settings → Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Choose the `main` branch and `/ (root)` folder, then click **Save**.
