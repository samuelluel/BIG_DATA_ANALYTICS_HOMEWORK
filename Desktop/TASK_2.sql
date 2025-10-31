---- Coursework Task 2.
---- Written and tested by samuel weldemariam.
---- Code verified and executed successfully in Oracle SQL Developer.
---- Assistance used: Oracle documentation and debugging guidance.



----TASK_2_A:

CREATE OR REPLACE VIEW CW_MARK_VIEW AS
SELECT 
    cw.MOD_CODE,
    cw.CW_NO,
    ms.STUDENT,
    ROUND((cwm.MARK / cw.MARK_OUT_OF) * 100, 2) AS PERCENT_MARK
FROM RICHARD.CW cw
JOIN RICHARD.CW_MARK cwm
  ON cw.MOD_CODE = cwm.MOD_CODE
 AND cw.CW_NO   = cwm.CW_NO
JOIN RICHARD.MOD_STUDENT ms
  ON ms.MOD_CODE = cw.MOD_CODE;

----TASK_2_B:

CREATE OR REPLACE VIEW CW_FINAL_MARK_VIEW AS
SELECT 
    MOD_CODE,
    STUDENT,
    ROUND(AVG(PERCENT_MARK), 2) AS FINAL_MARK
FROM CW_MARK_VIEW
GROUP BY MOD_CODE, STUDENT;

----TASK_2_C:

CREATE OR REPLACE VIEW CW_SUMMARY AS
WITH last_attempt AS (
  SELECT
    cwm.MOD_CODE,
    cwm.CW_NO,
    cwm.STUDENT,
    cwm.MARK,
    ROW_NUMBER() OVER (
      PARTITION BY cwm.MOD_CODE, cwm.CW_NO, cwm.STUDENT
      ORDER BY cwm.DATE_SUBMIT DESC
    ) AS rn
  FROM RICHARD.CW_MARK cwm
)
SELECT
  la.MOD_CODE,
  la.CW_NO,
  COUNT(*)               AS STUDENT_ATTEMPTS,
  MIN(la.MARK)           AS MIN_MARK,
  MAX(la.MARK)           AS MAX_MARK,
  ROUND(AVG(la.MARK),1)  AS AVG_MARK
FROM last_attempt la
JOIN RICHARD.CW     cw ON cw.MOD_CODE = la.MOD_CODE AND cw.CW_NO = la.CW_NO
JOIN RICHARD.MODULE m  ON m.MOD_CODE  = cw.MOD_CODE
WHERE la.rn = 1
  AND m.LEADER = USER                 
GROUP BY la.MOD_CODE, la.CW_NO;

----TASK_2_D:

CREATE OR REPLACE VIEW CW_STUDENT_SUMMARY AS
WITH last_attempt AS (
  SELECT
    cwm.MOD_CODE, cwm.CW_NO, cwm.STUDENT, cwm.MARK,
    ROW_NUMBER() OVER (
      PARTITION BY cwm.MOD_CODE, cwm.CW_NO, cwm.STUDENT
      ORDER BY cwm.DATE_SUBMIT DESC
    ) rn
  FROM RICHARD.CW_MARK cwm
),
last_only AS (
  SELECT MOD_CODE, CW_NO, STUDENT, MARK
  FROM last_attempt
  WHERE rn = 1
),
attempts AS (
  SELECT MOD_CODE, STUDENT,
         COUNT(*)  AS CW_ATTEMPTS,
         SUM(MARK) AS TOTAL_MARK
  FROM last_only
  GROUP BY MOD_CODE, STUDENT
),
module_totals AS (
  SELECT MOD_CODE,
         SUM(MARK_OUT_OF) AS TOTAL_MARK_OUT_OF
  FROM RICHARD.CW
  GROUP BY MOD_CODE
)
SELECT
  ms.MOD_CODE,
  ms.STUDENT,
  NVL(att.CW_ATTEMPTS, 0)                                        AS CW_ATTEMPTS,
  CASE WHEN att.CW_ATTEMPTS IS NULL THEN NULL ELSE att.TOTAL_MARK END AS TOTAL_MARK,
  mt.TOTAL_MARK_OUT_OF,
  CASE
    WHEN att.CW_ATTEMPTS IS NULL THEN 0
    WHEN att.TOTAL_MARK >= 0.5 * mt.TOTAL_MARK_OUT_OF THEN m.CREDITS
    ELSE 0
  END AS AWARD
FROM RICHARD.MOD_STUDENT ms
JOIN RICHARD.MODULE     m  ON m.MOD_CODE = ms.MOD_CODE
JOIN module_totals      mt ON mt.MOD_CODE = ms.MOD_CODE
LEFT JOIN attempts      att ON att.MOD_CODE = ms.MOD_CODE AND att.STUDENT = ms.STUDENT
WHERE m.LEADER = USER
   OR ms.STUDENT = USER;
