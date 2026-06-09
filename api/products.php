<?php
// Products API - Student Starter
// Goal: return product data from MySQL as JSON.

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

require_once __DIR__ . '/../config/database.php';

// TODO 1:
// Create SQL query to read product data from products table.
// Example:
// $sql = "SELECT id, name, description, price, stock FROM products ORDER BY id DESC";

// TODO 2:
// Run query using $connection->query($sql).

// TODO 3:
// Convert query result into array.
// Use while loop and fetch_assoc().

// TODO 4:
// Return JSON response using json_encode().
// Response format:
// [
//   'success' => true,
//   'message' => 'Product data loaded successfully.',
//   'data' => $products
// ]

echo json_encode([
    'success' => false,
    'message' => 'TODO: Complete api/products.php first.',
    'data' => []
]);
