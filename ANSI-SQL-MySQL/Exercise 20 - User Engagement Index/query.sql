SELECT pm.member_name,
       COALESCE(registration_counts.events_registered, 0) AS events_registered,
       COALESCE(feedback_counts.feedbacks_submitted, 0) AS feedbacks_submitted
FROM portal_members pm
LEFT JOIN (
    SELECT member_id, COUNT(DISTINCT event_id) AS events_registered
    FROM event_enrollments
    GROUP BY member_id
) registration_counts ON registration_counts.member_id = pm.member_id
LEFT JOIN (
    SELECT member_id, COUNT(DISTINCT feedback_id) AS feedbacks_submitted
    FROM feedback_log
    GROUP BY member_id
) feedback_counts ON feedback_counts.member_id = pm.member_id;
