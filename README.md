# ShopKart

ShopKart is a full-stack e-commerce project built with a React frontend and a Django backend. It implements the assignment brief from `django_ecommerce_project.pdf` using a REST API instead of Django templates while keeping the same core features: products, categories, search, authentication, profile management, cart, checkout, orders, and custom admin tools.

## Stack

- Frontend: React + Vite
- Backend: Django + Django REST Framework
- Auth: DRF token authentication
- Database: SQLite

## Project structure

- `backend/` Django project and API
- `frontend/` React storefront
- `requirements.txt` backend dependencies

## Backend setup

```bash
cd backend
python3 -m pip install -r ../requirements.txt
python3 manage.py migrate
python3 manage.py loaddata sample_products
python3 manage.py createsuperuser
python3 manage.py runserver
```

Sample data fixture lives at `backend/store/fixtures/sample_products.json`.

## Frontend setup

```bash
cd frontend
npm install
npm run dev
```

Vite proxies `/api` requests to `http://127.0.0.1:8000`, so run the Django server first.

## Features

- Product and category models with slugs, ordering, and admin filters
- Product listing, detail view, search, category filtering, and pagination
- User registration, login, logout, and auto-created user profiles
- Cart CRUD with stock-aware validation
- Checkout with phone validation and transactional order creation
- Order history view
- Custom admin for orders with inline order items and bulk shipping action
- Sample fixture data for quick demo setup

## Useful API endpoints

- `GET /api/dashboard/`
- `GET /api/products/?page=1&q=watch&category=wearables`
- `GET /api/products/<slug>/`
- `POST /api/auth/register/`
- `POST /api/auth/login/`
- `GET /api/profile/`
- `GET /api/cart/`
- `POST /api/products/<slug>/add-to-cart/`
- `POST /api/checkout/`
- `GET /api/orders/`
