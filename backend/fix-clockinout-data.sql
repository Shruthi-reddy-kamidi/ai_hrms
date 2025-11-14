-- Fix clockinout data with proper status and past dates
UPDATE clockinout SET 
  status = 'Clocked Out',
  date = '2024-10-01',
  clock_in = '2024-10-01 09:00:00',
  clock_out = '2024-10-01 18:00:00'
WHERE id = 1;

UPDATE clockinout SET 
  status = 'Clocked Out',
  date = '2024-10-02',
  clock_in = '2024-10-02 09:15:00',
  clock_out = '2024-10-02 18:15:00'
WHERE id = 2;

UPDATE clockinout SET 
  status = 'Clocked Out',
  date = '2024-10-03',
  clock_in = '2024-10-03 08:45:00',
  clock_out = '2024-10-03 17:45:00'
WHERE id = 3;

UPDATE clockinout SET 
  status = 'Clocked Out',
  date = '2024-10-04',
  clock_in = '2024-10-04 09:30:00',
  clock_out = '2024-10-04 18:30:00'
WHERE id = 4;

UPDATE clockinout SET 
  status = 'Clocked Out',
  date = '2024-10-07',
  clock_in = '2024-10-07 09:05:00',
  clock_out = '2024-10-07 18:05:00'
WHERE id = 5;

UPDATE clockinout SET 
  status = 'Clocked Out',
  date = '2024-10-08',
  clock_in = '2024-10-08 09:10:00',
  clock_out = '2024-10-08 18:10:00'
WHERE id = 6;

UPDATE clockinout SET 
  status = 'Clocked Out',
  date = '2024-10-09',
  clock_in = '2024-10-09 08:50:00',
  clock_out = '2024-10-09 17:50:00'
WHERE id = 7;

UPDATE clockinout SET 
  status = 'Clocked Out',
  date = '2024-10-10',
  clock_in = '2024-10-10 09:20:00',
  clock_out = '2024-10-10 18:20:00'
WHERE id = 8;

UPDATE clockinout SET 
  status = 'Clocked Out',
  date = '2024-10-11',
  clock_in = '2024-10-11 09:25:00',
  clock_out = '2024-10-11 18:25:00'
WHERE id = 9;

UPDATE clockinout SET 
  status = 'Clocked Out',
  date = '2024-10-14',
  clock_in = '2024-10-14 09:00:00',
  clock_out = '2024-10-14 18:00:00'
WHERE id = 10;

UPDATE clockinout SET 
  status = 'Clocked Out',
  date = '2024-10-15',
  clock_in = '2024-10-15 08:55:00',
  clock_out = '2024-10-15 17:55:00'
WHERE id = 11;

UPDATE clockinout SET 
  status = 'Clocked Out',
  date = '2024-10-16',
  clock_in = '2024-10-16 09:35:00',
  clock_out = '2024-10-16 18:35:00'
WHERE id = 12;

UPDATE clockinout SET 
  status = 'Clocked Out',
  date = '2024-10-17',
  clock_in = '2024-10-17 09:40:00',
  clock_out = '2024-10-17 18:40:00'
WHERE id = 13;

UPDATE clockinout SET 
  status = 'Clocked Out',
  date = '2024-10-18',
  clock_in = '2024-10-18 09:15:00',
  clock_out = '2024-10-18 18:15:00'
WHERE id = 14;

UPDATE clockinout SET 
  status = 'Clocked Out',
  date = '2024-10-21',
  clock_in = '2024-10-21 09:10:00',
  clock_out = '2024-10-21 18:10:00'
WHERE id = 15;

UPDATE clockinout SET 
  status = 'Clocked Out',
  date = '2024-10-22',
  clock_in = '2024-10-22 09:00:00',
  clock_out = '2024-10-22 18:00:00'
WHERE id = 16;

UPDATE clockinout SET 
  status = 'Clocked Out',
  date = '2024-10-23',
  clock_in = '2024-10-23 09:20:00',
  clock_out = '2024-10-23 18:20:00'
WHERE id = 17;

UPDATE clockinout SET 
  status = 'Clocked Out',
  date = '2024-10-24',
  clock_in = '2024-10-24 08:40:00',
  clock_out = '2024-10-24 17:40:00'
WHERE id = 18;

UPDATE clockinout SET 
  status = 'Clocked Out',
  date = '2024-10-25',
  clock_in = '2024-10-25 09:30:00',
  clock_out = '2024-10-25 18:30:00'
WHERE id = 19;

UPDATE clockinout SET 
  status = 'Clocked Out',
  date = '2024-10-28',
  clock_in = '2024-10-28 09:15:00',
  clock_out = '2024-10-28 18:15:00'
WHERE id = 20;

UPDATE clockinout SET 
  status = 'Clocked Out',
  date = '2024-10-29',
  clock_in = '2024-10-29 09:05:00',
  clock_out = '2024-10-29 18:05:00'
WHERE id = 21;

UPDATE clockinout SET 
  status = 'Clocked Out',
  date = '2024-10-30',
  clock_in = '2024-10-30 08:50:00',
  clock_out = '2024-10-30 17:50:00'
WHERE id = 22;

UPDATE clockinout SET 
  status = 'Clocked Out',
  date = '2024-10-31',
  clock_in = '2024-10-31 09:25:00',
  clock_out = '2024-10-31 18:25:00'
WHERE id = 23;

UPDATE clockinout SET 
  status = 'Clocked Out',
  date = '2024-11-01',
  clock_in = '2024-11-01 09:35:00',
  clock_out = '2024-11-01 18:35:00'
WHERE id = 24;

-- Last record shows current day as "Clocked In" (no clock_out)
UPDATE clockinout SET 
  status = 'Clocked In',
  date = '2025-01-13',
  clock_in = '2025-01-13 09:00:00',
  clock_out = NULL,
  total_hours = NULL
WHERE id = 25;