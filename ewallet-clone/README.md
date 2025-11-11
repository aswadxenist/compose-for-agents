# E-Wallet Clone - Malaysian Super App

A modern, responsive clone of a Malaysian e-wallet/super app interface built with React and Tailwind CSS. This project replicates the UI/UX of popular Malaysian digital wallet applications.

## 🎯 Features

- **Balance Display**: Prominent wallet balance with visibility toggle
- **Country Selector**: Malaysia region selector with flag
- **Quick Actions**: 
  - Add money (Tambah nilai)
  - View transactions (Transaksi)
  - Request payment (Mohon)
  - Cash flow analysis (Aliran tunai)
  - Transfer (Pindah)
  - All cards (Semua kad)

- **Promotional Cards**:
  - Investment opportunities (Jom tambah duit)
  - Rewards program (GOrewards)

- **Featured Services**:
  - Goal City (NEW)
  - BUDI95 Petrol Station (PUMP)
  - EV Charging
  - Travel Online

- **Favorites Section**: Customizable favorite services including:
  - Mobile Reload
  - Insurance
  - CTOS Credit Check
  - International Money Transfer (OVERSEAS)

- **Bottom Navigation**: 5-tab navigation with center action button
  - Home (Utama)
  - Lazada Shopping
  - QR Scan (Center button)
  - GOfinance
  - Near Me

## 🚀 Getting Started

### Prerequisites

- Node.js 14+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
cd ewallet-clone
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

## 🛠️ Technologies Used

- **React 18**: Modern React with hooks
- **Tailwind CSS 3.4.1**: Utility-first CSS framework
- **PostCSS**: CSS processing
- **Create React App**: Project scaffolding

## 📱 Design Features

- **Responsive Layout**: Optimized for mobile-first design
- **Modern UI**: Clean, contemporary interface with smooth gradients
- **Color Scheme**: 
  - Primary Blue: #0066CC
  - Accent Yellow: #FFD700
  - Gradient backgrounds for depth
- **Typography**: System fonts for native feel
- **Icons**: Emoji-based icons for universal compatibility
- **Badges**: NEW, PUMP, OVERSEAS labels for featured items

## 🎨 Component Structure

```
App.js
├── Status Bar (Time, Network, Battery)
├── Header Section
│   ├── Country Selector
│   ├── Profile Avatar
│   ├── Balance Display
│   └── Action Buttons
├── Main Content
│   ├── Quick Actions Grid
│   ├── Promotional Cards
│   ├── Banner Carousel
│   ├── Featured Services (Disyorkan)
│   └── Favorites (Kegemaran Saya)
└── Bottom Navigation
```

## 🔧 Customization

### Changing Colors

Edit `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#0066CC',  // Change primary color
      secondary: '#FFD700', // Change secondary color
    }
  }
}
```

### Modifying Balance

In `App.js`, update the state:
```javascript
const [balance] = useState('4.58'); // Change to your desired balance
```

### Adding Services

Add new service items in the `ServiceItem` component calls:
```javascript
<ServiceItem icon="🎮" label="Gaming" badge="HOT" badgeColor="bg-orange-500" />
```

## 📦 Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## 🌐 Deployment

The app can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

## 📄 License

This is a UI clone project for educational purposes only. Not affiliated with any actual e-wallet service.

## 🤝 Contributing

Feel free to fork this project and customize it for your needs!

## 📸 Screenshots

The application includes:
- Blue gradient header with balance display
- White content cards with rounded corners
- Grid-based service layout
- Fixed bottom navigation
- Smooth scrolling experience

## 🔐 Security Note

This is a frontend UI clone only. No actual payment processing or sensitive data handling is implemented. For production use, implement proper:
- Authentication
- Authorization
- Encryption
- Backend API integration
- Payment gateway integration

## 💡 Future Enhancements

- Add interactive features (button clicks, navigation)
- Implement transaction history
- Add QR code scanner functionality
- Create detailed service pages
- Add animations and transitions
- Implement dark mode
- Add multi-language support

---

Built with ❤️ using React and Tailwind CSS
