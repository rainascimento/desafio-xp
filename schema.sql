-- Esquema mínimo (MySQL 8+)
CREATE DATABASE IF NOT EXISTS minhaloja CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE minhaloja;

CREATE TABLE IF NOT EXISTS clientes (
  id_cliente   BIGINT AUTO_INCREMENT PRIMARY KEY,
  nome         VARCHAR(120) NOT NULL,
  email        VARCHAR(160) NOT NULL UNIQUE,
  criado_em    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS produtos (
  id_produto      BIGINT AUTO_INCREMENT PRIMARY KEY,
  sku             VARCHAR(50) NOT NULL UNIQUE,
  nome            VARCHAR(160) NOT NULL,
  preco_unitario  DECIMAL(12,2) NOT NULL CHECK (preco_unitario >= 0),
  ativo           TINYINT(1) NOT NULL DEFAULT 1,
  criado_em       TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS pedidos (
  id_pedido    BIGINT AUTO_INCREMENT PRIMARY KEY,
  id_cliente   BIGINT NOT NULL,
  criado_em    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_pedidos_cliente
    FOREIGN KEY (id_cliente) REFERENCES clientes(id_cliente)
) ENGINE=InnoDB;

CREATE INDEX idx_pedidos_cliente ON pedidos(id_cliente);

CREATE TABLE IF NOT EXISTS itens_pedido (
  id_item          BIGINT AUTO_INCREMENT PRIMARY KEY,
  id_pedido        BIGINT NOT NULL,
  id_produto       BIGINT NOT NULL,
  quantidade       INT NOT NULL CHECK (quantidade > 0),
  preco_unitario   DECIMAL(12,2) NOT NULL CHECK (preco_unitario >= 0),
  desconto_item    DECIMAL(12,2) NOT NULL DEFAULT 0 CHECK (desconto_item >= 0),
  total_linha      DECIMAL(12,2) AS ( (quantidade * preco_unitario) - desconto_item ) STORED,
  CONSTRAINT fk_itens_pedido_pedido
    FOREIGN KEY (id_pedido)  REFERENCES pedidos(id_pedido)  ON DELETE CASCADE,
  CONSTRAINT fk_itens_pedido_produto
    FOREIGN KEY (id_produto) REFERENCES produtos(id_produto)
) ENGINE=InnoDB;

CREATE INDEX idx_itens_pedido_pedido  ON itens_pedido(id_pedido);
CREATE INDEX idx_itens_pedido_produto ON itens_pedido(id_produto);
