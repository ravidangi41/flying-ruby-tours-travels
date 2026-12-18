✈️ Flying Ruby Tours & Travels

A full-stack travel and tour booking web application built using Node.js and Express.js, featuring domestic and international tour packages, a responsive frontend, and a booking enquiry API.

🌍 Project Overview
https://flyingrubywebaap-afhrg0a8axfyfza5.westus3-01.azurewebsites.net/#india
Flying Ruby Tours & Travels is a travel website designed to showcase tour packages across India and international destinations. Users can explore destinations, view package details, and submit travel enquiries through the booking form.
## Azure Deployment Screenshots

### 1. Website Homepage
![Website Homepage](azure-web-image/web%20app%20main%20page.png)

### 2. Travel Booking Page
![Travel Booking Page](azure-web-image/travel-booking-page.png)

### 3. India Tours
![India Tours](azure-web-image/web-app-india-tours.png)

### 4. World Tours
![World Tours](azure-web-image/web-app-world-tour.png)
🚀 Key Features

- Responsive travel website interface
- Domestic and international tour packages
- Dynamic tour listing through REST API
- Booking enquiry submission
- Backend health-check endpoint
- Node.js and Express.js server
- Cloud deployment on Microsoft Azure
- CI/CD pipeline using Azure DevOps

🛠️ Technology Stack

Category| Technologies
Frontend| HTML, CSS, JavaScript
Backend| Node.js, Express.js
API| REST API
Version Control| Git, GitHub
CI/CD| Azure DevOps Pipelines
Cloud Platform| Microsoft Azure App Service
Deployment| Azure Web App (Linux)

🏗️ Application Architecture

Browser → Frontend (HTML, CSS, JavaScript) → Express.js Backend → REST APIs → Tour Data

📁 Project Structure

flying-ruby/
├── public/
│   └── index.html
├── server.js
├── tours.js
├── package.json
├── package-lock.json
├── azure-pipelines.yml
└── .gitignore

🔌 API Endpoints

Method| Endpoint| Purpose
GET| "/api/health"| Application health check
GET| "/api/tours"| Retrieve tour packages
POST| "/api/bookings"| Submit booking enquiry

💻 Run Locally

1. Clone the repository

git clone https://github.com/ravidangi41/flying-ruby-tours-travels.git

2. Navigate to the project

cd flying-ruby-tours-travels

3. Install dependencies

npm install

4. Start the application

npm start

Open "http://localhost:3000" in your browser.

☁️ Cloud Deployment

The application was deployed to Microsoft Azure App Service (Linux) using an Azure DevOps CI/CD pipeline.

Deployment workflow:

1. Source code maintained in Azure Repos.
2. Build and validation through Azure Pipelines.
3. Deployment package generated.
4. Application deployed to Azure App Service.
5. GitHub repository maintained for source-code sharing.

📌 Future Improvements

- Database integration for persistent booking enquiries
- User authentication and login
- Admin dashboard for managing bookings
- Online payment integration
- Real-time tour availability

👨‍💻 Author

Ravi Dangi

Cloud & DevOps Engineer | Multi-Cloud | Linux | Infrastructure Automation

- GitHub: https://github.com/ravidangi41
- LinkedIn: https://www.linkedin.com/in/ravi-b66874229

---

Built as a hands-on cloud deployment and full-stack development project.
