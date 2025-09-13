// Popup script for the extension

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('extrairBtn');
  const status = document.getElementById('status');

  btn.addEventListener('click', () => {
    btn.disabled = true;
    btn.textContent = 'Extracting...';
    status.textContent = '';
    status.id = 'status'; // Reset class

    // Obtém a aba ativa
    browser.tabs.query({ active: true, currentWindow: true }).then((tabs) => {
      const tab = tabs[0];

      // Envia mensagem para o content script
      browser.tabs.sendMessage(tab.id, { action: 'extrairHTML' }).then((response) => {
        if (response.sucesso) {
          // Copia o HTML para o clipboard
          navigator.clipboard.writeText(response.html).then(() => {
            status.textContent = 'HTML copied to clipboard!';
            status.id = 'status';
          }).catch((err) => {
            status.textContent = 'Copy error: ' + err.message;
            status.id = 'erro';
          });
        } else {
          status.textContent = response.error || 'Unknown error.';
          status.id = 'erro';
        }
      }).catch((err) => {
        status.textContent = 'Error communicating with page: ' + err.message;
        status.id = 'erro';
      }).finally(() => {
        btn.disabled = false;
        btn.textContent = 'Extract and Copy HTML';
      });
    });
  });
});