SELECT ce.event_name,
       AVG(TIMESTAMPDIFF(MINUTE, sa.session_start, sa.session_end)) AS avg_duration_minutes
FROM community_events ce
JOIN session_agenda sa ON sa.linked_event_id = ce.event_id
GROUP BY ce.event_id, ce.event_name;
