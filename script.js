// ---- language ----
function setLang(l){
  document.documentElement.classList.toggle('lang-ru', l==='ru');
  document.documentElement.lang = l;
  var az=document.getElementById('btn-az'), ru=document.getElementById('btn-ru');
  if(az) az.classList.toggle('on', l==='az');
  if(ru) ru.classList.toggle('on', l==='ru');
  try{localStorage.setItem('inco-lang', l);}catch(e){}
}
try{
  var saved = localStorage.getItem('inco-lang');
  if(saved==='ru') setLang('ru');
}catch(e){}

// ---- scroll-triggered reveal ----
(function(){
  var els = Array.prototype.slice.call(document.querySelectorAll('.reveal-io'));
  els.forEach(function(el){
    var parent = el.parentElement;
    var siblings = Array.prototype.filter.call(parent.children, function(c){return c.classList.contains('reveal-io');});
    var idx = siblings.indexOf(el);
    el.style.transitionDelay = Math.min(idx * 90, 360) + 'ms';
  });

  function reveal(el){ el.classList.add('in-view'); }

  // Reveal anything already on-screen at load immediately — some browsers
  // delay IntersectionObserver's first callback, which would otherwise
  // leave already-visible content permanently invisible.
  var vh = window.innerHeight || document.documentElement.clientHeight;
  els.forEach(function(el){
    var r = el.getBoundingClientRect();
    if(r.top < vh && r.bottom > 0) reveal(el);
  });

  if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          reveal(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, {threshold:0.15, rootMargin:'0px 0px -40px 0px'});
    els.forEach(function(el){ if(!el.classList.contains('in-view')) io.observe(el); });
  } else {
    els.forEach(reveal);
  }

  // Hard safety net: guarantee visibility no matter what goes wrong above.
  setTimeout(function(){ els.forEach(reveal); }, 300);
})();

// ---- application form (apply page only) ----
// Setup: create a form endpoint at https://formspree.io (free tier is enough),
// then paste the endpoint URL below, e.g. "https://formspree.io/f/abcd1234".
var FORM_ENDPOINT = "";

var form = document.getElementById('apply-form');
if(form){
  form.addEventListener('submit', function(ev){
    ev.preventDefault();
    if(!form.reportValidity()) return;
    var data = new FormData(form);
    data.append('lang', document.documentElement.lang);
    var done = function(){
      form.classList.add('sent');
      document.getElementById('form-ok').classList.add('show');
      document.getElementById('form-ok').scrollIntoView({behavior:'smooth', block:'center'});
    };
    if(FORM_ENDPOINT){
      fetch(FORM_ENDPOINT, {method:'POST', body:data, headers:{'Accept':'application/json'}})
        .then(function(r){ if(r.ok){ done(); } else { alert('Xəta baş verdi. Bir az sonra yenidən cəhd edin. / Произошла ошибка, попробуйте позже.'); } })
        .catch(function(){ alert('Şəbəkə xətası. / Ошибка сети.'); });
    } else {
      // No endpoint configured yet — fall back to a pre-filled email draft.
      var body = '';
      data.forEach(function(v,k){ body += k + ': ' + v + '\n'; });
      window.location.href = 'mailto:apply@incoclub.berlin?subject=' +
        encodeURIComponent('INCO CLUB — müraciət') + '&body=' + encodeURIComponent(body);
      done();
    }
  });
}
