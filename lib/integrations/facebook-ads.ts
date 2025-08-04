// Facebook Ads integration
export class FacebookAdsIntegration {
  private accessToken: string
  private adAccountId: string

  constructor(accessToken: string, adAccountId: string) {
    this.accessToken = accessToken
    this.adAccountId = adAccountId
  }

  async getCampaignData(dateRange = "last_30d") {
    try {
      const response = await fetch(
        `https://graph.facebook.com/v18.0/act_${this.adAccountId}/campaigns?fields=name,status,spend,impressions,clicks,ctr,cpc,conversions&date_preset=${dateRange}&access_token=${this.accessToken}`,
      )
      return await response.json()
    } catch (error) {
      console.error("Error fetching Facebook Ads data:", error)
      return { data: [] }
    }
  }

  async getAdInsights() {
    try {
      const response = await fetch(
        `https://graph.facebook.com/v18.0/act_${this.adAccountId}/insights?fields=spend,impressions,clicks,ctr,cpc,conversions,cost_per_conversion&access_token=${this.accessToken}`,
      )
      return await response.json()
    } catch (error) {
      console.error("Error fetching ad insights:", error)
      return { data: [] }
    }
  }
}
