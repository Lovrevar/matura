-- Seed data for the Matura Exam Practice platform

-- Insert subjects
INSERT INTO subjects (id, name) VALUES 
    ('550e8400-e29b-41d4-a716-446655440001', 'Mathematics'),
    ('550e8400-e29b-41d4-a716-446655440002', 'Croatian Language'),
    ('550e8400-e29b-41d4-a716-446655440003', 'English Language');

-- Insert levels
INSERT INTO levels (id, name) VALUES 
    ('550e8400-e29b-41d4-a716-446655440011', 'A'),
    ('550e8400-e29b-41d4-a716-446655440012', 'B');

-- Insert sample exam for Math Level A 2022
INSERT INTO exams (id, subject_id, level_id, year, title) VALUES 
    ('550e8400-e29b-41d4-a716-446655440021', 
     '550e8400-e29b-41d4-a716-446655440001', 
     '550e8400-e29b-41d4-a716-446655440011', 
     2022, 
     'Mathematics A Level - 2022');

-- Insert sample questions for the Math A 2022 exam
INSERT INTO questions (id, exam_id, type, text, options, correct, tolerance, points, order_num) VALUES 
    -- Multiple choice question
    ('550e8400-e29b-41d4-a716-446655440031',
     '550e8400-e29b-41d4-a716-446655440021',
     'multiple_choice',
     'What is the value of x² - √x when x = 1?',
     '["1/2", "1", "0", "√2"]',
     '"0"',
     NULL,
     1,
     1),
    
    -- Multiple select question
    ('550e8400-e29b-41d4-a716-446655440032',
     '550e8400-e29b-41d4-a716-446655440021',
     'multiple_select',
     'Which of the following fractions can be reduced to the same value? (Select all that apply)',
     '["3x + 8y / 4xy", "10xy / 2x - 5y", "3x - 4 / 6x + 8y", "4y + 3y / xy - 2y"]',
     '["3x + 8y / 4xy", "4y + 3y / xy - 2y"]',
     NULL,
     1,
     2),
    
    -- Numeric question
    ('550e8400-e29b-41d4-a716-446655440033',
     '550e8400-e29b-41d4-a716-446655440021',
     'numeric',
     'Calculate the exact value of the expression: (5/2) × (1/1) and enter your answer as a decimal number.',
     NULL,
     '2.5',
     0.1,
     2,
     3);

-- Insert additional exam years
INSERT INTO exams (id, subject_id, level_id, year, title) VALUES 
    ('550e8400-e29b-41d4-a716-446655440022', 
     '550e8400-e29b-41d4-a716-446655440001', 
     '550e8400-e29b-41d4-a716-446655440011', 
     2023, 
     'Mathematics A Level - 2023'),
    ('550e8400-e29b-41d4-a716-446655440023', 
     '550e8400-e29b-41d4-a716-446655440001', 
     '550e8400-e29b-41d4-a716-446655440011', 
     2024, 
     'Mathematics A Level - 2024'),
    ('550e8400-e29b-41d4-a716-446655440024', 
     '550e8400-e29b-41d4-a716-446655440001', 
     '550e8400-e29b-41d4-a716-446655440011', 
     2025, 
     'Mathematics A Level - 2025');

-- Insert sample questions for the Math A 2025 exam (first few questions as examples)
INSERT INTO questions (id, exam_id, type, text, options, correct, tolerance, points, order_num) VALUES 
    -- Question 1: Multiple choice
    ('550e8400-e29b-41d4-a716-446655440051',
     '550e8400-e29b-41d4-a716-446655440024',
     'multiple_choice',
     'Čemu je jednako x⁴ · ³√x² ?',
     '["x^(5/2)", "x^(8/3)", "x^(14/3)", "x^(11/2)"]',
     '"x^(14/3)"',
     NULL,
     1,
     1),
    
    -- Question 3: Multiple choice  
    ('550e8400-e29b-41d4-a716-446655440052',
     '550e8400-e29b-41d4-a716-446655440024',
     'multiple_choice',
     'Početna cijena nekog proizvoda povećava se za 50%, a zatim se dobivena umanjuje za 50%. Koja od navedenih tvrdnja vrijedi za konačnu cijenu toga proizvoda?',
     '["Jednaka je 50% početne cijene.", "Jednaka je 75% početne cijene.", "Jednaka je 100% početne cijene.", "Jednaka je 125% početne cijene."]',
     '"Jednaka je 75% početne cijene."',
     NULL,
     1,
     3),
    
    -- Question 25: Numeric
    ('550e8400-e29b-41d4-a716-446655440053',
     '550e8400-e29b-41d4-a716-446655440024',
     'numeric',
     'Racionalizirajte nazivnik razlomka 1/√5.',
     NULL,
     '"√5/5"',
     0,
     1,
     25),
    
    -- Question 30.2: Word problem
    ('550e8400-e29b-41d4-a716-446655440054',
     '550e8400-e29b-41d4-a716-446655440024',
     'numeric',
     'Marko u jednoj minuti pretrči 200 metara, a Luka u jednoj minuti biciklom prijeđe 500 metara. Ako je svaki od njih prešao put od šest kilometara, koliko je minuta više Marko trčao nego što je Luka vozio bicikl?',
     NULL,
     '18',
     0,
     1,
     32);
