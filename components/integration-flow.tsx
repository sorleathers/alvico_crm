"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Globe, Phone, Mail, BarChart3 } from "lucide-react"

const integrationSteps = [
  {
    step: 1,
    title: "Website Integration",
    description: "Add tracking script to your website",
    icon: Globe,
    details: [
      "Install tracking pixel on all pages",
      "Capture visitor behavior and company identification",
      "Track form submissions automatically",
      "Monitor page views and session data",
    ],
    code: `<!-- Add to your website's <head> section -->
<script>
(function() {
  var script = document.createElement('script');
  script.src = 'https://your-crm.com/tracking.js';
  script.setAttribute('data-api-key', 'your-api-key');
  document.head.appendChild(script);
})();
</script>`,
  },
  {
    step: 2,
    title: "Form Integration",
    description: "Connect contact forms to CRM",
    icon: Mail,
    details: [
      "Automatically capture form submissions",
      "Create leads in real-time",
      "Trigger automation workflows",
      "Send notifications to sales team",
    ],
    code: `<!-- Your existing contact form -->
<form action="https://your-crm.com/api/leads" method="POST">
  <input name="name" placeholder="Full Name" required>
  <input name="email" placeholder="Email" required>
  <input name="phone" placeholder="Phone">
  <input name="company" placeholder="Company">
  <textarea name="message" placeholder="Message"></textarea>
  <button type="submit">Submit</button>
</form>`,
  },
  {
    step: 3,
    title: "Phone Tracking",
    description: "Track phone calls from website",
    icon: Phone,
    details: [
      "Dynamic number insertion based on traffic source",
      "Call recording and transcription",
      "Attribution to marketing campaigns",
      "AI sentiment analysis of calls",
    ],
    code: `<!-- CallRail integration -->
<script>
var _cr = _cr || [];
_cr.push(['setAccount', 'your-callrail-id']);
_cr.push(['trackDynamic']);
(function() {
  var s = document.createElement('script');
  s.src = '//d2f4ugmvwzz4dg.cloudfront.net/tracker.js';
  document.head.appendChild(s);
})();
</script>`,
  },
  {
    step: 4,
    title: "Marketing Data",
    description: "Connect advertising platforms",
    icon: BarChart3,
    details: [
      "Google Ads performance data",
      "Facebook Ads metrics and ROI",
      "Google Analytics traffic data",
      "Email marketing campaign results",
    ],
    code: `// API connections (server-side)
const googleAds = new GoogleAdsApi({
  client_id: 'your-client-id',
  client_secret: 'your-client-secret',
  refresh_token: 'your-refresh-token'
});

const facebookAds = new FacebookAdsApi({
  access_token: 'your-access-token',
  app_secret: 'your-app-secret'
});`,
  },
]

export function IntegrationFlow() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">How It Connects to Your Website</h2>
        <p className="text-lg text-gray-600 max-w-4xl mx-auto">
          Your CRM will automatically collect data from your website, forms, phone calls, and marketing campaigns.
          Here's exactly how each integration works:
        </p>
      </div>

      <div className="space-y-6">
        {integrationSteps.map((step, index) => (
          <Card key={index} className="overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50">
              <div className="flex items-center space-x-4">
                <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
                  {step.step}
                </div>
                <div className="flex-1">
                  <CardTitle className="flex items-center space-x-2">
                    <step.icon className="h-5 w-5" />
                    <span>{step.title}</span>
                  </CardTitle>
                  <p className="text-gray-600 mt-1">{step.description}</p>
                </div>
                <Badge variant="outline">Required</Badge>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">What it does:</h4>
                  <ul className="space-y-2">
                    {step.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-start space-x-2">
                        <ArrowRight className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Implementation:</h4>
                  <div className="bg-gray-900 text-gray-100 p-4 rounded-lg text-xs overflow-x-auto">
                    <pre>{step.code}</pre>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
