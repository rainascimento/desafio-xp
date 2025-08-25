import { pool } from '../db.js';

export async function createCliente(req, res) {
  try {
    const { nome, email } = req.body;
    if (!nome || !email) return res.status(400).json({ error: 'nome e email são obrigatórios' });

    const [result] = await pool.execute(
      'INSERT INTO clientes (nome, email) VALUES (:nome, :email)',
      { nome, email }
    );
    const [rows] = await pool.execute('SELECT * FROM clientes WHERE id_cliente = :id', { id: result.insertId });
    res.status(201).json(rows[0]);
  } catch (e) { res.status(500).json({ error: e.message }); }
}

export async function listClientes(req, res) {
  try {
    const [rows] = await pool.execute('SELECT * FROM clientes ORDER BY id_cliente DESC');
    res.json(rows);
  } catch (e) { res.status(500).json({ error: e.message }); }
}

export async function getCliente(req, res) {
  try {
    const [rows] = await pool.execute('SELECT * FROM clientes WHERE id_cliente = :id', { id: req.params.id });
    if (rows.length === 0) return res.status(404).json({ error: 'Cliente não encontrado' });
    res.json(rows[0]);
  } catch (e) { res.status(500).json({ error: e.message }); }
}

export async function searchClientesByName(req, res) {
  try {
    const { name } = req.query;
    if (!name) return res.status(400).json({ error: 'Informe ?name=' });
    const [rows] = await pool.execute(
      'SELECT * FROM clientes WHERE nome LIKE :n ORDER BY nome',
      { n: `%${name}%` }
    );
    res.json(rows);
  } catch (e) { res.status(500).json({ error: e.message }); }
}

export async function countClientes(_, res) {
  try {
    const [rows] = await pool.execute('SELECT COUNT(*) AS total FROM clientes');
    res.json(rows[0]);
  } catch (e) { res.status(500).json({ error: e.message }); }
}

export async function updateCliente(req, res) {
  try {
    const { nome, email } = req.body;
    const { id } = req.params;
    const [result] = await pool.execute(
      'UPDATE clientes SET nome = COALESCE(:nome, nome), email = COALESCE(:email, email) WHERE id_cliente = :id',
      { nome, email, id }
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Cliente não encontrado' });
    const [rows] = await pool.execute('SELECT * FROM clientes WHERE id_cliente = :id', { id });
    res.json(rows[0]);
  } catch (e) { res.status(500).json({ error: e.message }); }
}

export async function deleteCliente(req, res) {
  try {
    const [result] = await pool.execute('DELETE FROM clientes WHERE id_cliente = :id', { id: req.params.id });
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Cliente não encontrado' });
    res.status(204).send();
  } catch (e) { res.status(500).json({ error: e.message }); }
}
