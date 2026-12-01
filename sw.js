function instalarApp(){
  if(deferredPrompt){
    deferredPrompt.prompt();
    deferredPrompt.userChoice.then((r)=>{
      if(r.outcome === 'accepted'){ alert('App instalado! 💖 Procura o ícone rosa da Carol na sua tela inicial!'); }
      deferredPrompt = null;
    });
  } else {
    alert('Pra instalar: toque nos 3 pontinhos do Chrome (lá em cima) > ADICIONAR À TELA INICIAL > INSTALAR. Vai virar o app rosa da Carol! 💖 Se já instalou, ele já está na sua tela inicial.');
  }
}
function exportar(){
  let texto = JSON.stringify({agendamentos:dados, servicos:servicos}, null, 2);
  // Tenta compartilhar direto pro WhatsApp / Drive - funciona melhor no celular
  if(navigator.share){
    let arquivo = new File([texto], 'carol-backup.json', {type:'application/json'});
    navigator.share({title:'Backup Carol Beleza', text:'Backup Carol Beleza em Casa - salva esse arquivo!', files:[arquivo]}).catch(()=>{
      baixarArquivo(texto);
    });
  } else {
    baixarArquivo(texto);
  }
}
function baixarArquivo(texto){
  let blob = new Blob([texto], {type:'application/json'});
  let a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'carol-beleza-backup-' + new Date().toISOString().slice(0,10) + '.json';
  document.body.appendChild(a); a.click(); a.remove();
  alert('Backup baixado! 💾 Agora vai em: Arquivos do celular > Downloads > procura carol-beleza-backup. Manda ele pra você mesma no WhatsApp pra não perder!');
}
