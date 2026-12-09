# 💼 CareerConnect

A full-stack job portal built with **React**, **Node.js**, **Express** and **MongoDB**. Browse jobs, search and filter them, view job details, and sign up or log in with JWT authentication.

🔗 **Live Demo:** [https://careerconnect-js.vercel.app/](https://careerconnect-js.vercel.app/)

🔗 **API:** [https://career-connect-backend-169o.onrender.com/api/jobs](https://career-connect-backend-169o.onrender.com/api/jobs)

📦 **Backend repo:** [career-connect-backend](https://github.com/jaspreetsingh06/career-connect-backend)

> ⏳ The backend is hosted on a free tier and may take up to a minute to wake up on the first load.

![Home](./screenshots/home.png)

## ✨ Features

- **Jobs from a real database:** listings are served by a REST API backed by MongoDB
- **Live search** by job title or company name
- **Combined filters:** Job type and Experience work together with search
- **Job details page** with dynamic routing (`/jobs/:id`) and a "Job not found" fallback
- **Authentication:** signup and login with form validation, bcrypt-hashed passwords and JWT
- **Auth state with Context API:** the navbar shows the user's name and a logout button, and the session survives a refresh
- **Loading and error states** for every API call
- **Responsive UI** with a hamburger menu on mobile and a sticky navbar
- **Logo fallback:** companies without a logo show their first letter in a circle

## 🛠️ Tech Stack

**Frontend:** React (Vite), Tailwind CSS v4, React Router, Context API

**Backend:** Node.js, Express, MongoDB (Atlas), Mongoose, JWT, bcryptjs

**Deployment:** Vercel (frontend), Render (backend), MongoDB Atlas (database)

## 🧠 Concepts Used

- `useState`, `useEffect` and `useContext`
- Fetching data with `fetch` and `async/await`, with `try/catch/finally`
- Controlled forms and client-side validation
- Dynamic routing with `useParams`, and navigation with `useNavigate`
- Global auth state with Context API (`AuthProvider`, `useAuth`)
- Combined filtering with `filter`, `&&` and `||`
- JWT authentication flow: signup, login, token stored in localStorage
- Environment variables with `VITE_API_URL`
- SPA deployment with a `vercel.json` rewrite so deep links work on refresh

## 🚀 Getting Started

```bash
# Clone the repository
git clone https://github.com/jaspreetsingh06/career-connect-app.git
cd career-connect-app

# Install dependencies
npm install
```

Create a `.env` file in the project root:

```
VITE_API_URL=http://localhost:5000
```

```bash
# Start the development server
npm run dev
```

You also need the backend running locally. See the [backend repo](https://github.com/jaspreetsingh06/career-connect-backend) for setup.

## 📁 Project Structure

```
career-connect-app/
├── src/
│   ├── components/
│   │   ├── Card.jsx
│   │   └── Navbar.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Jobs.jsx
│   │   ├── JobDetails.jsx
│   │   ├── Login.jsx
│   │   └── SignUp.jsx
│   ├── App.jsx
│   └── main.jsx
├── screenshots/
├── vercel.json
└── package.json
```

## 🔄 How It Works

1. The React app fetches jobs from the Express API (`GET /api/jobs`) on page load.
2. Search and filters run in the browser on the fetched list.
3. On signup, the API hashes the password with bcrypt and saves the user in MongoDB.
4. On login, the API verifies the password and returns a signed JWT.
5. The token and user are stored in localStorage and shared through `AuthContext`.

## 📸 Screenshots

| Jobs (Desktop) | Job Details | Mobile |
|---|---|---|
| ![Jobs](./screenshots/jobs.png) | ![Details](./screenshots/details.png) | ![Mobile](./screenshots/mobile.png) |

## ⚠️ Known Limitations

- Jobs are seeded sample data, not real listings
- The Save and Apply buttons on cards are UI only for now
- Search and filters run on the client after fetching all jobs
- The JWT is stored in localStorage (an httpOnly cookie would be more secure)

## 🔮 Roadmap

- [ ] Save jobs (protected API route plus a Saved Jobs page)
- [ ] Apply to jobs and track applications
- [ ] Recruiters can post jobs
- [ ] Server-side search, filtering and pagination
- [ ] httpOnly cookie authentication
- [ ] Connect the Home page search to the Jobs page

## 👤 Author

**Jaspreet Singh**

GitHub: [@jaspreetsingh06](https://github.com/jaspreetsingh06)
