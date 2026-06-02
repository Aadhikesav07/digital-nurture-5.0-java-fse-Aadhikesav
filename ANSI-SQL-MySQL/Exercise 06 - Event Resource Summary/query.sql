SELECT ce.event_name,
       COUNT(CASE WHEN rb.asset_kind = 'pdf' THEN 1 END) AS pdf_count,
       COUNT(CASE WHEN rb.asset_kind = 'image' THEN 1 END) AS image_count,
       COUNT(CASE WHEN rb.asset_kind = 'link' THEN 1 END) AS link_count
FROM community_events ce
LEFT JOIN resource_bank rb ON rb.event_id = ce.event_id
GROUP BY ce.event_id, ce.event_name;
