SELECT pm.member_id, pm.member_name
FROM portal_members pm
WHERE NOT EXISTS (
    SELECT 1
    FROM event_enrollments ee
    WHERE ee.member_id = pm.member_id
      AND ee.enrolled_on >= DATE_SUB(CURDATE(), INTERVAL 90 DAY)
);
