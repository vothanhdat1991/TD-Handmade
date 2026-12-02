import{a as e,c as t,i as n,l as r,o as i,r as a,s as o}from"./cart.D9mcqvMg.js";var s=window.__TDH_SHIP__,c=document.querySelector(`[data-cart-drawer]`),l=c.querySelector(`[data-cart-items]`),u=null;function d(){let i=e(),o=r(i,s.threshold,s.fee);document.querySelectorAll(`[data-cart-count]`).forEach(e=>{let t=e.textContent!==String(o.count);e.textContent=String(o.count),e.hidden=o.count===0,t&&o.count&&(e.classList.remove(`bump`),e.offsetWidth,e.classList.add(`bump`))}),c.querySelector(`[data-cart-heading-count]`).textContent=o.count?`(${o.count})`:``,c.querySelector(`[data-cart-subtotal]`).textContent=n(o.subtotal),c.querySelector(`[data-cart-empty]`).hidden=i.length>0,c.querySelector(`[data-cart-foot]`).hidden=i.length===0,c.querySelector(`[data-ship-progress]`).hidden=i.length===0;let u=s.threshold-o.subtotal;c.querySelector(`[data-ship-text]`).innerHTML=u>0?`Mua thêm <strong>${n(u)}</strong> để được miễn phí giao hàng`:`Đơn hàng của bạn được <strong>miễn phí giao hàng</strong>`,c.querySelector(`[data-ship-bar]`).style.transform=`scaleX(${Math.min(1,o.subtotal/s.threshold)})`,l.innerHTML=i.map(e=>`
      <li class="ci">
        <a class="ci__thumb" href="/san-pham/${a(e.slug)}/" tabindex="-1" aria-hidden="true">${t(e)}</a>
        <div class="ci__body">
          <a class="ci__name" href="/san-pham/${a(e.slug)}/">${a(e.name)}</a>
          ${e.option?`<span class="ci__meta">${a(e.option)}</span>`:``}
          ${e.engraving?`<span class="ci__meta">Khắc: “${a(e.engraving)}”</span>`:``}
          <div class="ci__row">
            <div class="qty" role="group" aria-label="Số lượng ${a(e.name)}">
              <button type="button" data-dec="${a(e.key)}" aria-label="Giảm số lượng">−</button>
              <span aria-live="polite">${e.qty}</span>
              <button type="button" data-inc="${a(e.key)}" aria-label="Tăng số lượng">+</button>
            </div>
            <span class="ci__price">${n(e.price*e.qty)}</span>
          </div>
        </div>
        <button class="ci__remove" type="button" data-remove="${a(e.key)}" aria-label="Xóa ${a(e.name)} khỏi giỏ">Xóa</button>
      </li>`).join(``)}l.addEventListener(`click`,t=>{let n=t.target.closest(`button`);if(!n)return;let r=e(),a=n.dataset.inc||n.dataset.dec||n.dataset.remove,s=r.find(e=>e.key===a);s&&(n.dataset.inc&&o(s.key,s.qty+1),n.dataset.dec&&o(s.key,s.qty-1),n.dataset.remove&&i(s.key))});function f(){u=document.activeElement,d(),c.hidden=!1,requestAnimationFrame(()=>c.classList.add(`is-open`)),document.body.style.overflow=`hidden`,c.querySelector(`[data-cart-close].icon-btn`)?.focus()}function p(){c.classList.remove(`is-open`),document.body.style.overflow=``,setTimeout(()=>c.hidden=!0,300),u?.focus()}document.querySelectorAll(`[data-cart-open]`).forEach(e=>e.addEventListener(`click`,f)),c.querySelectorAll(`[data-cart-close]`).forEach(e=>e.addEventListener(`click`,p)),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&!c.hidden&&p()}),window.addEventListener(`cart:open`,f),window.addEventListener(`cart:change`,d),window.addEventListener(`storage`,d),d();