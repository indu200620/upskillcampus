# Project Report: Food Delivery Application (FoodRush)

**Developed by:** Indu
**Internship Program:** upskillcampus Core Internship
**Project Name:** Food Delivery Application (FoodRush)

---

## 1. Project Overview
The **Food Delivery Application** (rebranded as **FoodRush**) is a comprehensive full-stack monorepo designed to facilitate seamless food ordering and delivery. The platform comprises a centralized backend (Node.js/Express) and four distinct frontend applications for customers, restaurant owners, riders, and administrators.

### Core Features:
- **Customer App:** Search restaurants, browse menus, place orders, and track delivery status in real-time.
- **Restaurant App:** Manage restaurant profiles, update menu items, and process incoming orders.
- **Rider App:** Receive delivery requests, track routes, and update delivery progress.
- **Admin App:** Oversee the entire system, manage users/restaurants, and monitor platform performance.
- **In-App Currency (FoodRush Coins):** A loyalty system where customers can earn and spend coins to get discounts.

## 2. Technology Stack
- **Backend:** Node.js, Express.js, TypeScript.
- **Database:** PostgreSQL (managed through Prisma ORM).
- **Authentication:** JWT-based secure authentication.
- **Real-time Communication:** Socket.io for live order tracking and notifications.
- **Frontend Frameworks:** Next.js (TSX/JSX) and React.
- **Styling:** Custom CSS and TailwindCSS for modern, responsive designs.
- **Infrastructure:** Docker and PM2 for process management.

## 3. GitHub Submission Links

As required by the submission guidelines, the project is hosted on GitHub under the following links:

### GitHub Code Repository:
[https://github.com/indu200620/upskill](https://github.com/indu200620/upskill)

### Project Report (GitHub PDF):
[https://github.com/indu200620/upskill/blob/main/FoodDeliveryApplication_Indu_USC_UCT.pdf](https://github.com/indu200620/upskill/blob/main/FoodDeliveryApplication_Indu_USC_UCT.pdf)

### External Detailed Report (SharePoint):
[Detailed Project Report - SharePoint](https://vignanuniversityorg-my.sharepoint.com/:w:/g/personal/231fa19051_vignan_ac_in/IQDWNOwkJyYxSIrQTvL4zC3CATUY8VAK1JRRTGhHzxRpp6U?e=yiGdMA)

*(Note: The links above point to the relevant project assets as per the submission requirements)*

---

## 4. How to Run the Project
1.  **Clone the Repository:** `git clone https://github.com/indu200620/upskill.git`
2.  **Environment Setup:** Create a `.env` file in the root with the necessary database and authentication secrets.
3.  **Install Dependencies:** `npm install`
4.  **Database Migration:** `npx prisma migrate dev`
5.  **Run Development Server:** `npm run dev`

---

## 5. Conclusion
This project demonstrates the successful implementation of a complex full-stack ecosystem with real-time features and sophisticated business logic (loyalty coins, tiered tax/fee systems, etc.).
