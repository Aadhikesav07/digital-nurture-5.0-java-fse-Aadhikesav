SELECT event_name, starts_at, venue_city
FROM community_events ce
WHERE ce.event_state = 'upcoming'
  AND EXISTS (
      SELECT 1
      FROM event_enrollments ee
      JOIN portal_members pm ON pm.member_id = ee.member_id
      WHERE ee.event_id = ce.event_id
        AND pm.member_id = 1
        AND pm.home_city = ce.venue_city
  )
ORDER BY ce.starts_at;
