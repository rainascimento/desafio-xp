import { pool } from '../db.js';

export async function createProduto(req, res) {
  try {
    const { sku, nome, preco_unitario, ativo = 1 } = req.body;
    if (!sku || !nome || preco_unitario == null)
      return res.status(400).json({ error: 'sku, nome e preco_unitario são obrigatórios' });

    const [result] = await pool.execute(
      `INSERT INTO produtos (sku, nome, preco_unitario, ativo)
       VALUES (:sku, :nome, :preco, :ativo)`,
      { sku, nome, preco: preco_unitario, ativo }
    );
    const [rows] = await pool.execute('SELECT * FROM produtos WHERE id_produto = :id', { id: result.insertId });
    res.status(201).json(rows[0]);
  } catch (e) { res.status(500).json({ error: e.message }); }
}

export async function listProdutos(req, res) {
  try {
    const [rows] = await pool.execute('SELECT * FROM produtos ORDER BY id_produto DESC');
    res.json(rows);
  } catch (e) { res.status(500).json({ error: e.message }); }
}

export async function getProduto(req, res) {
  try {
    const [rows] = await pool.execute('SELECT * FROM produtos WHERE id_produto = :id', { id: req.params.id });
    if (rows.length === 0) return res.status(404).json({ error: 'Produto não encontrado' });
    res.json(rows[0]);
  } catch (e) { res.status(500).json({ error: e.message }); }
}

export async function searchProdutosByName(req, res) {
  try {
    const { name } = req.query;
    if (!name) return res.status(400).json({ error: 'Informe ?name=' });
    const [rows] = await pool.execute(
      'SELECT * FROM produtos WHERE nome LIKE :n ORDER BY nome',
      { n: `%${name}%` }
    );
    res.json(rows);
  } catch (e) { res.status(500).json({ error: e.message }); }
}

export async function countProdutos(_, res) {
  try {
    const [rows] = await pool.execute('SELECT COUNT(*) AS total FROM produtos');
    res.json(rows[0]);
  } catch (e) { res.status(500).json({ error: e.message }); }
}

export async function updateProduto(req, res) {
  try {
    const { sku, nome, preco_unitario, ativo } = req.body;
    const { id } = req.params;
    const [result] = await pool.execute(
      `UPDATE produtos
       SET sku = COALESCE(:sku, sku),
           nome = COALESCE(:nome, nome),
           preco_unitario = COALESCE(:preco, preco_unitario),
           ativo = COALESCE(:ativo, ativo)
       WHERE id_produto = :id`,
      { sku, nome, preco: preco_unitario, ativo, id }
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Produto não encontrado' });
    const [rows] = await pool.execute('SELECT * FROM produtos WHERE id_produto = :id', { id });
    res.json(rows[0]);
  } catch (e) { res.status(500).json({ error: e.message }); }
}

export async function deleteProduto(req, res) {
  try {
    const [result] = await pool.execute('DELETE FROM produtos WHERE id_produto = :id', { id: req.params.id });
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Produto não encontrado' });
    res.status(204).send();
  } catch (e) { res.status(500).json({ error: e.message }); }
}
