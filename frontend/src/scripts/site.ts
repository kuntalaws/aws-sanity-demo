document.documentElement.classList.add('js')

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

function bootSliders() {
  document.querySelectorAll<HTMLElement>('[data-slider]').forEach((slider) => {
    if (slider.dataset.ready) return
    slider.dataset.ready = 'true'

    const track = slider.querySelector<HTMLElement>('[data-track]')
    const dots = slider.querySelector<HTMLElement>('[data-dots]')
    if (!track || !dots) return
    const slides = [...track.querySelectorAll<HTMLElement>('[data-slide]')]
    if (slides.length === 0) return

    let index = 0
    let timer = 0

    const visible = () => {
      const width = slides[0].getBoundingClientRect().width
      const total = track.getBoundingClientRect().width
      if (!width || !total) return 1
      return Math.max(1, Math.round(total / width))
    }

    const pages = () => Math.max(1, slides.length - visible() + 1)

    const paint = () => {
      const count = pages()
      if (index >= count) index = 0
      const slideWidth = slides[0].getBoundingClientRect().width
      track.style.transform = `translateX(${-index * slideWidth}px)`
      dots.innerHTML = ''
      if (count < 2) return
      for (let page = 0; page < count; page += 1) {
        const button = document.createElement('button')
        button.type = 'button'
        button.className = page === index ? 'is-current' : ''
        button.setAttribute('aria-label', `Go to slide ${page + 1}`)
        if (page === index) button.setAttribute('aria-current', 'true')
        button.addEventListener('click', () => {
          index = page
          paint()
          start()
        })
        dots.append(button)
      }
    }

    const start = () => {
      window.clearInterval(timer)
      const delay = Number(slider.dataset.autoplay || 0)
      if (reduced || !delay || pages() < 2) return
      timer = window.setInterval(() => {
        index = (index + 1) % pages()
        paint()
      }, delay)
    }

    slider.addEventListener('mouseenter', () => window.clearInterval(timer))
    slider.addEventListener('mouseleave', start)
    slider.addEventListener('focusin', () => window.clearInterval(timer))
    slider.addEventListener('focusout', start)
    window.addEventListener('resize', paint)
    paint()
    start()
  })
}

function bootNav() {
  const toggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]')
  const menu = document.querySelector<HTMLElement>('[data-menu]')
  const backdrop = document.querySelector<HTMLElement>('[data-backdrop]')
  const mast = document.querySelector('[data-mast]')
  if (!toggle || !menu || !backdrop) return

  const placeMenu = () => {
    if (!mast) return
    const bottom = Math.max(0, mast.getBoundingClientRect().bottom)
    document.documentElement.style.setProperty('--mast-bottom', `${bottom}px`)
  }

  const setOpen = (open: boolean) => {
    if (open) placeMenu()
    menu.classList.toggle('is-open', open)
    toggle.classList.toggle('is-open', open)
    toggle.setAttribute('aria-expanded', String(open))
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
    document.body.classList.toggle('nav-open', open)
    if (open) backdrop.removeAttribute('hidden')
    else backdrop.setAttribute('hidden', '')
  }

  toggle.addEventListener('click', () => setOpen(!menu.classList.contains('is-open')))
  backdrop.addEventListener('click', () => setOpen(false))
  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setOpen(false)))
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(false)
  })
  window.addEventListener('resize', () => {
    if (window.innerWidth > 960) setOpen(false)
    else placeMenu()
  })

  const onScroll = () => {
    mast?.classList.toggle('is-stuck', window.scrollY > 8)
    if (menu.classList.contains('is-open')) placeMenu()
  }
  onScroll()
  window.addEventListener('scroll', onScroll, {passive: true})
}

function bootReveal() {
  const nodes = [...document.querySelectorAll<HTMLElement>('.rise')]
  if (reduced || !('IntersectionObserver' in window)) {
    nodes.forEach((node) => node.classList.add('is-in'))
    return
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-in')
        observer.unobserve(entry.target)
      })
    },
    {threshold: 0.16},
  )
  nodes.forEach((node) => observer.observe(node))
}

function bootTabs() {
  document.querySelectorAll<HTMLElement>('[data-tabs]').forEach((root) => {
    root.querySelectorAll<HTMLButtonElement>('[data-tab]').forEach((tab) => {
      tab.addEventListener('click', () => {
        const index = tab.dataset.tab
        root.querySelectorAll<HTMLButtonElement>('[data-tab]').forEach((other) => {
          const on = other === tab
          other.classList.toggle('is-active', on)
          other.setAttribute('aria-selected', String(on))
        })
        root.querySelectorAll<HTMLElement>('[data-panel]').forEach((panel) => {
          if (panel.dataset.panel === index) panel.removeAttribute('hidden')
          else panel.setAttribute('hidden', '')
        })
      })
    })
  })
}

function bootFaq() {
  document.querySelectorAll<HTMLElement>('[data-faq]').forEach((root) => {
    root.querySelectorAll<HTMLButtonElement>('button').forEach((button) => {
      button.addEventListener('click', () => {
        const item = button.closest('.faq-item')
        const open = item?.classList.toggle('is-open') ?? false
        button.setAttribute('aria-expanded', String(open))
      })
    })
  })
}

function bootFilters() {
  document.querySelectorAll<HTMLElement>('[data-filters]').forEach((bar) => {
    const root = bar.parentElement
    if (!root) return
    const cards = [...root.querySelectorAll<HTMLElement>('[data-cats]')]
    const count = root.querySelector<HTMLElement>('[data-count]')

    const apply = (filter: string) => {
      let shown = 0
      cards.forEach((card) => {
        const cats = (card.dataset.cats || '').split('|').filter(Boolean)
        const match = filter === 'all' || cats.includes(filter)
        card.toggleAttribute('hidden', !match)
        if (match) shown += 1
      })
      if (count) count.textContent = `Showing ${shown} of ${cards.length} projects`
    }

    apply('all')
    bar.addEventListener('click', (event) => {
      const button = (event.target as HTMLElement).closest('button')
      if (!button) return
      bar.querySelectorAll('button').forEach((item) => {
        const on = item === button
        item.classList.toggle('is-active', on)
        item.setAttribute('aria-pressed', String(on))
      })
      apply(button.dataset.filter || 'all')
    })
  })
}

function bootForms() {
  document.querySelectorAll<HTMLFormElement>('[data-contact]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault()
      if (!form.checkValidity()) {
        form.reportValidity()
        return
      }
      const data = new FormData(form)
      const success = form.querySelector<HTMLElement>('[data-success]')
      success?.removeAttribute('hidden')
      const email = form.dataset.email
      if (!email) return
      const subject = encodeURIComponent(String(data.get('subject') || 'Project enquiry'))
      const body = encodeURIComponent(
        [
          `Name: ${data.get('name') || ''}`,
          `Email: ${data.get('email') || ''}`,
          `Phone: ${data.get('phone') || ''}`,
          '',
          String(data.get('message') || ''),
        ].join('\n'),
      )
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
    })
  })

  document.querySelectorAll<HTMLFormElement>('[data-newsletter]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault()
      if (!form.checkValidity()) {
        form.reportValidity()
        return
      }
      form.reset()
      form.parentElement?.querySelector('[data-news-note]')?.removeAttribute('hidden')
    })
  })
}

function bootTop() {
  const button = document.querySelector<HTMLButtonElement>('[data-top]')
  if (!button) return
  const onScroll = () => button.toggleAttribute('hidden', window.scrollY < 500)
  onScroll()
  window.addEventListener('scroll', onScroll, {passive: true})
  button.addEventListener('click', () => window.scrollTo({top: 0, behavior: reduced ? 'auto' : 'smooth'}))
}

bootNav()
bootSliders()
bootReveal()
bootTabs()
bootFaq()
bootFilters()
bootForms()
bootTop()
