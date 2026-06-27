# Diary
Daily Diary is a full-stack diary application to capture personal musings. It features a sleek, glassmorphic UI built with React, Vite, and Tailwind CSS. The backend is powered by Java Spring Boot and a MySQL database for secure data persistence. Includes complete CRUD capabilities for seamless journal management.
Your project structure is looking excellent! You have a clean separation of concerns on both the Java Spring Boot backend and the React Vite frontend.

# 🖋️ Daily Diary

**Daily Diary** is a modern, full-stack web application designed for users to capture, manage, and reflect on their personal musings and daily journal entries.

Built with a robust Java Spring Boot backend and a lightning-fast React (Vite) frontend, this application offers a seamless and responsive user experience with a sleek, glassmorphic UI powered by Tailwind CSS.

## ✨ Features

* **Full CRUD Functionality:** Create, Read, Update, and Delete journal entries.
* **Modern User Interface:** A premium, responsive design featuring glassmorphism, soft shadows, and smooth hover micro-interactions.
* **RESTful API:** A cleanly structured Spring Boot backend following the Controller-Service-Repository pattern.
* **Data Persistence:** Securely syncs and stores journal logs using a relational database (MySQL).
* **State Management:** Efficient frontend state handling with React Hooks.

---

## 🛠️ Tech Stack

### **Frontend**

* **Framework:** React (bootstrapped with Vite)
* **Styling:** Tailwind CSS
* **Routing:** React Router DOM
* **API Client:** Axios (`services/api.js`)

### **Backend**

* **Language:** Java (JDK 17+)
* **Framework:** Spring Boot
* **Data Access:** Spring Data JPA / Hibernate
* **Build Tool:** Maven
* **Database:** MySQL

---

## 📂 Project Structure

The repository is organized into two main directories:

```text
diary-app/
├── backend/                  # Java Spring Boot application
│   ├── src/main/java/...     # Controllers, Models, Repositories, Services, DTOs
│   └── pom.xml               # Maven dependencies
│
└── frontend/                 # React Vite application
    ├── src/
    │   ├── assets/           # Static assets
    │   ├── components/       # Reusable UI components (PostList, CreatePosts, EditPosts)
    │   ├── pages/            # Page layouts (Home)
    │   └── services/         # API integration logic
    ├── package.json          # NPM dependencies
    └── tailwind.config.js    # Tailwind configuration

