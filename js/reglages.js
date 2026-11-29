/* Darsi — afficher ou masquer la phonétique (2026-11-29). Toute la phonétique porte la classe .ph. */
'use strict';
const PH_TXT={
 fr:{ph_titre:"Afficher la phonétique",ph_texte:"La prononciation en lettres latines, sous le texte arabe."},
 en:{ph_titre:"Show transliteration",ph_texte:"The pronunciation in Latin letters, under the Arabic text."},
 ar:{ph_titre:"إظهار النطق بالحروف اللاتينية",ph_texte:"النطق بالحروف اللاتينية تحت النص العربي."},
 id:{ph_titre:"Tampilkan transliterasi",ph_texte:"Cara membaca dalam huruf Latin, di bawah teks Arab."},
 tr:{ph_titre:"Okunuşu göster",ph_texte:"Arapça metnin altında Latin harfleriyle okunuşu."},
 de:{ph_titre:"Umschrift anzeigen",ph_texte:"Die Aussprache in lateinischen Buchstaben, unter dem arabischen Text."},
 nl:{ph_titre:"Transliteratie tonen",ph_texte:"De uitspraak in Latijnse letters, onder de Arabische tekst."},
 es:{ph_titre:"Mostrar la transliteración",ph_texte:"La pronunciación en letras latinas, bajo el texto árabe."},
 it:{ph_titre:"Mostra la traslitterazione",ph_texte:"La pronuncia in lettere latine, sotto il testo arabo."}
};
Object.keys(PH_TXT).forEach(l=>Object.assign(I18N[l],PH_TXT[l]));

const phVisible=()=>S.phonetique!==false;
const phAppliquer=()=>document.body.classList.toggle('sans-ph',!phVisible());
const phCase=()=>`<div class="ligne-theme" role="switch" aria-checked="${phVisible()}" id="ph-case" onclick="phBasculer()"><div class="pastille">${ic('livre')}</div>
  <div class="milieu"><b>${t('ph_titre')}</b><div class="petit">${t('ph_texte')}</div></div><span class="rs-inter${phVisible()?' oui':''}"><i></i></span></div>`;
function phBasculer(){S.phonetique=!phVisible();sauver();phAppliquer();const z=$('ph-case');if(z)z.outerHTML=phCase()}
const _phParam=ouvrirParametres;
ouvrirParametres=function(s){_phParam(s);if(S.langue==='ar')return;   // en arabe, la phonétique n'est jamais affichée
  const c=$('e-parametres').querySelector('.carte');if(c)c.insertAdjacentHTML('beforeend',phCase())};
phAppliquer();
