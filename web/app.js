const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const storageKey = 'myStore.baseUrl';
const baseInput = $('#baseUrl');
const saveBtn = $('#saveBaseUrl');
const consoleEl = $('#console');

let BASE = localStorage.getItem(storageKey) || 'http://localhost:3000';
if (baseInput) baseInput.value = BASE;
if (saveBtn) saveBtn.addEventListener('click', () => {
  BASE = baseInput.value.trim() || 'http://localhost:3000';
  localStorage.setItem(storageKey, BASE);
  log(`Base URL: ${BASE}`);
});

function log(obj) {
  const time = new Date().toLocaleTimeString();
  const text = (typeof obj === 'string') ? obj : JSON.stringify(obj, null, 2);
  consoleEl.textContent = `[${time}]\n` + text + "\n\n" + consoleEl.textContent;
}

window.switchTab = function(tab) {
  ['clientes','produtos','pedidos','itens'].forEach(id => {
    const sec = document.getElementById(`tab-${id}`);
    if (sec) sec.classList.toggle('hidden', id !== tab);
  });
  $$('nav [data-tab]').forEach(b => {
    const active = b.getAttribute('data-tab') === tab;
    b.classList.toggle('bg-blue-50', active);
    b.classList.toggle('text-blue-700', active);
    b.classList.toggle('border-blue-300', active);
  });
};

// Clientes
window.createCliente = async function(){
  const body = { nome: $('#cliNome').value, email: $('#cliEmail').value };
  const r = await fetch(`${BASE}/clientes`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body) });
  const j = await r.json(); log(j); listClientes();
}
window.listClientes = async function(){
  const r = await fetch(`${BASE}/clientes`); const j = await r.json();
  const tbody = $('#cliTable'); tbody.innerHTML = '';
  j.forEach(c=>{
    const actions = `
      <button class='px-3 py-2 rounded-xl shadow text-sm font-medium bg-rose-600 text-white hover:opacity-90' onclick="confirmDelete(()=>deleteCliente(${c.id_cliente}))">Del</button>
      <button class='px-3 py-2 rounded-xl shadow text-sm font-medium bg-gray-200 hover:opacity-90' onclick="getCliente(${c.id_cliente})">Ver</button>`;
    tbody.insertAdjacentHTML('beforeend', `<tr class="border-t"><td class="p-2">${c.id_cliente}</td><td class="p-2">${c.nome}</td><td class="p-2">${c.email}</td><td class="p-2">${actions}</td></tr>`);
  });
}
window.getCliente = async function(id){
  const r = await fetch(`${BASE}/clientes/${id}`); const j = await r.json(); log(j);
}
window.searchClientes = async function(){
  const q = $('#cliSearch').value; const r = await fetch(`${BASE}/clientes/search?name=${encodeURIComponent(q)}`);
  const j = await r.json(); log(j);
}
window.countClientes = async function(){
  const r = await fetch(`${BASE}/clientes/count`); log(await r.json());
}
window.updateCliente = async function(){
  const id = $('#cliIdUp').value; const body = { nome: $('#cliNome').value, email: $('#cliEmail').value };
  const r = await fetch(`${BASE}/clientes/${id}`, { method:'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body) });
  const j = await r.json(); log(j); listClientes();
}
window.deleteCliente = async function(id){
  const r = await fetch(`${BASE}/clientes/${id}`, { method:'DELETE' });
  if(r.status===204){ log('Cliente deletado'); listClientes(); } else { log(await r.json()); }
}

// Produtos
window.createProduto = async function(){
  const body = { sku: $('#proSku').value, nome: $('#proNome').value, preco_unitario: Number($('#proPreco').value) };
  const r = await fetch(`${BASE}/produtos`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body) });
  const j = await r.json(); log(j); listProdutos();
}
window.listProdutos = async function(){
  const r = await fetch(`${BASE}/produtos`); const j = await r.json();
  const tbody = $('#proTable'); tbody.innerHTML = '';
  j.forEach(p=>{
    const actions = `
      <button class='px-3 py-2 rounded-xl shadow text-sm font-medium bg-rose-600 text-white hover:opacity-90' onclick="confirmDelete(()=>deleteProduto(${p.id_produto}))">Del</button>
      <button class='px-3 py-2 rounded-xl shadow text-sm font-medium bg-gray-200 hover:opacity-90' onclick="getProduto(${p.id_produto})">Ver</button>`;
    tbody.insertAdjacentHTML('beforeend', `<tr class="border-t"><td class="p-2">${p.id_produto}</td><td class="p-2">${p.sku}</td><td class="p-2">${p.nome}</td><td class="p-2">${p.preco_unitario}</td><td class="p-2">${actions}</td></tr>`);
  });
}
window.getProduto = async function(id){ const r = await fetch(`${BASE}/produtos/${id}`); log(await r.json()); }
window.searchProdutos = async function(){
  const q = $('#proSearch').value; const r = await fetch(`${BASE}/produtos/search?name=${encodeURIComponent(q)}`);
  log(await r.json());
}
window.countProdutos = async function(){ const r = await fetch(`${BASE}/produtos/count`); log(await r.json()); }
window.updateProduto = async function(){
  const id = $('#proIdUp').value; const body = { sku: $('#proSku').value, nome: $('#proNome').value, preco_unitario: Number($('#proPreco').value) };
  const r = await fetch(`${BASE}/produtos/${id}`, { method:'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body) });
  const j = await r.json(); log(j); listProdutos();
}
window.deleteProduto = async function(id){
  const r = await fetch(`${BASE}/produtos/${id}`, { method:'DELETE' });
  if(r.status===204){ log('Produto deletado'); listProdutos(); } else { log(await r.json()); }
}

// Pedidos
window.createPedido = async function(){
  const body = { id_cliente: Number($('#pedCliente').value) };
  const r = await fetch(`${BASE}/pedidos`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body) });
  const j = await r.json(); log(j); listPedidos();
}
window.listPedidos = async function(){
  const r = await fetch(`${BASE}/pedidos`); const j = await r.json();
  const tbody = $('#pedTable'); tbody.innerHTML = '';
  j.forEach(p=>{
    const actions = `
      <button class='px-3 py-2 rounded-xl shadow text-sm font-medium bg-rose-600 text-white hover:opacity-90' onclick="confirmDelete(()=>deletePedido(${p.id_pedido}))">Del</button>
      <button class='px-3 py-2 rounded-xl shadow text-sm font-medium bg-gray-200 hover:opacity-90' onclick="getPedido(${p.id_pedido})">Ver</button>`;
    const created = new Date(p.criado_em).toLocaleString();
    tbody.insertAdjacentHTML('beforeend', `<tr class="border-t"><td class="p-2">${p.id_pedido}</td><td class="p-2">${p.cliente_nome} (${p.cliente_email})</td><td class="p-2">${created}</td><td class="p-2">${actions}</td></tr>`);
  });
}
window.getPedido = async function(id){ const r = await fetch(`${BASE}/pedidos/${id}`); log(await r.json()); }
window.searchPedidos = async function(){ const q = $('#pedSearch').value; const r = await fetch(`${BASE}/pedidos/search?name=${encodeURIComponent(q)}`); log(await r.json()); }
window.countPedidos = async function(){ const r = await fetch(`${BASE}/pedidos/count`); log(await r.json()); }
window.updatePedido = async function(){
  const id = $('#pedIdUp').value; const body = { id_cliente: Number($('#pedCliente').value) };
  const r = await fetch(`${BASE}/pedidos/${id}`, { method:'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body) });
  log(await r.json()); listPedidos();
}
window.deletePedido = async function(id){
  const r = await fetch(`${BASE}/pedidos/${id}`, { method:'DELETE' });
  if(r.status===204){ log('Pedido deletado'); listPedidos(); } else { log(await r.json()); }
}

// Itens
window.createItem = async function(){
  const body = {
    id_pedido: Number($('#itPedId').value),
    id_produto: Number($('#itProdId').value),
    quantidade: Number($('#itQtd').value),
    preco_unitario: Number($('#itPreco').value),
    desconto_item: Number($('#itDesc').value || 0)
  };
  const r = await fetch(`${BASE}/itens`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body) });
  log(await r.json());
}
window.deleteItem = async function(){
  const id = $('#itIdDel').value; const r = await fetch(`${BASE}/itens/${id}`, { method:'DELETE' });
  if(r.status===204) log('Item deletado'); else log(await r.json());
}
window.verItensDoPedido = async function(){
  const id = Number($('#itPedId').value);
  const r = await fetch(`${BASE}/pedidos/${id}`); const j = await r.json();
  if(j && j.itens){
    $('#itList').innerHTML = j.itens.map(x=>`#${x.id_item} – ${x.produto_nome} x${x.quantidade} @ ${x.preco_unitario} (desc ${x.desconto_item})`).join('<br>');
  } else { $('#itList').textContent = 'Sem itens ou pedido não encontrado.' }
}
window.listItens = async function(){
  const r = await fetch(`${BASE}/itens`); const j = await r.json();
  const tbody = $('#itTable'); tbody.innerHTML = '';
  j.forEach(i=>{
    const actions = `
      <button class='px-3 py-2 rounded-xl shadow text-sm font-medium bg-rose-600 text-white hover:opacity-90' onclick="confirmDelete(()=>deleteItemById(${i.id_item}))">Del</button>
      <button class='px-3 py-2 rounded-xl shadow text-sm font-medium bg-gray-200 hover:opacity-90' onclick="getItem(${i.id_item})">Ver</button>`;
    tbody.insertAdjacentHTML('beforeend', `<tr class="border-t"><td class="p-2">${i.id_item}</td><td class="p-2">${i.id_pedido}</td><td class="p-2">${i.produto_nome} (#${i.id_produto})</td><td class="p-2">${i.quantidade}</td><td class="p-2">${i.preco_unitario}</td><td class="p-2">${i.desconto_item}</td><td class="p-2">${actions}</td></tr>`);
  });
}
window.deleteItemById = async function(id){ const r = await fetch(`${BASE}/itens/${id}`, { method:'DELETE' }); if(r.status===204){ log('Item deletado'); listItens(); } else { log(await r.json()); } }
window.getItem = async function(id){ const r = await fetch(`${BASE}/itens/${id}`); log(await r.json()); }
window.searchItens = async function(){ const q = $('#itSearch').value; const r = await fetch(`${BASE}/itens/search?name=${encodeURIComponent(q)}`); log(await r.json()); }
window.countItens = async function(){ const r = await fetch(`${BASE}/itens/count`); log(await r.json()); }

window.confirmDelete = function(cb){ if(confirm('Confirmar exclusão?')) cb(); }

window.addEventListener('DOMContentLoaded', () => {
  switchTab('clientes');
  listClientes();
  listProdutos();
  listPedidos();
  listItens();
});
