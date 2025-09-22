Responsive Dashboard
A modern, fully responsive dashboard built with React and Tailwind CSS with ES 6+ and HTML 5. Features dark/light mode toggle, interactive charts, notifications panel, and order management system.

Project Structure
text
juspay/
├── .vercel/                 # Vercel deployment configuration
├── build/                   # Production build files
├── node_modules/            # Project dependencies
├── public/                  # Public assets
├── src/                     # Source code
│   └── (React components and application code)
├── .gitignore              # Git ignore rules
├── package-lock.json       # Dependency lock file
├── package.json            # Project dependencies and scripts
├── postcss.config.js       # PostCSS configuration
├── README.md               # Project documentation (this file)
└── tailwind.config.js      # Tailwind CSS configuration
Features

🌙 Dark/Light Mode - Toggle between themes

📊 Interactive Charts - Revenue, projections, and sales data visualizations

🔔 Notifications Panel - Slide-in notifications with activities and contacts

📋 Order Management - Comprehensive order list with filtering and search

⚡ Fast Performance - Optimized with React and efficient rendering

🎨 Modern UI - Clean design with Tailwind CSS

Technologies Used
React - Frontend framework

Tailwind CSS - Utility-first CSS framework

Lucide React - Icon library

JavaScript (ES6+) - Programming language

PostCSS - CSS processing tool

Vercel - Deployment platform

Installation
Navigate to the project directory:

bash
cd juspay
Install dependencies (if not already installed):

bash
npm install
Start the development server:

bash
npm start
Open http://localhost:3000 to view it in the browser.

Available Scripts
npm start - Runs the app in development mode

npm run build - Builds the app for production to the build folder

npm test - Launches the test runner

npm run eject - Ejects from Create React App (one-way operation)

Usage
Dashboard View
The main dashboard displays:

Key metrics cards (Customers, Revenue, Orders, Growth)

Projections vs Actuals chart

Revenue chart with comparison

Location-based revenue data

Top selling products and sales distribution

Navigation
Use the sidebar to navigate between different sections

Toggle dark/light mode with the sun/moon icon

Click the bell icon to view notifications

Use the layout icon to switch to order list view

Order Management
The order management system allows you to:

View all orders in a sortable table

Search for specific orders

Filter orders by status

Select multiple orders for batch operations

Paginate through order lists

Customization
Theming
The dashboard supports light and dark modes. You can customize the color scheme by modifying the Tailwind configuration in tailwind.config.js.

Adding New Components
To add new components:

Create a new component in the src/components folder

Import and use it in the main Dashboard component

Style using Tailwind CSS classes

Modifying Charts
Chart data is defined in the respective components. Update the data arrays to customize the displayed information.

Deployment
This project is configured for deployment on Vercel. To deploy:

Push your code to a Git repository

Connect your repository to Vercel

Vercel will automatically deploy your application

Browser Support
This dashboard supports all modern browsers including:

Chrome (latest)

Firefox (latest)

Safari (latest)

Edge (latest)

Contributing
Fork the project

Create your feature branch (git checkout -b feature/AmazingFeature)

Commit your changes (git commit -m 'Add some AmazingFeature')

Push to the branch (git push origin feature/AmazingFeature)

Open a Pull Request

Acknowledgments
Icons by Lucide

UI inspiration from modern dashboard designs

Built with Create React App
