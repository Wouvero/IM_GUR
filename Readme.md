
## 📝 Project Name

> A full-stack image-sharing platform inspired Imgur app using **Strapi (CMS)** + **React (Vite + TypeScript)** 
> with authentication, media upload, and dynamic post rendering.

---

## 🔧 Tech Stack

| Layer        | Technology                                                           |
| ------------ | -------------------------------------------------------------------- |
| Backend      | [Strapi v4](https://strapi.io/) (CMS)                                |
| Frontend     | [React.js](https://react.dev/) (with Vite, TypeScript, Tailwind CSS) |
| HTTP Client  | [Axios](https://axios-http.com/)                                     |
| Auth         | JWT (Strapi built-in)                                                |
| Media Upload | Strapi Upload API                                                    |

---

## 📦 Backend (Strapi)

Log in to your Strapi account
- patrikdrab75@gmail.com
- Ax7bT9qL

### 📍 Base URL

```
http://localhost:1337/
```

### 📂 Auth

#### **Login (Local Provider)**

```http
POST /api/auth/local?populate=image
```

**Body:**

```json
{
  "identifier": "USERNAME or EMAIL",
  "password": "PASSWORD"
}
```

**Response:**

```json
{
  "jwt": "...",
  "user": {
    "id": 1,
    "username": "patrikdrab",
    "email": "patrikdrab75@gmail.com",
    ...
  }
}
```

---

### 🙍 Get Specific User

```http
GET /api/users/1?populate=avatar
```

Returns detailed user info with avatar data (including image formats and URLs).

---

### 📝 Posts

#### Get All Posts

```http
GET /api/posts?populate=image,author&pagination[page]=2&pagination[pageSize]=10
```

**Example Full URL:**

```
http://localhost:1337/api/posts?populate=image,author&pagination[page]=2&pagination[pageSize]=10
```

**Response:**

```json
{
  "data": [ /* Array of Post objects */ ],
  "meta": {
    "pagination": {
      "page": 2,
      "pageSize": 10,
      "pageCount": 3,
      "total": 25
    }
  }
}
```

---

### 🖼 Upload Media

```http
POST /api/upload
```

* Requires `Authorization: Bearer <JWT>` header.
* Accepts `multipart/form-data`.

---

## 🌐 Frontend (React.js)

### Base URL

```
http://localhost:5173/
```

### Routes

| Route      | Description       | Access        |
|------------|-------------------|----------------|
| `/login`   | Login Page        | Public         |
| `/`        | Home Page         | Protected 🛡️   |
| `/upload`  | Upload Page       | Protected 🛡️   |
| `*`        | 404 Error Page    | Public         |


---

## 🧪 Development Setup

- **Node.js** `v18.x` or `v20.x` (⚠️ **Strapi requires** Node **<= v22**)
- **Yarn** or **npm**


### Running Locally

1. **Install Backend:**

   ```bash
   cd backend
   npm install
   npm run develop
   ```
    - **Strapi** (Backend CMS) running on [http://localhost:1337](http://localhost:1337)


2. **Install Frontend:**

   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   - **React (Vite + TypeScript)** app running on [http://localhost:5173](http://localhost:5173)
---

## 🧱 Folder Structure (Frontend)

```
src/
├── api/
├── assets/
├── context/
├── components/
├── pages/
│   ├── Home/
│   ├── LogIn/
│   ├── Missing/
│   └── Upload/
├── hooks/
├── models/
├── App.tsx
└── main.tsx
```

---

## 🛡 Authentication

After successful login:

* Store the `jwt` in `localStorage`
* Use it for authenticated requests like uploading media or accessing user profiles.

They are two auth users in system.
email: patrikdrab75@gmail.com
password: 112358

email: tomasdrab75@gmail.com
password: 112358
---