# FoodieRest – Restaurant Landing Page

A responsive restaurant landing page built with HTML5, CSS3, Bootstrap 5, and JavaScript. The website presents the restaurant, highlights popular dishes, displays the food menu, shares customer reviews, and provides contact and table-reservation information.

## Live Website

https://L-sandeepa.github.io/foodierest-restaurant-website/

## Preview

FoodieRest is designed as a single-page restaurant website with a warm, modern visual style.

## Features

- Responsive navigation bar with section links
- Hero section with restaurant introduction and call-to-action buttons
- About Us section with restaurant information and key features
- Popular dishes carousel powered by Splide.js
- Food menu with category tabs:
  - All
  - Breakfast
  - Lunch
  - Dinner
  - Drinks
- Customer reviews section
- Contact information and table-reservation form UI
- Footer with social media icons
- Responsive layout for desktop, tablet, and mobile screens
- Wishlist buttons on popular dish cards (client-side icon toggle)

## Technologies Used

| Technology / Library | Purpose |
| --- | --- |
| HTML5 | Website structure |
| CSS3 | Custom styling and responsive design |
| Bootstrap 5.3.3 | Responsive layout and UI components |
| Bootstrap Icons 1.13.1 | Interface icons |
| JavaScript | Interactive website behavior |
| Splide.js 4.1.4 | Popular dishes carousel |
| Google Fonts – Playfair Display | Heading typography |

Bootstrap, Bootstrap Icons, and Splide.js are loaded using CDN links. The Playfair Display font is loaded from Google Fonts.

## Project Structure

```text
foodierest-restaurant-website/
├── index.html
├── README.md
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    └── images/
        ├── hero.jpg
        ├── about-us.jpg
        ├── menu-1.jpg
        ├── menu-2.jpg
        ├── menu-3.jpg
        ├── menu-4.jpg
        ├── menu-5.jpg
        ├── menu-6.jpg
        ├── menu-7.jpg
        ├── popular-dish-1.jpg
        ├── popular-dish-2.jpg
        ├── popular-dish-3.jpg
        ├── popular-dish-4.jpg
        ├── popular-dish-5.jpg
        ├── popular-dish-6.jpg
        └── customers/
            ├── kasun.jpg
            ├── nimali.jpg
            └── saduni.jpg
```

## Run Locally

No build tools or package installation are required.

1. Clone or download this repository.
2. Open the project folder.
3. Open `index.html` in your web browser.

For a better development experience, open the folder in Visual Studio Code and use the Live Server extension.

## Customization

- Update page content and sections in `index.html`.
- Change colors, spacing, layout, and responsive styles in `assets/css/style.css`.
- Edit the carousel and wishlist button behavior in `assets/js/script.js`.
- Replace the images in `assets/images/` while keeping the filenames, or update the corresponding image paths in `index.html`.

## Important Notes

- This is a frontend-only demonstration project.
- The reservation form is currently a user-interface form only. It does not submit or store bookings because no backend or form-processing service is connected.
- The footer social icons currently link to the respective social media home pages. Replace these URLs with the restaurant's actual profile links when available.
- The menu, dish names, prices, contact details, and customer reviews are sample website content and can be customized.

## Deployment

This project is deployed using **GitHub Pages**.

To publish updates:

1. Make and test your changes locally.
2. Commit the changed files to the `main` branch.
3. Push the commit to GitHub.
4. GitHub Pages will publish the updated static website after deployment completes.

## Author

**Lakshitha Sandeepa**
