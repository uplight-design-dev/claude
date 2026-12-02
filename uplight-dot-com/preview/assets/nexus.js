/* Behaviour for the rebuilt uplight.com design. Same behaviour as the live theme's inline/jQuery scripts, as plain
   JavaScript in one file so the Content-Security-Policy can forbid inline script. */
(function () {
  'use strict';
  var d = document;
  var $ = function (id) { return d.getElementById(id); };
  var all = function (sel, root) { return Array.prototype.slice.call((root || d).querySelectorAll(sel)); };
  var toggle = function (el, classes) { if (el) classes.split(' ').forEach(function (c) { el.classList.toggle(c); }); };

  d.body.classList.add('lg:overflow-auto');

  /* Mobile menus (top header and the sticky slide-in header share the same pattern) */
  function mobileMenu(openId, x1, x2, menuId, itemPrefix, subPrefix, onToggle) {
    var open = $(openId); var menu = $(menuId);
    if (!open || !menu) return;
    open.addEventListener('click', function () {
      d.body.classList.toggle('overflow-hidden');
      toggle(menu, 'translate-y-[-100%]');
      toggle($(x1), 'rotate-45 translate-y-[5px]' + (onToggle ? ' !bg-blue' : ''));
      toggle($(x2), 'rotate-[-45deg] translate-y-[-5px]' + (onToggle ? ' !bg-blue' : ''));
      if (onToggle) onToggle();
    });
    all('[id^="' + itemPrefix + '"]').forEach(function (item) {
      item.addEventListener('click', function () {
        var sub = $(subPrefix + item.id.split('-').pop());
        if (sub) sub.classList.remove('translate-x-[100%]');
      });
    });
    all('.back-button-mobile', menu.parentNode).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var sub = btn.closest('[id*="mobile-submenu-"]');
        if (sub && menu.contains(sub)) sub.classList.add('translate-x-[100%]');
      });
    });
  }
  mobileMenu($('mobile-t-open') ? 'mobile-t-open' : 'mobile-w-open', $('mobile-t-open') ? 'mobile-t-x-1' : 'mobile-w-x-1', $('mobile-t-open') ? 'mobile-t-x-2' : 'mobile-w-x-2', 'mobile-menu', 'mobile-menu-item-', 'mobile-submenu-',
    $('mobile-t-open') ? function () {
      all('.nav-open-fill-blue').forEach(function (el) { el.classList.toggle('!fill-blue'); });
      all('.nav-open-fill-green').forEach(function (el) { el.classList.toggle('!fill-green'); });
    } : null);
  var inner = $('header-slide-2024-inner');
  mobileMenu('mobile-s-open', 'mobile-s-x-1', 'mobile-s-x-2', 'slide-mobile-menu', 'slide-mobile-menu-item-', 'slide-mobile-submenu-', null);
  if ($('mobile-s-open') && inner) $('mobile-s-open').addEventListener('click', function () { inner.classList.toggle('shadow-none'); });

  /* Sticky header slides in when scrolling up past 300px */
  var slide = $('header-slide-2024'); var last = 0;
  if (slide) window.addEventListener('scroll', function () {
    var pos = window.pageYOffset || d.documentElement.scrollTop;
    if (pos < last && pos > 300) slide.classList.add('!mt-0'); else slide.classList.remove('!mt-0');
    last = pos;
  }, { passive: true });

  /* Footer accordions (mobile) */
  all('[id^="footer-menu-item-"]').forEach(function (item) {
    item.addEventListener('click', function () {
      var sub = $('footer-submenu-' + item.id.split('-').pop());
      var arrow = item.querySelector('.footer-menu-arrow');
      if (sub) { sub.classList.toggle('max-h-0'); sub.classList.toggle('max-h-screen'); if (arrow) arrow.classList.toggle('rotate-90'); }
    });
  });

  /* "What we do" tabs + mobile select */
  var select = $('tab-select');
  if (select) {
    var ACTIVE = ['active-tab', '!bg-white', '!text-black', 'hover:!bg-white'];
    var show = function (i) {
      all('.tab-content').forEach(function (el) { el.classList.remove('flex'); el.classList.add('hidden'); });
      var c = $('tab-content-' + i); if (c) { c.classList.remove('hidden'); c.classList.add('flex'); }
      all('.tab-label').forEach(function (el) { ACTIVE.forEach(function (k) { el.classList.remove(k); }); });
      var t = $('tab-' + i); if (t) ACTIVE.forEach(function (k) { t.classList.add(k); });
      select.value = 'tab-select' + i;
    };
    all('.tab-label').forEach(function (el) { el.addEventListener('click', function () { show(el.id.split('-')[1]); }); });
    select.addEventListener('change', function () { show(select.value.split('select')[1]); });
    show(0);
  }
})();
