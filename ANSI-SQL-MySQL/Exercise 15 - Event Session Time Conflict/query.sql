SELECT first_slot.linked_event_id AS event_id,
       first_slot.session_name AS session1,
       second_slot.session_name AS session2,
       first_slot.session_start,
       first_slot.session_end,
       second_slot.session_start,
       second_slot.session_end
FROM session_agenda first_slot
JOIN session_agenda second_slot
  ON first_slot.linked_event_id = second_slot.linked_event_id
 AND first_slot.session_id < second_slot.session_id
WHERE first_slot.session_start < second_slot.session_end
  AND second_slot.session_start < first_slot.session_end;
