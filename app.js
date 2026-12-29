{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],main=$("#main");
const ph=(n,o={})=>`<div class="ph ${o.c||""}"${o.s?` style="${o.s}"`:""}><img src="img/${n}.jpg" alt="${ALT[n]}"${o.now?"":' loading="lazy"'}${o.pos?` style="object-position:${o.pos}"`:""}></div>`;
const HINEC="https://uicneuro.github.io/hinec/",MAIL="mailto:sehun.chun@yonsei.ac.kr";
const ban=(t,p,r,c="")=>`<div class="ban ${c}"><div><div class="t"><h1>${t}</h1><p>${p}</p></div>${r}</div></div>`;
const tl=a=>`<ul class="tl">${a.map(([d,t,p,x])=>`<li><span class="d">${d}</span><div><b>${t}</b>${p?`<span>${p}</span>`:""}${x?`<br><span>${x}</span>`:""}</div></li>`).join("")}</ul>`;
const pubcard=([y,t,k,h,a,v,l,u,i])=>`<${u?`a href="${u}"`:"div"} class="card">${ph(i)}<span class="mono mute">${y} · ${k}</span><h3>${h}</h3><p>${a}</p><em>${v}</em></${u?"a":"div"}>`;
const pubs=a=>`<ul class="rows">${a.map(([y,t,k,h,au,v,l,u,i])=>`<li><span class="y">${y}</span>${ph(i,i==="book"?{pos:"50% 0"}:{})}<div><span class="tag">${t} · ${k}</span><h3>${h}</h3><p>${au}</p><p><i>${v}</i></p></div>${u?`<a class="more" href="${u}" aria-label="${l}: ${h}">${l}</a>`:"<span></span>"}</li>`).join("")}</ul>`;
const talkcards=a=>`<ul class="ev">${a.map(([y,d,t,e,i])=>`<li><div class="ph"><img src="img/${i}.jpg" alt="${ALT[i]}" loading="lazy"${i==="pohang"?` style="object-position:88% 50%"`:""}><span class="date">${y}</span></div><h3>${t}</h3><p>${e}</p><p class="mono mute" style="margin-top:8px">${d}</p></li>`).join("")}</ul>`;
const INTEREST=["My primary research interest lies in the geometry of neural and cardiac signal propagation within spatially and temporally multidimensional domains of the heart and brain. I investigate these processes through the framework of moving frames, curvature tensors, and high-order computational schemes.","This work resides at the intersection of scientific computing, differential geometry, and partial differential equations, with applications spanning computational neuroscience, cardiac electrophysiology, and computational electrodynamics.","For numerical simulations, my focus is on high-order Galerkin and spectral/hp methods applied to multi-dimensional complex domains, particularly spacetime manifolds exhibiting strong anisotropy. These approaches enable precise modeling of coupled electrical phenomena and provide insights into the underlying geometric and physiological structures governing bioelectrical propagation.","My recent research activities focus on simulating neural spike propagation in multidimensional domains, aiming to provide computational insights into high-order brain functions, including the mechanisms underlying human consciousness."];
const fields=`<div class="fields">${[["neuron","Computational neuroscience"],["heart","Cardiac electrophysiology"],["layers","Computational electrodynamics"]].map(([i,t])=>`<div>${ph(i)}<h3>${t}</h3></div>`).join("")}</div>`;
const illus=`<p class="cap">Illustration: an excitation wave spiralling over a curved surface, with an orthonormal frame carried at each point. Drawn for this website, not a research result.</p>`;
const hinec=full=>`<div class="dark"><div class="grid">${ph("tract-s",{s:"aspect-ratio:5/4"})}<div><h2>HIgh-Order NEural Connectivity</h2><p>HINEC is a white matter tractography pipeline for the human brain, directed by Sehun Chun. It takes raw diffusion-weighted MRI and traces the brain’s fiber pathways, using high-order integration and moving frames.</p><div class="btns"><a class="btn g" href="https://github.com/uicneuro/nektar">Visit the HINEC project</a><a class="btn o" href="https://github.com/uicneuro/hinec">Source on GitHub</a></div><small>Whole-brain tractogram of the ISMRM 2015 phantom, from the HINEC documentation. Colour encodes direction: red left–right, green anterior–posterior, blue superior–inferior. Shown here on a dark background.</small></div></div>${full?`<div class="trio">${[["tract-c","The same tractogram from the front"],["bundles","Bundle-specific tractography, six bundles"],["cc","Corpus callosum"]].map(([i,t])=>`<figure>${ph(i)}<figcaption>${t}</figcaption></figure>`).join("")}</div>`:""}</div>`;
const nektar=`<div class="dark"><div class="grid">${ph("nk-neural",{s:"aspect-ratio:5/4"})}<div><h2>Nektar++</h2><p>Nektar++ is an open-source framework for solving partial differential equations with high-order spectral/hp element methods. Sehun Chun is a co-author of its 2020 release paper.</p><p>The group’s branch adds solvers built on moving frames, for neural and cardiac signals, Maxwell’s equations and diffusion on curved surfaces.</p><div class="btns"><a class="btn g" href="https://github.com/uicneuro/nektar">Visit the Nektar project</a></div><small>Electrical spikes travelling along crossing nerve fiber bundles. Gold marks where the fibers are firing. The four pictures here are illustrations computed for this website, not output from Nektar++.</small></div></div><div class="trio">${[["nk-heart","A spiral excitation wave on the heart’s ventricles"],["nk-cloak","An electromagnetic wave passing around an invisible cloak"],["nk-mesh","A high-order mesh on a curved surface, with its solution points"]].map(([i,t])=>`<figure>${ph(i)}<figcaption>${t}</figcaption></figure>`).join("")}</div></div>`;
const book=`<div class="bk"><div class="cov"><img src="img/book.jpg" alt="${ALT.book}" loading="lazy"></div><div><p class="mono">Book · Springer, November 2025</p><div><h2>Moving Frames for the Numerical Solution of Partial Differential Equations in Complex Domains</h2><p style="font:italic 300 26px/1.2 var(--serif);margin-top:16px">Computation Using Orthonormal Basis Vectors</p></div><div><p>ISBN 978-9819544943</p><div class="btns" style="margin-top:14px"><a class="btn" href="https://www.amazon.com/dp/9819544947">Find it on Amazon</a></div></div></div></div>`;
let topic="All";
const TOPICS=["All",N,C,E,M];
const list=()=>pubs(PUBS.filter(p=>topic==="All"||p[1]===topic));

const pages={
home:()=>`
<div class="hero"><div><p class="role">Associate Professor of Applied Mathematics<br><a href="https://uic.yonsei.ac.kr/main/main.php">Underwood International College</a>, Yonsei University</p><h1>Sehun Chun</h1><blockquote>Seeking to understand the complex and beautiful electrical curvature that drives our hearts and minds</blockquote></div>${ph("prof",{now:1})}</div>
<section><h2 class="lede">${INTEREST[0].split(". ")[0]}.</h2>${ph("wave",{c:"full",pos:"50% 45%"})}${illus}
<div class="story">${ph("portrait",{c:"pic",s:"aspect-ratio:1"})}<div class="txt"><p>${INTEREST[0].split(". ")[1]} ${INTEREST[1]}</p><p>${INTEREST[3]}</p><p><a class="more" style="padding-left:0" href="#research">More on the research</a></p></div></div></section>
<section>${fields}</section>
${hinec(0)}
<section><div class="head"><h2>Recent papers</h2><a class="more" href="#publications">See all 22 publications</a></div><div class="cards c3">${[1,2,4].map(i=>pubcard(PUBS[i])).join("")}</div></section>
${book}
<section><div class="head"><h2>Selected talks</h2><a class="more" href="#talks">See all 20 talks</a></div>${talkcards(TALKS.slice(0,3))}</section>
<div class="next">${ph("london")}<div><p class="mono">January – February 2027</p><h2>Visiting researcher at Imperial College London</h2><div class="btns"><a class="btn g" href="#contact">Get in touch</a></div></div></div>`,

research:()=>ban("Research","Moving frames, neural dynamics, multidimensional spacetime, and human consciousness",ph("wave",{now:1}),"br")+`
<section><div class="split"><h2>The geometry of a signal</h2><div class="bio">${INTEREST.map(p=>`<p style="margin-bottom:1em">${p}</p>`).join("")}</div></div></section>
<section>${fields}</section>${nektar}${hinec(1)}
<section><div class="cards" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,380px),1fr))"><figure>${ph("wave",{s:"aspect-ratio:4/3"})}${illus}</figure><figure>${ph("sphere",{s:"aspect-ratio:4/3"})}<p class="cap">Illustration: a wave pattern on a sphere with tangent frames, the setting for equations solved on rotating curved surfaces. Drawn for this website, not a research result.</p></figure></div></section>
<section><div class="cv"><div class="stick"><h2>Grants</h2>${ph("bundles")}</div>${tl(GRANTS)}</div></section>`,

publications:()=>ban("Papers","22 works since 2007, including two books and one paper in preparation",`<div class="quad">${["neuron","heart","sphere","layers"].map(i=>ph(i,{now:1})).join("")}</div>`)+book+`
<section><div class="filt"><fieldset><legend>Topic</legend>${TOPICS.map(t=>`<button data-t="${t}" aria-pressed="${t===topic}">${t} (${t==="All"?PUBS.length:PUBS.filter(p=>p[1]===t).length})</button>`).join("")}</fieldset></div><div id="list" aria-live="polite">${list()}</div></section>
<section><div class="cv"><div class="stick"><h2>Patents</h2>${ph("tract-c")}</div>${tl(PATENTS)}</div></section>`,

talks:()=>ban("Talks","Selected conference talks, 2009–2025",`<div class="quad">${["trondheim","stellenbosch","oxford","jeju"].map(i=>ph(i,{now:1})).join("")}</div>`,"br")+`
<section>${talkcards(TALKS.slice(0,3))}</section><section><ul class="rows">${TALKS.slice(3).map(([y,d,t,e,i])=>`<li><span class="y">${y}</span>${ph(i)}<div><h3>${t}</h3><p>${e}</p><p class="mono">${d}</p></div><span></span></li>`).join("")}</ul></section>`,

teaching:()=>ban("Teaching","Courses taught, and the students and postdocs who have worked with the group",ph("board",{now:1}))+`
<section><div class="head"><h2>Courses</h2></div><div class="cards c3">${COURSES.map(([i,t,p])=>`<div class="card">${ph(i)}<h3>${t}</h3><p>${p}</p></div>`).join("")}</div></section>
<section><div class="cv"><div class="stick"><h2>Students and postdocs</h2>${ph("songdo")}</div>${tl(PEOPLE)}</div></section>`,

cv:()=>ban("CV","Grants, work experience, education, memberships and patents",ph("portrait",{now:1,pos:"50% 20%"}),"br")+`
${[["Grants",GRANTS,"tract-s"],["Work experience",WORK,"london"],["Education",EDU,"board"],["Academic membership",MEMB,"neuron"],["Patents",PATENTS,"wave"]].map(([t,a,i])=>`<section><div class="cv"><div class="stick"><h2>${t}</h2>${ph(i,{s:"aspect-ratio:4/3"})}</div>${tl(a)}</div></section>`).join("")}`,

contact:()=>ban("Contact","Yonsei International Campus, South Korea",ph("songdo",{now:1}))+`
<section><div class="split" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,380px),1fr))"><div class="side"><div><h3>Email</h3><a href="${MAIL}">sehun.chun@yonsei.ac.kr</a></div><div><h3>Phone</h3><a href="tel:+82322471467">+82 (0)32 247 1467</a></div><div><h3>Office</h3><p>#315, Veritas Hall C, Yonsei International Campus, South Korea</p></div><div><h3>Affiliations</h3><p>Associate Professor of Applied Mathematics, <a href="https://uic.yonsei.ac.kr/main/main.php">Underwood International College (UIC)</a>, Yonsei University</p><p>Director of the <a href="${HINEC}">HIgh-Order NEural Connectivity (HINEC)</a> Project</p><p>Committee member of the <a href="https://www.hcss.or.kr/html/">Institute of Human Complexity and System Science</a>, Yonsei University</p></div></div>${ph("prof",{s:"aspect-ratio:4/5",pos:"70% 60%"})}</div></section>`,

credits:()=>`<div class="art"><h1>Image credits</h1><p class="dek">Portraits and the book cover come from Sehun Chun’s current website and the HINEC project. Brain tractography images come from the HINEC documentation, placed on a dark background. The excitation wave, sphere, layered-medium and Nektar++ section pictures are illustrations made for this website. The photographs below come from Unsplash, under a licence that allows commercial use.</p></div><section><ul class="cred">${CREDITS.map(([i,n,u])=>`<li>${ph(i)}${ALT[i]}.<br><a href="https://unsplash.com/photos/${u}">Photo by ${n} on Unsplash</a></li>`).join("")}</ul></section>`
};
const show=()=>{let h=location.hash.slice(1);if(h==="main"){main.focus();return false}
if(!Object.hasOwn(pages,h))h="home";main.innerHTML=pages[h]();
document.title=h==="home"?"Sehun Chun":`${$("h1").textContent} · Sehun Chun`;
$$("nav a").forEach(l=>l.hash==="#"+h?l.setAttribute("aria-current","page"):l.removeAttribute("aria-current"));scrollTo(0,0);return true};
/* inside another page (Google Sites): open outside links in a new tab, since most sites refuse to load in a frame */
if(self!==top)document.addEventListener("click",e=>{const l=e.target.closest('a[href^="http"]');if(l){l.target="_blank";l.rel="noopener"}},true);
addEventListener("hashchange",()=>{if(show())main.focus({preventScroll:true})});
document.addEventListener("click",e=>{const b=e.target.closest("[data-t]");if(!b)return;topic=b.dataset.t;$$("[data-t]").forEach(x=>x.setAttribute("aria-pressed",x===b));$("#list").innerHTML=list()});
show();
}
