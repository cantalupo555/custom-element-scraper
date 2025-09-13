// Content script para extrair o elemento HTML específico

// Escuta mensagens do popup
browser.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'extrairHTML') {
    const seletor = '.main-info.flex.flex-1.flex-col.gap-8';
    const elemento = document.querySelector(seletor);
    
    if (elemento) {
      sendResponse({ sucesso: true, html: elemento.outerHTML });
    } else {
      sendResponse({ sucesso: false, erro: 'Elemento não encontrado na página.' });
    }
  }
});