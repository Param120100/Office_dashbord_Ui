# SAP Company Dashboard

A full-stack SAP-themed company dashboard application with authentication, built with React and Node.js/Express.

## 🚀 Features

### Authentication
- ✅ Secure JWT-based authentication
- ✅ Login with username/email and password
- ✅ Protected routes
- ✅ Demo accounts for testing

### Dashboard
- 📊 **Statistics Cards**: Revenue, Orders, Users, Tasks with growth indicators
- 📈 **Sales Chart**: Interactive line chart showing monthly sales vs targets
- 🔔 **Activity Feed**: Real-time activity updates with timeline
- 🏆 **Top Products**: Ranking of best-performing products
- 👥 **Team Members**: Team overview with status indicators
- 🎨 **Modern UI**: SAP-inspired design with smooth animations

## 🛠️ Tech Stack

### Frontend
- React 18
- React Router DOM (routing)
- Recharts (data visualization)
- CSS3 (custom styling with CSS variables)

### Backend
- Node.js
- Express.js
- JWT (authentication)
- bcryptjs (password hashing)
- CORS

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Setup Instructions

1. **Install backend dependencies:**
   ```bash
   npm install
   ```

2. **Install frontend dependencies:**
   ```bash
   cd client
   npm install
   cd ..
   ```

## 🚀 Running the Application

### Option 1: Run both servers concurrently (Recommended)
```bash
npm run dev
```

### Option 2: Run servers separately

**Terminal 1 - Backend:**
```bash
npm run server
```

**Terminal 2 - Frontend:**
```bash
npm run client
```

The application will be available at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## 🔐 Demo Accounts

### Admin Account
- **Username**: `admin`
- **Password**: `admin123`
- **Role**: Administrator

### User Account
- **Username**: `user`
- **Password**: `user123`
- **Role**: User

## 📁 Project Structure

```
office_dashboard/
├── client/                 # React frontend
│   ├── public/
│   └── src/
│       ├── components/     # React components
│       │   ├── Login.js
│       │   ├── Dashboard.js
│       │   ├── StatsCard.js
│       │   ├── SalesChart.js
│       │   ├── ActivityFeed.js
│       │   ├── TopProducts.js
│       │   └── TeamMembers.js
│       ├── App.js
│       ├── index.js
│       └── index.css
├── server/                 # Express backend
│   ├── routes/
│   │   ├── auth.js        # Authentication routes
│   │   └── dashboard.js   # Dashboard data routes
│   ├── middleware/
│   │   └── auth.js        # JWT middleware
│   └── index.js           # Server entry point
├── .env                    # Environment variables
├── package.json
└── README.md
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Dashboard (Protected)
- `GET /api/dashboard/stats` - Dashboard statistics
- `GET /api/dashboard/activities` - Recent activities
- `GET /api/dashboard/sales` - Sales data
- `GET /api/dashboard/products` - Top products
- `GET /api/dashboard/team` - Team members
- `GET /api/dashboard/notifications` - User notifications

## 🎨 Design Features

- **SAP Color Palette**: Professional blue, gold, and gradient themes
- **Glassmorphism**: Modern frosted glass effects
- **Smooth Animations**: Fade-in, slide-in, and hover effects
- **Responsive Design**: Mobile-first approach
- **Interactive Charts**: Real-time data visualization
- **Status Indicators**: Online/offline/away states
- **Gradient Backgrounds**: Dynamic animated orbs

## 🔒 Security

- JWT token-based authentication
- Password hashing with bcryptjs
- Protected API routes
- HTTP-only considerations for production
- CORS enabled for development

## 🚧 Future Enhancements

- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] Real-time updates with WebSockets
- [ ] User profile management
- [ ] Advanced analytics
- [ ] Export reports (PDF/Excel)
- [ ] Dark mode toggle
- [ ] Email notifications
- [ ] Multi-language support

## 📝 Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000
JWT_SECRET=your_jwt_secret_key_change_this_in_production
NODE_ENV=development
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 👨‍💻 Author

Created with ❤️ for SAP-themed enterprise applications

## 🙏 Acknowledgments

- SAP for design inspiration
- React team for the amazing framework
- Recharts for beautiful charts
- The open-source community

---

**Note**: This is a demo application. For production use, implement proper database integration, enhanced security measures, and environment-specific configurations.
