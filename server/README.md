# GraphQL with Node.js 🚀

A complete Node.js GraphQL project showcasing best practices, clean architecture, and production-ready features.
This repo demonstrates how to build a GraphQL API from scratch using **Node.js**, **Prisma**, and **PostgreSQL** with proper authentication, context management, and modular architecture.

---

## 📌 Features

* ⚡ **GraphQL Setup** – Apollo Server integration with Node.js.
* 🏗 **Architecture** – Organized folder structure for scalability & maintainability.
* 🛢 **Prisma + PostgreSQL** – Database setup with Prisma ORM and migrations.
* 🔑 **Authentication** – JWT-based authentication & authorization.
* 🧹 **Refactoring** – Modularized resolvers, schema stitching, and clean context handling.
* 🛡 **Context in GraphQL** – Pass authenticated user, services, and DB client via context.

---

## 📂 Project Structure

```
.
├── src
│   ├── config/         # Environment variables & configuration
│   ├── context/        # GraphQL context setup (auth, db, etc.)
│   ├── graphql/
│   │   ├── schema/     # GraphQL typeDefs
│   │   ├── resolvers/  # Resolver functions
│   ├── prisma/         # Prisma client and migrations
│   ├── utils/          # Helper functions (JWT, hashing, etc.)
│   └── app.js          # Entry point (Apollo Server setup)
├── prisma/
│   ├── schema.prisma   # Prisma schema
│   └── migrations/     # Database migrations
├── .env                # Environment variables
├── package.json
└── README.md
```

---

## ⚙️ Setup & Installation

### 1️⃣ Clone the repo

```bash
git clone https://github.com/your-username/your-repo.git
cd your-repo
```

### 2️⃣ Install dependencies

```bash
yarn install
```

### 3️⃣ Configure environment variables

Create a `.env` file in the root with the following values:

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/dbname?schema=public"
JWT_SECRET="your-secret-key"
PORT=4000
```

### 4️⃣ Setup PostgreSQL & Prisma

```bash
npx prisma migrate dev --name init
npx prisma generate
```

### 5️⃣ Run the server

```bash
yarn dev
```

The server will start at:
👉 `http://localhost:4000/graphql`

---

## 🔐 Authentication (JWT)

* **Login / Register** → Issues a signed JWT token.
* **Protected Queries/Mutations** → Token required in `Authorization: Bearer <token>` header.
* **GraphQL Context** → Authenticated user info is injected into context for resolvers.

---

## 📖 Topics Covered

1. Setting up GraphQL with Node.js & Apollo Server.
2. Designing scalable folder architecture.
3. Integrating Prisma ORM with PostgreSQL.
4. Refactoring GraphQL schema & resolvers.
5. JWT Authentication (login, register, protect resolvers).
6. Using GraphQL context for auth & database access.

---

## 🛠 Scripts

| Command                  | Description                    |
| ------------------------ | ------------------------------ |
| `yarn run dev`            | Run server in development mode |
| `yarn run start`          | Run production server          |
| `npx prisma studio`      | Open Prisma database GUI       |
| `npx prisma migrate dev` | Run migrations                 |

---

## 🚀 Roadmap

* [ ] Add role-based authorization
* [ ] Implement subscriptions (GraphQL real-time)
* [ ] Add testing (Jest / Supertest)
* [ ] Dockerize the application

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the project
2. Create a new branch (`git checkout -b feature/xyz`)
3. Commit your changes (`git commit -m "Add feature xyz"`)
4. Push to your branch (`git push origin feature/xyz`)
5. Open a Pull Request

---

<!-- ## 📜 License -->

<!-- This project is licensed under the **MIT License**. -->
