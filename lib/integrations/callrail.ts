// CallRail integration for phone tracking
export class CallRailIntegration {
  private apiKey: string
  private accountId: string

  constructor(apiKey: string, accountId: string) {
    this.apiKey = apiKey
    this.accountId = accountId
  }

  async getCalls(startDate: string, endDate: string) {
    try {
      const response = await fetch(`https://api.callrail.com/v3/a/${this.accountId}/calls.json`, {
        headers: {
          Authorization: `Token token=${this.apiKey}`,
          "Content-Type": "application/json",
        },
        method: "GET",
      })
      return await response.json()
    } catch (error) {
      console.error("Error fetching calls:", error)
      return { calls: [] }
    }
  }

  async getCallAnalytics() {
    try {
      const response = await fetch(`https://api.callrail.com/v3/a/${this.accountId}/calls/summary.json`, {
        headers: {
          Authorization: `Token token=${this.apiKey}`,
          "Content-Type": "application/json",
        },
      })
      return await response.json()
    } catch (error) {
      console.error("Error fetching call analytics:", error)
      return null
    }
  }
}
