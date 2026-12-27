const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')
const button = document.querySelector('button')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
let width, height, frame, last = 0, t = 0, paused = reduced.matches
let x = 0, y = 0, targetX = 0, targetY = 0
const stars = Array.from({length: 240}, () => [Math.random(),Math.random(),Math.random(),Math.random()*6.28])
function resize() {
  width = innerWidth
  height = innerHeight
  const scale = Math.min(1.6, devicePixelRatio || 1)
  canvas.width = width * scale
  canvas.height = height * scale
  ctx.setTransform(scale,0,0,scale,0,0)
  draw()
}
function draw() {
  ctx.clearRect(0,0,width,height)
  const amount = Math.min(240,Math.ceil(width*height/5600)+36)
  for(let i=0;i<amount;i++){
    const [u,v,z,phase] = stars[i]
    const px = u*width + z*(x*24+12*Math.sin(phase+t*.2))
    const py = v*height + z*(y*24+16*Math.cos(phase+t*.16))
    const fade = Math.min(1,Math.abs(u-.5)*3+.08)
    const radius = .6+z*z*1.35
    ctx.globalAlpha = (.48+.36*Math.sin(phase+t*.6))*fade
    ctx.fillStyle = '#ff263f'
    ctx.beginPath()
    ctx.arc(px,py,radius,0,Math.PI*2)
    ctx.fill()
    if(z>.8){
      ctx.globalAlpha *= .085
      ctx.beginPath()
      ctx.arc(px,py,radius*3,0,Math.PI*2)
      ctx.fill()
    }
  }
  // Fine red contours fade out before reaching the central text.
  for(const side of [-1,1]){
    const edge = side<0?0:width
    const reach=width*(width<650?.32:.43)
    const ink=ctx.createLinearGradient(edge,0,edge-side*reach,0)
    ink.addColorStop(0,'#ff203c')
    ink.addColorStop(.55,'#c81225a0')
    ink.addColorStop(1,'#c8122500')
    ctx.strokeStyle=ink
    ctx.lineWidth=.8
    for(let i=0;i<24;i++){
      const layer=i/23
      ctx.beginPath()
      ctx.globalAlpha=.12+.33*Math.pow(1-layer,3)
      for(let j=0;j<=84;j++){
        const u=j/84
        const base=height*(width<650?.83:.67)
        const wave=Math.sin(u*5+side*1.35+t*.16+layer*1.55)
        const rise=wave*(.065+.053*layer)+layer*.085+u*.14
        ctx.lineTo(edge-side*u*reach,base+rise*height+(y*18+x*side*9)*layer)
      }
      ctx.stroke()
    }
  }
  ctx.globalAlpha=1
}
function tick(now){
  if(now-last>=33){
    t+=Math.min(.08,(now-last)/1000)
    last=now
    x+=(targetX-x)*.09
    y+=(targetY-y)*.09
    draw()
  }
  frame=requestAnimationFrame(tick)
}
function sync(){
  cancelAnimationFrame(frame)
  button.hidden=reduced.matches
  button.title=paused?'Reanudar animación':'Pausar animación'
  button.setAttribute('aria-label',button.title)
  button.querySelector('path').setAttribute('d',paused?'M7 4v16l13-8Z':'M7 5h3v14H7zm7 0h3v14h-3z')
  if(!paused && !document.hidden) frame=requestAnimationFrame(tick)
}
addEventListener('pointermove',event=>{
  if(paused || event.pointerType!=='mouse') return
  targetX=event.clientX/width-.5
  targetY=event.clientY/height-.5
},{passive:true})
button.onclick=()=>{paused=!paused;sync()}
reduced.onchange=()=>{paused=reduced.matches;sync()}
document.addEventListener('visibilitychange',sync)
addEventListener('resize',resize)
resize()
sync()
