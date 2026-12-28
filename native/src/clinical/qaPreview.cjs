'use strict';
const {raw,defs}=require('./source_calculators.qa.cjs');
const {impairment}=require('../data/verified_preview_scales.json');
const asrs=require('../data/asrs_source.json');const {scoreAsrs}=require('./asrs.cjs');defs.asrs=asrs;
const short=require('../data/adhd_short_source.json');const {scoreShort}=require('./adhdShort.cjs');defs.short_adhd=short;
const allowed=Object.freeze([...Object.keys(raw),'asrs','short_adhd']);
function questionList(id){
 const d=defs[id];if((!['asrs','short_adhd'].includes(id)&&!raw[id])||!d)throw Error('Dedicated flow pending');
 const base=d.items.map(q=>({question:q,options:Array.isArray(q[2])?q[2]:d.opts}));
 const extra=Array.isArray(d.ex)?d.ex.map(e=>({question:e.q,options:e.o})):d.fx?[impairment]:[];
 return [...base,...extra];
}
function verifyAnswers(id,a,age=25){
 const qs=questionList(id);
 if(!Array.isArray(a)||a.length!==qs.length||a.some((v,i)=>!Number.isInteger(v)||v<0||!Array.isArray(qs[i].options)||v>=qs[i].options.length))throw Error('Complete every question with a valid option');
 if(id==='short_adhd'){const r=scoreShort(a,Number(age));return {total:r.tot,band:[0,18,r.over?'High endorsement: source flags further review':r.pos?'Source threshold met: professional assessment recommended':'Below source threshold'],details:r,risk:false,acute:false,impact:null};}
 if(id==='asrs'){const r=scoreAsrs(a);return {total:r.partA,band:[0,6,r.positive?'Part A positive screen':'Part A below screener threshold'],partB:r.partB,risk:false,acute:false,impact:null};}
 const p=raw[id](a);if(!Number.isFinite(p.result.s)||!Array.isArray(p.result.b))throw Error('Source score shape not supported');
 return {total:p.result.s,band:p.result.b,risk:!!p.risk,acute:!!p.acute,impact:defs[id].fx?a[a.length-1]:null};
}
module.exports={allowed,defs,questionList,verifyAnswers};
