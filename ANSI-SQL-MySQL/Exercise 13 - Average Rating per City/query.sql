SELECT ce.venue_city, ROUND(AVG(fl.score), 2) AS avg_rating
FROM feedback_log fl
JOIN community_events ce ON ce.event_id = fl.event_id
GROUP BY ce.venue_city;
