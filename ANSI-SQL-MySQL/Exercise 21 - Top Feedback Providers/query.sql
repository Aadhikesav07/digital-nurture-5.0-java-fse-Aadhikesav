SELECT pm.member_name, provided.feedback_count
FROM portal_members pm
JOIN (
    SELECT member_id, COUNT(*) AS feedback_count
    FROM feedback_log
    GROUP BY member_id
) provided ON provided.member_id = pm.member_id
ORDER BY provided.feedback_count DESC, pm.member_name
LIMIT 5;
