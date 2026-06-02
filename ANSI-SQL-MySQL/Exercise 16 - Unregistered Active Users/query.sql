SELECT pm.member_id, pm.member_name
FROM portal_members pm
WHERE pm.joined_on >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)
  AND NOT EXISTS (
      SELECT 1
      FROM event_enrollments ee
      WHERE ee.member_id = pm.member_id
  );
