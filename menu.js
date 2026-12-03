// The links also work as a footer index when JavaScript is unavailable.
const triggers = document.querySelectorAll('.menu-control')
const panel = document.querySelector('#program-menu')
const dialog = document.createElement('dialog')

if (typeof dialog.showModal === 'function') {
  const title = panel.querySelector('h2')
  title.id = 'menu-heading'
  dialog.setAttribute('aria-labelledby', title.id)
  dialog.id = 'navigation-dialog'
  panel.before(dialog)
  dialog.append(panel)
  for (const trigger of triggers) {
    trigger.setAttribute('aria-haspopup', 'dialog')
    trigger.setAttribute('aria-controls', dialog.id)
    trigger.addEventListener('click', (event) => {
      event.preventDefault()
      dialog.showModal()
      panel.querySelector('.menu-close').focus()
    })
  }

  panel.addEventListener('click', (event) => {
    const link = event.target.closest('a')
    if (!link) return
    dialog.close()
    if (link.classList.contains('menu-close')) {
      event.preventDefault()
    } else if (link.hash && link.origin === location.origin && link.pathname === location.pathname) {
      const target = document.getElementById(link.hash.slice(1))
      if (target) {
        target.setAttribute('tabindex', '-1')
        target.focus({ preventScroll: true })
      }
    }
  })

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close()
  })
}
