const express = require('express');
const app = express();

app.use(express.json());

let produtos = [
    { id: 1, nome: 'Notebook Gamer', preco: 6500.00 },
    { id: 2, nome: 'Mouse sem fio', preco: 150.75 },
    { id: 3, nome: 'Teclado Mecânico', preco: 350.00 }
];

const getNextId = () => {
    return produtos.length > 0 ? Math.max(...produtos.map(p => p.id)) + 1 : 1;
};

app.post('/produtos', (req, res) => {
    const { nome, preco } = req.body;
    if (!nome || !preco) {
        return res.status(400).json({ mensagem: 'Nome e preço são obrigatórios.' });
    }
    const novoProduto = {
        id: getNextId(),
        nome: nome,
        preco: parseFloat(preco)
    };
    produtos.push(novoProduto);
    res.status(201).json(novoProduto);
});

app.get('/produtos', (req, res) => {
    res.status(200).json(produtos);
});

app.get('/produtos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const produto = produtos.find(p => p.id === id);
    if (!produto) {
        return res.status(404).json({ mensagem: 'Produto não encontrado.' });
    }
    res.status(200).json(produto);
});

app.put('/produtos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { nome, preco } = req.body;
    const index = produtos.findIndex(p => p.id === id);
    if (index === -1) {
        return res.status(404).json({ mensagem: 'Produto não encontrado.' });
    }
    if (!nome || !preco) {
        return res.status(400).json({ mensagem: 'Nome e preço são obrigatórios para atualização completa.' });
    }
    produtos[index] = { id, nome, preco: parseFloat(preco) };
    res.status(200).json(produtos[index]);
});

app.patch('/produtos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = produtos.findIndex(p => p.id === id);
    if (index === -1) {
        return res.status(404).json({ mensagem: 'Produto não encontrado.' });
    }
    const produtoOriginal = produtos[index];
    const produtoAtualizado = {
        ...produtoOriginal,
        ...req.body
    };
    produtos[index] = produtoAtualizado;
    res.status(200).json(produtoAtualizado);
});

app.delete('/produtos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = produtos.findIndex(p => p.id === id);
    if (index === -1) {
        return res.status(404).json({ mensagem: 'Produto não encontrado.' });
    }
    produtos.splice(index, 1);
    res.status(204).send();
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});