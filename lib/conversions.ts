type Conversion = 'generate_lead' | 'whatsapp_click'

type AnalyticsWindow = Window & {
  fbq?: (method: 'track', name: 'Contact' | 'Lead') => void
  gtag?: (method: 'event', name: Conversion, params: Record<string, string>) => void
}

export function trackConversion(event: Conversion, params: Record<string, string>) {
  const analytics = window as AnalyticsWindow
  // Tracking must never block the success message or opening WhatsApp.
  try {
    analytics.gtag?.('event', event, params)
    analytics.fbq?.('track', event === 'generate_lead' ? 'Lead' : 'Contact')
  } catch {
    // Analytics may be blocked by browser privacy settings.
  }
}
