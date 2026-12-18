// Motion for the illustrations on the services page. Each function gets the GSAP instance and a
// selector scoped to one illustration, and returns the intro timeline. `loop` collects the endless
// tweens that start after the intro and pause when the illustration is off screen.

// Opacity starts at 0 too: round line caps would show as dots before the stroke is drawn.
const draw = (gsap, paths, vars) => {
  paths.forEach((path) => {
    const length = path.getTotalLength()
    gsap.set(path, { strokeDasharray: length })
  })
  return { strokeDashoffset: (i, path) => path.getTotalLength(), opacity: 0, ...vars }
}

function websites(gsap, $, loop) {
  const back = [['#web-classical-browser', '#web-courthouse'], ['#web-language-browser'], ['#web-jobs-browser']].map((ids) => ids.flatMap($))
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
  tl.from(back[0], { x: -36, opacity: 0, duration: 0.8 })
    .from(back[1], { x: 36, opacity: 0, duration: 0.8 }, 0.15)
    .from(back[2], { y: 40, opacity: 0, duration: 0.8 }, 0.35)
    .from($('#web-globe'), { scale: 0.6, opacity: 0, transformOrigin: '50% 50%', duration: 0.6 }, 0.6)
    .from($('#web-language-tab-left, #web-language-tab-center, #web-language-tab-right'), { y: 8, opacity: 0, duration: 0.4, stagger: 0.1 }, 0.8)
    .from($('#web-job-row-one, #web-job-row-two, #web-job-row-three'), { x: -16, opacity: 0, duration: 0.45, stagger: 0.14 }, 0.9)
  // The windows drift a little, each at its own pace.
  back.forEach((targets, i) => {
    loop.to(targets, { y: i === 1 ? 6 : -6, duration: 3 + i * 0.6, ease: 'sine.inOut', repeat: -1, yoyo: true }, 0)
  })
  return tl
}

function integrations(gsap, $, loop) {
  const paths = $('#int-sync-connectors path')
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
  tl.from($('#int-browser-window, #int-product-table'), { y: 24, opacity: 0, duration: 0.7 })
    .from($('#int-ledger-tile, #int-contact-tile, #int-cart-tile, #int-gear-tile'), {
      scale: 0.6, opacity: 0, transformOrigin: '50% 50%', duration: 0.5, stagger: 0.1, ease: 'back.out(1.6)',
    }, 0.35)
    .from(paths, draw(gsap, paths, { duration: 0.6, stagger: 0.1, ease: 'power2.inOut' }), 0.8)

  // Data travels along the connectors: into the site on the left, out of it on the right.
  const layer = $('#int-sync-connectors')[0]
  paths.forEach((path, i) => {
    const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
    dot.setAttribute('r', 4)
    dot.setAttribute('fill', '#A8FF3E')
    dot.setAttribute('opacity', 0)
    dot.dataset.added = ''
    layer.append(dot)
    const length = path.getTotalLength()
    const state = { at: 0 }
    loop.to(state, {
      at: 1,
      duration: 1.5,
      ease: 'sine.inOut',
      repeat: -1,
      repeatDelay: 1.3,
      onUpdate() {
        const point = path.getPointAtLength(state.at * length)
        dot.setAttribute('cx', point.x)
        dot.setAttribute('cy', point.y)
        dot.setAttribute('opacity', Math.min(1, Math.sin(state.at * Math.PI) * 3))
      },
    }, i * 0.7)
  })
  return tl
}

function upgrades(gsap, $, loop) {
  const arrow = $('#upg-upgrade-arrow')
  const [ring, check] = $('#upg-success-badge path')
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
  tl.from($('#upg-old-browser'), { x: -30, opacity: 0, duration: 0.7 })
    .from($('#upg-broken-feature, #upg-old-card-one, #upg-old-card-two, #upg-old-card-three'), {
      y: -14, rotation: (i) => [-5, 6, -7, 8][i], transformOrigin: '50% 50%', duration: 0.7, stagger: 0.07, ease: 'bounce.out',
    }, 0.3)
    .from(arrow, draw(gsap, arrow, { duration: 0.6, ease: 'power2.inOut' }), 0.9)
    .from($('#upg-new-browser'), { x: 30, opacity: 0, duration: 0.7 }, 1.2)
    .from($('#upg-aligned-feature, #upg-new-card-one, #upg-new-card-two, #upg-new-card-three'), { y: 14, opacity: 0, duration: 0.45, stagger: 0.1 }, 1.5)
    .from(ring, { scale: 0, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(2)' }, 2.1)
    .from(check, draw(gsap, [check], { duration: 0.35 }), 2.35)
  loop.to(arrow, { x: 6, duration: 1.1, ease: 'sine.inOut', repeat: -1, yoyo: true }, 0)
  return tl
}

function figma(gsap, $, loop) {
  const cursor = $('#ftw-cursor')
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
  tl.from($('#ftw-design-canvas, #ftw-wireframe-page'), { x: -14, opacity: 0, duration: 0.6 })
    .from(cursor, { x: -70, y: -60, opacity: 0, duration: 0.9, ease: 'power2.inOut' }, 0.4)
    .from($('#ftw-selection-frame'), { scale: 0, transformOrigin: '0% 0%', duration: 0.7, ease: 'power2.inOut' }, 0.6)
    .from($('#ftw-conversion-arrow'), { x: -8, opacity: 0, duration: 0.4 }, 1.3)
    .from($('#ftw-browser-window, #ftw-finished-page'), { x: 14, opacity: 0, duration: 0.6 }, 1.5)
    .from($('#ftw-website-card-one, #ftw-website-card-two, #ftw-website-card-three'), { y: 6, opacity: 0, duration: 0.4, stagger: 0.12 }, 1.9)
  loop.to(cursor, { x: 3, y: 3, duration: 1.6, ease: 'sine.inOut', repeat: -1, yoyo: true }, 0)
  return tl
}

function servers(gsap, $, loop) {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
  tl.from($('#srv-old-1, #srv-old-2, #srv-old-3'), { x: -14, opacity: 0, duration: 0.45, stagger: 0.1 })
    .from($('#srv-arrow'), { x: -8, opacity: 0, duration: 0.4 }, 0.5)
    .from($('#srv-new-1, #srv-new-2, #srv-new-3'), { x: -20, opacity: 0, duration: 0.5, stagger: 0.14 }, 0.7)
  $('#srv-new-1-light, #srv-new-2-light, #srv-new-3-light').forEach((light, i) => {
    loop.to(light, { opacity: 0.2, duration: 0.5, ease: 'sine.inOut', repeat: -1, repeatDelay: 0.5 + i * 0.35, yoyo: true }, i * 0.3)
  })
  loop.to($('#srv-arrow'), { x: 3, duration: 0.9, ease: 'sine.inOut', repeat: -1, yoyo: true }, 0)
  return tl
}

function gauges(gsap, $) {
  const tl = gsap.timeline()
  $('.svc-gauge').forEach((gauge, i) => {
    const score = Number(gauge.dataset.score)
    const arc = gauge.querySelector('.svc-gauge__value')
    const number = gauge.querySelector('.svc-gauge__number')
    const state = { value: 0 }
    tl.to(state, {
      value: score,
      duration: i ? 1.5 : 0.9,
      ease: 'power2.out',
      onUpdate() {
        arc.setAttribute('stroke-dasharray', `${state.value} 200`)
        arc.setAttribute('opacity', state.value > 0.5 ? 1 : 0)
        number.textContent = Math.round(state.value)
      },
    }, i * 0.9)
    arc.setAttribute('opacity', 0)
    number.textContent = 0
  })
  tl.from($('.svc-gauges__arrow'), { x: -10, opacity: 0, duration: 0.4 }, 0.7)
  return tl
}

export const motions = { websites, integrations, upgrades, figma, servers, gauges }
