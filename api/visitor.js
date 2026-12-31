// Vercel adds these headers; they are absent when running locally.
export default function handler(req, res) {
  const h = req.headers
  res.setHeader('Cache-Control', 'no-store')
  res.status(200).json({
    sender_ip: h['x-real-ip'] || 'unknown',
    sender_city: decodeURIComponent(h['x-vercel-ip-city'] || 'unknown'),
    sender_region: h['x-vercel-ip-country-region'] || 'unknown',
    sender_country: h['x-vercel-ip-country'] || 'unknown',
  })
}
