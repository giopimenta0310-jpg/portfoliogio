(()=>{
const services=[
 {title:'Branding + Identidade',price:'a partir de R$ 1.800',summary:'Estratégia e expressão visual para dar clareza e personalidade ao que você quer apresentar.',work:'estratégia · identidade · aplicações',folder:'branding',count:5},
 {title:'Social Media',price:'de R$ 350 a R$ 1.800/mês',summary:'Conteúdo e direção visual para comunicar com presença, ritmo e consistência.',work:'direção · conteúdo · campanhas',folder:'social-media',count:10},
 {title:'Web Design',price:'a partir de R$ 3.000',summary:'Landing pages e sites pensados para apresentar ideias, serviços e projetos com clareza.',work:'landing pages · sites · responsividade',folder:'web-design',count:6},
 {title:'Design Editorial',price:'a partir de R$ 400',summary:'Projeto gráfico para histórias, publicações e materiais que pedem uma leitura bem construída.',work:'capas · spreads · publicações',folder:'editorial',count:4},
 {title:'Embalagens',price:'a partir de R$ 900',summary:'Soluções visuais para produtos, presentes e experiências que ganham forma.',work:'produto · linha · mockups',folder:'embalagens',count:2}
];
const socialOffers=[
 {title:'Diagnóstico',price:'R$ 350',text:'Uma leitura estratégica para entender o cenário atual e enxergar os próximos passos com clareza.'},
 {title:'Diagnóstico + Enxoval',price:'R$ 650',text:'Organização do perfil, direção visual e uma base de conteúdo para começar com mais consistência.'},
 {title:'Estruturação Completa',price:'R$ 1.200',text:'Estratégia, identidade para as redes e conteúdo inicial reunidos em uma presença bem estruturada.'},
 {title:'Operação Recorrente',price:'R$ 1.800/mês',text:'Planejamento e produção mensal para manter a comunicação ativa, coerente e interessante.'}
];


const art=[
`<g id="branding" transform="translate(74 331) scale(.82)">
<g transform="rotate(-20)"><rect x="-24" y="-142" width="52" height="166" rx="9" fill="#a93b58"/><rect x="-26" y="-146" width="52" height="166" rx="9" fill="#6b1738"/><path fill="#6b1738" opacity=".16" d="M-26-103h52v4h-52zM-26-60h52v4h-52z"/></g><g transform="rotate(10)"><rect x="-24" y="-142" width="52" height="166" rx="9" fill="#a93b58"/><rect x="-26" y="-146" width="52" height="166" rx="9" fill="#ed5f67"/><path fill="#6b1738" opacity=".16" d="M-26-103h52v4h-52zM-26-60h52v4h-52z"/></g><g transform="rotate(40)"><rect x="-24" y="-142" width="52" height="166" rx="9" fill="#a93b58"/><rect x="-26" y="-146" width="52" height="166" rx="9" fill="#ffbd69"/><path fill="#6b1738" opacity=".16" d="M-26-103h52v4h-52zM-26-60h52v4h-52z"/></g><g transform="rotate(70)"><rect x="-24" y="-142" width="52" height="166" rx="9" fill="#a93b58"/><rect x="-26" y="-146" width="52" height="166" rx="9" fill="#f6f0e8"/><path fill="#6b1738" opacity=".16" d="M-26-103h52v4h-52zM-26-60h52v4h-52z"/></g>
<circle r="8" fill="#6b1738"/></g>`,
`<g id="social" transform="rotate(-12 300 275)">
<path fill="#a53253" d="M239 309C174 199 352 158 384 253Q399 332 292 342Q270 359 229 362Q254 338 239 309"/>
<path fill="#ed5f67" d="M246 312C169 246 254 177 326 200C413 223 391 331 285 332Q265 352 229 362Q247 336 246 312"/>
<path fill="#f6f0e8" d="M300 253C272 210 221 260 300 300C371 256 324 215 300 253"/></g>`,
`<g id="web" transform="translate(74 37) scale(.86) rotate(-13 500 275)">
<path fill="#f29ac2" d="M460 223L582 305Q589 312 577 313L529 315L555 372L521 383L496 325L463 360Q455 366 455 353Z"/>
<path fill="#f6f0e8" d="M449 218Q448 210 456 215L577 298Q583 303 573 304L519 306L547 366L519 378L491 315L454 351Q448 355 448 347Z"/>
<path fill="#ffbd69" d="M428 210Q390 198 405 190Q412 187 428 210M446 190Q420 144 440 150Q451 152 446 190"/></g>`,
`<g id="editorial" transform="translate(70 27) scale(.9) rotate(12 700 275)">
<path fill="#6b1738" d="M612 222Q655 205 700 237Q735 207 788 217V349Q747 337 700 362Q653 338 612 353Z"/>
<path fill="#ed5f67" d="M617 210Q659 193 700 231V351Q659 322 617 339Z"/>
<path fill="#f29ac2" d="M700 231Q739 192 783 204V335Q737 324 700 351Z"/>
<path fill="#ae3758" d="M689 222L700 231V351L689 344Z"/>
<path fill="#ffbd69" d="M733 209L753 203V268L743 259L733 271Z"/></g>`,
`<g id="embalagens" transform="translate(84 27) scale(.9) rotate(-10 900 275)">
<path d="M872 241C869 144 953 145 944 237" fill="none" stroke="#ed5f67" stroke-width="10"/>
<path fill="#ed5f67" d="M940 225L968 211L988 345L955 363Z"/>
<path fill="#ffbd69" d="M829 225H941L956 363H813Z"/>
<path d="M853 244C848 153 923 153 916 244" fill="none" stroke="#f6f0e8" stroke-linecap="round" stroke-width="10"/></g>`
]
const grid=document.getElementById('portfolio'), modal=document.getElementById('galeria')
services.forEach((s,i)=>{
 const b=document.createElement('button')
 b.setAttribute('aria-haspopup','dialog')
 b.innerHTML=`<b aria-hidden="true">0${i+1}</b><svg aria-hidden="true" viewBox="${200*i} 175 200 200">${art[i]}</svg><span><strong>${s.title}</strong><small>${s.summary}</small></span>`
 grid.append(b)
 b.onclick=()=>{
 modal.innerHTML=`<button aria-label="Fechar">×</button><article><header><section><h2 id="servico">${s.title}</h2><p>${s.summary}</p></section><section class="valor"><span>${i===1?"Conforme o formato":"A partir de"}</span><strong>${s.price.replace(/^(a partir de |de )/,"")}</strong> <a href="#contato">Iniciar projeto<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" style="width:1em;height:1em;vertical-align:-.12em;margin-left:.25em"><path d="M2 14 14 2M3 2h11v11" fill="none" stroke="currentColor" stroke-width="1.4"/></svg></a></section></header>
 ${i===1?'<h3>Encontre o formato ideal</h3><div>'+socialOffers.map(o=>`<aside><b>${o.title}</b><p>${o.text}</p><strong>${o.price}</strong></aside>`).join('')+'</div>':''}
 <h3>Projetos selecionados <small>${s.count} imagens</small></h3><div>${Array.from({length:s.count},(_,j)=>`<img loading="lazy" alt="${s.title} · projeto ${j+1}" src="/portfolio/${s.folder}/${String(j+1).padStart(2,'0')}.jpg">`).join('')}</div></article>`
 modal.querySelector('button').onclick=()=>modal.close()
 modal.querySelector("a").onclick=()=>modal.close()
 modal.showModal()
 modal.scrollTop=0
 }
})
modal.onclick=e=>{if(e.target===modal)modal.close()}
})()


