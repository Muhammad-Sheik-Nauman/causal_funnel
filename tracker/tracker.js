(function () {
  "use strict";

  // Get configuration (API Base URL) directly from the embedding script tag attributes
  var scripts = document.getElementsByTagName("script");
  var currentScript = scripts[scripts.length - 1];
  var API_BASE = currentScript.getAttribute("data-api") || "https://causal-funnel.onrender.com/api";

  // Generate a standard RFC 4122 compliant UUID v4
  function generateId() {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
      var r = (Math.random() * 16) | 0;
      var v = c === "x" ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }

  // Get or create session ID stored in localStorage
  function getSessionId() {
    var sid = localStorage.getItem("cf_session_id");
    if (!sid) {
      sid = generateId();
      localStorage.setItem("cf_session_id", sid);
    }
    return sid;
  }

  var sessionId = getSessionId();

  // Send telemetry payload using fetch with keepalive, falling back to sendBeacon on error
  function sendEvent(payload) {
    var data = JSON.stringify(payload);
    var url = API_BASE + "/events";

    if (typeof fetch !== "undefined") {
      fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: data,
        keepalive: true, // keeps request alive even if user navigates away
      }).catch(function (err) {
        if (navigator.sendBeacon) {
          var blob = new Blob([data], { type: "text/plain" });
          navigator.sendBeacon(url, blob);
        }
      });
      return;
    }

    if (navigator.sendBeacon) {
      var blob = new Blob([data], { type: "text/plain" });
      navigator.sendBeacon(url, blob);
    }
  }

  // Track page view event on entry
  function trackPageView() {
    sendEvent({
      sessionId: sessionId,
      eventType: "page_view",
      pageUrl: window.location.href,
      timestamp: new Date().toISOString(),
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
    });
  }

  // Track global clicks with viewport coordinates
  function trackClick(e) {
    sendEvent({
      sessionId: sessionId,
      eventType: "click",
      pageUrl: window.location.href,
      timestamp: new Date().toISOString(),
      clickX: e.clientX,
      clickY: e.clientY,
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
    });
  }

  // Initialize tracking events when DOM is loaded
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", trackPageView);
  } else {
    trackPageView();
  }

  document.addEventListener("click", trackClick);
})();
