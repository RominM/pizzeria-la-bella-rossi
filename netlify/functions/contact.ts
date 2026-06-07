type Event = {
  httpMethod: string
  body: string | null
}

export const handler = async (event: Event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' }
  }

  const apiKey = process.env.RESEND_API_KEY
  const notificationEmail = process.env.NOTIFICATION_EMAIL
  if (!apiKey || !notificationEmail) {
    return { statusCode: 500, body: 'Configuration manquante' }
  }

  let data: Record<string, string>
  try {
    data = JSON.parse(event.body ?? '{}')
  } catch {
    return { statusCode: 400, body: 'Corps invalide' }
  }

  const { name, email, message } = data
  if (!name || !email || !message) {
    return { statusCode: 400, body: 'Champs requis manquants' }
  }

  const html = `
    <h2>Nouveau message — La Bella Rossi</h2>
    <table cellpadding="6">
      <tr><td><strong>Nom</strong></td><td>${name}</td></tr>
      <tr><td><strong>Email</strong></td><td>${email}</td></tr>
      <tr><td><strong>Message</strong></td><td>${message}</td></tr>
    </table>
  `

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'La Bella Rossi <no-reply@labella-rossi.fr>',
      to: notificationEmail,
      reply_to: email,
      subject: `Message de ${name} — labella-rossi.fr`,
      html,
    }),
  })

  if (!res.ok) {
    return { statusCode: 500, body: "Erreur d'envoi email" }
  }

  return { statusCode: 200, body: 'OK' }
}
