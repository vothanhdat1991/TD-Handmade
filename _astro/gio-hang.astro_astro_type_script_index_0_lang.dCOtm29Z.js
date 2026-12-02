import{a as e,c as t,i as n,l as r,o as i,r as a,s as o}from"./cart.D9mcqvMg.js";var s=document.querySelector(`[data-cart-page]`),c=+s.dataset.threshold,l=+s.dataset.fee,u=s.querySelector(`[data-items]`);function d(){let i=e(),o=r(i,c,l);s.querySelector(`[data-empty]`).hidden=i.length>0,s.querySelector(`[data-summary]`).hidden=i.length===0,u.innerHTML=i.map(e=>`
      <li class="ci ci--lg">
        <a class="ci__thumb" href="/san-pham/${a(e.slug)}/" tabindex="-1" aria-hidden="true">${t(e)}</a>
        <div class="ci__body">
          <a class="ci__name" href="/san-pham/${a(e.slug)}/">${a(e.name)}</a>
          <span class="ci__meta">${n(e.price)}</span>
          ${e.option?`<span class="ci__meta">${a(e.option)}</span>`:``}
          ${e.engraving?`<span class="ci__meta">Khắc: “${a(e.engraving)}”</span>`:``}
          <div class="ci__row">
            <div class="qty" role="group" aria-label="Số lượng ${a(e.name)}">
              <button type="button" data-dec="${a(e.key)}" aria-label="Giảm số lượng">−</button>
              <span>${e.qty}</span>
              <button type="button" data-inc="${a(e.key)}" aria-label="Tăng số lượng">+</button>
            </div>
            <span class="ci__price">${n(e.price*e.qty)}</span>
          </div>
        </div>
        <button class="ci__remove" type="button" data-remove="${a(e.key)}" aria-label="Xóa ${a(e.name)}">Xóa</button>
      </li>`).join(``),s.querySelector(`[data-sub]`).textContent=n(o.subtotal),s.querySelector(`[data-ship]`).textContent=o.shipping?n(o.shipping):`Miễn phí`,s.querySelector(`[data-total]`).textContent=n(o.total),s.querySelector(`[data-ship-hint]`).textContent=o.subtotal<c?`Mua thêm ${n(c-o.subtotal)} để được miễn phí giao hàng.`:`Bạn được miễn phí giao hàng.`}u.addEventListener(`click`,t=>{let n=t.target.closest(`button`);if(!n)return;let r=n.dataset.inc||n.dataset.dec||n.dataset.remove,a=e().find(e=>e.key===r);a&&(n.dataset.inc&&o(a.key,a.qty+1),n.dataset.dec&&o(a.key,a.qty-1),n.dataset.remove&&i(a.key))}),window.addEventListener(`cart:change`,d),d();