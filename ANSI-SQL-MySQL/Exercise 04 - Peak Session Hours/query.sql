SELECT ce.event_name, COUNT(agenda.session_id) AS session_count
FROM community_events ce
LEFT JOIN (
    SELECT session_id, linked_event_id
    FROM session_agenda
    WHERE HOUR(session_start) BETWEEN 10 AND 11
) agenda ON agenda.linked_event_id = ce.event_id
GROUP BY ce.event_id, ce.event_name;
