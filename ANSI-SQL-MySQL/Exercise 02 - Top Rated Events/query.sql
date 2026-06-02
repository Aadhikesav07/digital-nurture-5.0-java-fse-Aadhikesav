SELECT ce.event_name, ratings.avg_score
FROM community_events ce
JOIN (
    SELECT event_id, ROUND(AVG(score), 2) AS avg_score
    FROM feedback_log
    GROUP BY event_id
) ratings ON ratings.event_id = ce.event_id
ORDER BY ratings.avg_score DESC, ce.event_name
LIMIT 5;
