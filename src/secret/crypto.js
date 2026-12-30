// AES-256-GCM in the browser. The server gets only IV + ciphertext; the key travels in the link.
const toB64url = (bytes) => {
  let s = ''
  for (const b of bytes) s += String.fromCharCode(b)
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}
const fromB64url = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0))

export async function encrypt(text) {
  const key = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt'])
  const iv = crypto.getRandomValues(new Uint8Array(12))
  const cipher = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(text)))
  const data = new Uint8Array(iv.length + cipher.length)
  data.set(iv)
  data.set(cipher, iv.length)
  return { data: toB64url(data), key: toB64url(new Uint8Array(await crypto.subtle.exportKey('raw', key))) }
}

export async function decrypt(data, key) {
  const bytes = fromB64url(data)
  const cryptoKey = await crypto.subtle.importKey('raw', fromB64url(key), 'AES-GCM', false, ['decrypt'])
  const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes.slice(0, 12) }, cryptoKey, bytes.slice(12))
  return new TextDecoder().decode(plain)
}
