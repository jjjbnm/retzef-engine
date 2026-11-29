(() => {
  const endpoint = 'https://retzef-creator-mcp.vercel.app/mcp';
  const config = JSON.stringify({mcpServers:{'retzef-engine':{httpUrl:endpoint}}}, null, 2);
  const command = 'npx -y mcp-remote ' + endpoint;
  const toast = document.getElementById('toast');
  const modal = document.getElementById('guide-modal');
  let toastTimer;

  const guides = {
    chatgpt: {
      title:'Connect Retzef Engine to ChatGPT',
      kicker:'OPENAI · CHATGPT WEB',
      url:'https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt',
      steps:[
        'Open ChatGPT in a desktop web browser. Custom MCP server setup is currently available on the web.',
        'Open Settings, then the Apps or Connectors area. Choose the option to add a custom MCP server.',
        'Name the server “Retzef Engine” and paste this endpoint:',
        'Review the requested permissions carefully. This endpoint currently has no sign-in layer, so do not connect it to sensitive projects.'
      ]
    },
    claude: {
      title:'Connect Retzef Engine to Claude',
      kicker:'ANTHROPIC · REMOTE MCP',
      url:'https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp',
      steps:[
        'Open Claude and go to Settings → Connectors.',
        'Choose Add custom connector (or the equivalent option in your account).',
        'Set the name to “Retzef Engine” and paste this remote MCP endpoint:',
        'Review the connection and permissions before enabling it.'
      ]
    },
    gemini: {
      title:'Connect Retzef Engine to Gemini CLI',
      kicker:'GOOGLE · GEMINI CLI',
      url:'https://geminicli.com/docs/tools/mcp-server/',
      steps:[
        'Install and open Gemini CLI on your computer.',
        'Run this command in your terminal to register the remote server:',
        'Restart or refresh Gemini CLI, then run “gemini mcp list” to verify the connection.',
        'If the server does not appear, check that your CLI version supports remote HTTP MCP servers.'
      ]
    },
    manus: {
      title:'Connect Retzef Engine to Manus',
      kicker:'MANUS · CONNECTORS',
      url:'https://manus.im/features/connectors',
      steps:[
        'Open Manus and navigate to Connectors.',
        'Choose Create or Add MCP by URL.',
        'Enter “Retzef Engine” as the name and paste this endpoint:',
        'Save the connector, then select it when starting a task. Review tool permissions before use.'
      ]
    },
    retzef: {
      title:'Connect Retzef Engine to Retzef AI',
      kicker:'RETZEF · MCP CONNECTION',
      url:'https://retzef-brain.vercel.app/',
      steps:[
        'Open Retzef AI and sign in to your workspace.',
        'Open Plugins or MCP connections in the workspace settings.',
        'Choose Add remote MCP server, name it “Retzef Engine”, and paste this endpoint:',
        'Save the connection, refresh the tool list, and test it with a new website or app project.'
      ]
    }
  };

  async function copy(text, label) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const field = document.createElement('textarea');
        field.value = text;
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.appendChild(field);
        field.select();
        const ok = document.execCommand('copy');
        field.remove();
        if (!ok) throw new Error('Copy failed');
      }
      showToast(label + ' copied');
    } catch (error) {
      showToast('Could not copy — select and copy it manually');
    }
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  function openGuide(key) {
    const guide = guides[key];
    if (!guide) return;
    document.getElementById('modal-kicker').textContent = guide.kicker;
    document.getElementById('modal-title').textContent = guide.title;
    const body = document.getElementById('modal-body');
    body.replaceChildren();
    const list = document.createElement('ol');
    guide.steps.forEach((step, index) => {
      const li = document.createElement('li');
      li.append(document.createTextNode(step));
      if (key === 'gemini' && index === 1) {
        const code = document.createElement('code');
        code.textContent = 'gemini mcp add retzef-engine ' + endpoint + ' --transport http';
        li.append(code);
        const btn = document.createElement('button');
        btn.className = 'inline-copy';
        btn.textContent = 'Copy command';
        btn.addEventListener('click', () => copy(code.textContent, 'Gemini command'));
        li.append(btn);
      } else if (step.endsWith('endpoint:') || step.endsWith('endpoint:')) {
        const code = document.createElement('code');
        code.textContent = endpoint;
        li.append(code);
        const btn = document.createElement('button');
        btn.className = 'inline-copy';
        btn.textContent = 'Copy endpoint';
        btn.addEventListener('click', () => copy(endpoint, 'Endpoint'));
        li.append(btn);
      }
      list.append(li);
    });
    body.append(list);
    const link = document.getElementById('modal-doc-link');
    link.href = guide.url;
    modal.showModal();
  }

  document.addEventListener('click', event => {
    const guideButton = event.target.closest('[data-guide]');
    if (guideButton) {
      openGuide(guideButton.dataset.guide);
      return;
    }
    const actionButton = event.target.closest('[data-action]');
    if (!actionButton) return;
    switch (actionButton.dataset.action) {
      case 'copy-url': copy(endpoint, 'Endpoint'); break;
      case 'copy-config': copy(config, 'MCP config'); break;
      case 'copy-command': copy(command, 'Terminal command'); break;
      case 'open-endpoint': window.open(endpoint, '_blank', 'noopener,noreferrer'); break;
      case 'connect': document.getElementById('clients').scrollIntoView({behavior:'smooth'}); break;
      case 'close-modal': modal.close(); break;
    }
  });
  modal.addEventListener('click', event => { if (event.target === modal) modal.close(); });
})();
