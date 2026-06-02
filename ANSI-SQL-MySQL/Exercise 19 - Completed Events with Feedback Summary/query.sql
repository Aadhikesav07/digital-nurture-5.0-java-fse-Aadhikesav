SELECT ce.event_name,
       COALESCE(registration_counts.total_registrations, 0) AS total_registrations,
       feedback_summary.avg_rating
FROM community_events ce
LEFT JOIN (
    SELECT event_id, COUNT(DISTINCT enrollment_id) AS total_registrations
    FROM event_enrollments
    GROUP BY event_id
) registration_counts ON registration_counts.event_id = ce.event_id
LEFT JOIN (
    SELECT event_id, ROUND(AVG(score), 2) AS avg_rating
    FROM feedback_log
    GROUP BY event_id
) feedback_summary ON feedback_summary.event_id = ce.event_id
WHERE ce.event_state = 'completed';
