import{h as i}from"./saveGame-Dfd4U5EJ.js";import{t as e,l as r,s}from"./locale-CgdvcXRp.js";const t=document.createElement("main");t.className="motel-menu";function a(){t.innerHTML=`
  <div class="lobby" aria-hidden="true">
    <i class="power-cut"></i>
    <svg viewBox="0 0 1920 1080">
      <defs>
        <radialGradient id="warmTube">
          <stop stop-color="#fff5c3" stop-opacity=".48"/>
          <stop offset="1" stop-color="#ffbb74" stop-opacity="0"/>
        </radialGradient>
        <filter id="ink-loss">
          <feTurbulence type="fractalNoise" baseFrequency=".41" numOctaves="3" seed="12"/>
          <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 4 -.52"/>
          <feComposite in="SourceGraphic" operator="in"/>
        </filter>
      </defs>
      <ellipse class="ceiling-tube" cx="960" cy="219" rx="305" ry="78" fill="url(#warmTube)"/>
      <g transform="translate(1305 461) skewY(-12) scale(.43 1)">
        <path class="second-hand" d="M0 -41V9" stroke="#f25b32" stroke-width="4"/>
      </g>
      <g class="recorder">
        <circle cx="1093" cy="477" r="3" fill="#ff543c"/>
        <ellipse cx="1093" cy="477" rx="18" ry="12" fill="url(#warmTube)"/>
      </g>
    </svg>
  </div>
  <section>
    <h1 aria-label="Scrap: Motel">
      <span>SCRAP:</span>
      <svg viewBox="0 0 360 94" fill="currentColor" fill-rule="evenodd" aria-hidden="true">
        <path d="M0 94V0H26L41 40L56 0H82V94H61V40L47 77H35L21 40V94Z"/>
        <path d="M92 12L104 0H148L160 12V82L148 94H104L92 82ZM115 20V74H137V20Z"/>
        <path d="M168 0H232V21H212V94H188V21H168Z"/>
        <path d="M240 0H298V20H263V36H293V56H263V74H298V94H240Z"/>
        <path d="M307 0H330V73H360V94H307Z"/>
      </svg>
    </h1>
    <div class="motel-actions">
      <a href="./kitchen.html?room=hall&play=continue" hidden>${e("Продолжить","Continue")}</a>
      <button type="button">${e("Новая игра","New game")}</button>
    </div>
  </section>
  <footer>
    <div role="group" aria-label="${e("Язык","Language")}">
      <button type="button" lang="ru" aria-pressed="${r==="ru"}">Русский</button>
      <span aria-hidden="true">/</span>
      <button type="button" lang="en" aria-pressed="${r==="en"}">English</button>
    </div>
    <small>${e("Закрытая альфа","Closed alpha")}</small>
  </footer>
  <dialog aria-labelledby="overwrite-heading" aria-describedby="overwrite-details">
    <h2 id="overwrite-heading">${e("Начать заново?","Start over?")}</h2>
    <p id="overwrite-details">${e("Новая игра заменит текущее сохранение.","A new game will replace your current save.")}</p>
    <form method="dialog">
      <button autofocus>${e("Отмена","Cancel")}</button>
      <a href="./kitchen.html?room=hall&play=new">${e("Начать заново","Start over")}</a>
    </form>
  </dialog>
`,document.body.replaceChildren(t);const n=t.querySelector(".motel-actions a"),l=t.querySelector("dialog");n.hidden=!i(),t.querySelector(".motel-actions button").onclick=()=>{i()?l.showModal():location.assign(l.querySelector("a").href)};for(const o of t.querySelectorAll("footer button"))o.onclick=()=>{o.lang!==r&&(s(o.lang==="en"?"en":"ru"),a(),t.querySelector("button[aria-pressed=true]")?.focus())}}a();window.addEventListener("pageshow",a);window.addEventListener("storage",a);
