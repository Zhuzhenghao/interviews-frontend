SELECT name,
    (SELECT Max(score)) FROM exam where exam.user_id = user.id AS max_score
FROM user;