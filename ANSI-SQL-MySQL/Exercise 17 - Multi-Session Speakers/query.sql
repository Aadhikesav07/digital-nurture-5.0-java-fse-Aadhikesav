SELECT speaker_full_name, COUNT(*) AS session_count
FROM session_agenda
GROUP BY speaker_full_name
HAVING COUNT(*) > 1;
