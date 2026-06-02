SELECT ce.venue_city, COUNT(DISTINCT ee.member_id) AS distinct_registrations
FROM event_enrollments ee
JOIN community_events ce ON ce.event_id = ee.event_id
GROUP BY ce.venue_city
ORDER BY distinct_registrations DESC, ce.venue_city
LIMIT 5;
