// Offline, CMS-grounded guide. No external AI service or private admin data.
export const quickPrompts=['Show projects','What is Snotee?','Show simulations','What are the skills?'];
export function getGuideReply(input,content){
 const q=input.toLowerCase(),p=content.profile||{};
 const projects=content.projects||[],lab=content.lab||[],skills=content.skills||[];
 const hindi=/[\u0900-\u097f]/.test(q), hinglish=/\b(kya|kaun|kaise|batao|bata|hai|hain|ka|ki|ke|mera|mere|dikhao|mein)\b/.test(q);
 const spanish=/\b(hola|proyectos|habilidades|contacto|quien|sobre)\b/.test(q);
 const french=/\b(bonjour|projets|compétences|contactez)\b/.test(q);
 const lang=hindi?'hi':hinglish?'hinglish':spanish?'es':french?'fr':'en';
 const lead={hi:'पोर्टफोलियो की जानकारी:',hinglish:'Portfolio ki details:',es:'Información del portafolio:',fr:'Informations du portfolio:',en:'Portfolio details:'}[lang];
 const all=[...projects,...lab];const match=all.find(x=>x.title&&q.includes(x.title.toLowerCase()));
 if(match)return lead+' '+match.title+' — '+(match.desc||'')+(match.status?' · '+match.status:'')+(match.features?.length?'\n'+match.features.join(' · '):'')+(match.link&&match.link!=='#'?'\n'+match.link:'')+(match.github?'\nGitHub: '+match.github:'');
 if(/project|proyecto|projet|app|काम|प्रोजेक्ट|प्रोजेक|portfolio|build/.test(q))return lead+'\n'+projects.map(x=>x.title+' — '+(x.desc||'')+(x.status?' ('+x.status+')':'')).join('\n');
 if(/simulat|physics|lab|experiment|भौतिक|सिमुले|प्रयोग/.test(q))return lead+'\nSadab Physics Lab: /lab/crtm.html\n'+lab.map(x=>x.title+' — '+(x.desc||'')).join('\n')+'\nBrowse /simulations';
 if(/skill|stack|technology|habilidad|compétence|कौशल|स्किल/.test(q))return lead+' '+skills.map(x=>x.name+' '+(x.note||'')).join(' · ');
 if(/contact|email|reach|संपर्क|संपर्/.test(q))return lead+' '+(p.email||'Use the contact page: /contact');
 if(/about|who|quien|कौन|bio|sadab/.test(q))return lead+' '+(content.copy?.aboutIntro||p.bio||p.name||'Sadab');
 if(/social|github|instagram|linkedin/.test(q))return lead+' '+(content.socials||[]).map(x=>x.label+': '+x.url).join('\n');
 if(/hello|hi\b|hola|bonjour|नमस्ते/.test(q))return {hi:'नमस्ते! प्रोजेक्ट, कौशल या संपर्क के बारे में पूछें।',hinglish:'Projects, skills ya contact ke baare mein poochho.',es:'Pregunta sobre proyectos, habilidades o contacto.',fr:'Posez une question sur les projets ou le contact.',en:'Ask about projects, skills, simulations or contact.'}[lang];
 return {hi:'मैं केवल पोर्टफोलियो की उपलब्ध जानकारी से उत्तर दे सकता हूँ। प्रोजेक्ट या कौशल पूछें।',hinglish:'Mere paas sirf portfolio ki saved details hain. Project ya skill poochho.',es:'Solo tengo información del portafolio. Pregunta por proyectos o contacto.',fr:'Je dispose uniquement des informations du portfolio.',en:'I can answer from the published portfolio: projects, skills, simulations, about and contact.'}[lang];
}
