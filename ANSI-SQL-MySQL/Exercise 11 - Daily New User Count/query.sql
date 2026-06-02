SELECT joined_on AS registration_date,
       COUNT(*) AS new_user_count
FROM portal_members
WHERE joined_on >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
GROUP BY joined_on
ORDER BY joined_on;
