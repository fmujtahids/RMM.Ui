# 🍽️ Restaurant Menu Management System

A full-stack Restaurant Menu Management System built using **React**, **ASP.NET Core Web API**, **Entity Framework Core**, and **SQL Server**.

The application provides a clean and responsive interface for managing restaurant menu items, including creating, viewing, updating, deleting, searching, and managing menu item images.

---

## 📸 UI Preview

### 🏠 Home Page

![Home Page](Screenshots/home.png)

---

### 🔐 Login Page

![Login Page](Screenshots/login.png)

---

### 📋 Menu Management

![Menu Management](Screenshots/Mainpage.png)

---

### 👁️ Menu Item Details

![Menu Item Details](Screenshots/View.png)

---

# ✨ Features

## 🔐 Authentication

- User login
- Authentication-ready application structure
- Protected application pages

## 🍽️ Menu Management

- Create new menu items
- View all menu items
- View individual menu item details
- Edit existing menu items
- Delete menu items
- Search menu items
- Filter menu items

## 🖼️ Image Management

- Upload menu item images
- JPG, JPEG, PNG and WEBP support
- Maximum image size validation
- Image preview before uploading
- Automatically stores uploaded images
- Replace existing image when updating
- Keep existing image when no new image is selected
- Delete associated image when menu item is deleted

## 🎨 User Interface

- Responsive Bootstrap design
- Clean corporate-style interface
- Responsive menu table
- Menu item details page
- Create/Edit form
- Form validation
- Loading indicators
- Success messages
- Error handling
- Search functionality

---

# 🛠️ Technologies Used

## Frontend

- React
- JavaScript
- React Router
- Bootstrap
- Bootstrap Icons
- Fetch API
- Vite

## Backend

- C#
- ASP.NET Core Web API
- Entity Framework Core
- SQL Server
- REST API
- Repository Pattern
- Clean Architecture

---

# 🏗️ Project Architecture

The backend follows a Clean Architecture approach.

```text
RMM
│
├── RMM.API
│   └── Controllers
│
├── RMM.Application
│   ├── Interfaces
│   └── Services
│
├── RMM.Core
│   └── Entities
│
└── RMM.Infrastructure
    ├── Data
    └── Repositories


**Architecture Flow
**

React Frontend
      │
      │ HTTP / REST API
      ▼
ASP.NET Core Web API
      │
      ▼
Application Layer
      │
      ▼
Infrastructure Layer
      │
      ▼
Entity Framework Core
      │
      ▼
SQL Server


🔄 Application Workflow
Create Menu Item
React Form
     ↓
FormData
     ↓
ASP.NET Core API
     ↓
Model Validation
     ↓
Image Service
     ↓
Repository
     ↓
SQL Server

Update Menu Item
Existing Menu Item
        ↓
Edit Form
        ↓
Update API
        ↓
Check Image
     ↙       ↘
   New       No New Image
   Image          ↓
     ↓       Keep Existing
Delete Old       Image
Image
     ↘          ↙
       Database
           ↓
        Updated

Delete Menu Item
Delete Request
      ↓
Find Menu Item
      ↓
Delete Associated Image
      ↓
Delete Database Record
      ↓
Save Changes
      ↓
Success

📱 Application Pages
| Page               | Description                         |
| ------------------ | ----------------------------------- |
| 🏠 Home            | Application landing page            |
| 🔐 Login           | User authentication                 |
| 📋 Menu Management | View and manage menu items          |
| ➕ Add Menu Item    | Create a new menu item              |
| ✏️ Edit Menu Item  | Update an existing menu item        |
| 👁️ View Details   | View complete menu item information |


🔌 API Endpoints
| Method | Endpoint         | Description         |
| ------ | ---------------- | ------------------- |
| GET    | `/api/Menu`      | Get all menu items  |
| GET    | `/api/Menu/{id}` | Get menu item by ID |
| POST   | `/api/Menu`      | Create a menu item  |
| PUT    | `/api/Menu/{id}` | Update a menu item  |
| DELETE | `/api/Menu/{id}` | Delete a menu item  |


🗄️ Database
The application uses SQL Server with Entity Framework Core.
A menu item contains:
MenuItem
│
├── Id
├── Name
├── Category
├── Description
├── Price
└── Image

🚀 Getting Started
Prerequisites
Make sure you have the following installed:
.NET SDK
Node.js
npm
SQL Server
Git

1. Clone the Repository
git clone YOUR_GITHUB_REPOSITORY_URL
Then navigate into the project:
cd RMM
⚙️ Backend Setup
Navigate to the API project:
cd RMM.API
Restore the .NET dependencies:
dotnet restore

Configure SQL Server
Update your database connection string in:
appsettings.json
Example:
{
  "ConnectionStrings": {
    "DefaultConnection": "YOUR_SQL_SERVER_CONNECTION_STRING"
  }
}
Apply Database Migrations
Run:
dotnet ef database update

Start the API
Run:
dotnet run
The ASP.NET Core API will start using the configured development URL.
⚛️ Frontend Setup
Navigate to your React application:
cd your-react-project
Install dependencies:
npm install
Start the Vite development server:
npm run dev
The React application will then be available at the URL provided by Vite.

🖼️ Image Upload
Menu item images are uploaded from React using FormData.
Example:
const formData = new FormData();

formData.append("Name", menuItem.name);
formData.append("Category", menuItem.category);
formData.append("Description", menuItem.description);
formData.append("Price", menuItem.price);

if (menuItem.image) {
    formData.append("Image", menuItem.image);
}

The ASP.NET Core API receives the multipart form data and processes the image.
Supported formats:
.jpg
.jpeg
.png
.webp

🔎 Search
The menu management page includes client-side search functionality.
Users can search menu items by:
Item name
Category
Description

✅ Validation
The application validates:
Required menu item name
Required category
Valid price
Supported image formats
Maximum image size
Invalid menu item IDs
API errors
Database errors
The frontend also provides:
Loading states
Success messages
Error messages
Form validation


🎯 Future Improvements
Possible future improvements include:
Role-based authorization
Admin and user permissions
Pagination
Advanced filtering
Menu availability management
Cloud image storage
Image optimization
Restaurant order management
Dashboard analytics
Sales reporting
AI-powered menu recommendations

📚 What This Project Demonstrates
This project demonstrates practical full-stack development skills including:
React development
Component-based UI design
React Router
REST API integration
ASP.NET Core Web API
C#
Entity Framework Core
SQL Server
Clean Architecture
Repository Pattern
CRUD operations
File uploads
Image management
FormData
Client-side validation
API error handling
Responsive UI design
Git and GitHub

👨‍💻 Developer
Furqaan
Full-Stack Developer
Technologies
C# | ASP.NET Core | React | JavaScript | Entity Framework Core | SQL Server

⭐ If you found this project useful, feel free to explore the source code and provide feedback.

### Your GitHub structure should look like this

```text
RMM/
│
├── README.md
│
├── screenshots/
│   ├── home.png
│   ├── login.png
│   ├── menu-table.png
│   └── view-details.png
│
├── RMM.API/
├── RMM.Application/
├── RMM.Core/
├── RMM.Infrastructure/
└── ...

