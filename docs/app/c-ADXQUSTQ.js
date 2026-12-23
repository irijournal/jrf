import"./c-EZHLRY2B.js";async function p(c,s){let l=await import("./c-IXYDSRIE.js");globalThis.pdfjsWorker=await import("./c-AQSC4IVV.js");let n=await l.getDocument({data:new Uint8Array(await c.arrayBuffer()),useSystemFonts:!0,isEvalSupported:!1,disableFontFace:!0}).promise,i=[];for(let e=1;e<=n.numPages;e++){let o=await n.getPage(e),f=await o.getTextContent(),r=null,t="";f.items.forEach(a=>{if(!("str"in a))return;let u=Math.round(a.transform[5]);r!=null&&Math.abs(u-r)>3?t+=`
`:t&&!t.endsWith(" ")&&a.str&&!a.str.startsWith(" ")&&(t+=""),t+=a.str,a.hasEOL&&!t.endsWith(`
`)&&(t+=`
`),r=u}),i.push(t.replace(/[ \t]+/g," ").replace(/\n{2,}/g,`
`).trim()),s&&s(e,n.numPages),o.cleanup()}return i}export{p as extract};
