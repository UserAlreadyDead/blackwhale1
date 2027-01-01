/* Black Whale v45: copy link and native-resolution full-board PNG export.
   All assets stay on the device; no external screenshot service or library. */
(function () {
  'use strict';
  const ns = 'http://www.w3.org/1999/xhtml';
  const i18n = {
    en: { share:'Share', shareTitle:'Copy website link', screenshot:'Screenshot', shotTitle:'Download the entire chart in high resolution (PNG)', copied:'Website link copied', copy:'Copy link', copiedFail:'Copy this link to share the website', preparing:'Preparing the full-resolution chart…', rendering:'Rendering the image…', saved:'Chart downloaded', svg:'PNG is not supported on this device. Downloaded the full-resolution SVG instead.', failed:'Unable to export the chart. Please try again.', busy:'Exporting…' },
    ru: { share:'Поделиться', shareTitle:'Скопировать ссылку на сайт', screenshot:'Скриншот', shotTitle:'Скачать весь чарт в высоком разрешении (PNG)', copied:'Ссылка на сайт скопирована', copy:'Копировать ссылку', copiedFail:'Скопируйте ссылку, чтобы поделиться сайтом', preparing:'Подготовка чарта в высоком разрешении…', rendering:'Создание изображения…', saved:'Чарт скачан', svg:'На этом устройстве экспорт в PNG недоступен. Скачан полноразмерный SVG.', failed:'Не удалось скачать чарт. Попробуйте ещё раз.', busy:'Экспорт…' },
    ja: { share:'共有', shareTitle:'ウェブサイトのリンクをコピー', screenshot:'画像保存', shotTitle:'相関図全体を高解像度PNGで保存', copied:'リンクをコピーしました', copy:'リンクをコピー', copiedFail:'共有するリンクをコピーしてください', preparing:'高解像度の相関図を準備中…', rendering:'画像を生成中…', saved:'相関図を保存しました', svg:'PNGに対応していないためSVGで保存しました。', failed:'画像を保存できませんでした。もう一度お試しください。', busy:'保存中…' },
    ar: { share:'مشاركة', shareTitle:'نسخ رابط الموقع', screenshot:'لقطة شاشة', shotTitle:'تنزيل المخطط الكامل بدقة عالية (PNG)', copied:'تم نسخ الرابط', copy:'نسخ الرابط', copiedFail:'انسخ الرابط لمشاركة الموقع', preparing:'جارٍ إعداد المخطط عالي الدقة…', rendering:'جارٍ إنشاء الصورة…', saved:'تم تنزيل المخطط', svg:'لا يدعم الجهاز PNG. تم تنزيل SVG بدقة كاملة.', failed:'تعذر تنزيل المخطط. حاول مرة أخرى.', busy:'جارٍ التصدير…' }
  };
  const msg = () => i18n[typeof locale32 === 'string' ? locale32 : document.documentElement.lang] || i18n.en;
  const shareIcon = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.7 10.5 6.6-4m-6.6 7 6.6 4"/></svg>';
  const cameraIcon = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6.5h3l1.5-2h7l1.5 2h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-10a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="3.5"/></svg>';
  const css = document.createElement('style');
  css.id = 'bwExport43Style';
  css.textContent = [
    '#bar .bwRight44{margin-left:auto;display:inline-flex;align-items:center;gap:inherit;flex-shrink:0}',
    '#bar small{margin-left:0}',
    '#bar .bwAction43{display:inline-flex!important;align-items:center;justify-content:center;gap:6px;flex-shrink:0;white-space:nowrap;min-width:34px;padding:5px 8px}',
    '#bar .bwAction43>svg{width:17px;height:17px;flex:0 0 17px}',
    '#bar .bwAction43[disabled]{opacity:.66;cursor:progress}',
    '#bar .bwAction43[disabled]>svg{opacity:.55}',
    '#bwToast43{position:fixed;right:16px;bottom:16px;z-index:20000;max-width:min(440px,calc(100vw - 32px));padding:12px 16px;border:1px solid #6c6045;border-left:3px solid #e5c56d;background:#232325;color:#e8e8e8;border-radius:6px;box-shadow:0 5px 20px #0007;font:14px/1.45 Arial,sans-serif;pointer-events:none;overflow-wrap:anywhere}',
    '#bwToast43[hidden]{display:none}',
    '@media(max-width:850px){#bar .bwAction43{width:34px;min-width:34px;padding:5px}#bar .bwAction43>span{display:none}}',
    'html.light30 #bwToast43{background:#f8f6f0;color:#242321;box-shadow:0 5px 20px #0002}'
  ].join('\n');
  document.head.append(css);
  let busy = false, toastTimer = 0;
  function toast(message, persistent=false) {
    let el = document.getElementById('bwToast43');
    if (!el) { el = document.createElement('div'); el.id='bwToast43'; el.setAttribute('role','status'); el.setAttribute('aria-live','polite'); document.body.append(el); }
    clearTimeout(toastTimer);
    el.textContent = message; el.hidden = false;
    if (!persistent) toastTimer = setTimeout(()=> { el.hidden = true; }, 5300);
  }
  async function share() {
    const url = new URL(location.href); url.hash = ''; url.search = '';
    try { if(navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(url.href); toast(msg().copied); return; } } catch (_) {}
    const field = document.createElement('textarea');
    field.value = url.href; field.readOnly = true; field.style.cssText = 'position:fixed;left:0;top:0;opacity:0;z-index:-1';
    document.body.append(field); field.select(); field.setSelectionRange(0,field.value.length);
    let ok = false; try { ok = document.execCommand('copy'); } catch (_) {} finally { field.remove(); }
    if(ok) toast(msg().copied); else window.prompt(msg().copiedFail, url.href);
  }

  function el(tag,id,cls) {
    const n=document.createElement(tag); if(id)n.id=id; if(cls)n.className=cls; return n;
  }
  function cleanClone(root) {
    const transient = ['thumb42','thumb7','dynamic8','low8','mid8','offscreen41','chosen','neighbor','focusDim','annotationDim30','linkedFaction40','selection30','dragging','hovered'];
    for(const n of [root,...root.querySelectorAll(transient.map(c=>'.'+c).join(','))]) {
      n.classList.remove(...transient); if(n.style) n.style.removeProperty('--hint');
    }
    root.style.setProperty('transform','none','important');
    root.style.setProperty('transform-origin','0 0','important');
    root.style.setProperty('position','relative','important');
    root.style.setProperty('left','0','important');
    root.style.setProperty('top','0','important');
    root.style.setProperty('margin','0','important');
    root.style.setProperty('transition','none','important');
    root.style.setProperty('visibility','visible','important');
    root.style.setProperty('overflow','visible','important');
  }
  function selectorForExport(s) {
    // HTML and body are represented by namespace-aware XHTML wrappers inside foreignObject.
    return s.replace(/:root\b/g,'.bw-export-html')
      .replace(/(^|[\s>+~,(])html(?=[\s.#:\[>+~),]|$)/g,'$1.bw-export-html')
      .replace(/(^|[\s>+~,(])body(?=[\s.#:\[>+~),]|$)/g,'$1.bw-export-body');
  }
  function collectStyles(chart,mountMain,mountViewport) {
    const out = [], ancestors=[document.documentElement,document.body,mountMain,mountViewport,chart];
    const matches = (selector) => {
      // Retain pseudo-element styles (e.g. the deceased-character marks).
      let test=selector.replace(/::?(?:before|after|first-letter|first-line)\b/g,'');
      try { return ancestors.some(n=>n.matches(test)) || !!chart.querySelector(test); }
      catch (_) { return false; }
    };
    function walk(rules) {
      for (const r of rules) {
        if (r.selectorText && r.style) {
          if(matches(r.selectorText)) out.push(selectorForExport(r.selectorText)+'{'+r.style.cssText+'}');
        } else if (r.type===4 && r.cssRules) { // active media rules
          if(matchMedia(r.conditionText).matches) walk(r.cssRules);
        } else if (r.type===12 && r.cssRules) { // @supports
          if(!window.CSS || !CSS.supports || CSS.supports(r.conditionText)) walk(r.cssRules);
        } else if (r.type===5) { out.push(r.cssText); } // @font-face
        else if(r.type===3 && r.styleSheet) { try{walk(r.styleSheet.cssRules)}catch(_){} }
      }
    }
    for(const sheet of document.styleSheets) {
      if(sheet.disabled || (sheet.ownerNode && sheet.ownerNode.id==='bwExport43Style'))continue;
      try{walk(sheet.cssRules);}catch(err){console.warn('Black Whale export: skipped unavailable CSS',err)}
    }
    return out.join('\n');
  }
  function buildSnapshot() {
    if(typeof mode !== 'number' || mode!==5 || !document.getElementById('canvas')) go(5);
    const original=document.getElementById('canvas');
    if(!original || !original.offsetWidth || !original.offsetHeight) throw new Error('Chart not ready');
    const W=original.offsetWidth,H=original.offsetHeight;
    const background=getComputedStyle(original).backgroundColor;
    const copy=original.cloneNode(true);
    // Use original portraits rather than the live zoom-dependent resampled copies.
    if(typeof portraitState24 !== 'undefined') {
      const originals=original.querySelectorAll('.face.ph'), clones=copy.querySelectorAll('.face.ph');
      originals.forEach((face,i)=>{
        const state=portraitState24.get(face), clone=clones[i];
        if(!state || !clone)return;
        if(state.inlineBg)clone.style.setProperty('background-image',state.inlineBg,state.inlinePriority||'');
        else clone.style.removeProperty('background-image');
      });
    }
    cleanClone(copy);
    copy.style.setProperty('width',W+'px','important');
    copy.style.setProperty('height',H+'px','important');
    const mount=el('div','bwCaptureMount43'); mount.inert=true; mount.setAttribute('aria-hidden','true');
    mount.style.cssText='position:fixed;left:-24000px;top:0;pointer-events:none;opacity:0;z-index:-1;overflow:visible;width:'+W+'px;height:'+H+'px';
    const main=el('main','out'), viewport=el('div','viewport');
    main.style.cssText=viewport.style.cssText='position:relative!important;display:block!important;overflow:visible!important;margin:0!important;padding:0!important;border:0!important;max-width:none!important;width:'+W+'px!important;height:'+H+'px!important;min-height:0!important;max-height:none!important';
    viewport.append(copy); main.append(viewport); mount.append(main); document.body.append(mount);
    try {
      // Regenerate the normal overview connections on the copy, without modifying
      // the selected character, relationship filter, or zoom on the live board.
      const prev={cv,picked,activeEdge,filterB,scaleB};
      try { cv=copy; picked=''; activeEdge=-1; filterB=-1; scaleB=1; drawB();
        if(typeof translateTree32==='function')translateTree32(copy.querySelector('#wires')); }
      finally { cv=prev.cv; picked=prev.picked; activeEdge=prev.activeEdge; filterB=prev.filterB; scaleB=prev.scaleB; }
      cleanClone(copy);
      // Match the source site's complete cascade, including faction colors,
      // original portrait data URLs, and embedded SVG badges/relationship arrows.
      const rules=collectStyles(copy,main,viewport);
      const frozen=copy.cloneNode(true);
      for(const node of frozen.querySelectorAll('script,iframe,object,embed'))node.remove();
      for(const node of [frozen,...frozen.querySelectorAll('*')]){
        for(const a of Array.from(node.attributes))if(/^on/i.test(a.name))node.removeAttribute(a.name);
      }
      const root=el('div',null,'bw-export-html '+document.documentElement.className);
      root.lang=document.documentElement.lang || 'en';
      const body=el('div',null,'bw-export-body '+document.body.className);
      const m=main.cloneNode(false),v=viewport.cloneNode(false);
      v.append(frozen);m.append(v);body.append(m);
      const style=el('style'); style.textContent=rules+'\n'+
        '.bw-export-html,.bw-export-body{display:block!important;position:relative!important;width:'+W+'px!important;height:'+H+'px!important;min-width:0!important;max-width:none!important;min-height:0!important;max-height:none!important;padding:0!important;margin:0!important;border:0!important;overflow:hidden!important;background:'+background+'!important}'+
        '#canvas{transform:none!important;position:relative!important;left:0!important;top:0!important;visibility:visible!important;backface-visibility:visible!important}'+
        '#canvas,#canvas *{animation:none!important;transition:none!important;cursor:default!important}';
      root.append(style,body);
      // SVG's XML serializer preserves namespaces on nested SVGs and data images.
      const markup=new XMLSerializer().serializeToString(root);
      return { W,H,background, markup };
    } finally { mount.remove(); }
  }

  function svgString(snapshot,width,height){
    const {W,H,markup}=snapshot;
    return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+width+'" height="'+height+'" viewBox="0 0 '+W+' '+H+'"><foreignObject width="'+W+'" height="'+H+'" x="0" y="0">'+markup+'</foreignObject></svg>';
  }
  function blobURI(blob) {
    return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onerror=()=>reject(reader.error);reader.onload=()=>resolve(reader.result);reader.readAsDataURL(blob)});
  }
  async function raster(snapshot,width,height) {
    const svgBlob=new Blob([svgString(snapshot,width,height)],{type:'image/svg+xml;charset=utf-8'});
    // A data URL keeps the SVG fully self-contained and origin-clean.
    const src=await blobURI(svgBlob);
    const img=new Image();
    try {
      await new Promise((resolve,reject)=>{
        const timeout=setTimeout(()=>reject(new Error('Image render timed out')),45000);
        img.onload=()=>{clearTimeout(timeout);resolve()};img.onerror=()=>{clearTimeout(timeout);reject(new Error('SVG image decode failed'))};
        img.src=src;
      });
      const raster=document.createElement('canvas');raster.width=width;raster.height=height;
      try {
        const ctx=raster.getContext('2d',{alpha:false});
        if(!ctx)throw new Error('No canvas context');
        ctx.fillStyle=snapshot.background;ctx.fillRect(0,0,width,height);
        ctx.drawImage(img,0,0,width,height);
        // Reject browsers that silently skip foreignObject rendering.
        // Look for colored panels/portraits in a 24×16 sample of the full chart.
        const sample=document.createElement('canvas');sample.width=48;sample.height=24;
        const sc=sample.getContext('2d',{willReadFrequently:true});sc.drawImage(raster,0,0,48,24);
        let min=255,max=0;const px=sc.getImageData(0,0,48,24).data;
        for(let i=0;i<px.length;i+=4){const val=(px[i]+px[i+1]+px[i+2])/3;min=Math.min(min,val);max=Math.max(max,val);}
        sample.width=sample.height=1;
        if(max-min<28)throw new Error('Empty image');
        const result=await new Promise((resolve,reject)=>raster.toBlob(b=>b&&b.size>8192?resolve(b):reject(new Error('PNG encoding failed')),'image/png'));
        return result;
      } finally { raster.width=raster.height=1; }
    } finally { img.onload=img.onerror=null;img.src=''; }
  }
  function save(blob,name) {
    const objectURL=URL.createObjectURL(blob), a=el('a');
    a.href=objectURL;a.download=name;a.style.display='none';
    document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(objectURL),60000);
  }
  function pause(){return new Promise(resolve=>requestAnimationFrame(()=>setTimeout(resolve,0)))}
  async function screenshot() {
    if(busy)return;
    busy=true;refreshActions();
    const l=msg();toast(l.preparing,true);
    try {
      await pause();
      const snapshot=buildSnapshot();
      toast(l.rendering,true);await pause();
      const mobile=matchMedia('(pointer:coarse)').matches || /iPhone|iPad|Android/i.test(navigator.userAgent);
      const maxPixels=mobile?12000000:43000000;
      let s=Math.min(1,Math.sqrt(maxPixels/(snapshot.W*snapshot.H)),12800/Math.max(snapshot.W,snapshot.H));
      let w=Math.max(1,Math.round(snapshot.W*s)),h=Math.max(1,Math.round(snapshot.H*s)),png;
      // Try native chart scale on desktop; fall back to a safe size on constrained devices.
      try{png=await raster(snapshot,w,h)}catch(err){
        console.warn('Black Whale export: native PNG failed',err);
        if(s>.66){s=Math.min(.66,Math.sqrt(10000000/(snapshot.W*snapshot.H)));w=Math.round(snapshot.W*s);h=Math.round(snapshot.H*s);
          try{png=await raster(snapshot,w,h)}catch(second){console.warn('Black Whale export: reduced PNG failed',second)}}
      }
      if(png){save(png,'BlackWhale01-Chart-'+w+'x'+h+'.png');toast(l.saved+' · '+w+' × '+h+' px');}
      else {save(new Blob([svgString(snapshot,snapshot.W,snapshot.H)],{type:'image/svg+xml;charset=utf-8'}),'BlackWhale01-Chart.svg');toast(l.svg);}
    }catch(error){console.error('Black Whale chart export',error);toast(l.failed);}
    finally{busy=false;refreshActions();}
  }
  function refreshActions(){
    const bar=document.getElementById('bar'); if(!bar)return;
    const mini=bar.querySelector('button[onclick="miniToggle8()"]'); if(!mini)return;
    let group=bar.querySelector('.bwRight44');
    if(!group){group=el('span',null,'bwRight44');bar.append(group);group.append(mini);}
    const labels=msg();
    let shareBtn=bar.querySelector('#bwShare43'), shotBtn=bar.querySelector('#bwShot43');
    if(!shareBtn){
      shareBtn=el('button','bwShare43','bwAction43');shareBtn.type='button';shareBtn.onclick=share;
      shareBtn.innerHTML=shareIcon+'<span></span>';group.append(shareBtn);
    }
    if(!shotBtn){
      shotBtn=el('button','bwShot43','bwAction43');shotBtn.type='button';shotBtn.onclick=screenshot;
      shotBtn.innerHTML=cameraIcon+'<span></span>';group.append(shotBtn);
    }
    shareBtn.title=labels.shareTitle;shareBtn.setAttribute('aria-label',labels.share);shareBtn.querySelector('span').textContent=labels.share;
    shotBtn.title=labels.shotTitle;shotBtn.setAttribute('aria-label',labels.screenshot);shotBtn.querySelector('span').textContent=busy?labels.busy:labels.screenshot;shotBtn.disabled=busy;
  }
  const go43=go;go=function(m){go43(m);refreshActions()};
  refreshActions();
})();
