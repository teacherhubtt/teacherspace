-- Initial published course catalogue. Lesson content remains in the existing
-- static catalogue until the content migration is reviewed and imported.
INSERT OR IGNORE INTO courses(id,slug,title,summary,description,category,level,estimated_minutes,status,published_at)
VALUES
('digital-confidence','digital-confidence','Digital Confidence for Teachers','Build the everyday digital skills that make teaching with technology feel manageable.','A practical starter course covering digital basics, online safety and purposeful tool selection.','START HERE','Beginner',75,'published',CURRENT_TIMESTAMP),
('h5p-first-activity','h5p-first-activity','Create Your First Interactive Learning Activity with H5P','Move beyond passive slides. Learn how interactive content can prompt learners to think, respond and check their understanding.','Plan, design and review a useful interactive learning activity.','CREATE & ENGAGE','Beginner',90,'published',CURRENT_TIMESTAMP),
('record-mini-lessons','record-mini-lessons','Record Clear Video Lessons with OBS Studio','Learn a practical workflow for recording your screen and voice.','Produce a short screen-recorded teaching demonstration.','MAKE & SHARE','Beginner',60,'published',CURRENT_TIMESTAMP),
('moodle-basics','moodle-basics','Your First Moodle Course','Understand the building blocks of a learning management system.','Plan a simple Moodle course with topics, resources and activities.','BUILD A LEARNING SPACE','Beginner',80,'published',CURRENT_TIMESTAMP);
INSERT OR IGNORE INTO course_modules(id,course_id,title,position) VALUES
('digital-confidence-module','digital-confidence','Digital confidence foundations',1),
('h5p-first-activity-module','h5p-first-activity','Interactive learning with H5P',1),
('record-mini-lessons-module','record-mini-lessons','Recording clear lessons',1),
('moodle-basics-module','moodle-basics','Designing your first course',1);
INSERT OR IGNORE INTO lessons(id,module_id,title,lesson_type,content_json,estimated_minutes,position) VALUES
('getting-comfortable','digital-confidence-module','Getting comfortable with everyday digital tools','video','{}',20,1),
('safe-sharing','digital-confidence-module','Sharing resources and staying safe online','reading','{}',25,2),
('choose-with-purpose','digital-confidence-module','Choose a tool for a learning goal','assignment','{}',30,3),
('why-interactive','h5p-first-activity-module','What makes learning interactive?','video','{}',25,1),
('choose-content-type','h5p-first-activity-module','Choose the right H5P activity','reading','{}',30,2),
('build-and-review','h5p-first-activity-module','Build, test and improve your activity','assignment','{}',35,3),
('meet-obs','record-mini-lessons-module','Meet OBS Studio and plan your recording','video','{}',20,1),
('screen-and-audio','record-mini-lessons-module','Set up your screen and microphone','video','{}',20,2),
('publish-mini-lesson','record-mini-lessons-module','Create and review your mini-lesson','assignment','{}',20,3),
('what-is-an-lms','moodle-basics-module','What is a learning management system?','video','{}',20,1),
('course-structure','moodle-basics-module','Plan topics, resources and activities','reading','{}',30,2),
('make-it-learner-friendly','moodle-basics-module','Make your course clear and welcoming','assignment','{}',30,3);
