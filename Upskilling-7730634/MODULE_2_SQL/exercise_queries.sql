--EXERCISE 1:
SELECT u.full_name,e.title,e.city,e.start_date
FROM Users u
JOIN Registrations r ON u.user_id=r.user_id
JOIN Events e ON r.event_id=e.event_id
WHERE e.status='upcoming'
AND u.city=e.city
ORDER BY e.start_date;
--EXERCISE 2:
SELECT e.title,AVG(f.rating) avg_rating
FROM Events e
JOIN Feedback f ON e.event_id=f.event_id
GROUP BY e.event_id,e.title
HAVING COUNT(f.feedback_id)>=10
ORDER BY avg_rating DESC;
--EXERCISE 3:
SELECT *
FROM Users
WHERE user_id NOT IN
(
SELECT user_id
FROM Registrations
WHERE registration_date >= CURDATE()-INTERVAL 90 DAY
);
--EXERCISE 4:
SELECT event_id,COUNT(*) total_sessions
FROM Sessions
WHERE HOUR(start_time) BETWEEN 10 AND 12
GROUP BY event_id;
--EXERCISE 5:
SELECT e.city,COUNT(DISTINCT r.user_id) registrations
FROM Registrations r
JOIN Events e ON r.event_id=e.event_id
GROUP BY e.city
ORDER BY registrations DESC
LIMIT 5;
--EXERCISE 6:
SELECT e.title,COUNT(r.resource_id) total_resources
FROM Events e
LEFT JOIN Resources r ON e.event_id=r.event_id
GROUP BY e.event_id,e.title;
--EXERCISE 7:
SELECT u.full_name,e.title,f.comments
FROM Feedback f
JOIN Users u ON f.user_id=u.user_id
JOIN Events e ON f.event_id=e.event_id
WHERE f.rating<3;
--EXERCISE 8:
SELECT e.title,COUNT(s.session_id) session_count
FROM Events e
LEFT JOIN Sessions s ON e.event_id=s.event_id
WHERE e.status='upcoming'
GROUP BY e.event_id,e.title;
--EXERCISE 9:
SELECT u.full_name,e.status,COUNT(*) total_events
FROM Events e
JOIN Users u ON e.organizer_id=u.user_id
GROUP BY u.full_name,e.status;
--EXERCISE 10:
SELECT e.title
FROM Events e
JOIN Registrations r ON e.event_id=r.event_id
LEFT JOIN Feedback f ON e.event_id=f.event_id
WHERE f.feedback_id IS NULL
GROUP BY e.event_id,e.title;
--EXERCISE 11:
SELECT registration_date, COUNT(*) AS total_users
FROM Users
WHERE registration_date >= CURDATE() - INTERVAL 7 DAY
GROUP BY registration_date
ORDER BY registration_date;
--EXERCISE 12:
SELECT e.title,COUNT(s.session_id) total_sessions
FROM Events e
JOIN Sessions s ON e.event_id=s.event_id
GROUP BY e.event_id,e.title
ORDER BY total_sessions DESC
LIMIT 1;
--EXERCISE 13:
SELECT e.city,AVG(f.rating) avg_rating
FROM Feedback f
JOIN Events e ON f.event_id=e.event_id
GROUP BY e.city;
--EXERCISE 14:
SELECT e.title,COUNT(r.registration_id) registrations
FROM Events e
JOIN Registrations r ON e.event_id=r.event_id
GROUP BY e.event_id,e.title
ORDER BY registrations DESC
LIMIT 3;
--EXERCISE 15:
SELECT s1.event_id,s1.title,s2.title
FROM Sessions s1
JOIN Sessions s2
ON s1.event_id=s2.event_id
AND s1.session_id<s2.session_id
AND s1.start_time<s2.end_time
AND s1.end_time>s2.start_time;
--EXERCISE 16:
SELECT *
FROM Users
WHERE registration_date>=CURDATE()-INTERVAL 30 DAY
AND user_id NOT IN
(
SELECT user_id FROM Registrations
);
--EXERCISE 17:
SELECT speaker_name,COUNT(*) sessions
FROM Sessions
GROUP BY speaker_name
HAVING COUNT(*)>1;
--EXERCISE 18:
SELECT e.title
FROM Events e
LEFT JOIN Resources r
ON e.event_id=r.event_id
WHERE r.resource_id IS NULL;
--EXERCISE 19:
SELECT e.title,
COUNT(DISTINCT r.registration_id) registrations,
AVG(f.rating) avg_rating
FROM Events e
LEFT JOIN Registrations r ON e.event_id=r.event_id
LEFT JOIN Feedback f ON e.event_id=f.event_id
WHERE e.status='completed'
GROUP BY e.event_id,e.title;
--EXERCISE 20:
SELECT u.full_name,
COUNT(DISTINCT r.event_id) events_attended,
COUNT(DISTINCT f.feedback_id) feedbacks
FROM Users u
LEFT JOIN Registrations r ON u.user_id=r.user_id
LEFT JOIN Feedback f ON u.user_id=f.user_id
GROUP BY u.user_id,u.full_name;
--EXERCISE 21:
SELECT u.full_name,COUNT(f.feedback_id) total_feedbacks
FROM Users u
JOIN Feedback f ON u.user_id=f.user_id
GROUP BY u.user_id,u.full_name
ORDER BY total_feedbacks DESC
LIMIT 5;
--EXERCISE 22:
SELECT user_id,event_id,COUNT(*) duplicates
FROM Registrations
GROUP BY user_id,event_id
HAVING COUNT(*)>1;
--EXERCISE 23:
SELECT YEAR(registration_date) yr,
MONTH(registration_date) mn,
COUNT(*) registrations
FROM Registrations
GROUP BY YEAR(registration_date),
MONTH(registration_date)
ORDER BY yr,mn;
--EXERCISE 24:
SELECT e.title,
AVG(TIMESTAMPDIFF(MINUTE,
s.start_time,s.end_time)) avg_duration
FROM Events e
JOIN Sessions s ON e.event_id=s.event_id
GROUP BY e.event_id,e.title;
--EXERCISE 25:
SELECT e.title
FROM Events e
LEFT JOIN Sessions s
ON e.event_id=s.event_id
WHERE s.session_id IS NULL;





