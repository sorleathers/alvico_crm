// Website tracking script to embed on your company website
;(() => {
  var script = document.currentScript
  var apiKey = script.getAttribute("data-api-key")
  var domain = script.getAttribute("data-domain")
  var apiUrl = script.getAttribute("data-api-url") || "https://your-crm-domain.com"

  // Generate visitor ID
  var visitorId = localStorage.getItem("crm_visitor_id") || generateId()
  localStorage.setItem("crm_visitor_id", visitorId)

  // Generate session ID
  var sessionId = sessionStorage.getItem("crm_session_id") || generateId()
  sessionStorage.setItem("crm_session_id", sessionId)

  function generateId() {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
      var r = (Math.random() * 16) | 0
      var v = c == "x" ? r : (r & 0x3) | 0x8
      return v.toString(16)
    })
  }

  function trackPageView() {
    var data = {
      visitorId: visitorId,
      sessionId: sessionId,
      page: window.location.href,
      referrer: document.referrer,
      userAgent: navigator.userAgent,
      timestamp: new Date().toISOString(),
    }

    fetch(apiUrl + "/api/tracking", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + apiKey,
      },
      body: JSON.stringify(data),
    }).catch((error) => {
      console.error("Tracking error:", error)
    })
  }

  // Track initial page view
  trackPageView()

  // Track page changes for SPAs
  var originalPushState = history.pushState
  history.pushState = () => {
    originalPushState.apply(history, arguments)
    setTimeout(trackPageView, 100)
  }

  window.addEventListener("popstate", trackPageView)

  // Track form submissions
  document.addEventListener("submit", (e) => {
    var form = e.target
    if (form.tagName === "FORM") {
      var formData = new FormData(form)
      var leadData = {
        visitorId: visitorId,
        sessionId: sessionId,
        source: "website_form",
        page: window.location.href,
        formData: Object.fromEntries(formData),
      }

      fetch(apiUrl + "/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + apiKey,
        },
        body: JSON.stringify(leadData),
      })
    }
  })
})()
