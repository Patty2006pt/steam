document.addEventListener("DOMContentLoaded", async () => {
  try {
    const res = await fetch("http://localhost:3000/check-auth")
    const data = await res.json()

    if (!res.ok || !data.isLoggedIn) {
      alert("Login First!")
      window.location.href = "login.html"
      return
    }

    const nameDisplay = document.getElementById("displayName")
    if (nameDisplay) nameDisplay.textContent = data.username

    const avatar = document.querySelector(".user-avatar")
    if (avatar) avatar.textContent = data.username.charAt(0).toUpperCase()
  } catch (err) {
    console.error("Auth check error:", err)
    window.location.href = "login.html"
  }
})