(() => {
  const id = 'G-KZMBN617XH'
  const key = 'portfolio.analytics.v1'
  const host = document.createElement('div')
  const slot = document.getElementById('privacy-controls')
  ;(slot || document.body).append(host)
  const ui = host.attachShadow({mode:'open'})
  ui.innerHTML = `
    <style>
      :host{display:block;background:#103b3e;color:#efffff;text-align:center;font:14px/1.5 Jakarta,system-ui,sans-serif;padding:${slot ? '0' : '12px'}}
      a,button{color:inherit;font:inherit;text-underline-offset:3px}
      button{cursor:pointer;border:0;background:none;text-decoration:underline;padding:8px}
      section{position:fixed;bottom:16px;left:16px;width:min(396px,calc(100vw - 32px));box-sizing:border-box;padding:20px;text-align:left;background:#103b3e;color:white;border:1px solid #ffffff42;border-radius:20px;box-shadow:0 8px 32px #001b2040;z-index:2147483646;max-height:85vh;overflow:auto}
      strong{font-size:18px}p{margin:6px 0 15px}
      div{display:flex;gap:10px}
      div button{background:#bdecea;color:#103b3e;border-radius:24px;flex:1;text-decoration:none;font-weight:700;min-height:44px}
      div button:hover{background:white}
    </style>
    <a href="/privacy/">Privacy</a> · <button id="settings">Cookie settings</button>
    <section hidden aria-label="Analytics preferences">
      <strong>Allow analytics cookies?</strong>
      <p>I use Google Analytics to see which projects and services visitors explore and count successful enquiries. The site works either way. <a href="/privacy/">Privacy policy</a></p>
      <div><button id="reject">Reject</button><button id="accept">Accept</button></div>
    </section>`
  const panel = ui.querySelector('section')
  const settings = ui.querySelector('#settings')
  const accept = ui.querySelector('#accept')
  const reject = ui.querySelector('#reject')
  let loaded = false
  let enabled = false
  function tag(){ window.dataLayer.push(arguments) }
  function apply(choice){
    enabled = choice === 'yes'
    window['ga-disable-'+id] = !enabled
    panel.hidden = enabled || choice === 'no' || location.pathname.startsWith('/privacy')
    if (!enabled) {
      for (const cookie of ['_ga','_ga_'+id.slice(2)]) {
        document.cookie = cookie+'=; Max-Age=0; Path=/'
      }
      return
    }
    if (loaded) return
    loaded = true
    window.dataLayer = window.dataLayer || []
    window.gtag = tag
    tag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'})
    tag('js',new Date())
    tag('config',id,{
      allow_google_signals:false, allow_ad_personalization_signals:false,
      cookie_domain:'none',cookie_expires:15552000,
      page_location:document.querySelector('link[rel=canonical]').href,
      page_referrer:document.referrer.split(/[?#]/)[0]
    })
    const script = document.createElement('script')
    script.async = true
    script.src = 'https://www.googletagmanager.com/gtag/js?id='+id
    document.head.append(script)
  }
  window.portfolioEvent = (event, fields={}) => {
    if (enabled) tag('event',event,fields)
  }
  settings.onclick = () => { panel.hidden=false; reject.focus() }
  function choose(value){
    const restore = ui.activeElement?.matches(':focus-visible')
    try { localStorage.setItem(key,value) } catch {}
    apply(value)
    if (restore) settings.focus({preventScroll:true})
  }
  accept.onclick = () => choose('yes')
  reject.onclick = () => choose('no')
  function sync(){
    let value
    try { value = localStorage.getItem(key) } catch {}
    apply(value)
  }
  window.addEventListener('storage',sync)
  window.addEventListener('pageshow',sync)
  sync()
})()
