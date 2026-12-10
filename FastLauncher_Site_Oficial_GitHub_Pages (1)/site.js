"use strict";
// Link only to the repository implied by a standard GitHub Pages project URL.
const host=location.hostname.match(/^([a-z0-9-]+)\.github\.io$/i);
const project=location.pathname.split('/').filter(Boolean)[0];
if(host && project && /^[a-z0-9_.-]+$/i.test(project) && !project.endsWith('.html')) {
 const base='https://github.com/'+host[1]+'/'+project;
 for(const [id,href] of [['repo',base],['releases',base+'/releases']]){const a=document.getElementById(id);a.href=href;a.hidden=false;}
 document.getElementById('repo-status').textContent='Confira as versões publicadas pelo mantenedor. Nenhum instalador é oferecido diretamente por esta página.';
}
