SELECT pm.member_name, fl.score, fl.feedback_text, ce.event_name AS event_name
FROM portal_members pm
JOIN feedback_log fl ON fl.member_id = pm.member_id
JOIN community_events ce ON ce.event_id = fl.event_id
WHERE fl.score < 3;
