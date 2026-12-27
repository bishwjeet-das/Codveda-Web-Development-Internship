# Personal Portfolio Website

A responsive personal portfolio website developed as part of my **Codveda Technology Web Development Internship – Level 1**.

## About the Project

This portfolio website showcases my technical skills, personal projects, and contact information. It is designed to provide a professional online presence and help recruiters and developers explore my work.

## Features

- Responsive design for desktop and mobile devices.
- Profile-focused hero section.
- About Me section.
- Technical Skills showcase.
- Featured Projects section.
- Interactive project details modals.
- Contact information and functional contact form.
- Interactive mobile navigation menu.
- Client-side form validation.
- Keyboard-accessible project modals.
- Electric blue accent theme with a dark background.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Formspree (contact form integration)

## JavaScript Functionality

JavaScript is used to add interactivity and improve the user experience.

### 1. Mobile Navigation

- Toggles the mobile navigation menu when the menu button is clicked.
- Updates the menu button icon.
- Automatically closes the navigation menu after selecting a link.
- Updates the `aria-expanded` attribute for accessibility.

### 2. Project Details Modal

- Opens a project-specific modal when the user clicks the **View Details** button.
- Dynamically displays the project title, description and technology tags.
- Supports closing through the close button, outside click and Escape key.
- Implements keyboard focus management to keep focus inside the modal.
- Restores keyboard focus to the button that opened the modal.

### 3. Contact Form Validation

- Validates the user's name, email address and message.
- Checks for a valid email format.
- Prevents submission when the input is invalid.
- Displays appropriate validation and submission messages.

### 4. Contact Form Integration

- Uses Formspree to handle contact form submissions.
- Sends form data asynchronously using the Fetch API.
- Displays success and error messages.
- Resets the form after successful submission.

## Featured Projects

### 1. AGNINETRA – Industrial Fire Detection Platform

An AI-based platform for detecting and classifying industrial fires and persistent thermal sources using NASA FIRMS, OpenStreetMap and satellite data.

**Technologies:** React, Node.js, FastAPI, PostgreSQL, Leaflet, GIS.

- [GitHub Repository](https://github.com/bishwjeet-das/-Disaster-Management)
- [Live Demo](https://thermal-intelligence-platform.onrender.com)

### 2. Smart E-Waste Management System

A web-based platform designed to streamline electronic waste management and encourage responsible e-waste collection and disposal.

**Technologies:** HTML, CSS, JavaScript.

- [GitHub Repository](https://github.com/bishwjeet-das/EcoTrack)

## Project Screenshots

### Desktop View

![Desktop Portfolio](screenshots/Desktop.png)

### Mobile View

![Mobile Portfolio](screenshots/mobile.png)

### Project Details Modal

![Project Details Modal](screenshots/project-modal.png)

### Contact Form Validation

![Contact Form Validation](screenshots/form-validation.png)

## Project Structure

```text
portfolio/
├── assets/
│   ├── icons/
│   └── images/
├── css/
│   └── style.css
├── js/
│   └── script.js
├── screenshots/
│   ├── desktop.png
│   └── mobile.png
├── index.html
└── README.md
```

## Author

**Bishwjeet Das**

- Email: bis51991214@gmail.com
- GitHub: [bishwjeet-das](https://github.com/bishwjeet-das)

---

Developed as part of the Codveda Technology Web Development Internship.
