document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear()
  let menuToggle = document.getElementById('menuToggle')
  let menu = document.getElementById('primaryMenu')
  if (menuToggle && menu) {
    menuToggle.addEventListener('click', () => {
      let expanded = menuToggle.getAttribute('aria-expanded') === 'true' || false
      menuToggle.setAttribute('aria-expanded', String(!expanded))
      menu.classList.toggle('show')
    })
  }
})