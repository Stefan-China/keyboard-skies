import { load } from './load.js'
import { touchControls } from './touch.js'
import { view } from './view.js'
import { names, starts, stageSize, clamp, ahead } from './course.js'
import { game, initial, gain, level, trailColors } from './simulation.js'
import { sound } from './audio.js'

const $ = (id) => document.getElementById(id)
const saveKey = 'sugarstride.v1'
let u = initial()
try {
  Object.assign(u, JSON.parse(localStorage.getItem(saveKey) || '{}'))
} catch {}
const store = () => {
  try {
    localStorage.setItem(saveKey, JSON.stringify(u))
  } catch {}
}
const music = sound(u)
let render,
  sim,
  p,
  held = new Set(),
  screen = '',
  recenter = true,
  noticeUntil = 0,
  popUntil = 0,
  popStamp = -1,
  info = null
const book = $('book'),
  panel = $('panel')
const lossReasons = {
  'Missed the keys': '踩空了',
  'Aim for the arch': '没冲进拱门',
  'Peppermint collision': '撞上薄荷卷',
  'Jump or dodge the strike': '躲开或跳出落点',
  'Jump over the roll': '跳过滚筒',
  'Dodge the wheels': '躲开转轮',
  'Dodge the chocolate': '撞上大块巧克力',
  'Jump over the chocolate': '跳过巧克力',
  'The storm caught up': '风暴追上来了',
}
const timeText = (n) => n.toFixed(2) + ' s'
function message(str, duration = 1.2) {
  label('notice', str)
  noticeUntil = (sim?.time || 0) + duration
}
function fx(name, val) {
  if (name === 'reset') {
    recenter = true
    popUntil = 0
    store()
    return
  }
  music.event(name, val, p.key)
  const t = sim.time
  const burst = (color, n, power = 1) => render.burst(p.x, p.y + 0.26, -p.s, color, n, power)
  switch (name) {
    case 'sweet':
      burst(0xffce55, u.less ? 2 : 10, 0.72)
      break
    case 'thud':
    case 'land':
      if (!u.less) burst(0xffe788, 13, 0.79)
      break
    case 'level':
      if (t > noticeUntil - 0.3 && !sim.training) message('等级 ' + val, 0.83)
      if (!u.less) burst(0xffefa9, 16)
      break
    case 'trail':
      render.burst(p.x, p.y + 0.267, -p.s, trailColors[u.trail], 1 + u.trail, 0.48)
      break
    case 'step':
      if ((t > popStamp + 0.58 || val > gain(u)) && !u.less) {
        popStamp = t
        popUntil = t + 0.49
        $('pop').textContent = '+' + val
      }
      break
    case 'win':
      store()
      message(
        '+' +
          val.reward +
          ' 场胜' +
          '   ·   ' +
          timeText(val.runTime) +
          (val.record ? '   ·   个人最佳' : ''),
        1.94,
      )
      if (!u.less) {
        burst(0xffa842, 56, 2)
        burst(0xff6f83, 27, 2.5)
      }
      break
    case 'complete':
      info = val
      store()
      show('end')
      break
    case 'lose':
      message(lossReasons[val] || val, p.crash.duration - 0.08)
      if (!u.less && !p.crash.drop) render.burst(p.x, p.y + 0.84, -p.s - 0.26, 0xffb043, 26, 1.43)
      break
  }
}
function toggleSound() {
  music.toggle()
  updateSound()
  store()
}
function updateSound() {
  const label = u.sound ? '静音' : '开启声音'
  $('audio').title = label + ' (m)'
  $('audio').setAttribute('aria-label', label)
  $('audio')
    .querySelector('use')
    .setAttribute('href', u.sound ? '#loud' : '#quiet')
}
const groupNames = ['常青山谷', '灯笼之城', '冰川之冠']
const choices = [
  ['step', '步幅', '双倍', '三倍', '四倍', [4, 9, 18]],
  ['trail', '拖尾', '玫瑰', '薄荷', '兰花', [2, 6, 12]],
  ['aura', '光晕', '蜜金', '碧湾', '紫晶', [5, 11, 18]],
]
const offer = (key, title, cost, detail) =>
  `<button class="offer" data-id="${key}" ${cost === null || cost > u.wins ? 'disabled' : ''}><span>${title}<small>${detail}</small></span><span>${cost === null ? '已满级' : cost + ' 场胜'}</span></button>`
const button = (id, label, style = '') => `<button data-id="${id}" class="${style}">${label}</button>`
function show(where, focus = '') {
  screen = where
  held.clear()
  touch.reset()
  let title,
    html = '',
    strap = 'Keyboard Skies'
  const stats = `<p class="balance">${u.wins} 场胜 &nbsp; · &nbsp; 每步 +${gain(u)} &nbsp; · &nbsp; 等级 ${level(u)[0]}</p>`
  if (where === 'pause') {
    title = '暂停'
    html = `<p>${names[u.stage]} · ${timeText(sim.timer)}${u.best[u.stage] ? ' · 最佳 ' + timeText(u.best[u.stage]) : ''}</p>
  <div class="grid">${button('resume', '继续', 'mainBtn')}${button('again', '重开本关')}${button('shop', '升级')}${button('select', '选关')}${button('guide', '玩法说明')}${button('train', '速度训练')}</div>
  <div class="slider"><label for="pace">速度上限</label><input type="range" min="65" max="100" step="5" id="pace" value="${u.limit}"><output id="percent" for="pace">${u.limit}%</output></div>
  <label class="setting">自动奔跑<input id="running" type="checkbox" ${u.auto ? 'checked' : ''}></label>
  <label class="setting">与最佳回放竞速<input id="race" type="checkbox" ${u.race ? 'checked' : ''}></label>
  <label class="setting">减少动态<input id="motion" type="checkbox" ${u.less ? 'checked' : ''}></label>
  <label class="setting">音效<input id="sound" type="checkbox" ${u.effects ? 'checked' : ''}></label>
  <div class="slider"><label for="keys">键声</label><input type="range" min="0" max="100" step="1" id="keys" value="${u.keys}"><output id="keyLevel" for="keys">${u.keys}%</output></div>
  <div class="slider"><label for="music">音乐</label><input type="range" min="0" max="100" step="5" id="music" value="${u.music}"><output id="mix" for="music">${u.music}%</output></div>`
  } else if (where === 'shop') {
    title = '升级'
    html = stats
    for (let [key, label, ...opts] of choices) {
      const j = u[key],
        test = { ...u, [key]: j + 1 }
      html += offer(
        key,
        label + (j > 0 ? ' · ' + opts[j - 1] : ''),
        j === 3 ? null : opts[3][j],
        j === 3 ? '已满阶' : opts[j] + ' · 每步 +' + gain(test),
      )
    }
    const need = 10 + u.rebirth * 3
    html += `<button class="offer" data-id="rebirth" ${level(u)[0] < need ? 'disabled' : ''}><span>重生 · ×${u.rebirth + 2}<small>重置速度，换取长久倍率</small></span><span>需等级 ${need}</span></button>`
    html += `<div class="grid small">${button('pause', '菜单')}${button('resume', '继续', 'mainBtn')}</div>`
  } else if (where === 'rebirth') {
    title = '开始新的一生？'
    html = `<p>速度和等级会重置，每步会给你 +${gain({ ...u, rebirth: u.rebirth + 1 })} 速度。已买的升级、胜场和解锁的关卡全部保留。</p><div class="grid">${button('shop', '返回')}${button('confirm', '重生', 'mainBtn')}</div>`
  } else if (where === 'guide') {
    title = '玩法说明'
    html = `<div class="guide"><p>穿过每座金色拱门。每跑一步都在提速，带翅膀的火星一次给你三步额外速度。</p>
  <p>用方向键或 w、a、s、d 移动，空格跳，按住 shift 减速。手机上拖动左侧摇杆向前跑，左右拨动转向；轻推摇杆就能减速，右侧按键跳。</p>
  <p>金色箭头是缺口前的最后一排。朝淡蓝色的边缘跳，或跳过低矮的栏杆。绕开高的巧克力块，躲开转轮，跳过条纹滚筒。每第五关有守卫，避开它标记的落点，跑赢风暴。</p>
  <p>按 u 用胜场买升级，m 切换声音，Esc 暂停。开自动奔跑时，向前推启动，向后拉刹车。</p></div>${button('pause', '返回菜单', 'wide')}`
  } else if (where === 'select') {
    title = '选关'
    html = `<p>${u.race ? '与最佳回放的蓝色幽灵竞速，赢更多胜场。' : '重打关卡刷新最快时间，赢更多胜场。'}</p>`
    for (let j = 0; j < 3; j++) {
      html += '<h3>' + groupNames[j] + '</h3>'
      for (let i = j * 5; i < j * 5 + 5; i++)
        html += `<button class="pick" data-id="stage${i}" ${i > u.unlocked ? 'disabled' : ''}><span>${i + 1} · ${names[i]}</span><span>${i > u.unlocked ? '未解锁' : u.best[i] ? timeText(u.best[i]) : '开跑'}</span></button>`
    }
    html += button('pause', '返回菜单', 'wide')
  } else if (where === 'end') {
    title = '云海之上'
    html = `<p>全部 15 关通关。最后一座拱门给你 ${info.reward} 场胜场，用时${timeText(info.runTime)}。</p>${stats}<div class="grid">${button('stage0', '再跑一次', 'mainBtn')}${button('select', '最快纪录')}</div>`
  }
  panel.innerHTML = `<button data-id="resume" aria-label="关闭并继续" class="close"><svg aria-hidden="true"><use href="#cross"/></svg></button><div class="eyebrow"><svg aria-hidden="true"><use href="#wing"/></svg>${strap}<svg aria-hidden="true"><use href="#wing"/></svg></div><h2 id="heading">${title}</h2>${html}`
  if (!book.open) book.showModal()
  book.scrollTop = 0
  const target = focus ? panel.querySelector('[data-id="' + focus + '"]:enabled') : null
  ;(target || panel.querySelector('.mainBtn') || panel.querySelector('button')).focus({
    preventScroll: true,
  })
}
function play(i) {
  screen = ''
  held.clear()
  touch.reset()
  if (book.open) book.close()
  if (i !== undefined) {
    sim.reset(i)
    noticeUntil = 0
  }
  document.activeElement?.blur()
  store()
}
panel.addEventListener('click', (e) => {
  const id = e.target.closest('button')?.dataset.id
  if (!id) return
  music.wake()
  if (id === 'resume') play()
  else if (id === 'again') play(u.stage)
  else if (id.startsWith('stage')) play(+id.slice(5))
  else if (id === 'train') {
    play(u.stage)
    sim.train(true)
  } else if (id === 'confirm') {
    u.speed = 0
    u.rebirth++
    music.chime([440, 554, 659, 880, 1108])
    play(u.stage)
    message('重生 · 每步 +' + gain(u), 1.7)
  } else {
    const opt = choices.find((c) => c[0] === id)
    if (opt) {
      const cost = opt[5][u[id]]
      if (u.wins >= cost) {
        u.wins -= cost
        u[id]++
        store()
        music.chime([554, 659, 988])
        show('shop', id)
      }
    } else show(id)
  }
})
panel.addEventListener('input', (e) => {
  const el = e.target
  if (el.id === 'pace') {
    $('percent').textContent = el.value + '%'
    u.limit = +el.value
  }
  if (el.id === 'race') u.race = el.checked
  if (el.id === 'motion') u.less = el.checked
  if (el.id === 'running') u.auto = el.checked
  if (el.id === 'sound' || el.id === 'music' || el.id === 'keys') {
    if (el.id === 'sound') u.effects = el.checked
    else if (el.id === 'keys') {
      u.keys = +el.value
      $('keyLevel').textContent = u.keys + '%'
    } else {
      u.music = +el.value
      $('mix').textContent = u.music + '%'
    }
    if (!u.sound && (el.id === 'sound' ? u.effects : u[el.id] > 0)) toggleSound()
    music.wake()
    music.volume()
  }
  store()
})
book.addEventListener('cancel', (e) => {
  e.preventDefault()
  if (screen !== 'pause' && screen !== 'end') show('pause')
  else play()
})
$('shop').onclick = () => show('shop')
$('menu').onclick = () => show('pause')
$('audio').onclick = () => {
  toggleSound()
  $('audio').blur()
}
function down(code) {
  if (!sim || screen) return
  music.wake()
  if (sim.training) {
    sim.train(false)
    noticeUntil = 0
  }
  if (code === 'Space') sim.jump()
  held.add(code)
}
window.addEventListener('keydown', (e) => {
  if (!sim || screen || e.ctrlKey || e.altKey || e.metaKey) return
  const k = e.code
  if (k === 'Space' && e.target instanceof HTMLButtonElement) return
  if (
    [
      'Escape',
      'KeyP',
      'KeyU',
      'KeyM',
      'Space',
      'ArrowUp',
      'ArrowRight',
      'ArrowLeft',
      'ArrowDown',
      'KeyW',
      'KeyA',
      'KeyS',
      'KeyD',
      'ShiftLeft',
      'ShiftRight',
    ].includes(k)
  ) {
    e.preventDefault()
    if (e.repeat) return
    if (k === 'Escape' || k === 'KeyP') {
      show('pause')
      return
    }
    if (k === 'KeyU') {
      show('shop')
      return
    }
    if (k === 'KeyM') {
      toggleSound()
      return
    }
    document.activeElement?.blur()
    down(k)
  }
})
window.addEventListener('keyup', (e) => held.delete(e.code))
const touch = touchControls(
  () => !!sim && !screen,
  () => {
    music.wake()
    if (sim.training) {
      sim.train(false)
      noticeUntil = 0
    }
  },
  () => {
    down('Space')
    held.delete('Space')
  },
)
function suspend() {
  held.clear()
  touch.reset()
  if (sim && !screen && !p.fresh) show('pause')
  store()
}
window.addEventListener('blur', suspend)
document.addEventListener('visibilitychange', () => {
  if (document.hidden) suspend()
})
window.addEventListener('pagehide', store)
function label(id, value) {
  const node = $(id)
  if (node.textContent !== String(value)) node.textContent = value
}
function hud() {
  const t = sim.time,
    [l, xp] = level(u)
  label(
    'speed',
    u.speed < 10000
      ? u.speed
      : u.speed < 1e6
        ? Math.floor(u.speed / 1000) + 'k'
        : Math.floor(u.speed / 1e6) + 'm',
  )
  label('level', '等级 ' + l)
  $('exp').style.width = xp * 100 + '%'
  label('stage', '第 ' + (p.stage + 1) + ' 关')
  label('name', names[p.stage])
  label('wins', u.wins >= 10000 ? Math.floor(u.wins / 1000) + 'k' : u.wins)
  $('done').style.width = clamp(((p.s - starts[p.stage]) / stageSize[p.stage]) * 100, 0, 100) + '%'
  const progress = Math.round(parseFloat($('done').style.width))
  if (+$('road').getAttribute('aria-valuenow') !== progress)
    $('road').setAttribute('aria-valuenow', progress)
  const frame = u.less
    ? 16
    : !p.ground
      ? 22 + (p.vy < 0 ? 1 : 0)
      : Math.hypot(p.vx, p.vs) < 0.15
        ? 16
        : Math.floor((p.strides % 2) * 8)
  $('mini').style.backgroundPosition = ((frame % 8) * 100) / 7 + '% ' + Math.floor(frame / 8) * 50 + '%'
  $('hint').classList.toggle('hide', !p.fresh)
  const gap = ahead(p)
  const cue =
    gap &&
    !p.loss &&
    p.ground &&
    p.vs > 0 &&
    gap.lip >= p.s &&
    gap.lip - p.s < Math.min(0.53 * p.vs, Math.max(1.42, 0.71 * p.vs - (gap.end - gap.lip) - 0.22))
  $('hop').classList.toggle('cue', !!cue)
  if (cue) message('跳', 0.09)
  else if (sim.training) message('训练 · 移动跑完整段', 0.1)
  else if (p.chase > 0 && !p.loss && p.s - starts[p.stage] - p.chase < 7)
    message('跑赢风暴', 0.1)
  $('notice').style.opacity = t < noticeUntil ? 1 : 0
  $('fade').style.opacity =
    p.crash && !u.less ? clamp((p.crash.age - p.crash.duration + 0.21) * 5.4, 0, 1) : 0
  $('pop').style.opacity = t < popUntil ? 1 : 0
  if (t < popUntil)
    $('pop').style.transform = 'translateY(' + Math.round((popUntil - t) * 72 - 36) + 'px)'
}
async function main() {
  await Promise.all([
    load(),
    document.fonts.load('600 110px Dm'),
    document.fonts.load('550 30px Fraunces'),
  ])
  render = await view()
  sim = game(u, fx)
  p = sim.p
  updateSound()
  let last = performance.now(),
    saved = 0
  function frame(now) {
    const dt = clamp((now - last) / 1000, 0, 0.072)
    last = now
    music.update(p, screen)
    if (screen && render.resized) render.draw(p, sim.time, 0, u, true, sim.rival())
    if (!screen && dt > 0) {
      let check = (...keys) => keys.some((k) => held.has(k))
      sim.advance(dt, {
        up: check('KeyW', 'ArrowUp') || Math.max(0, touch.axes.y),
        down: check('KeyS', 'ArrowDown') || Math.max(0, -touch.axes.y),
        left: check('KeyA', 'ArrowLeft') || Math.max(0, -touch.axes.x),
        right: check('KeyD', 'ArrowRight') || Math.max(0, touch.axes.x),
        slow: check('ShiftLeft', 'ShiftRight'),
      })
      render.draw(p, sim.time, dt, u, recenter, sim.rival())
      if (recenter) $('loading').hidden = true
      recenter = false
      hud()
      if (sim.time - saved > 2) {
        store()
        saved = sim.time
      }
    }
    requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}
main().catch((e) => {
  console.error(e)
  const status = $('loading')
  status.hidden = false
  status.querySelector('span').textContent = /WebGL/i.test(e.message)
    ? '请用支持 WebGL 2 并开启硬件加速的浏览器打开。'
    : '关卡加载失败，请检查网络后重试。'
  const retry = status.querySelector('button')
  retry.hidden = false
  retry.onclick = () => location.reload()
})
