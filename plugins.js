(() => {
  const endpoint = 'https://retzef-creator-mcp.vercel.app/mcp';
  const config = JSON.stringify({mcpServers:{'retzef-engine':{httpUrl:endpoint}}}, null, 2);
  const command = `npx -y mcp-remote ${endpoint}`;
  const toast = document.querySelector('#toast');
  let toastTimer;
  async function copy(text, label) {
    try { await navigator.clipboard.writeText(text); }
    catch { const box=document.createElement('textarea'); box.value=text; document.body.appendChild(box); box.select(); document.execCommand('copy'); box.remove(); }
    toast.textContent = `${label} copied`;
    toast.classList.add('show');
    clearTimeout(toastTimer); toastTimer=setTimeout(()=>toast.classList.remove('show'),1900);
  }
  document.querySelectorAll('[data-copy]').forEach(button => button.addEventListener('click', () => {
    const type=button.dataset.copy;
    copy(type==='url'?endpoint:type==='command'?command:config, type==='url'?'MCP URL':type==='command'?'Command':'MCP configuration');
  }));
  const guides = {
    chatgpt:{title:'Connect Retzef Engine to ChatGPT',kicker:'OPENAI · CHATGPT WEB',steps:['Open ChatGPT in a web browser. Custom MCP server setup is currently web-only.','Open Plugins, select the + button, then choose Add custom MCP server.','Name it Retzef Engine and paste the server URL shown on this page.','Choose the authentication option requested by the setup screen. The current Retzef endpoint is documented as having no authentication.','Review the server permissions and risk warning before creating it, then inspect the discovered tools.'],url:'https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt'},
    claude:{title:'Connect Retzef Engine to Claude',kicker:'ANTHROPIC · REMOTE MCP',steps:['Open Claude and go to Customize → Connectors.','Select + Add, then Add custom connector.','Enter Retzef Engine as the name and paste the server URL.','Review the authentication settings. The current endpoint is documented as not requiring sign-in.','Finish adding the connector, then enable it from the Connectors menu in a conversation.'],url:'https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp'},
    gemini:{title:'Connect Retzef Engine to Gemini CLI',kicker:'GOOGLE · GEMINI CLI',steps:['Install and open Gemini CLI on your computer.','Run the command below in your terminal:','gemini mcp add retzef-engine https://retzef-creator-mcp.vercel.app/mcp --transport http','Run gemini mcp list to check the connection.','Restart Gemini CLI if the server does not appear.'],url:'https://google-gemini.github.io/gemini-cli/docs/tools/mcp-server.html'},
    manus:{title:'Connect Retzef Engine to Manus',kicker:'MANUS · CUSTOM MCP',steps:['Open Manus and go to Connectors.','Choose Create, then Add MCP by URL.','Enter Retzef Engine as the server name.','Paste the MCP endpoint URL from this page and save.','Open a Manus task and choose the connected server when you want to use its tools.'],url:'https://www.manus.im/features/connectors'},
    retzef:{title:'Connect Retzef Engine to Retzef AI',kicker:'RETZEF · MCP CONNECTION',steps:['Open Retzef AI.','Open the Plugins or MCP connections area in your workspace.','Choose Add remote MCP server.','Set the name to Retzef Engine and paste the endpoint URL from this page.','Save the connection, refresh the tool list, and test with a new website or app project.'],url:'https://retzef-brain.vercel.app/'}
  };
  const dialog=document.querySelector('#guide-dialog');
  document.querySelectorAll('[data-guide]').forEach(button=>button.addEventListener('click',()=>{
    const guide=guides[button.dataset.guide]; if(!guide)return;
    document.querySelector('#guide-kicker').textContent=guide.kicker;
    document.querySelector('#guide-title').textContent=guide.title;
    const content=document.querySelector('#guide-content'); content.replaceChildren();
    const list=document.createElement('ol');
    guide.steps.forEach(step=>{const li=document.createElement('li'); if(step.startsWith('gemini mcp add')){const code=document.createElement('code');code.textContent=step;li.append(code);const copyBtn=document.createElement('button');copyBtn.className='button secondary';copyBtn.textContent='Copy command';copyBtn.addEventListener('click',()=>copy(step,'Gemini command'));li.append(' ',copyBtn);}else li.textContent=step;list.append(li);});
    content.append(list);
    const link=document.querySelector('#guide-link');link.href=guide.url;
    dialog.showModal();
  }));
  document.querySelectorAll('[data-close]').forEach(button=>button.addEventListener('click',()=>dialog.close()));
  dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
})();