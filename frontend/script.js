async function fetchProducts() {
  const res = await fetch('/api/products');
  const products = await res.json();
  const container = document.getElementById('products');
  if (!Array.isArray(products)) {
    container.innerHTML = '<p>Nenhum produto.</p>';
    return;
  }
  container.innerHTML = products.map(p => `
    <div class="card">
      <img src="${p.image_url || 'https://via.placeholder.com/400x240?text=Produto'}" alt="${p.name}"/>
      <h3>${p.name}</h3>
      <p>Preço: R$ ${Number(p.price).toFixed(2)}</p>
    </div>
  `).join('');
}

document.getElementById('product-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const price = parseFloat(document.getElementById('price').value);
  const image_url = document.getElementById('image_url').value.trim() || null;

  const res = await fetch('/api/products', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, price, image_url })
  });

  if (res.ok) {
    document.getElementById('product-form').reset();
    await fetchProducts();
  } else {
    const err = await res.json().catch(()=>({error:'Erro desconhecido'}));
    alert('Erro: ' + (err.error || 'Falha ao adicionar produto'));
  }
});

fetchProducts();
