SELECT ce.event_name, registrations.registration_count
FROM community_events ce
JOIN (
    SELECT event_id, COUNT(*) AS registration_count
    FROM event_enrollments
    GROUP BY event_id
) registrations ON registrations.event_id = ce.event_id
ORDER BY registrations.registration_count DESC, ce.event_name
LIMIT 3;
