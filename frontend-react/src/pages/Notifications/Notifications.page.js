// Page behaviour ported from frontend/notifications.html.
// It runs once after the page mounts. listen() and timers are cleaned up on unmount.
import { API_ORIGIN } from "../../config.js";

export default function setupPage({ navigate, listen, unlisten, timers }) {

    const API_BASE = API_ORIGIN + "/api/v1";
    const token = (localStorage.getItem("ventrixToken") || sessionStorage.getItem("ventrixToken"));

    const markAllButton = document.getElementById("markAllButton");
    const notificationCount = document.getElementById("notificationCount");
    const notificationCard = document.getElementById("notificationCard");
    const notificationList = document.getElementById("notificationList");
    const emptyState = document.getElementById("emptyState");

    let notifications = [];

    function escapeHtml(value) {
      return String(value ?? "").replace(/[&<>"']/g, (char) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
      })[char]);
    }

    function getIcon(type) {
      const value = String(type || "GENERAL").toUpperCase();
      if (value.includes("JOB") || value.includes("MATCH")) return ["⌕", "blue-icon"];
      if (value.includes("APPLICATION") || value.includes("INTERVIEW")) return ["▤", "green-icon"];
      if (value.includes("CAREER") || value.includes("AI")) return ["✦", "purple-icon"];
      if (value.includes("SUCCESS") || value.includes("OFFER")) return ["✓", "green-icon"];
      return ["●", "orange-icon"];
    }

    function formatTime(dateValue) {
      if (!dateValue) return "Recently";
      const date = new Date(dateValue);
      if (Number.isNaN(date.getTime())) return "Recently";
      const now = new Date();
      const sameDay = date.toDateString() === now.toDateString();
      const yesterday = new Date(now);
      yesterday.setDate(now.getDate() - 1);
      if (sameDay) {
        return date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
      }
      if (date.toDateString() === yesterday.toDateString()) return "Yesterday";
      return date.toLocaleDateString([], { day: "numeric", month: "short", year: "numeric" });
    }

    function updateCount() {
      const unread = notifications.filter((item) => !item.isRead).length;
      notificationCount.textContent = `${unread} unread ${unread === 1 ? "notification" : "notifications"}`;
      markAllButton.disabled = unread === 0;
      markAllButton.style.opacity = unread === 0 ? "0.55" : "1";
    }

    function renderNotifications() {
      updateCount();

      if (!notifications.length) {
        notificationCard.style.display = "none";
        emptyState.classList.add("show");
        return;
      }

      notificationCard.style.display = "block";
      emptyState.classList.remove("show");

      const today = [];
      const earlier = [];
      const todayString = new Date().toDateString();

      notifications.forEach((item) => {
        const created = item.createdAt ? new Date(item.createdAt) : null;
        if (created && !Number.isNaN(created.getTime()) && created.toDateString() === todayString) {
          today.push(item);
        } else {
          earlier.push(item);
        }
      });

      function renderGroup(label, items) {
        if (!items.length) return "";
        return `<div class="notification-group-title">${label}</div>` + items.map((item) => {
          const [icon, iconClass] = getIcon(item.type);
          const unreadClass = item.isRead ? "" : " unread";
          const dot = item.isRead ? "" : '<span class="unread-dot" aria-label="Unread"></span>';
          return `
            <article class="notification-item${unreadClass}" data-id="${escapeHtml(item.id)}" ${item.isRead ? "" : 'title="Click to mark as read"'}>
              <div class="notification-icon ${iconClass}" aria-hidden="true">${icon}</div>
              <div class="notification-content">
                <h3>${escapeHtml(item.title || "Notification")}</h3>
                <p>${escapeHtml(item.message || "")}</p>
                <span class="notification-time">${escapeHtml(formatTime(item.createdAt))}</span>
              </div>
              ${dot}
            </article>`;
        }).join("");
      }

      notificationList.innerHTML = renderGroup("Today", today) + renderGroup("Earlier", earlier);
      notificationList.querySelectorAll(".notification-item.unread").forEach((item) => {
        item.addEventListener("click", () => markOneAsRead(item.dataset.id));
      });
    }

    async function loadNotifications() {
      if (!token) {
        notificationCount.textContent = "Please log in to view notifications";
        markAllButton.disabled = true;
        notificationCard.style.display = "none";
        emptyState.classList.add("show");
        emptyState.querySelector("h3").textContent = "Please log in";
        emptyState.querySelector("p").textContent = "Log in to your student account to view your notifications.";
        return;
      }

      try {
        const response = await fetch(`${API_BASE}/notifications`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok || result.success === false) {
          throw new Error(result.message || `Request failed (${response.status})`);
        }

        notifications = Array.isArray(result.notifications) ? result.notifications : [];
        renderNotifications();
      } catch (error) {
        console.error("Notifications loading error:", error);
        notificationCard.style.display = "none";
        emptyState.classList.add("show");
        emptyState.querySelector("h3").textContent = "Unable to load notifications";
        emptyState.querySelector("p").textContent = error.message || "Please try again later.";
        notificationCount.textContent = "Notifications could not be loaded";
        markAllButton.disabled = true;
      }
    }

    async function markOneAsRead(id) {
      if (!id || !token) return;
      try {
        const response = await fetch(`${API_BASE}/notifications/${encodeURIComponent(id)}/read`, {
          method: "PATCH",
          headers: { Authorization: `Bearer ${token}` }
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok || result.success === false) {
          throw new Error(result.message || `Request failed (${response.status})`);
        }
        const item = notifications.find((notification) => notification.id === id);
        if (item) item.isRead = true;
        renderNotifications();
      } catch (error) {
        console.error("Mark notification as read error:", error);
        alert(error.message || "Could not mark this notification as read.");
      }
    }

    markAllButton.addEventListener("click", async () => {
      if (!token || !notifications.some((item) => !item.isRead)) return;
      markAllButton.disabled = true;
      try {
        const response = await fetch(`${API_BASE}/notifications/read-all`, {
          method: "PATCH",
          headers: { Authorization: `Bearer ${token}` }
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok || result.success === false) {
          throw new Error(result.message || `Request failed (${response.status})`);
        }
        notifications = notifications.map((item) => ({ ...item, isRead: true }));
        renderNotifications();
      } catch (error) {
        console.error("Mark all notifications as read error:", error);
        alert(error.message || "Could not mark all notifications as read.");
        markAllButton.disabled = false;
      }
    });

    loadNotifications();
  
}
