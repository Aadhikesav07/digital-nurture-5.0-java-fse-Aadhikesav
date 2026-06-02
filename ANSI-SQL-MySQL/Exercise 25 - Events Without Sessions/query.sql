SELECT ce.event_name
FROM community_events ce
WHERE NOT EXISTS (
    SELECT 1
    FROM session_agenda sa
    WHERE sa.linked_event_id = ce.event_id
);
