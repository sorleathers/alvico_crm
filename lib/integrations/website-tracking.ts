// Website visitor tracking integration
export class WebsiteTracker {
  private apiKey: string
  private domain: string

  constructor(apiKey: string, domain: string) {
    this.apiKey = apiKey
    this.domain = domain
  }

  // Track website visitors (similar to Snitcher/Leadfeeder)
  async getVisitors(timeframe = "24h") {
    try {
      const response = await fetch(`/api/visitors?timeframe=${timeframe}`, {
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
          "Content-Type": "application/json",
        },
      })
      return await response.json()
    } catch (error) {
      console.error("Error fetching visitors:", error)
      return []
    }
  }

  // Install tracking script on your website
  getTrackingScript() {
    return `
      <script>
        (function() {
          var script = document.createElement('script');
          script.src = '${process.env.NEXT_PUBLIC_APP_URL}/tracking.js';
          script.async = true;
          script.setAttribute('data-api-key', '${this.apiKey}');
          script.setAttribute('data-domain', '${this.domain}');
          document.head.appendChild(script);
        })();
      </script>
    `
  }
}
