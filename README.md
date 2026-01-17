# HRMS Lite

## Project Overview
HRMS Lite is a lightweight Human Resource Management System that allows administrators to manage employee records and track daily attendance. The system provides a dashboard with summaries, individual employee attendance reports, and allows marking attendance efficiently.

## Features
- Add, view, and manage employees.
- Mark attendance for employees (Present / Absent).
- View attendance reports with filters (Employee, Month, Year).
- Dashboard with overall summary and employee-wise attendance.
- Responsive and modern UI built with React.
- REST API backend built with Django REST Framework.

## Tech Stack
- **Frontend:** React, Vite, Tailwind CSS, Axios, React Router DOM
- **Backend:** Django, Django REST Framework
- **Database:** SQLite (for development) / can be switched to Postgres or MySQL for production
- **Hosting:** Vercel (Frontend), Render (Backend)
- **Other:** CORS Headers, Whitenoise for static files

## Project Structure
hrms/
├── core/ # Django app (models, serializers, views)
├── hrms/ # Django project settings
├── db.sqlite3 # SQLite database (development)
├── manage.py
frontend/
├── src/
│ ├── api/ # Axios API configuration
│ ├── components/ # Reusable React components
│ ├── pages/ # React pages
│ └── App.jsx
├── vite.config.js
└── package.json


## Steps to Run Locally

### Backend (Django)
1. Clone the repository:  
   ```bash
   git clone <hrms-assessment-backend>
   cd hrms-assessment-backend
   ```
2.Create a virtual environment and activate it:
 ```bash
    pip install virtualenv
    virtualenv venv
    cd venv/Scripts
    activate
    cd ..
    cd ..
 ```
3. Install required libraries
```bash
pip install -r requirements.txt
```
4.Make migrations 
```bash
python manage.py migrate
```
5.Run server
```bash
python manage.py runserver
```
6.Clone frontend repostiory
```bash 
   git clone <hrms-assessment-frontend>
   cd frontend
```
7.Install dependencies
  ```bash
npm install
```
8.Start Development Server:
```bash
npm run dev
```
## Assumptions / Limitations
1.Authentication: Temporary setup allows all users to add and read data (no auth). Recommended to enable authentication for production.

2.Database: Using SQLite for development. For production, migrate to a more robust database.

3.CORS: Frontend URLs must be added in CORS_ALLOWED_ORIGINS in settings.py

## Deployment

Frontend: Hosted on Vercel

Backend: Hosted on Render

Environment variables and CORS must be configured properly for production.
  
