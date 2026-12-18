const dialog = document.querySelector('dialog')
const copyButton = document.querySelector('#copy')
document.querySelector('#contact').onclick = () => {
  copyButton.textContent = 'Copy profile link'
  dialog.showModal()
}
document.querySelector('#close').onclick = () => dialog.close()
copyButton.onclick = async () => {
  const url = dialog.querySelector('a').href
  try {
    await navigator.clipboard.writeText(url)
    copyButton.textContent = 'Link copied ✓'
  } catch {
    window.prompt('Copy this LinkedIn link', url)
  }
}

const artwork = document.querySelector('img')
const descriptions = [artwork.alt, 'A twisting three-lobed rose ribbon', 'A rippling crimson ribbon with four folds']
let current = 0
document.querySelectorAll('section button').forEach((button, index) => {
  button.onclick = () => {
    current = (current + (index ? 1 : 2)) % 3
    artwork.src = 'form' + current + '.webp'
    artwork.alt = descriptions[current]
    document.querySelector('#caption').textContent = '0' + (current + 1) + '  /  03'
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      artwork.animate([{opacity: .45, transform: 'scale(.95)'}, {}], {duration: 400})
    }
  }
})
