'use strict';
const $=id=>document.getElementById(id);
$('prepare').addEventListener('click',()=>{if(!$('description').value.trim()){$('status').textContent='Descreva o problema primeiro.';return;} $('report').value=['Fast Launcher — relato de bug','Versão: '+$('version').value,'Categoria: '+$('category').value,'Descrição: '+$('description').value,'Passos: '+$('steps').value].join('\n\n');$('status').textContent='Relato preparado. Revise e copie para o formulário de suporte abaixo.';});
$('copy').addEventListener('click',async()=>{if(!$('report').value)return;try{await navigator.clipboard.writeText($('report').value);$('status').textContent='Copiado. Nenhuma informação foi enviada.';}catch{$('report').focus();$('report').select();$('status').textContent='Use Ctrl+C para copiar o texto selecionado.';}});

