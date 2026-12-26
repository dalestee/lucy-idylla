const L={
fr:{
 nav_a:"Idylla A",nav_y:"Institut YA",nav_p:"Passar-Elles — Axé",
 home_p:"Sculptures et peintures.",home_btn:"Voir les œuvres à commander",write:"M’écrire un email",price_ask:"Prix sur demande",
 brand:"Lucy Idylla",
 a_h1:"Sculptures et peintures <span>à commander.</span>",
 a_lead:"Entre mémoire, matière et présence.",
 view:"Voir / commander",works:"Œuvres",all:"Tout",sculptures:"Sculptures",paintings:"Peintures",
 sculpture:"sculpture",peinture:"peinture",dispo:"disponible",vendu:"vendu",demande:"sur demande",
 expos:"Expositions",venice:"Venise",texts:"Textes",archives:"Archives",media:"Média",   photo:"photo à venir",close:"Fermer",name:"Nom",email:"Email",ship:"Pays / ville de livraison",msg:"Message",
 order_btn:"Commander / demander le prix",similar_btn:"Demander une pièce similaire",
 sold_note:"Vendue.",
 mail_note:"S’ouvre dans votre messagerie.",
 subj:"Commande",ref:"Œuvre",deliv:"Livraison",
 y_h1:"Art et recherche entre France et Brésil.",
 y_lead:"Penser. Relier. Transmettre. Agir.",
 mission:"Mission",method:"Méthode",actions:"Actions",research:"Recherche",network:"Réseau",territories:"Territoires",
 p_h1:"Une revue d’art et de mémoire.",p_lead:"Créer des passages dans un monde fragmenté.",
 art:"Art",memory:"Mémoire",body:"Corps",rituals:"Rituels",voices:"Voix",passages:"Passages"},
en:{
 home_p:"Sculptures and paintings.",home_btn:"See the works you can order",write:"Email me",price_ask:"Price on request",
 brand:"Lucy Idylla",
 a_h1:"Sculptures and paintings <span>you can order.</span>",
 a_lead:"Between memory, matter and presence.",
 view:"View / order",works:"Works",all:"All",sculptures:"Sculptures",paintings:"Paintings",
 sculpture:"sculpture",peinture:"painting",dispo:"available",vendu:"sold",demande:"on request",
 expos:"Exhibitions",venice:"Venice",texts:"Texts",archives:"Archives",media:"Media",   photo:"photo coming soon",close:"Close",name:"Name",email:"Email",ship:"Delivery country / city",msg:"Message",
 order_btn:"Order / ask for the price",similar_btn:"Ask for a similar piece",
 sold_note:"Sold.",
 mail_note:"Opens in your email app.",
 subj:"Order",ref:"Work",deliv:"Delivery",
 y_h1:"Art and research between France and Brazil.",
 y_lead:"Think. Connect. Transmit. Act.",
 mission:"Mission",method:"Method",actions:"Actions",research:"Research",network:"Network",territories:"Territories",
 p_h1:"A magazine about art and memory.",p_lead:"Creating passages in a fragmented world.",
 art:"Art",memory:"Memory",body:"Body",rituals:"Rituals",voices:"Voices",passages:"Passages"},
es:{
 home_p:"Esculturas y pinturas.",home_btn:"Ver las obras disponibles",write:"Enviarme un correo",price_ask:"Precio a consultar",
 brand:"Lucy Idylla",
 a_h1:"Esculturas y pinturas <span>por pedido.</span>",
 a_lead:"Entre memoria, materia y presencia.",
 view:"Ver / pedir",works:"Obras",all:"Todo",sculptures:"Esculturas",paintings:"Pinturas",
 sculpture:"escultura",peinture:"pintura",dispo:"disponible",vendu:"vendida",demande:"bajo petición",
 expos:"Exposiciones",venice:"Venecia",texts:"Textos",archives:"Archivos",media:"Medios",   photo:"foto próximamente",close:"Cerrar",name:"Nombre",email:"Correo",ship:"País / ciudad de entrega",msg:"Mensaje",
 order_btn:"Pedir / consultar el precio",similar_btn:"Pedir una pieza similar",
 sold_note:"Vendida.",
 mail_note:"Se abre en su correo.",
 subj:"Pedido",ref:"Obra",deliv:"Entrega",
 y_h1:"Arte e investigación entre Francia y Brasil.",
 y_lead:"Pensar. Conectar. Transmitir. Actuar.",
 mission:"Misión",method:"Método",actions:"Acciones",research:"Investigación",network:"Red",territories:"Territorios",
 p_h1:"Una revista de arte y memoria.",p_lead:"Crear pasajes en un mundo fragmentado.",
 art:"Arte",memory:"Memoria",body:"Cuerpo",rituals:"Rituales",voices:"Voces",passages:"Pasajes"},
pt:{
 home_p:"Esculturas e pinturas.",home_btn:"Ver as obras para encomendar",write:"Enviar-me um e-mail",price_ask:"Preço sob consulta",
 brand:"Lucy Idylla",
 a_h1:"Esculturas e pinturas <span>para encomendar.</span>",
 a_lead:"Entre memória, matéria e presença.",
 view:"Ver / encomendar",works:"Obras",all:"Tudo",sculptures:"Esculturas",paintings:"Pinturas",
 sculpture:"escultura",peinture:"pintura",dispo:"disponível",vendu:"vendida",demande:"sob consulta",
 expos:"Exposições",venice:"Veneza",texts:"Textos",archives:"Arquivos",media:"Mídia",   photo:"foto em breve",close:"Fechar",name:"Nome",email:"E-mail",ship:"País / cidade de entrega",msg:"Mensagem",
 order_btn:"Encomendar / pedir o preço",similar_btn:"Pedir uma peça semelhante",
 sold_note:"Vendida.",
 mail_note:"Abre no seu e-mail.",
 subj:"Encomenda",ref:"Obra",deliv:"Entrega",
 y_h1:"Arte e pesquisa entre França e Brasil.",
 y_lead:"Pensar. Conectar. Transmitir. Agir.",
 mission:"Missão",method:"Método",actions:"Ações",research:"Pesquisa",network:"Rede",territories:"Territórios",
 p_h1:"Uma revista de arte e memória.",p_lead:"Criar passagens num mundo fragmentado.",
 art:"Arte",memory:"Memória",body:"Corpo",rituals:"Rituais",voices:"Vozes",passages:"Passagens"}
};
const LANGS=["fr","en","es","pt"];
let lang=localStorage.getItem("lang")||(navigator.language||"en").slice(0,2);
if(!LANGS.includes(lang))lang="en";
const t=k=>L[lang][k]??L.fr[k]??k;
function applyLang(){
  document.documentElement.lang=lang;
  document.querySelectorAll("[data-i18n]").forEach(e=>e.innerHTML=t(e.dataset.i18n));
  document.querySelectorAll(".lang button").forEach(b=>b.classList.toggle("on",b.dataset.l===lang));
  if(window.draw)draw();
}
document.addEventListener("DOMContentLoaded",()=>{
  document.querySelectorAll(".lang button").forEach(b=>b.onclick=()=>{lang=b.dataset.l;localStorage.setItem("lang",lang);applyLang();});
  applyLang();
});
