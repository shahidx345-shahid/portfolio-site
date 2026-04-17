import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, message } = body

    // Validate inputs
    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    if (!process.env.WEB3FORMS_ACCESS_KEY) {
      console.error("Missing WEB3FORMS_ACCESS_KEY in environment variables")
      return NextResponse.json({ error: "Email service not configured" }, { status: 500 })
    }

    // Create the email content
    const emailContent = `
      New contact form submission:
      
      Name: ${name}
      Email: ${email}
      Message: ${message}
    `

    // Use a simple email forwarding service - Web3Forms (free)
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: process.env.WEB3FORMS_ACCESS_KEY,
        name: name,
        email: email,
        message: message,
        subject: `New Portfolio Message from ${name}`,
      }),
    })

    const responseText = await response.text()
    let responseData
    try {
      responseData = JSON.parse(responseText)
    } catch (e) {
      console.error("Failed to parse Web3Forms response:", responseText)
      return NextResponse.json({ error: "External service returned invalid response" }, { status: 500 })
    }

    if (response.ok && responseData.success) {
      return NextResponse.json({ success: true })
    } else {
      console.error("Email service error:", responseData || responseText)
      return NextResponse.json({ error: responseData?.message || "Failed to send message" }, { status: 500 })
    }
  } catch (error) {
    console.error("Error in contact API:", error)
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 })
  }
}
