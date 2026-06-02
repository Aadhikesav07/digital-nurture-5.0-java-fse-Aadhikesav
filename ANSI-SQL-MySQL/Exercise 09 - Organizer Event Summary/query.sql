SELECT pm.member_name AS organizer_name,
       ce.event_state,
       COUNT(*) AS event_count
FROM community_events ce
JOIN portal_members pm ON pm.member_id = ce.host_member_id
GROUP BY pm.member_id, pm.member_name, ce.event_state;
