<?php
$conn = new mysqli("localhost", "root", "", "tours");
$result = $conn->query("SELECT * FROM bookings ORDER BY created_at DESC");
$sr = 1; 
?>

<!DOCTYPE html>
<html>
<head>
  <title>Admin – Tour Bookings</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css">
</head>
<body class="container mt-4">

<h2 class="mb-4 text-center text-primary"> Tour Bookings</h2>

<table class="table table-bordered table-striped">
  <thead class="table-primary">
    <tr>
    <th>Sr. No</th>
      <th>Tour</th>
      <th>Name</th>
      <th>Email</th>
      <th>Phone</th>
      <th>Travellers</th>
      <th>Date</th>
      <th>Requirements</th>
      <th>Booked On</th>
    </tr>
  </thead>

  <tbody>
    <?php while ($row = $result->fetch_assoc()) { ?>
    <tr>
    <td><?= $sr++ ?></td>
      <td><?= $row['tour_name'] ?></td>
      <td><?= $row['full_name'] ?></td>
      <td><?= $row['email'] ?></td>
      <td><?= $row['phone'] ?></td>
      <td><?= $row['travellers'] ?></td>
      <td><?= $row['travel_date'] ?></td>
      <td><?= $row['requirements'] ?></td>
      <td><?= $row['created_at'] ?></td>
    </tr>
    <?php } ?>
  </tbody>
</table>

</body>
</html>
