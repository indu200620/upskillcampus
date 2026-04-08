# Food Delivery Application (FoodRush)

[![Deploy to Production](https://github.com/indu200620/upskill/actions/workflows/deploy.yml/badge.svg)](https://github.com/indu200620/upskill/actions/workflows/deploy.yml)

A comprehensive full-stack monorepo for a modern food delivery platform, comprising a centralized backend and four distinct frontend applications.

## 📄 Project Reports

*   **Detailed Project Report (SharePoint):** [View Report](https://vignanuniversityorg-my.sharepoint.com/:w:/g/personal/231fa19051_vignan_ac_in/IQDWNOwkJyYxSIrQTvL4zC3CATUY8VAK1JRRTGhHzxRpp6U?e=yiGdMA)
*   **Submission Summary:** [FoodDeliveryApplication_Indu_USC_UCT.md](./FoodDeliveryApplication_Indu_USC_UCT.md)

---

## 🚀 Applications

The monorepo contains the following distinct applications:

1.  **Customer App (`apps/web`):** Next.js application for users to browse, order, and track food.
2.  **Restaurant App (`apps/restaurant`):** Dashboard for restaurant owners to manage menus and orders.
3.  **Admin App (`apps/admin`):** Central control panel for platform administrators.
4.  **Rider App (`apps/rider`):** Interface for delivery partners to manage delivery requests.
5.  **API Backend (`packages/api`):** Core Node.js/Express service with Prisma and PostgreSQL.

---

## 🛠️ Technology Stack

*   **Frontend:** Next.js, React, TailwindCSS, Framer Motion
*   **Backend:** Node.js, Express, TypeScript, Socket.io
*   **Database:** PostgreSQL (via Prisma ORM), Redis
*   **Infrastructure:** Docker, PM2, GitHub Actions (CI/CD)

---

## ⚙️ How to Run Locally

### 1. Prerequisites
*   Node.js (v20+)
*   Docker (for Database/Redis)
*   npm

### 2. Setup
1.  **Clone the Repository:**
    ```bash
    git clone https://github.com/indu200620/upskill.git
    cd upskill
    ```
2.  **Install Dependencies:**
    ```bash
    npm install
    ```
3.  **Environment Variables:**
    Create a `.env` file in the root and configure `DATABASE_URL` and other required secrets.
4.  **Database Migration:**
    ```bash
    npx prisma migrate dev --schema=packages/api/prisma/schema.prisma
    ```
5.  **Run Development Environment:**
    ```bash
    npm run dev
    ```

---

## 📜 CI/CD
The project uses GitHub Actions for automated type-checking, linting, and deployment.
See [.github/workflows/deploy.yml](./.github/workflows/deploy.yml) for details.

---

**Developed by Indu**
*Internship Program: upskillcampus Core Internship*
