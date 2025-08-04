import { type NextRequest, NextResponse } from "next/server"

// API endpoint for website visitor tracking
export async function POST(request: NextRequest) {
  try {
    const trackingData = await request.json()

    const { visitorId, sessionId, page, referrer, userAgent, ipAddress, timestamp } = trackingData

    // Process visitor data
    const visitorInfo = await processVisitorData({
      visitorId,
      sessionId,
      page,
      referrer,
      userAgent,
      ipAddress: getClientIP(request),
      timestamp: new Date(),
    })

    // Try to identify company from IP
    const companyInfo = await identifyCompany(visitorInfo.ipAddress)

    // Save tracking data
    await saveVisitorData({
      ...visitorInfo,
      company: companyInfo,
    })

    return NextResponse.json({
      success: true,
      visitorId: visitorInfo.visitorId,
    })
  } catch (error) {
    console.error("Error processing tracking data:", error)
    return NextResponse.json({ error: "Failed to process tracking data" }, { status: 500 })
  }
}

function getClientIP(request: NextRequest) {
  const forwarded = request.headers.get("x-forwarded-for")
  const realIP = request.headers.get("x-real-ip")

  if (forwarded) {
    return forwarded.split(",")[0].trim()
  }

  if (realIP) {
    return realIP
  }

  return request.ip || "unknown"
}

async function processVisitorData(data: any) {
  // Process and enrich visitor data
  return data
}

async function identifyCompany(ipAddress: string) {
  // Use IP-to-company services like Clearbit, FullContact, or IPinfo
  try {
    const response = await fetch(`https://ipinfo.io/${ipAddress}/json?token=${process.env.IPINFO_TOKEN}`)
    const data = await response.json()

    return {
      name: data.org || "Unknown",
      location: `${data.city}, ${data.region}`,
      country: data.country,
    }
  } catch (error) {
    console.error("Error identifying company:", error)
    return null
  }
}

async function saveVisitorData(data: any) {
  // Save to your database
  console.log("Saving visitor data:", data)
}
