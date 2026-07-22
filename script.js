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
  document.querySelectorAll('.reveal-io').forEach(function(el){
    var parent = el.parentElement;
    var siblings = Array.prototype.filter.call(parent.children, function(c){return c.classList.contains('reveal-io');});
    var idx = siblings.indexOf(el);
    el.style.transitionDelay = Math.min(idx * 90, 360) + 'ms';
  });
  if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, {threshold:0.15, rootMargin:'0px 0px -40px 0px'});
    document.querySelectorAll('.reveal-io').forEach(function(el){ io.observe(el); });
  } else {
    document.querySelectorAll('.reveal-io').forEach(function(el){ el.classList.add('in-view'); });
  }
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
