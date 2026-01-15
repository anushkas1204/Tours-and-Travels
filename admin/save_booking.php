<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");


$conn = new mysqli("localhost", "root", "", "tours");

if ($conn->connect_error) {
    die("DB Connection Failed");
}

$full_name    = $_POST['full_name'] ?? '';
$email        = $_POST['email'] ?? '';
$phone        = $_POST['phone'] ?? '';
$travellers   = $_POST['travellers'] ?? 0;
$travel_date  = $_POST['travel_date'] ?? null;
$requirements = $_POST['requirements'] ?? '';
$tour_name    = $_POST['tour_name'] ?? '';

$sql = "INSERT INTO bookings 
(full_name, email, phone, travellers, travel_date, requirements, tour_name)
VALUES (?, ?, ?, ?, ?, ?, ?)";

$stmt = $conn->prepare($sql);
$stmt->bind_param(
  "sssisss",
  $full_name,
  $email,
  $phone,
  $travellers,
  $travel_date,
  $requirements,
  $tour_name
);

$stmt->execute();

echo json_encode(["status" => "success"]);

$stmt->close();
$conn->close();
