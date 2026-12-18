const photos = document.querySelectorAll('.photos img')
let index = 0
document.querySelectorAll('.controls button').forEach((button, direction) => {
  button.onclick = () => {
    photos[index].classList.remove('active')
    index = (index + (direction ? 1 : -1) + photos.length) % photos.length
    photos[index].classList.add('active')
    document.querySelector('output').value = '0' + (index + 1)
    document.querySelector('progress').value = index + 1
  }
})

const dialog = document.querySelector('dialog')
const message = document.querySelector('textarea')
const copy = document.querySelector('#copy')
const topics = {
  buying: 'I’m looking to buy a home. Could we discuss my search and budget?',
  selling: 'I’m thinking of selling my home. Could we discuss pricing and timing?',
  listings: 'Could you share your current listings?'
}
document.querySelectorAll('nav button, main button').forEach(button => {
  button.onclick = () => {
    const {topic, home, price} = button.dataset
    message.value = 'Hi Amy, ' + (home
      ? 'I liked the example “' + home + '” on your website. Are any similar homes available around ' + price + '?'
      : topics[topic] || 'could we talk about my real estate plans?')
    copy.textContent = 'Copy message'
    dialog.showModal()
  }
})
document.querySelector('#close').onclick = () => dialog.close()
message.oninput = () => copy.textContent = 'Copy message'
copy.onclick = async () => {
  try {
    await navigator.clipboard.writeText(message.value)
    copy.textContent = 'Copied ✓'
  } catch {
    message.select()
    copy.textContent = 'Select Copy on your device'
  }
}

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.animate([{opacity:0, transform:'translateY(32px)'}, {opacity:1, transform:'none'}], {duration:800, easing:'ease-out'})
      observer.unobserve(entry.target)
    }
  })
  document.querySelectorAll('article, h2').forEach(element => observer.observe(element))
  requestAnimationFrame(() => photos[0].animate([{transform:'scale(1)'},{transform:'scale(1.08)'}], 14000))
}
