// Google Ads integration
export class GoogleAdsIntegration {
  private customerId: string
  private developerToken: string
  private refreshToken: string

  constructor(customerId: string, developerToken: string, refreshToken: string) {
    this.customerId = customerId
    this.developerToken = developerToken
    this.refreshToken = refreshToken
  }

  async getCampaignPerformance() {
    try {
      const response = await fetch("/api/google-ads/campaigns", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customerId: this.customerId,
          developerToken: this.developerToken,
          refreshToken: this.refreshToken,
        }),
      })
      return await response.json()
    } catch (error) {
      console.error("Error fetching Google Ads data:", error)
      return { campaigns: [] }
    }
  }

  async getKeywordPerformance() {
    try {
      const response = await fetch("/api/google-ads/keywords", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customerId: this.customerId,
          developerToken: this.developerToken,
          refreshToken: this.refreshToken,
        }),
      })
      return await response.json()
    } catch (error) {
      console.error("Error fetching keyword data:", error)
      return { keywords: [] }
    }
  }
}
