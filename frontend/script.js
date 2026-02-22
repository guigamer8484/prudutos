const API_URL = 'http://localhost:3333/products';

// Elementos da página
const productForm = document.getElementById('productForm');
const productList = document.getElementById('productList');

// Carregar produtos se estivermos na página de listagem
if (productList) {
    fetchProducts();
}

// Lidar com o envio do formulário
if (productForm) {
    productForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const submitBtn = document.getElementById('submitBtn');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Cadastrando...';

        const productData = {
            name: document.getElementById('name').value,
            price: parseFloat(document.getElementById('price').value),
            size: document.getElementById('size').value,
            color: document.getElementById('color').value
        };

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(productData)
            });

            if (response.ok) {
                alert('Produto cadastrado com sucesso!');
                productForm.reset();
            } else {
                const error = await response.json();
                alert('Erro ao cadastrar: ' + error.error);
            }
        } catch (error) {
            console.error('Erro na requisição:', error);
            alert('Erro ao conectar com o servidor.');
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Cadastrar Produto';
        }
    });
}

// Função para buscar produtos do backend
async function fetchProducts() {
    try {
        const response = await fetch(API_URL);
        const products = await response.json();

        renderProducts(products);
    } catch (error) {
        console.error('Erro ao buscar produtos:', error);
        productList.innerHTML = '<p class="empty text-error">Erro ao carregar produtos. O servidor está rodando?</p>';
    }
}

// Função para renderizar os produtos na tela
function renderProducts(products) {
    if (products.length === 0) {
        productList.innerHTML = '<p class="empty">Nenhum produto cadastrado ainda.</p>';
        return;
    }

    productList.innerHTML = products.map(product => `
    <div class="product-card">
      <h3>${product.name}</h3>
      <div class="product-price">R$ ${parseFloat(product.price).toFixed(2)}</div>
      <div class="product-details">
        ${product.size ? `<span class="badge">Tamanho: ${product.size}</span>` : ''}
        ${product.color ? `<span class="badge">Cor: ${product.color}</span>` : ''}
      </div>
    </div>
  `).join('');
}
