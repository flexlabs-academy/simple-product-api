<?php
// AI Suggestion API - Student Starter
// This endpoint simulates AI API integration concept.
// In a real app, backend would send a prompt to an AI API, then return the AI answer to frontend.

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

require_once __DIR__ . '/../config/database.php';

// TODO 1:
// Read product data from database.

// TODO 2:
// Analyze product stock.
// Example logic:
// - If there is a product with stock below 5, suggest restocking.
// - If all stock is safe, suggest monitoring product performance.

// TODO 3:
// Return JSON response with a suggestion.

echo json_encode([
    'success' => false,
    'message' => 'TODO: Complete api/ai-suggestion.php first.',
    'suggestion' => 'AI suggestion simulation is not ready yet.'
]);
