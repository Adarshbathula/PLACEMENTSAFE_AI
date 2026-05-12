const scanBtn = document.getElementById('scanBtn')
const backendUrlInput = document.getElementById('backendUrl')
const tokenInput = document.getElementById('token')
const contextInput = document.getElementById('context')
const resultBox = document.getElementById('result')

chrome.storage.sync.get(['backendUrl', 'token'], ({ backendUrl, token }) => {
  backendUrlInput.value = backendUrl || 'http://localhost:8000/api/v1'
  tokenInput.value = token || ''
})

backendUrlInput.addEventListener('change', () => {
  chrome.storage.sync.set({ backendUrl: backendUrlInput.value })
})

tokenInput.addEventListener('change', () => {
  chrome.storage.sync.set({ token: tokenInput.value })
})

scanBtn.addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })
  const backendUrl = backendUrlInput.value.replace(/\/$/, '')
  resultBox.textContent = 'Scanning...'
  try {
    const response = await fetch(`${backendUrl}/scans/url`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${tokenInput.value}`,
      },
      body: JSON.stringify({ url: tab.url, context: contextInput.value }),
    })
    const data = await response.json()
    if (!response.ok) throw new Error(data.detail || 'Scan failed')
    resultBox.innerHTML = `<strong>${data.result.prediction}</strong><br/>Risk: ${data.result.scam_probability}%<br/>Reasons:<br/>- ${data.result.reasons.join('<br/>- ')}`
  } catch (error) {
    resultBox.textContent = error.message || 'Scan failed. Check backend URL and token.'
  }
})
