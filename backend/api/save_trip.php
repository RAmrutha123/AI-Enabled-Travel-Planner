<?php
/**
 * PHP API Endpoint: Save Trip Itinerary
 * Uses prepared PDO statements to safely store trips into MySQL.
 */

require_once __DIR__ . '/../config.php';

$input = json_decode(file_get_contents('php://input'), true);

if (!isset($input['destination']) || !isset($input['totalCost'])) {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'Invalid parameters']);
    exit();
}

$tripId = 'TRIP_' . rand(1000, 9999);
$userName = !empty($input['userName']) ? htmlspecialchars(trim($input['userName'])) : 'Demo User Profile';
$destination = htmlspecialchars(trim($input['destination']));
$days = (int)($input['days'] ?? 3);
$budgetTier = htmlspecialchars($input['budgetTier'] ?? 'Moderate');
$travelStyle = htmlspecialchars($input['travelStyle'] ?? 'Culture');
$totalCost = (float)$input['totalCost'];
$itineraryJson = json_encode($input['itinerary'] ?? []);

$sql = "INSERT INTO trips (id, user_name, destination, days, budget_tier, travel_style, total_cost, itinerary_json)
        VALUES (:id, :user_name, :destination, :days, :budget_tier, :travel_style, :total_cost, :itinerary_json)";

try {
    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        'id'             => $tripId,
        'user_name'      => $userName,
        'destination'    => $destination,
        'days'           => $days,
        'budget_tier'    => $budgetTier,
        'travel_style'   => $travelStyle,
        'total_cost'     => $totalCost,
        'itinerary_json' => $itineraryJson
    ]);

    echo json_encode([
        'status' => 'success',
        'message' => 'Trip successfully saved to MySQL database',
        'trip_id' => $tripId
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['status' => 'error', 'message' => 'Failed to save trip to database']);
}
?>
