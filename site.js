const menu = document.querySelector('#menu')
const navigation = document.querySelector('#navigation')
function setMenu(open) {
  navigation.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', String(open))
}
menu.addEventListener('click', () => setMenu(!navigation.classList.contains('open')))
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    setMenu(false)
    menu.focus()
  }
})

const scenes = document.querySelectorAll('.scenes img')
const captions = ['Amalfi Coast, Italy', 'PocketPilot · Concept', 'Mount Fuji, Japan']
let current = 0
for (const button of document.querySelectorAll('[data-step]')) {
  button.addEventListener('click', () => {
    scenes[current].classList.remove('active')
    current = (current + Number(button.dataset.step) + scenes.length) % scenes.length
    scenes[current].classList.add('active')
    document.querySelector('#caption span').textContent = captions[current]
    document.querySelector('#count').textContent = String(current + 1).padStart(2, '0')
    document.querySelector('.track span').style.width = (current + 1) * 100 / scenes.length + '%'
  })
}

for (const button of document.querySelectorAll('[data-project]')) {
  const dialog = document.getElementById(button.dataset.project)
  dialog.prepend(document.querySelector('#close').content.cloneNode(true))
  button.addEventListener('click', () => {
    dialog.showModal()
    dialog.scrollTop = 0
  })
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close()
  })
}
