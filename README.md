# 🎪 SafeBand

**Smart QR Wristbands for Child Safety and Business Promotion in Large Festivals**

SafeBand is a production-ready MERN stack platform designed for festival environments like Medaram Jathara where millions of people gather. It provides child safety via QR wristbands, business promotion through QR scans, and a comprehensive crowd assistance system.

## 🚀 Tech Stack

- **Frontend**: React (Vite) + TailwindCSS v4
- **Backend**: Node.js + Express
- **Database**: MongoDB (Mongoose)
- **Authentication**: JWT with secure httpOnly cookies
- **QR Generation**: Dynamic QR codes using `qrcode` npm package
- **Charts**: Recharts for analytics visualizations
- **Deployment**: Docker + Docker Compose

## 📂 Project Structure

```
project_mini/
├── server/                  # Express backend
│   ├── config/              # Database config
│   ├── controllers/         # Route handlers
│   ├── middleware/           # Auth, validation, rate-limiting
│   ├── models/              # Mongoose schemas
│   ├── routes/              # API route definitions
│   ├── services/            # QR & notification services
│   ├── utils/               # Error handler
│   └── server.js            # Entry point
├── client/                  # React frontend
│   └── src/
│       ├── components/      # Reusable UI components
│       ├── context/         # Auth & Theme providers
│       ├── hooks/           # Custom React hooks
│       ├── pages/           # Page components
│       └── services/        # API service layer
├── docker-compose.yml
└── README.md
```

## 🛠️ Setup & Run

### Prerequisites

- Node.js v18+
- MongoDB (local or Atlas)

### Backend

```bash
cd server
cp .env.example .env   # Edit with your MongoDB URI & JWT secret
npm install
npm run dev
```

### Frontend

```bash
cd client
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` and proxies API requests to `http://localhost:5000`.

### Docker

```bash
docker-compose up --build
```

## 👥 System Roles

| Role               | Capabilities                                               |
| ------------------ | ---------------------------------------------------------- |
| **Super Admin**    | Manage festival, approve businesses, view analytics        |
| **Volunteer**      | Register children, assign QR wristbands, manage statuses   |
| **Business Owner** | Create promotions, manage coupons, view engagement         |
| **Parent**         | Register child, update contacts, receive notifications     |
| **Public User**    | Scan QR, view child safety page, call parent, report found |

## 🔗 API Endpoints

| Method | Endpoint                   | Description                   |
| ------ | -------------------------- | ----------------------------- |
| POST   | `/api/auth/register`       | Register user                 |
| POST   | `/api/auth/login`          | Login                         |
| POST   | `/api/children/register`   | Register child + generate QR  |
| GET    | `/api/children/:id`        | Public child info (QR scan)   |
| PATCH  | `/api/children/:id/status` | Update child status           |
| POST   | `/api/scan/log`            | Log QR scan with geo-location |
| POST   | `/api/business/register`   | Register business             |
| POST   | `/api/promotions/create`   | Create promotion              |
| GET    | `/api/analytics/dashboard` | Dashboard stats               |

## 🔒 Security

- Passwords hashed with bcrypt (12 rounds)
- JWT in httpOnly cookies
- Role-based route protection
- Rate limiting on auth & scan endpoints
- Input validation with express-validator
- Helmet for HTTP security headers

## 📊 Environment Variables

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/safeband
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

## 📄 License

MIT
