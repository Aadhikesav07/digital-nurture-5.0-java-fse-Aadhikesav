SELECT ce.event_name
FROM community_events ce
WHERE NOT EXISTS (
    SELECT 1
    FROM resource_bank rb
    WHERE rb.event_id = ce.event_id
);
