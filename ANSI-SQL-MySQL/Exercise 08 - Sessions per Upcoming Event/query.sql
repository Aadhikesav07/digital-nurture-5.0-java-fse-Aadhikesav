SELECT ce.event_name,
       (
           SELECT COUNT(*)
           FROM session_agenda sa
           WHERE sa.linked_event_id = ce.event_id
       ) AS session_count
FROM community_events ce
WHERE ce.event_state = 'upcoming';
