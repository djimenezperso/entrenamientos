// Pestaña legal del Analizador: aviso, privacidad y condiciones. Siempre a mano abajo, y se acepta una vez antes de crear la cuenta
(()=>{
const V="2027-01-01",L=typeof LANG==="string"?LANG:"es",M='<a href="mailto:djimenezpenapro@gmail.com">djimenezpenapro@gmail.com</a>',
TIT={es:"empresario individual",fr:"entrepreneur individuel",en:"sole trader (France)"}[L];
const T={
es:{tabs:["Condiciones","Privacidad","Aviso legal"],ok:"Aceptar",pie:"Condiciones · Privacidad · Aviso legal",intro:"Antes de crear tu cuenta, léelo y acepta.",
c:`<p><b>Qué es.</b> Análisis en vídeo de snatch, clean y jerk. Los 3 primeros son gratis.</p>
<p><b>Precio.</b> 10 análisis por 4,99 € en un solo pago, o ilimitado por 9,99 € al mes. TVA non applicable, art. 293 B du CGI (sin IVA).</p>
<p><b>Renovación y cancelación.</b> El ilimitado se renueva cada mes, sin permanencia. Lo cancelas aquí mismo, en tu cuenta, con «Cancelar mi suscripción». Mantienes el acceso hasta el final del mes pagado.</p>
<p><b>Desistimiento.</b> Tienes 14 días desde la compra para echarte atrás sin dar motivos, escribiendo a ${M}. Te devolvemos el dinero en 14 días como máximo, por el mismo medio de pago.</p>
<p><b>Garantía.</b> Tienes la garantía legal de conformidad de los servicios digitales.</p>
<p><b>Edad.</b> Necesitas al menos 16 años para crear una cuenta, y 18 o permiso de tus padres para comprar.</p>
<p><b>Entrena con cabeza.</b> El análisis es una ayuda. No sustituye a un entrenador ni a un médico. Para si sientes dolor.</p>
<p><b>Reclamaciones.</b> Escribe primero a ${M}. Mediador de consumo: pendiente de designar. Se aplica la ley francesa, sin quitarte la protección de tu país de residencia.</p>`,
p:`<p><b>Tus vídeos no salen de tu móvil.</b> El análisis se hace en tu navegador. No los recibimos ni los guardamos.</p>
<p><b>Responsable.</b> Diego Jiménez Peña, con los datos del aviso legal.</p>
<p><b>Qué guardamos y por qué.</b></p><ul><li>Tu correo, para crear la cuenta y mandarte el código (contrato).</li><li>Cuántos análisis llevas (contrato).</li><li>Tus compras: producto, fecha, correo de pago e identificadores de Stripe (contrato y obligación contable). La tarjeta solo la ve Stripe.</li><li>El código de recomendación, si llegas con uno, para pagar la comisión a quien te recomendó (interés legítimo).</li><li>Cuándo aceptaste estas condiciones.</li></ul>
<p><b>Quién los trata.</b> Vercel (alojamiento, EE. UU.), Supabase (base de datos, Irlanda), Resend (correos, EE. UU.) y Stripe (pagos). Para cargar el análisis, tu navegador se conecta a jsDelivr y Google Cloud Storage, que reciben tu dirección IP.</p>
<p><b>Cuánto tiempo.</b> Los códigos de acceso se borran a los 30 días. La cuenta, mientras la tengas: escríbenos y la borramos. Las compras, 10 años, por obligación contable.</p>
<p><b>Tus derechos.</b> Acceso, rectificación, supresión, oposición, limitación y portabilidad, en ${M}. También puedes reclamar ante la AEPD (aepd.es) o la CNIL (cnil.fr).</p>
<p><b>En tu móvil.</b> Se guardan la sesión, tu correo y el código de recomendación. Sin publicidad ni estadísticas de terceros.</p>`},
fr:{tabs:["Conditions","Confidentialité","Mentions légales"],ok:"Accepter",pie:"Conditions · Confidentialité · Mentions légales",intro:"Avant de créer ton compte, lis et accepte.",
c:`<p><b>Le service.</b> Analyse vidéo de snatch, clean et jerk. Les 3 premières sont gratuites.</p>
<p><b>Prix.</b> 10 analyses pour 4,99 € en un seul paiement, ou illimité pour 9,99 € par mois. TVA non applicable, art. 293 B du CGI.</p>
<p><b>Renouvellement et résiliation.</b> L'illimité se renouvelle chaque mois, sans engagement. Tu le résilies ici, dans ton compte, avec « Résilier mon abonnement ». Tu gardes l'accès jusqu'à la fin du mois payé.</p>
<p><b>Rétractation.</b> Tu as 14 jours après l'achat pour changer d'avis, sans justification, en écrivant à ${M}. Nous te remboursons sous 14 jours au plus, par le même moyen de paiement.</p>
<p><b>Garantie.</b> Tu bénéficies de la garantie légale de conformité des services numériques.</p>
<p><b>Âge.</b> Il faut au moins 16 ans pour créer un compte, et 18 ans ou l'accord de tes parents pour acheter.</p>
<p><b>Entraîne-toi prudemment.</b> L'analyse est une aide. Elle ne remplace ni un coach ni un médecin. Arrête si tu as mal.</p>
<p><b>Réclamations.</b> Écris d'abord à ${M}. Médiateur de la consommation : à désigner. Droit français, sans te priver de la protection de ton pays de résidence.</p>`,
p:`<p><b>Tes vidéos ne quittent pas ton téléphone.</b> L'analyse se fait dans ton navigateur. Nous ne les recevons pas et ne les gardons pas.</p>
<p><b>Responsable.</b> Diego Jiménez Peña, aux coordonnées des mentions légales.</p>
<p><b>Ce que nous gardons et pourquoi.</b></p><ul><li>Ton e-mail, pour créer le compte et t'envoyer le code (contrat).</li><li>Le nombre d'analyses utilisées (contrat).</li><li>Tes achats : produit, date, e-mail de paiement et identifiants Stripe (contrat et obligation comptable). Seul Stripe voit ta carte.</li><li>Le code de recommandation, si tu en as un, pour payer la commission de la personne qui t'a recommandé (intérêt légitime).</li><li>La date à laquelle tu as accepté ces conditions.</li></ul>
<p><b>Qui les traite.</b> Vercel (hébergement, États-Unis), Supabase (base de données, Irlande), Resend (e-mails, États-Unis) et Stripe (paiements). Pour charger l'analyse, ton navigateur se connecte à jsDelivr et Google Cloud Storage, qui reçoivent ton adresse IP.</p>
<p><b>Combien de temps.</b> Les codes d'accès sont effacés après 30 jours. Le compte, tant que tu le gardes : écris-nous et nous le supprimons. Les achats, 10 ans, par obligation comptable.</p>
<p><b>Tes droits.</b> Accès, rectification, effacement, opposition, limitation et portabilité, à ${M}. Tu peux aussi saisir la CNIL (cnil.fr) ou l'AEPD (aepd.es).</p>
<p><b>Sur ton téléphone.</b> Nous gardons la session, ton e-mail et le code de recommandation. Ni publicité ni statistiques de tiers.</p>`},
en:{tabs:["Terms","Privacy","Legal notice"],ok:"Accept",pie:"Terms · Privacy · Legal notice",intro:"Before creating your account, read and accept.",
c:`<p><b>The service.</b> Video analysis of snatch, clean and jerk. The first 3 are free.</p>
<p><b>Price.</b> 10 analyses for €4.99, one-off, or unlimited for €9.99 a month. No VAT charged (art. 293 B, French tax code).</p>
<p><b>Renewal and cancellation.</b> Unlimited renews every month, with no minimum term. Cancel it here, in your account, with “Cancel my subscription”. You keep access until the end of the month you paid for.</p>
<p><b>Right to withdraw.</b> You have 14 days after buying to change your mind, for any reason, by writing to ${M}. We refund you within 14 days at most, by the same payment method.</p>
<p><b>Guarantee.</b> You have the legal guarantee of conformity for digital services.</p>
<p><b>Age.</b> You must be at least 16 to create an account, and 18 or have a parent's permission to buy.</p>
<p><b>Train sensibly.</b> The analysis is an aid. It does not replace a coach or a doctor. Stop if you feel pain.</p>
<p><b>Complaints.</b> Write to ${M} first. Consumer mediator: to be appointed. French law applies, without removing the protection of your country of residence.</p>`,
p:`<p><b>Your videos never leave your phone.</b> The analysis runs in your browser. We don't receive or keep them.</p>
<p><b>Controller.</b> Diego Jiménez Peña, at the details in the legal notice.</p>
<p><b>What we keep and why.</b></p><ul><li>Your email, to create the account and send you the code (contract).</li><li>How many analyses you've used (contract).</li><li>Your purchases: product, date, payment email and Stripe identifiers (contract and accounting duty). Only Stripe sees your card.</li><li>The referral code, if you came with one, to pay whoever recommended you (legitimate interest).</li><li>When you accepted these terms.</li></ul>
<p><b>Who processes it.</b> Vercel (hosting, USA), Supabase (database, Ireland), Resend (email, USA) and Stripe (payments). To load the analysis, your browser connects to jsDelivr and Google Cloud Storage, which receive your IP address.</p>
<p><b>How long.</b> Access codes are deleted after 30 days. Your account, for as long as you keep it: write to us and we delete it. Purchases, 10 years, as accounting law requires.</p>
<p><b>Your rights.</b> Access, rectification, erasure, objection, restriction and portability, at ${M}. You can also complain to the AEPD (aepd.es) or the CNIL (cnil.fr).</p>
<p><b>On your phone.</b> We keep your session, your email and the referral code. No ads and no third-party statistics.</p>`}}[L];
T.a=`<p><b>Diego Jiménez Peña</b>, ${TIT}<br>SIRET 894 314 020 00021<br>49 rue Ramey, 75018 Paris, France<br>${M}<br>+33 6 75 98 75 99</p><p>${{es:"Alojamiento",fr:"Hébergement",en:"Hosting"}[L]}: Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA.</p><p>${{es:"Los textos, el diseño y el código son de Diego Jiménez Peña. Los vídeos que analizas siguen siendo tuyos.",fr:"Les textes, le design et le code appartiennent à Diego Jiménez Peña, directeur de la publication. Les vidéos que tu analyses restent à toi.",en:"The texts, design and code belong to Diego Jiménez Peña. The videos you analyze remain yours."}[L]}</p>`;
const st=document.createElement("style");st.textContent=`#legal{position:fixed;inset:0;z-index:90;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center}#legal[hidden]{display:none}#legal .hoja{background:var(--card);border:1px solid var(--line);border-radius:20px 20px 0 0;width:100%;max-width:560px;max-height:82vh;display:flex;flex-direction:column;padding:14px 14px calc(14px + env(safe-area-inset-bottom))}#legal .txt{overflow:auto;flex:1;min-height:240px;padding:4px 2px;font-size:13.5px;-webkit-overflow-scrolling:touch}#legal .txt p{margin:0 0 11px}#legal .txt ul{margin:0 0 11px;padding-left:18px}#legal .txt a{color:var(--or)}#legal .seg{display:flex;margin:0 0 12px}#legal .seg button{font-size:13px;min-height:42px}#legal .ok{width:100%;min-height:50px;margin-top:10px;font-size:16px}.pie-legal{text-align:center;margin:14px 0 4px}`;document.head.append(st);
const h=document.createElement("div");h.id="legal";h.hidden=true;h.setAttribute("role","dialog");h.setAttribute("aria-modal","true");h.setAttribute("aria-label",T.pie);
h.innerHTML=`<div class="hoja"><p class="note" id="legalIntro" style="margin:0 0 10px">${T.intro}</p><div class="seg">${T.tabs.map((x,i)=>`<button type="button" data-l="${i}">${x}</button>`).join("")}</div><div class="txt" tabindex="0"></div><button type="button" class="btn ok">${T.ok}</button></div>`;
document.body.append(h);
const txt=h.querySelector(".txt"),bt=[...h.querySelectorAll("[data-l]")];let alAceptar=null;
const ver=i=>{bt.forEach((b,j)=>b.classList.toggle("on",i===j));txt.innerHTML=[T.c,T.p,T.a][i];txt.scrollTop=0},cierra=()=>{h.hidden=true;alAceptar=null};
bt.forEach((b,i)=>b.onclick=()=>ver(i));
h.onclick=e=>{if(e.target===h)cierra()};addEventListener("keydown",e=>{if(e.key==="Escape"&&!h.hidden)cierra()});
h.querySelector(".ok").onclick=()=>{const f=alAceptar;cierra();if(f)f()};
window.LEGAL={V,abre(i=0,f=null){alAceptar=f;document.getElementById("legalIntro").hidden=!f;ver(i);h.hidden=false;h.querySelector(".ok").focus()}};
const p=document.createElement("p");p.className="pie-legal";p.innerHTML=`<button type="button" class="lnk">${T.pie}</button>`;p.firstChild.onclick=()=>LEGAL.abre(0);document.querySelector(".wrap").append(p);
})();
