import { pool } from '../db.js';

export async function createItem(req, res) {
  try {
    const { id_pedido, id_produto, quantidade, preco_unitario, desconto_item = 0 } = req.body;
    if (!id_pedido || !id_produto || quantidade == null || preco_unitario == null)
      return res.status(400).json({ error: 'id_pedido, id_produto, quantidade, preco_unitario são obrigatórios' });

    const [result] = await pool.execute(
      `INSERT INTO itens_pedido (id_pedido, id_produto, quantidade, preco_unitario, desconto_item)
       VALUES (:id_pedido, :id_produto, :qtd, :preco, :desconto)`,
      { id_pedido, id_produto, qtd: quantidade, preco: preco_unitario, desconto: desconto_item }
    );
    const [rows] = await pool.execute('SELECT * FROM itens_pedido WHERE id_item = :id', { id: result.insertId });
    res.status(201).json(rows[0]);
  } catch (e) { res.status(500).json({ error: e.message }); }
}

export async function listItens(req, res) {
  try {
    const [rows] = await pool.execute(
      `SELECT ip.*, pr.nome AS produto_nome
         FROM itens_pedido ip
         JOIN produtos pr ON pr.id_produto = ip.id_produto
        ORDER BY ip.id_item DESC`
    );
    res.json(rows);
  } catch (e) { res.status(500).json({ error: e.message }); }
}

export async function getItem(req, res) {
  try {
    const [rows] = await pool.execute(
      `SELECT ip.*, pr.nome AS produto_nome
         FROM itens_pedido ip
         JOIN produtos pr ON pr.id_produto = ip.id_produto
        WHERE id_item = :id`,
      { id: req.params.id }
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Item não encontrado' });
    res.json(rows[0]);
  } catch (e) { res.status(500).json({ error: e.message }); }
}

export async function searchItensByProdutoNome(req, res) {
  try {
    const { name } = req.query;
    if (!name) return res.status(400).json({ error: 'Informe ?name=' });
    const [rows] = await pool.execute(
      `SELECT ip.*, pr.nome AS produto_nome
         FROM itens_pedido ip
         JOIN produtos pr ON pr.id_produto = ip.id_produto
        WHERE pr.nome LIKE :n
        ORDER BY ip.id_item DESC`,
      { n: `%${name}%` }
    );
    res.json(rows);
  } catch (e) { res.status(500).json({ error: e.message }); }
}

export async function countItens(_, res) {
  try {
    const [rows] = await pool.execute('SELECT COUNT(*) AS total FROM itens_pedido');
    res.json(rows[0]);
  } catch (e) { res.status(500).json({ error: e.message }); }
}

export async function updateItem(req, res) {
  try {
    const { id_pedido, id_produto, quantidade, preco_unitario, desconto_item } = req.body;
    const { id } = req.params;

    const [result] = await pool.execute(
      `UPDATE itens_pedido
         SET id_pedido      = COALESCE(:id_pedido, id_pedido),
             id_produto     = COALESCE(:id_produto, id_produto),
             quantidade     = COALESCE(:qtd, quantidade),
             preco_unitario = COALESCE(:preco, preco_unitario),
             desconto_item  = COALESCE(:desc_it, desconto_item)
       WHERE id_item = :id`,
      {
        id_pedido, id_produto, qtd: quantidade, preco: preco_unitario, desc_it: desconto_item, id
      }
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Item não encontrado' });
    const [rows] = await pool.execute('SELECT * FROM itens_pedido WHERE id_item = :id', { id });
    res.json(rows[0]);
  } catch (e) { res.status(500).json({ error: e.message }); }
}

export async function deleteItem(req, res) {
  try {
    const [result] = await pool.execute('DELETE FROM itens_pedido WHERE id_item = :id', { id: req.params.id });
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Item não encontrado' });
    res.status(204).send();
  } catch (e) { res.status(500).json({ error: e.message }); }
}
