import { usePage } from "../../hooks/usePage.js";
import css from "./Notifications.css?inline";
import setupPage from "./Notifications.page.js";
import BackToDashboard from "../../components/BackToDashboard.jsx";

export default function Notifications() {
  usePage({
    title: "Notifications | VentrixCarros",
    description: "View your VentrixCarros notifications and career updates.",
    css,
    bodyClass: "",
    setup: setupPage,
  });

  return (
    <>
      {" "}
      <header className="site-header">
        {" "}
        <div className="container navbar">
          {" "}
          <a href="/" className="logo" aria-label="VentrixCarros Home">
            {" "}
            <img src="/logo.jpeg" alt="VentrixCarros Logo" className="logo-image" />{" "}
          </a>{" "}
          <div className="header-actions">
            {" "}
            <BackToDashboard className="back-link" homeLabel="← Home" />{" "}
            <a href="/dashboard" className="dashboard-button">
              {" "}
              Dashboard{" "}
            </a>{" "}
            <a href="/profile" className="profile-icon" aria-label="Open profile" title="Profile">
              {" "}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {" "}
                <circle cx="12" cy="8" r="4"></circle> <path d="M5 21v-2a7 7 0 0 1 14 0v2"></path>{" "}
              </svg>{" "}
            </a>{" "}
          </div>{" "}
        </div>{" "}
      </header>{" "}
      <section className="page-hero">
        {" "}
        <div className="container">
          {" "}
          <p className="eyebrow">Stay up to date</p>{" "}
          <h1>
            {" "}
            Your latest <span>career updates.</span>{" "}
          </h1>{" "}
          <p>
            {" "}
            Review job recommendations, application activity, AI insights, and important account
            notifications.{" "}
          </p>{" "}
        </div>{" "}
      </section>{" "}
      <main className="notifications-main">
        {" "}
        <div className="container">
          {" "}
          <div className="notifications-toolbar">
            {" "}
            <div>
              {" "}
              <h2>Notifications</h2> <p id="notificationCount"> 4 unread notifications </p>{" "}
            </div>{" "}
            <button type="button" className="mark-all-button" id="markAllButton">
              {" "}
              Mark all as read{" "}
            </button>{" "}
          </div>{" "}
          <section className="notification-card" id="notificationCard" aria-live="polite">
            {" "}
            <div id="notificationList">
              {" "}
              <div className="notification-group-title">Notifications</div>{" "}
              <article className="notification-item">
                {" "}
                <div className="notification-content">
                  <p>Loading notifications...</p>
                </div>{" "}
              </article>{" "}
            </div>{" "}
          </section>{" "}
          <section className="empty-state" id="emptyState">
            {" "}
            <div className="empty-state-icon">✓</div> <h3>You are all caught up</h3>{" "}
            <p> New career updates and recommendations will appear here. </p>{" "}
          </section>{" "}
        </div>{" "}
      </main>{" "}
    </>
  );
}
