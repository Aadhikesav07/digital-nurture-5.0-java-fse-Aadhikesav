SELECT ce.event_name
FROM community_events ce
WHERE EXISTS (
    SELECT 1
    FROM event_enrollments ee
    WHERE ee.event_id = ce.event_id
)
AND NOT EXISTS (
    SELECT 1
    FROM feedback_log fl
    WHERE fl.event_id = ce.event_id
)
GROUP BY ce.event_id, ce.event_name;
