# 🍽️ Restaurant Menu Management System

A full-stack Restaurant Menu Management System built using **React**, **ASP.NET Core Web API**, **Entity Framework Core**, and **SQL Server**.

The application provides a clean and responsive interface for managing restaurant menu items, including creating, viewing, updating, deleting, searching, and managing menu item images.

---

## 📸 UI Preview

### 🏠 Home Page

![Home Page](screenshots/home.png)

---

### 🔐 Login Page

![Login Page](screenshots/login.png)

---

### 📋 Menu Management

![Menu Management](screenshots/menu-table.png)

---

### 👁️ Menu Item Details

![Menu Item Details](screenshots/view-details.png)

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
