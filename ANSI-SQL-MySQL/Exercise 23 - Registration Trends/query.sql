SELECT DATE_FORMAT(enrolled_on, '%Y-%m') AS month,
       COUNT(*) AS registration_count
FROM event_enrollments
WHERE enrolled_on >= DATE_SUB(CURDATE(), INTERVAL 12 MONTH)
GROUP BY DATE_FORMAT(enrolled_on, '%Y-%m')
ORDER BY month;
