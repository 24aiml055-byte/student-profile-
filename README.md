# Advanced Web Development Frameworks (ITUE301)
## Practical 2: State Management and Routing in React

**Student Name:** Vidhin Sagpariya  
**Repository:** [student-profile-](https://github.com/24aiml055-byte/student-profile-)

---

## 📌 Project Overview
This repository contains the portfolio web application built and extended for **Practical 1** and **Practical 2** of the Advanced Web Development Frameworks course.

- **Practical 1**: Single-page portfolio structured using modular, reusable React components (`Header`, `About`, `Skills`, `Projects`, `Footer`, `NavBar`) with props.
- **Practical 2**: Multi-page Single Page Application (SPA) navigation using **React Router v6** and reactive state management using the **`useState`** hook.

---

## 🚀 Key Features Implemented in Practical 2

1. **Client-Side Navigation (React Router v6)**
   - Configured `<BrowserRouter>` in `main.jsx`.
   - Defined `<Routes>` in `App.jsx`:
     - `/` ➜ `Home.jsx` (Header, About, Skills)
     - `/projects` ➜ `Projects.jsx` (Project cards & descriptions)
     - `/contact` ➜ `Contact.jsx` (Controlled contact form)
     - `*` ➜ `NotFound.jsx` (Custom 404 error component)
   - Replaced all `<a>` tags with React Router `<NavLink>` components to guarantee zero full page reloads.

2. **Reactive State Management (`useState`)**
   - **Controlled Form Inputs (`Contact.jsx`)**: Captures user name, email, and message in real time.
   - **Live Character Counter (`Contact.jsx`)**: Dynamically calculates and displays the message character count (`message.length`) as the user types.
   - **UI Element Visibility Toggle (`Contact.jsx`)**: Toggles a help/info tooltip box using a dedicated `useState` boolean.
   - **Dark / Light Mode Toggle (`App.jsx`)**: Toggles application themes dynamically by switching root CSS class (`dark-theme`), persisting theme state.

3. **Supplementary Enhancements**
   - Custom 404 Not Found error page for unmapped routes with a "Back to Home" button.
   - CSS custom design tokens for light and dark modes.

---

## 🛠️ Tech Stack & Dependencies
- **Library**: React 19 / Vite
- **Routing**: `react-router-dom` v6
- **State Management**: React Hooks (`useState`, `useEffect`)
- **Styling**: Vanilla CSS with CSS Variables / Dark Theme

---

## ⚡ How to Run Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/24aiml055-byte/student-profile-.git
   cd student-profile-
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. Open `http://localhost:5173` in your browser.
