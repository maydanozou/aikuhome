/* AikuHome keelevalik: ET (vaikimisi), EN, RU. Staatilised tekstid tulevad HTML-ist (ET), tõlked on siin. */
(function(){
var D={
et:{
  all:"Kõik", other:"Muu", none:"Sellist toodet ei leitud.",
  buy:"Osta Yagas", ask:"Küsi arvet",
  mail_subj:"Arve soov", mail_body:"Tere! Soovin arvet tootele:\n",
  inv_subj:"Arve: ", inv_body:"Tere! Soovin arvet tootele: ",
  sending:"Saadan…", sent:"Aitäh! Saime sõnumi kätte ja vastame peagi.", failed:"Saatmine ebaõnnestus. Proovi hiljem uuesti.",
  toTop:"Tagasi kategooriate juurde",
  cond:{"Uus":"Uus","Uueväärne":"Uueväärne","Hea":"Hea","Keskmine":"Keskmine"},
  cats:{iron:"Triikrauad",steam:"Aurutid ja vertikaaltriikraud",kann:"Veekeetjad",blend:"Blenderid ja mikserid",kohv:"Kohvimasinad",tost:"Röstrid, grillid ja vahvlid",hakk:"Hakkijad",citrus:"Tsitruspressid",frit:"Fritüürid",tolm:"Tolmuimejad",termos:"Termosed ja pudelid",lamp:"Lambid",koer:"Koeratooted"}
},
en:{
  all:"All", other:"Other", none:"No such product found.",
  buy:"Buy on Yaga", ask:"Ask for an invoice",
  mail_subj:"Invoice request", mail_body:"Hello! I would like an invoice for this product:\n",
  inv_subj:"Invoice: ", inv_body:"Hello! I would like an invoice for: ",
  sending:"Sending…", sent:"Thank you! We got your message and will reply soon.", failed:"Sending failed. Please try again later.",
  toTop:"Back to categories",
  cond:{"Uus":"New","Uueväärne":"Like new","Hea":"Good","Keskmine":"Fair"},
  cats:{iron:"Irons",steam:"Steamers and vertical irons",kann:"Kettles",blend:"Blenders and mixers",kohv:"Coffee machines",tost:"Toasters, grills and waffle makers",hakk:"Choppers",citrus:"Citrus juicers",frit:"Deep fryers",tolm:"Vacuum cleaners",termos:"Thermoses and bottles",lamp:"Lamps",koer:"Dog products"},
  /* staatilised */
  t_home:"AikuHome – home appliances at great prices", t_cat:"Products – AikuHome",
  home_aria:"AikuHome home page",
  nav_how:"How to buy", nav_contact:"Contact", nav_products:"Products",
  f_yaga:"Our Yaga shop", f_print:"3D printing: AikuPrint",
  h1:"Home appliances <em>at great prices</em>",
  lead:"Returned and open-box home appliances: irons, kettles, blenders, coffee machines and other household items. All tested and in working order. Buy on Yaga or directly with an invoice.",
  see:"View products", how:"How to buy",
  tr1:"products sold on Yaga", tr2:"120 buyer reviews", tr3b:"Tested", tr3:"all products in working order", tr4:"pickup also available in Haabersti",
  pick_h:"View products", pick_sub:"Pick a category and browse everything available.", all_products:"All products",
  how_sub:"Two options, and shipping is the same either way.",
  v1:"Option 1", v1h:"Buy on Yaga", v1p:"Choose a product and press “Buy on Yaga”. The order, payment and buyer protection all go through Yaga.",
  v2:"Option 2", v2h:"Buy directly with an invoice (no Yaga fee)", v2p:"Write to us via the <a href=\"#kontakt\">contact form</a>, email or WhatsApp. We will send an invoice and agree on the purchase directly.",
  ship:"<b>Shipping</b> in both cases to a Unisend parcel locker for €2.02. You can also pick the item up in Haabersti, Tallinn.",
  c_h:"Contact", c_sub:"A question, an invoice request or want more photos of a product? Write to us.",
  fm_h:"Send a message", fm_p:"Please include the product name or Yaga link.", fm_name:"Name", fm_mail:"Email", fm_msg:"Message",
  fm_ph:"E.g. I would like to buy [product name or Yaga link], please send an invoice.", fm_send:"Send",
  fm_fine:"We reply to invoice requests and questions by email. Shipping: Unisend €2.02 or pickup in person (Haabersti, Tallinn).",
  ct_h:"Get in touch", ct_p:"On WhatsApp you can also ask for extra photos and video. For an invoice, please write by email.",
  ct_mail:"Email", ct_fb:"Message us on Facebook", ct_call:"Call",
  products:"Products", search_ph:"Search, e.g. Rowenta",
  sort_brand:"Brand A–Z", sort_asc:"Price: low to high", sort_desc:"Price: high to low",
  cat_note:"Buy on Yaga, or write to us and we will send an invoice, so no Yaga fee is added. Shipping to a Unisend parcel locker €2.02. <a href=\"index.html#kontakt\">Contact</a>"
},
ru:{
  all:"Все", other:"Другое", none:"Такой товар не найден.",
  buy:"Купить на Yaga", ask:"Запросить счёт",
  mail_subj:"Запрос счёта", mail_body:"Здравствуйте! Прошу выставить счёт на товар:\n",
  inv_subj:"Счёт: ", inv_body:"Здравствуйте! Прошу выставить счёт на товар: ",
  sending:"Отправляю…", sent:"Спасибо! Мы получили сообщение и скоро ответим.", failed:"Не удалось отправить. Попробуйте позже.",
  toTop:"Назад к категориям",
  cond:{"Uus":"Новый","Uueväärne":"Как новый","Hea":"Хорошее","Keskmine":"Среднее"},
  cats:{iron:"Утюги",steam:"Отпариватели и вертикальные утюги",kann:"Чайники",blend:"Блендеры и миксеры",kohv:"Кофемашины",tost:"Тостеры, грили и вафельницы",hakk:"Измельчители",citrus:"Соковыжималки для цитрусовых",frit:"Фритюрницы",tolm:"Пылесосы",termos:"Термосы и бутылки",lamp:"Лампы и светильники",koer:"Товары для собак"},
  t_home:"AikuHome – бытовая техника по выгодным ценам", t_cat:"Товары – AikuHome",
  home_aria:"Главная страница AikuHome",
  nav_how:"Как купить", nav_contact:"Контакты", nav_products:"Товары",
  f_yaga:"Наш магазин на Yaga", f_print:"3D-печать: AikuPrint",
  h1:"Бытовая техника <em>по выгодным ценам</em>",
  lead:"Возвратная техника и товары со вскрытой упаковкой: утюги, чайники, блендеры, кофемашины и другие бытовые товары. Всё проверено и работает. Покупайте на Yaga или напрямую по счёту.",
  see:"Смотреть товары", how:"Как купить",
  tr1:"проданных товаров на Yaga", tr2:"120 отзывов покупателей", tr3b:"Проверено", tr3:"вся техника рабочая", tr4:"самовывоз возможен в Хааберсти",
  pick_h:"Смотреть товары", pick_sub:"Выберите категорию и смотрите все доступные товары.", all_products:"Все товары",
  how_sub:"Два варианта, доставка в обоих случаях одинаковая.",
  v1:"Вариант 1", v1h:"Купить на Yaga", v1p:"Выберите товар и нажмите «Купить на Yaga». Заказ, оплата и защита покупателя проходят через Yaga.",
  v2:"Вариант 2", v2h:"Купить напрямую по счёту (без комиссии Yaga)", v2p:"Напишите нам через <a href=\"#kontakt\">контактную форму</a>, по e-mail или в WhatsApp. Мы вышлем счёт и договоримся о покупке напрямую.",
  ship:"<b>Доставка</b> в обоих случаях в посылочный автомат Unisend за 2,02&nbsp;€. По желанию товар можно забрать в Хааберсти, Таллин.",
  c_h:"Контакты", c_sub:"Вопрос, запрос счёта или нужны дополнительные фото товара? Напишите нам.",
  fm_h:"Отправить сообщение", fm_p:"Укажите, пожалуйста, название товара или ссылку на Yaga.", fm_name:"Имя", fm_mail:"E-mail", fm_msg:"Сообщение",
  fm_ph:"Напр.: Хочу купить [название товара или ссылка Yaga], пришлите, пожалуйста, счёт.", fm_send:"Отправить",
  fm_fine:"На запросы счетов и вопросы отвечаем по e-mail. Доставка: Unisend 2,02&nbsp;€ или самовывоз (Хааберсти, Таллин).",
  ct_h:"Связаться с нами", ct_p:"В WhatsApp можно запросить дополнительные фото и видео. Для счёта напишите на e-mail.",
  ct_mail:"E-mail", ct_fb:"Напишите нам в Facebook", ct_call:"Позвонить",
  products:"Товары", search_ph:"Поиск: Rowenta",
  sort_brand:"Бренд А–Я", sort_asc:"Цена: по возрастанию", sort_desc:"Цена: по убыванию",
  cat_note:"Покупайте на Yaga или напишите нам, и мы вышлем счёт, тогда комиссия Yaga не добавляется. Доставка в посылочный автомат Unisend 2,02&nbsp;€. <a href=\"index.html#kontakt\">Контакты</a>"
}};
var LANGS=["et","en","ru"], lang="et", listeners=[];
try{var s=localStorage.getItem("aikuhome_lang");if(LANGS.indexOf(s)>-1)lang=s}catch(e){}
var q=(location.search.match(/[?&]lang=(et|en|ru)/)||[])[1];if(q){lang=q;try{localStorage.setItem("aikuhome_lang",q)}catch(e){}}

function t(k){var v=D[lang]&&D[lang][k];if(v==null)v=D.et[k];return v==null?"":v}
function n(c){
  if(lang==="en")return c+(c===1?" product":" products");
  if(lang==="ru"){var a=c%10,b=c%100;return c+" "+(a===1&&b!==11?"товар":(a>=2&&a<=4&&(b<10||b>=20)?"товара":"товаров"))}
  return c+" toodet";
}
function cat(c){var m=D[lang].cats&&D[lang].cats[c.id];return m||D.et.cats[c.id]||c.name}
function cond(c){var m=D[lang].cond&&D[lang].cond[c];return m||c}

function apply(){
  document.documentElement.lang=lang;
  var els=document.querySelectorAll("[data-i],[data-ih],[data-ip]");
  for(var i=0;i<els.length;i++){
    var el=els[i];
    if(el.hasAttribute("data-i")){
      if(el.dataset.et==null)el.dataset.et=el.textContent;
      var v=lang==="et"?null:D[lang][el.getAttribute("data-i")];
      el.textContent=v!=null?v:el.dataset.et;
    }
    if(el.hasAttribute("data-ih")){
      if(el.dataset.etH==null)el.dataset.etH=el.innerHTML;
      var w=lang==="et"?null:D[lang][el.getAttribute("data-ih")];
      el.innerHTML=w!=null?w:el.dataset.etH;
    }
    if(el.hasAttribute("data-ip")){
      if(el.dataset.etP==null)el.dataset.etP=el.getAttribute("placeholder")||"";
      var p=lang==="et"?null:D[lang][el.getAttribute("data-ip")];
      el.setAttribute("placeholder",p!=null?p:el.dataset.etP);
    }
  }
  var ma=document.querySelectorAll("[data-mail]");
  for(var j=0;j<ma.length;j++){ma[j].href="mailto:"+ma[j].getAttribute("data-mail")+"?subject="+encodeURIComponent(t("mail_subj"))+"&body="+encodeURIComponent(t("mail_body"))}
  var aa=document.querySelectorAll("[data-aria]");
  for(var k=0;k<aa.length;k++){var key=aa[k].getAttribute("data-aria");if(aa[k].dataset.etA==null)aa[k].dataset.etA=aa[k].getAttribute("aria-label")||"";var ar=lang==="et"?null:D[lang][key];aa[k].setAttribute("aria-label",ar!=null?ar:aa[k].dataset.etA)}
  var bs=document.querySelectorAll(".lang button");
  for(var m=0;m<bs.length;m++)bs[m].setAttribute("aria-pressed",bs[m].getAttribute("data-lang")===lang?"true":"false");
}
function set(l){
  if(LANGS.indexOf(l)<0||l===lang)return;
  lang=l;try{localStorage.setItem("aikuhome_lang",l)}catch(e){}
  apply();for(var i=0;i<listeners.length;i++)listeners[i](l);
}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".lang button");if(b)set(b.getAttribute("data-lang"))});
window.I18N={t:t,n:n,cat:cat,cond:cond,set:set,onChange:function(f){listeners.push(f)},get lang(){return lang}};
apply();
})();
