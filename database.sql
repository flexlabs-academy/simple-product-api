CREATE DATABASE IF NOT EXISTS simple_product_api;
USE simple_product_api;

DROP TABLE IF EXISTS products;

CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT NULL,
  price INT NOT NULL DEFAULT 0,
  stock INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO products (name, description, price, stock) VALUES
('Kopi Susu', 'Creamy milk coffee for daily energy.', 15000, 10),
('Roti Bakar', 'Sweet toasted bread with chocolate topping.', 12000, 4),
('Teh Lemon', 'Fresh lemon tea with simple ingredients.', 10000, 8),
('Nasi Goreng', 'Simple fried rice menu for lunch.', 18000, 3),
('Mineral Water', 'Small bottled mineral water.', 5000, 20);
