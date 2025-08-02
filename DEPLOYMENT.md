# Deployment Guide for Tech4All

## 🚀 Production Deployment

### Prerequisites
- Node.js 16+ and npm 8+
- MongoDB 4.4+
- PM2 (for process management)
- Nginx (reverse proxy)

### 1. Environment Setup

```bash
# Clone and setup backend
cd backend
cp .env.example .env
# Edit .env with production values

# Clone and setup frontend
cd ../frontend
cp .env.example .env
# Edit .env with production values
```

### 2. Backend Deployment

```bash
# Install dependencies
npm run setup:production

# Start with PM2
npm run pm2:start

# Check status
pm2 status
pm2 logs tech4all-backend
```

### 3. Frontend Deployment

```bash
# Build for production
npm run build

# Serve with nginx or serve
npx serve -s build -l 3000
```

### 4. Nginx Configuration

```nginx
server {
    listen 80;
    server_name yourdomain.com;

    # Frontend
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    # Backend API
    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### 5. SSL with Let's Encrypt

```bash
sudo certbot --nginx -d yourdomain.com
```

### 6. Monitoring

```bash
# Check application health
curl http://localhost:5000/health

# Monitor processes
pm2 monit

# View logs
pm2 logs tech4all-backend
```

### 7. Updates

```bash
# Update backend
git pull
npm ci --only=production
pm2 restart tech4all-backend

# Update frontend
git pull
npm run build
# Restart frontend service
```

## 🔧 Development Setup

### 1. Backend Development

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with development values
npm run dev
```

### 2. Frontend Development

```bash
cd frontend
npm install
cp .env.example .env
# Edit .env with development values
npm start
```

## 📊 Performance Optimization

### Backend Optimizations
- ✅ Unified news service (removed redundancy)
- ✅ Rate limiting and caching
- ✅ Database indexing
- ✅ Optimized cron schedules
- ✅ Content cleanup automation
- ✅ Error handling and logging

### Frontend Optimizations
- ✅ Service layer abstraction
- ✅ Custom hooks for state management
- ✅ Reusable components
- ✅ Error boundaries
- ✅ Loading states
- ✅ Pagination support

## 🛡️ Security Features

- Helmet.js for security headers
- Rate limiting per IP
- Input validation and sanitization
- JWT authentication
- CORS configuration
- Environment variable validation
- Error message sanitization

## 📈 Monitoring & Maintenance

### Health Checks
- `/health` endpoint for application status
- Database connection monitoring
- Automated content cleanup
- Cron job status tracking

### Logging
- Winston logger with daily rotation
- PM2 process monitoring
- Error tracking and alerts
- Performance metrics

## 🚨 Troubleshooting

### Common Issues

1. **MongoDB Connection Failed**
   ```bash
   # Check MongoDB status
   sudo systemctl status mongod
   # Restart if needed
   sudo systemctl restart mongod
   ```

2. **Port Already in Use**
   ```bash
   # Find process using port
   lsof -i :5000
   # Kill process
   kill -9 <PID>
   ```

3. **News Fetch Failing**
   ```bash
   # Check API keys in .env
   # Verify network connectivity
   # Check rate limits
   ```

### Support
- GitHub Issues: https://github.com/priyadarshini225/tech4all/issues
- Documentation: See README.md files
- Health Check: http://localhost:5000/health
