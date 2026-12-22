export function onRequest(context) {
  const code = Number(context.params.code)
  const status = Number.isInteger(code) && code >= 100 && code <= 599 ? code : 400
  return new Response(`Status ${status}`, {
    status,
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  })
}
