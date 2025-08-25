import { pool } from '../db.js';

export async function createPedido(req, res) {
  try {
    const { id_cliente } = req.body;
    if (!id_cliente) return res.status(400).json({ error: 'id_cliente é obrigatório' });

    const [result] = await pool.execute(
      'INSERT INTO pedidos (id_cliente) VALUES (:id_cliente)',
      { id_cliente }
    );
    const [rows] = await pool.execute('SELECT * FROM pedidos WHERE id_pedido = :id', { id: result.insertId });
    res.status(201).json(rows[0]);
  } catch (e) { res.status(500).json({ error: e.message }); }
}

export async function listPedidos(req, res) {
  try {
    const [rows] = await pool.execute(
      `SELECT p.*, c.nome AS cliente_nome, c.email AS cliente_email
       FROM pedidos p
       JOIN clientes c ON c.id_cliente = p.id_cliente
       ORDER BY p.id_pedido DESC`
    );
    res.json(rows);
  } catch (e) { res.status(500).json({ error: e.message }); }
}

export async function getPedido(req, res) {
  try {
    const id = req.params.id;
    const [[pedido]] = await pool.execute(
      `SELECT p.*, c.nome AS cliente_nome, c.email AS cliente_email
       FROM pedidos p JOIN clientes c ON c.id_cliente = p.id_cliente
       WHERE p.id_pedido = :id`,
      { id }
    );
    if (!pedido) return res.status(404).json({ error: 'Pedido não encontrado' });

    const [itens] = await pool.execute(
      `SELECT ip.*, pr.nome AS produto_nome
         FROM itens_pedido ip
         JOIN produtos pr ON pr.id_produto = ip.id_produto
        WHERE ip.id_pedido = :id
        ORDER BY ip.id_item`,
      { id }
    );
    res.json({ ...pedido, itens });
  } catch (e) { res.status(500).json({ error: e.message }); }
}

export async function searchPedidosByClienteNome(req, res) {
  try {
    const { name } = req.query;
    if (!name) return res.status(400).json({ error: 'Informe ?name=' });
    const [rows] = await pool.execute(
      `SELECT p.*, c.nome AS cliente_nome, c.email AS cliente_email
         FROM pedidos p
         JOIN clientes c ON c.id_cliente = p.id_cliente
        WHERE c.nome LIKE :n
        ORDER BY p.id_pedido DESC`,
      { n: `%${name}%` }
    );
    res.json(rows);
  } catch (e) { res.status(500).json({ error: e.message }); }
}

export async function countPedidos(_, res) {
  try {
    const [rows] = await pool.execute('SELECT COUNT(*) AS total FROM pedidos');
    res.json(rows[0]);
  } catch (e) { res.status(500).json({ error: e.message }); }
}

export async function updatePedido(req, res) {
  try {
    const { id_cliente } = req.body;
    const { id } = req.params;
    const [result] = await pool.execute(
      'UPDATE pedidos SET id_cliente = COALESCE(:id_cliente, id_cliente) WHERE id_pedido = :id',
      { id_cliente, id }
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Pedido não encontrado' });
    const [rows] = await pool.execute('SELECT * FROM pedidos WHERE id_pedido = :id', { id });
    res.json(rows[0]);
  } catch (e) { res.status(500).json({ error: e.message }); }
}

export async function deletePedido(req, res) {
  try {
    const [result] = await pool.execute('DELETE FROM pedidos WHERE id_pedido = :id', { id: req.params.id });
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Pedido não encontrado' });
    res.status(204).send();
  } catch (e) { res.status(500).json({ error: e.message }); }
}
