SELECT member_id, event_id, COUNT(*) AS reg_count
FROM event_enrollments
GROUP BY member_id, event_id
HAVING COUNT(*) > 1;
