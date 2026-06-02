WITH session_totals AS (
    SELECT linked_event_id, COUNT(*) AS session_count
    FROM session_agenda
    GROUP BY linked_event_id
)
SELECT ce.event_name, st.session_count
FROM session_totals st
JOIN community_events ce ON ce.event_id = st.linked_event_id
WHERE st.session_count = (
    SELECT MAX(session_count)
    FROM session_totals
);
