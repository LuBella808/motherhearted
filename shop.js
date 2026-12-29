/* THE SWITCH. false = "save my spot" form. true = Stripe checkout.
   Before setting one to true, turn that payment link on in Stripe.
   See how a page looks when open by adding ?open=1 to its address. */
(function(){
  var OPEN={companion:false,peace:false,reset:false,course:false};
  var PAY={companion:"https://buy.stripe.com/3cIfZhgDc2GIawN4QNeEo0h",peace:"https://buy.stripe.com/5kQcN5fz84OQ5cterneEo0i",reset:"https://buy.stripe.com/cNicN50Eeftu8oFdnjeEo0j",course:"https://buy.stripe.com/4gM7sL5Yy3KM8oF0AxeEo0k"};
  var PAGE={peace:"/peace/checkout",reset:"/steady-heart-reset/checkout"};
  var LABEL={peace:"Yes, I want PEACE",reset:"Yes, I want the Reset"};
  var show=/[?&]open=1/.test(location.search);
  window.MH={on:function(k){return OPEN[k]||show},pay:PAY};
  var here=location.pathname.replace(/\/$/,"");
  for(var k in PAGE)if(OPEN[k]&&here===PAGE[k]){location.replace(PAY[k]);return}
  function run(){
    for(var k in PAY){if(!MH.on(k))continue;
      if(PAGE[k])document.querySelectorAll('a[href="'+PAGE[k]+'"]').forEach(function(a){a.href=PAY[k];a.textContent=LABEL[k]});
      document.querySelectorAll('[data-pay="'+k+'"]').forEach(function(a){a.href=PAY[k]});
      document.querySelectorAll('[data-soon="'+k+'"]').forEach(function(e){e.hidden=true});
      document.querySelectorAll('[data-open="'+k+'"]').forEach(function(e){e.hidden=false});
    }}
  document.readyState==="loading"?document.addEventListener("DOMContentLoaded",run):run();
})();
