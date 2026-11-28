# Event Sharing App

![EventShare home](docs/screenshot.png)


An interactive web application that enables users to **create, share, and attend events** with an integrated **chat system**, **friend management**, and **payment support** for premium events. Built using **React**, **TypeScript**, **Vite**, and **Radix UI**, this project demonstrates a modular front-end architecture, responsive design, and real-time UI interactions.

**Demo:** https://events-sharing-app.vercel.app/
---

## 🚀 Features

* **Event Management**

  * Create and view detailed event pages.
  * Like, dislike, and comment on events.
  * Attend or leave events in real time.

* **Friend System**

  * Add and manage friends.
  * View friend lists and pending requests.
  * Start private chat conversations.

* **Chat Integration**

  * Drawer-based chat interface.
  * Supports one-to-one messaging between users.
  * Displays unread message counts.

* **Pro Event Payments**

  * Integrated payment dialog simulation.
  * Restricts access to premium events until payment is complete.

* **User Profiles**

  * View attendee profiles with event participation history.
  * Switch between user and attendee views seamlessly.

* **Responsive Design**

  * Built with Tailwind CSS for a fully adaptive UI.
  * Utilizes Radix UI components and Lucide icons.

---

## 🛠️ Tech Stack

* **Frontend:** React , TypeScript, Vite
* **UI Components:** Radix UI, Tailwind CSS, Lucide Icons
* **Data Mocking:** Local mockData integration
* **Utilities:** class-variance-authority, clsx, sonner (for toasts)
* **Additional Libraries:** Embla Carousel, react-hook-form

---

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Ahmed-bahget/Events-Sharing-App.git
cd event-sharing-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the development server

```bash
npm run dev
```

---

## 🧠 Key Learnings & Highlights

* Implemented **multi-tab navigation** using Radix Tabs.
* Designed **reactive filtering and search logic** for events.
* Integrated **toast notifications** for real-time feedback.
* Simulated **payment flow** and **attendance gating**.
* Showcased **modular UI architecture** with reusable components.
