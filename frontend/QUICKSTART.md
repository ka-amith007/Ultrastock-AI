# 🎯 Quick Start Guide - UltraStock AI Frontend

## Installation & Setup (5 minutes)

### Step 1: Install Dependencies
Open PowerShell in the frontend directory and run:

```powershell
cd frontend
npm install
```

This will install all required packages:
- React & React DOM
- React Router for navigation
- Recharts for charts
- Tailwind CSS for styling
- Lucide React for icons
- And more...

### Step 2: Start Development Server

```powershell
npm run dev
```

The app will open at: **http://localhost:3000**

### Step 3: Login

Use any email and password to login (demo mode):
- Email: `demo@example.com`
- Password: `password`

## 📸 What You'll See

### 1. Login Page (`/login`)
- Modern gradient background
- Animated elements
- Email/password fields
- Remember me option

### 2. Dashboard (`/dashboard`)
- Portfolio statistics cards
- Market overview chart
- Stock watchlist
- Market movers

### 3. Analytics (`/analytics`)
- Monthly performance charts
- Sector allocation pie chart
- RSI indicator
- Technical indicators table

### 4. Predictions (`/predictions`)
- 7-day price forecasts
- AI confidence scores
- Stock recommendations
- Interactive forecast charts

### 5. AI Analyst (`/ai-analyst`)
- Chat interface with AI
- Real-time responses
- Quick question suggestions
- Stock analysis insights

## 🎨 Customization

### Change Theme Colors
Edit `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        500: '#your-color-here',
        600: '#your-color-here',
        // ...
      }
    }
  }
}
```

### Change Port
Edit `vite.config.js`:

```javascript
server: {
  port: 3001  // Change to any port
}
```

### Connect to Real Backend
Edit `vite.config.js`:

```javascript
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:8501',  // Your backend URL
      changeOrigin: true,
    }
  }
}
```

## 🔑 Key Features

### Responsive Design
✅ Works on desktop, tablet, and mobile
✅ Hamburger menu for mobile navigation
✅ Touch-friendly interface

### Modern UI/UX
✅ Smooth animations
✅ Glass morphism effects
✅ Gradient backgrounds
✅ Interactive hover states
✅ Loading states

### Accessibility
✅ Keyboard navigation
✅ ARIA labels
✅ High contrast ratios
✅ Semantic HTML

## 🚀 Production Build

```powershell
npm run build
```

Output will be in the `dist/` folder.

To preview the production build:

```powershell
npm run preview
```

## 📦 Project Size

- **Development**: ~500MB (with node_modules)
- **Production Build**: ~400KB (gzipped)
- **Load Time**: < 2 seconds

## 🔧 Troubleshooting

### Problem: "Module not found"
**Solution**: Run `npm install` again

### Problem: "Port 3000 already in use"
**Solution**: 
```powershell
# Kill the process or change port in vite.config.js
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Problem: Styles not loading
**Solution**: Restart dev server with `Ctrl+C` then `npm run dev`

### Problem: Charts not displaying
**Solution**: Check browser console for errors, ensure Recharts is installed

## 📱 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ⚠️ IE11 (not supported)

## 🎓 Learning Resources

### React
- [React Docs](https://react.dev)
- [React Router](https://reactrouter.com)

### Tailwind CSS
- [Tailwind Docs](https://tailwindcss.com)
- [Tailwind UI](https://tailwindui.com)

### Recharts
- [Recharts Docs](https://recharts.org)

## 💡 Tips

1. **Hot Reload**: Changes auto-refresh in browser
2. **Component Preview**: Install React DevTools extension
3. **Tailwind IntelliSense**: Install VS Code extension for autocomplete
4. **Console Logs**: Open DevTools (F12) to see logs

## 🎯 Next Steps

1. ✅ Install and run the frontend
2. 🔄 Connect to your Python backend
3. 🎨 Customize colors and branding
4. 📊 Add real stock data API
5. 🚀 Deploy to production

## 📞 Need Help?

- Check `README.md` for detailed docs
- Review component code for examples
- Test with demo data first
- Use browser DevTools for debugging

---

**Enjoy building with UltraStock AI! 🚀**
