export const courses = [
{
 id:"digital-confidence",title:"Digital Confidence for Teachers",category:"START HERE",level:"Beginner",duration:"2 hours 10 minutes",lessons:5,summary:"Build the everyday digital skills that make teaching with technology feel manageable. Start small, practise safely and choose tools with purpose.",outcome:"Plan and complete a simple digital classroom task with confidence.",skills:["Digital basics","Online safety","Choosing tools"],accent:"mint",
 objectives:["Navigate browser tabs, downloads and shared links confidently.","Recognise practical privacy and account-safety habits.","Choose a digital tool based on a learning goal rather than the latest trend."],
 project:{"title":"Your Digital Teaching Workflow","brief":"Design a repeatable, safe and accessible digital workflow for one real unit you teach.","deliverable":"A one-page workflow map, organised resource folder and learner-facing sharing instructions.","template":"/downloads/lesson-design-template.txt","rubric":[["Purpose and organisation","Workflow is clear, repeatable and connected to a learning goal."],["Safety and privacy","Sharing permissions and account-safety steps are appropriate."],["Accessibility and inclusion","Materials are readable and include practical access alternatives."],["Reflection","Identifies a realistic improvement based on testing."]]},
 lessons:[
 {id:"getting-comfortable",title:"Getting comfortable with everyday digital tools",duration:"20 min",type:"VIDEO + PRACTICE",video:{id:"97vBWNam-ro",title:"Introduction to Moodle for Educators",source:"Moodle Academy",note:"A guided introduction to an education platform. Watch how an educator approaches a digital learning space, then apply the same orientation habits to tools you use."},body:["Digital confidence is not about knowing every app. It is about being able to explore a tool, find help and recover when something does not work.","Start with the basics: open a new browser tab, bookmark a useful site, download a file, find it in your Downloads folder and share a link rather than a large attachment when appropriate.","When you open an unfamiliar tool, look for its help centre, account settings and privacy information before adding student information."],task:"Open a teaching resource in a new tab. Bookmark it, download one useful file and locate that file on your device. Write down one thing you learned about the tool.",quiz:{question:"What is the best first step when trying an unfamiliar teaching tool?",options:["Upload a full class list immediately","Explore the interface and check its privacy and help information","Pay for the premium plan"],answer:1,explain:"Explore first. Understand what the tool does and how it handles information before adding learner data."}},
 {id:"safe-sharing",title:"Sharing resources and staying safe online",duration:"25 min",type:"READ + REFLECT",body:["A shared link can make a lesson easier to distribute, but check the access setting. A link may be private, restricted to an organisation or available to anyone who has it.","Use strong, unique passwords and multi-factor authentication where available. Avoid putting student names, grades, contact details or sensitive work into unfamiliar services.","Before sharing a resource, check copyright and licence information. A resource being free to view does not automatically mean it can be copied, modified or republished."],task:"Choose one file you might share with a class. Decide who should be able to access it, choose the narrowest practical sharing permission and check whether the material may be reused.",quiz:{question:"A resource is free to view online. Does that automatically mean you can republish it?",options:["Yes, anything free online is reusable","No. Check the resource's copyright or licence terms","Yes, if you credit the website"],answer:1,explain:"Free access and permission to reuse are different. Check the specific licence and attribution requirements."}},
 {id:"choose-with-purpose",title:"Choose a tool for a learning goal",duration:"30 min",type:"CLASSROOM CHALLENGE",body:["Start with the learning outcome. Do learners need to practise recall, collaborate, create something, receive feedback or explore a concept? Different tools support different activities.","Check accessibility, device compatibility, internet requirements, cost, account requirements, privacy and whether the tool works on the devices learners actually have.","A simple tool used thoughtfully is often more effective than a complex platform used without a clear purpose."],task:"Write one learning objective for an upcoming lesson. Find two possible tools in our directory, compare their costs and connectivity requirements, and explain which one you would choose.",quiz:{question:"What should guide your choice of classroom technology first?",options:["How popular the app is","The learning goal and learners' needs","How many features it has"],answer:1,explain:"Choose technology because it supports the learning goal and learners—not because it is trendy or feature-rich."}},
{"id":"digital-workflow","title":"Build a reliable digital teaching workflow","duration":"25 min","type":"GUIDED WORKFLOW","body":["A repeatable workflow saves time. Use a weekly planning folder and a consistent file-naming pattern. Keep original resources separate from working copies.","Use a small set of trusted tools for planning, presenting, collecting work and communicating. Too many overlapping apps create extra logins and places where information can be lost.","For shared devices, sign out after use and avoid saving passwords in public browsers. Where internet access is unreliable, prepare an offline copy of essential materials."],"resources":[{"title":"Google for Education: Teacher Center","url":"https://edu.google.com/intl/ALL_us/teacher-center/"},{"title":"UNESCO ICT Competency Framework for Teachers","url":"https://www.unesco.org/en/digital-competencies-skills/ict-cft"}],"task":"Create a folder structure for one unit: planning, learner handouts and assessment. Write a file-naming rule a colleague could follow.","quiz":{"question":"What is the strongest reason to use a consistent digital workflow?","options":["It guarantees every tool will work perfectly","It reduces friction and makes resources easier to find, reuse and protect","It means backups are unnecessary"],"answer":1,"explain":"A consistent workflow improves organisation, but backups and good security habits are still needed."}},
{"id":"accessible-digital-materials","title":"Make digital materials accessible to more learners","duration":"30 min","type":"ACCESSIBILITY WORKSHOP","body":["Accessibility begins with clear structure. Use real heading styles, descriptive link text, readable font sizes and sufficient contrast. Do not communicate meaning through colour alone.","Add alternative text to meaningful images. Provide captions and, where possible, transcripts for video. Keep instructions in plain language and break long tasks into manageable steps.","Consider access from a phone, shared computer, assistive technology or intermittent connection. Offer a lighter text or downloadable version when practical."],"resources":[{"title":"W3C Web Accessibility Tutorials","url":"https://www.w3.org/WAI/tutorials/"},{"title":"CAST Universal Design for Learning Guidelines","url":"https://udlguidelines.cast.org/"}],"task":"Improve one worksheet or slide deck: headings, link text, contrast and image descriptions. Add or link to captions or a transcript for media.","quiz":{"question":"Which change is most likely to improve access for learners using a screen reader?","options":["Use meaningful heading styles and descriptive link text","Put all instructions inside an image","Use colour as the only way to identify correct answers"],"answer":0,"explain":"Semantic headings and descriptive links help assistive technologies communicate structure and navigation."}},
{"id":"feedback-and-iteration","title":"Design feedback that helps learners improve","duration":"25 min","type":"ASSESSMENT DESIGN","body":["Useful feedback does more than announce a score. It identifies what the learner did well, what needs attention and a next step they can act on.","For a multiple-choice question, write feedback for plausible misconceptions. If a learner confuses two terms, explain the distinction and offer a short example rather than simply displaying 'incorrect'.","Use low-stakes checks during learning. A quick question or short explanation can help you decide whether to reteach, offer another example or move forward."],"resources":[{"title":"H5P documentation for authors","url":"https://h5p.org/documentation/for-authors/tutorials"},{"title":"H5P content type examples","url":"https://h5p.org/content-types-and-applications"}],"task":"Write one question for a topic you teach. Create feedback for the correct answer and two common wrong answers. Make each message explain a next step.","quiz":{"question":"Which feedback is most useful after a learner makes an error?","options":["Wrong. Try again.","You scored 40%.","You mixed up the two terms. Review the worked example, then try a similar question."],"answer":2,"explain":"Specific feedback identifies the misconception and gives the learner a practical next action."}},
{"id":"share-and-maintain","title":"Share, reuse and maintain your H5P content","duration":"30 min","type":"PUBLISHING WORKSHOP","body":["Before publishing, check that content works on a phone, instructions are understandable and all interactions have been tested. Check keyboard access and alternatives for media-based tasks.","H5P content may be embedded in an LMS or shared through a supported platform. Options depend on the hosting service. Confirm whether learners need accounts and whether results are recorded.","Keep an editable source copy and record the source and licence for images, audio or text you did not create. Review activities when a syllabus, link or tool interface changes."],"resources":[{"title":"H5P author tutorials","url":"https://h5p.org/documentation/for-authors/tutorials"},{"title":"H5P accessibility documentation","url":"https://h5p.org/documentation/for-authors/accessibility"}],"task":"Prepare a publish checklist: learner access, mobile display, keyboard use, feedback, captions, source credits and a backup plan if the link fails.","quiz":{"question":"Why should you keep an editable source copy of an H5P activity?","options":["So you can revise it, fix links and adapt it for another class","Because it automatically records learner grades","Because it removes the need to check licences"],"answer":0,"explain":"An editable copy supports maintenance and adaptation. It does not replace checking permissions or data settings."}},
{"id":"audio-visual-quality","title":"Improve audio, visuals and recording quality","duration":"25 min","type":"RECORDING LAB","body":["Clear audio matters more than elaborate visuals. Record in a quiet space, place the microphone consistently and avoid speaking too far from it.","Use a readable screen layout: increase zoom where needed, keep the cursor deliberate and avoid showing too many windows. Narrate what learners should notice.","OBS recording settings affect file size and quality. Make a short test and check the exported file on the device learners are likely to use. Large videos may be difficult to download on mobile data."],"resources":[{"title":"OBS Studio Quick Start Guide","url":"https://obsproject.com/kb/quick-start-guide"},{"title":"OBS Studio recording settings","url":"https://obsproject.com/kb/recording-settings"}],"task":"Record the same 30-second explanation twice. Improve microphone distance, room noise and screen readability in the second recording, then compare.","quiz":{"question":"When recording for learners who may have limited mobile data, what should you consider?","options":["Always export the largest possible file","Balance video quality with file size and provide a text alternative","Remove all spoken explanations"],"answer":1,"explain":"A reasonable file size and text alternative make a lesson more practical in low-bandwidth settings."}},
{"id":"edit-publish-video","title":"Edit, caption and publish a teaching video","duration":"30 min","type":"PUBLISHING PROJECT","body":["A simple edit can remove long pauses, mistakes and irrelevant screen time. Keep edits purposeful; excessive transitions can distract from the explanation.","Add captions or correct automatically generated captions before sharing. Include a short title, description and key timestamps for longer videos. A transcript or downloadable notes can help learners revise.","Choose a sharing location approved by your school. Check who can view the video and whether downloading or comments are appropriate. Never publish identifiable learner information without required permission."],"resources":[{"title":"OBS Studio knowledge base","url":"https://obsproject.com/kb/"},{"title":"W3C captions and transcripts guidance","url":"https://www.w3.org/WAI/media/av/"}],"task":"Prepare your mini-lesson for sharing. Add a descriptive title, captions, a short summary and three key sections. Check permissions from a learner's perspective.","quiz":{"question":"What should you verify before publishing a classroom video?","options":["That the link is public to everyone","That captions are accurate and sharing permissions are appropriate","That the video contains no description"],"answer":1,"explain":"Check accessibility and privacy before sharing. Public access is not automatically suitable."}}
 ]
},
{
 id:"h5p-first-activity",title:"Create Your First Interactive Learning Activity with H5P",category:"CREATE & ENGAGE",level:"Beginner",duration:"2 hours 25 minutes",lessons:5,summary:"Move beyond passive slides. Learn how interactive content can prompt learners to think, respond and check their understanding.",outcome:"Plan and create a simple interactive activity for a real lesson.",skills:["Interactive learning","H5P","Formative assessment"],accent:"peach",
 objectives:["Explain when an interactive activity adds value to a lesson.","Identify useful H5P content types for different learning goals.","Plan an activity with clear instructions and meaningful feedback."],
 project:{"title":"Build an Interactive Learning Experience","brief":"Create or fully storyboard a short H5P activity that addresses a real learner misconception.","deliverable":"A tested H5P activity or detailed storyboard with two interactions, feedback and accessibility checks.","template":"/downloads/h5p-storyboard-template.txt","rubric":[["Learning alignment","Interactions directly support a clear learning objective."],["Question quality","Prompts and answer choices reveal learner thinking."],["Feedback","Feedback explains misconceptions and supports improvement."],["Usability and accessibility","Activity is tested on learner devices and checked for access barriers."]]},
 lessons:[
 {id:"why-interactive",title:"What makes learning interactive?",duration:"25 min",type:"VIDEO + REFLECTION",video:{id:"videoseries?list=PLlYqU2eMTjnpV2nBUpzP92VWhcXugxkZ_",title:"H5P Interactive Video tutorial playlist",source:"H5P community tutorial series",playlist:true,note:"A community-created playlist linked from H5P.org. It is an older tutorial series, so some interface details may differ from the latest H5P release."},video:{"id":"7UH0qWudtp8","title":"H5P Tutorial – Create Interactives for Your LMS or Website","source":"Technology for Teachers and Students","note":"An older walkthrough of H5P creation. The interface may have changed; use the current H5P documentation alongside it."},body:["An interactive resource asks learners to do something meaningful: answer a question, make a choice, match ideas, annotate a concept or explain their thinking.","Interaction should serve a learning purpose. A quiz can check recall, a branching scenario can support decision-making and an interactive video can pause for questions or explanations.","H5P is a set of tools for creating interactive HTML5 content. It can be used through supported platforms and hosting services; check which H5P integration is available to you."],task:"Choose a topic you teach. Write one point where learners commonly get confused and decide what question or interaction could reveal their thinking.",quiz:{question:"What makes an interactive activity educationally useful?",options:["It has lots of animations","It asks learners to think or respond in a way connected to the learning goal","It takes longer than a worksheet"],answer:1,explain:"Interaction is valuable when it makes learner thinking visible and supports the intended learning."}},
 {id:"choose-content-type",title:"Choose the right H5P activity",duration:"30 min",type:"READ + DESIGN",body:["H5P includes a range of content types. Interactive Video can add questions and information to a video. Course Presentation combines slides with interactions. Multiple Choice and Drag and Drop can provide short practice opportunities.","Begin with the smallest activity that will help. A single well-designed question with useful feedback can be more valuable than a long activity with many unrelated interactions.","Before creating content, write the learning objective, the prompt learners will see and what feedback will help them improve."],task:"Sketch a three-question activity. For each question, write the prompt, answer choices and one sentence of feedback that explains the thinking—not just whether the answer is right.",quiz:{question:"Which H5P content type is designed to add questions and interactions over a video?",options:["Interactive Video","Course Presentation only","Flashcards only"],answer:0,explain:"Interactive Video places interactions such as questions, text and links into a video timeline."}},
 {id:"build-and-review",title:"Build, test and improve your activity",duration:"35 min",type:"PRACTICAL PROJECT",video:{id:"videoseries?list=PLlYqU2eMTjnpV2nBUpzP92VWhcXugxkZ_",title:"H5P Interactive Video: step-by-step community playlist",source:"H5P community",playlist:true},body:["Use an H5P-enabled platform or account that you are authorised to access. Create a small activity, preview it as a learner and test it on a phone if possible.","Keep instructions short. Use readable text, meaningful image descriptions and captions or transcripts for video wherever available. Do not rely on colour alone to communicate meaning.","Ask a colleague or learner to try the activity. Notice where they hesitate, misunderstand instructions or need a hint. Revise based on what you observe."],task:"Create or storyboard one H5P activity for an upcoming lesson. Test every response, review the feedback and write one improvement you would make after a learner tries it.",quiz:{question:"What should you do before sharing an interactive activity with a class?",options:["Publish without previewing","Test it as a learner, check accessibility and verify every interaction","Add as many questions as possible"],answer:1,explain:"Preview and test the activity, including on the devices learners use. Check clarity, accessibility and feedback."}}
 ]
},
{
 id:"record-mini-lessons",title:"Record Clear Video Lessons with OBS Studio",category:"MAKE & SHARE",level:"Beginner",duration:"1 hour 55 minutes",lessons:5,summary:"Learn a practical workflow for recording your screen and voice so you can create short demonstrations, explanations and revision videos.",outcome:"Produce a short screen-recorded teaching demonstration.",skills:["Screen recording","Audio","Video lessons"],accent:"blue",
 objectives:["Understand the basic OBS Studio workflow.","Set up a screen and microphone recording.","Plan and review a short teaching video."],
 project:{"title":"Produce a Three-Minute Teaching Video","brief":"Create a concise screen-recorded explanation that learners can follow on common devices.","deliverable":"A 2–3 minute video, accurate captions or transcript, description and sharing plan.","template":"/downloads/video-lesson-planner.txt","rubric":[["Teaching clarity","Video has a focused objective and coherent explanation."],["Audio and visuals","Voice is clear and on-screen content is readable."],["Accessibility","Captions or transcript are provided and reviewed."],["Privacy and delivery","No private information is exposed; file size and permissions are appropriate."]]},
 lessons:[
 {id:"meet-obs",title:"Meet OBS Studio and plan your recording",duration:"20 min",type:"VIDEO + NOTES",video:{id:"xoe9ZOzlfnQ",title:"How to Use OBS Studio to Record Screen (Beginner Tutorial)",source:"Kevin Stratvert",note:"Independent creator tutorial. Covers installation, display capture, microphone and system audio, recording settings and webcam overlays."},body:["OBS Studio is free, open-source software for recording and live streaming. For a first teaching video, focus on recording—not streaming.","Plan a short demonstration with one learning objective. A two-to-five-minute explanation is often easier to prepare and review than a long lecture.","Prepare your screen before recording. Close private messages, remove sensitive information and open only the tabs or files you need."],task:"Write a short outline for a three-minute screen demonstration: what learners should know, what you will show and one recap question.",quiz:{question:"What is a good first OBS project for a teacher new to recording?",options:["A live broadcast to a large audience","A short local screen recording with a clear learning goal","A multi-camera production"],answer:1,explain:"Start with a short local recording. It lets you practise screen capture and audio without the complexity of live streaming."}},
 {id:"screen-and-audio",title:"Set up your screen and microphone",duration:"20 min",type:"WATCH + PRACTISE",video:{id:"ySENWFIkL7c",title:"How to use OBS for Screen Recording or Streaming - Beginner Tutorial",source:"Kevin Stratvert"},body:["In OBS, a Scene groups the elements you want to record. A Display Capture source can show your screen, while an Audio Input Capture source adds your microphone.","Make a short test recording. Speak at your normal teaching volume and watch the audio meter. Listen back with headphones to check clarity and background noise.","If you record your screen, check what is visible. Turn off notifications and avoid showing student information, private email or account details."],task:"Create one OBS scene with display capture and microphone input. Record a 20-second test, play it back and note one improvement to the sound or screen layout.",quiz:{question:"Why should you make a short test recording before a full lesson?",options:["To check the picture and sound before investing time in the full recording","To make the file larger","To test your internet speed only"],answer:0,explain:"A short test helps catch missing audio, incorrect screen capture and distracting background noise."}},
 {id:"publish-mini-lesson",title:"Create and review your mini-lesson",duration:"20 min",type:"FINAL PROJECT",body:["Use your outline to record a short explanation. Speak clearly, move the pointer deliberately and pause after important steps so learners can follow.","Review the recording from the learner's perspective. Is the text readable? Is the audio clear? Does the video stay focused on the learning outcome?","When sharing a video, consider captions, a short description and a transcript or summary. Use a school-approved storage or video platform and check sharing permissions."],task:"Record a two-to-three-minute mini-lesson. Review it once for sound and once for teaching clarity. Write a short description and three key points learners should remember.",quiz:{question:"Which improvement helps make a video lesson more accessible?",options:["Faster transitions","Captions and a readable transcript or summary","Smaller text on screen"],answer:1,explain:"Captions and transcripts support learners who are deaf or hard of hearing, those in noisy settings and people who prefer to read."}}
 ]
},
{
 id:"moodle-basics",title:"Your First Moodle Course",category:"BUILD A LEARNING SPACE",level:"Beginner",duration:"2 hours 20 minutes",lessons:5,summary:"Understand the building blocks of a learning management system and see how a Moodle course can organise resources, activities and feedback.",outcome:"Draft a simple course structure with topics, a resource and an activity.",skills:["LMS","Course design","Online teaching"],accent:"lavender",
 objectives:["Describe the purpose of a learning management system.","Identify the main parts of a Moodle course.","Plan a simple course topic with resources and an activity."],
 project:{"title":"Design a Learner-Friendly Moodle Course","brief":"Plan a coherent course space with a welcoming start, learning sequence, activity and assessment.","deliverable":"A three-topic course map with learner instructions, activities and success criteria.","template":"/downloads/moodle-course-map-template.txt","rubric":[["Course structure","Topics follow a logical and predictable sequence."],["Learning activities","Activities align with objectives and provide practice."],["Assessment and feedback","Criteria and feedback routes are clear."],["Learner experience","Navigation, mobile access and support information are considered."]]},
 lessons:[
 {id:"what-is-an-lms",title:"What is a learning management system?",duration:"20 min",type:"VIDEO + REFLECTION",video:{id:"n3uitciAhjw",title:"Get started teaching with Moodle",source:"Moodle HQ",note:"An introductory workshop for educators covering course setup, activities, monitoring and grading."},body:["A learning management system (LMS) provides a structured online space for courses. Teachers can organise topics, share resources, set activities, communicate with learners and review submissions.","Moodle is an open-source LMS. The software is free, but a school still needs hosting, maintenance, user support and a plan for privacy and backups.","An LMS is not automatically the right solution for every class. Consider the number of learners, available devices, internet access, support and the learning activities you want to provide."],task:"Describe one teaching situation where a course space would help. List what learners need to find there and what they need to submit.",quiz:{question:"What is the main purpose of an LMS?",options:["Replace every teacher task with automation","Organise online course content, activities and communication","Create social media posts"],answer:1,explain:"An LMS organises learning materials, activities, communication and often assessment in a course space."}},
 {id:"course-structure",title:"Plan topics, resources and activities",duration:"30 min",type:"DESIGN ACTIVITY",video:{id:"97vBWNam-ro",title:"Introduction to Moodle for Educators",source:"Moodle Academy"},body:["A clear Moodle course gives learners a predictable route through the material. Use topic sections or weekly sections, depending on how the course is organised.","A topic might include a short introduction, a reading or video, a discussion or practice activity and a check for understanding.","Keep labels meaningful. 'Week 2: Fractions' tells learners more than 'Section 2'. Give each activity a clear instruction and explain what learners should do next."],task:"Draft a one-week course topic with a title, learning objective, one resource, one activity and one short check for understanding.",quiz:{question:"Which course section label is most helpful to learners?",options:["Section 2","Click here","Week 2: Fractions — equivalent fractions practice"],answer:2,explain:"Specific labels help learners understand the topic and what they will do."}},
 {id:"make-it-learner-friendly",title:"Make your course clear and welcoming",duration:"30 min",type:"FINAL PROJECT",body:["A course should tell learners where to begin, what to do and how to get help. Add a short welcome message and explain how the course is organised.","Use a consistent structure across topics. Keep instructions concise and avoid posting too many unrelated resources at once.","Before inviting learners, preview the course from a learner perspective. Check links, file permissions, mobile readability, due dates and accessibility."],task:"Create a simple course map for one unit you teach. Include a welcome message, three topics, one activity per topic and a clear route for learners who need help.",quiz:{question:"What is a useful final check before learners enter your course?",options:["Preview the course as a learner and test links, permissions and instructions","Add more sections until the page looks full","Hide the course instructions"],answer:0,explain:"A learner-view check helps catch confusing navigation, broken links and access problems before the course begins."}},
{"id":"activities-and-assessment","title":"Build learning activities and check understanding","duration":"30 min","type":"COURSE DESIGN LAB","body":["A course becomes more than a file repository when learners have purposeful opportunities to practise. Moodle activities can include assignments, forums, quizzes and feedback, depending on site configuration.","Match the activity to the evidence you need. Use a forum when learners should exchange ideas, an assignment when they submit a product, and a quiz for structured practice.","Write instructions that specify the action, expected format, success criteria and where learners can get help. For graded work, explain the rubric before learners submit."],"resources":[{"title":"Moodle activities documentation","url":"https://docs.moodle.org/en/Activities"},{"title":"Moodle quiz activity guide","url":"https://docs.moodle.org/en/Quiz_activity"}],"task":"Take one topic from your course map. Add one practice activity and one assessment. Write learner-facing instructions and three success criteria for each.","quiz":{"question":"Which activity best supports learners who need to compare and discuss different viewpoints?","options":["A discussion forum with a clear prompt and participation guidance","A folder containing unrelated files","A quiz with only one recall question"],"answer":0,"explain":"A structured discussion gives learners space to explain, compare and respond to ideas."}},
{"id":"manage-and-improve-course","title":"Manage, evaluate and improve your Moodle course","duration":"30 min","type":"COURSE QUALITY PROJECT","body":["Course management includes checking enrolments, communicating expectations, reviewing submissions and responding to learner questions. Set a predictable rhythm for announcements and feedback.","Use Moodle reports and activity completion features where enabled, but interpret data carefully. A learner opening a page does not prove they understood it; combine platform evidence with actual work and conversations.","At the end of a unit, review where learners struggled, which resources were useful and whether the course was manageable on mobile devices and available connections. Improve one thing at a time."],"resources":[{"title":"Moodle reports documentation","url":"https://docs.moodle.org/en/Reports"},{"title":"Moodle course completion guide","url":"https://docs.moodle.org/en/Course_completion"}],"task":"Create a course quality review with five checks: navigation, accessibility, workload, assessment clarity and participation. Ask a colleague to review one section and record two improvements.","quiz":{"question":"What is the best way to interpret LMS activity reports?","options":["Treat every page view as proof of learning","Use reports as one source of evidence alongside learner work and feedback","Assume learners who are not online have mastered the topic"],"answer":1,"explain":"Analytics show patterns of activity, but they do not directly measure understanding or explain every learner's circumstances."}}
 ]
},
{
  "id": "ai-for-educators",
  "title": "AI for Educators: Plan, Create and Evaluate Responsibly",
  "category": "AI FOR TEACHERS",
  "level": "Beginner to Intermediate",
  "duration": "2 hours 30 minutes",
  "outcome":"Use AI as a supervised teaching assistant while retaining professional judgement and protecting learner information.",
  "objectives":["Explain what generative AI can and cannot reliably do.","Write prompts with context, task, audience and constraints.","Review outputs for accuracy, bias, accessibility and suitability.","Create a teaching resource with transparent human review."],
  "skills":["Generative AI","Prompt design","AI literacy","Responsible use"],
  "accent":"mint",
 project:{"title":"Create a Responsible AI-Supported Teaching Resource","brief":"Use an AI tool to draft a teaching resource, then critically review and improve it before classroom use.","deliverable":"A teacher-reviewed resource, annotated changes and a one-page classroom AI agreement.","template":"/downloads/ai-classroom-agreement-template.txt","rubric":[["Prompt design","Prompt includes clear context, objective, audience and constraints."],["Accuracy and bias review","Claims, examples and references are checked; bias and local context are considered."],["Privacy and transparency","Learner data is protected and AI assistance is disclosed where appropriate."],["Professional judgement","Final resource is meaningfully edited and suitable for the intended class."]]},
  "lessons": [
    {
      "id": "ai-foundations",
      "title": "What generative AI is—and what it is not",
      "duration": "25 min",
      "type": "READ + REFLECT",
      video:{"id":"pmAMvEg79QY","title":"UNESCO's AI Competency Framework for Teachers","source":"Jennifer Chang Wathall","note":"Independent educator explanation of UNESCO's framework; consult UNESCO's framework itself for the authoritative guidance."},"body": [
        "Generative AI systems produce new text, images, audio or other outputs from patterns learned during training and the instructions they receive. They can be useful for drafting, explaining and brainstorming, but they do not understand a classroom or verify every statement.",
        "An answer can sound confident and still be wrong, outdated or incomplete. Treat outputs as drafts that need professional review. Check important facts against reliable sources, especially curriculum requirements, assessment rules and safety guidance.",
        "AI tools differ in how they store prompts, use data and provide account controls. Read the service terms and school policy before use. Do not enter identifiable learner records, private student work or confidential school information into an unapproved tool."
      ],
      "resources": [{"title":"UNESCO guidance on generative AI in education","url":"https://unesdoc.unesco.org/ark:/48223/pf0000386693"}],
      "task": "Choose one teaching task where AI might save preparation time and one task where human judgement must remain central.",
      "quiz": {
        "question": "What is the safest way to treat an AI-generated explanation?",
        "options": [
          "As an authoritative source that needs no checking",
          "As a draft to review against trusted sources and learner needs",
          "As a replacement for the teacher"
        ],
        "answer": 1,
        "explain": "AI can support drafting, but the teacher must verify accuracy, context and suitability."
      }
    },
    {
      "id": "prompt-design",
      "title": "Write prompts that produce useful teaching drafts",
      "duration": "30 min",
      "type": "PROMPT WORKSHOP",
      "body": [
        "A useful prompt gives the system a clear role, task, context, audience, constraints and desired format. Instead of asking 'make a lesson', explain the subject, grade band, learning objective, available time and resources.",
        "Ask for outputs that are easy to inspect: a lesson outline, a table of misconceptions, differentiated examples or a draft rubric. State what the tool should not assume and ask it to flag uncertainty rather than invent facts.",
        "Prompting is iterative. Review the first response, identify what is missing and refine one instruction at a time. Avoid sharing personal learner data; describe a general learning need instead."
      ],
      "resources": [{"title":"UNESCO AI competency framework for teachers","url":"https://www.unesco.org/en/articles/ai-competency-framework-teachers"}],
      "task": "Draft a prompt for a 40-minute lesson in your subject. Include grade band, learning objective, prior knowledge, available resources, accessibility needs and the format you want returned.",
      "quiz": {
        "question": "Which prompt is most likely to produce a useful classroom draft?",
        "options": [
          "Create something interesting",
          "Act as a teaching assistant. Draft a 40-minute lesson for Form 2 science on mixtures, with one objective, a low-cost demonstration, checks for understanding and an offline alternative.",
          "Write a perfect lesson and do not ask questions"
        ],
        "answer": 1,
        "explain": "Specific context and constraints help produce an output that can be reviewed and adapted."
      }
    },
    {
      "id": "verify-ai",
      "title": "Check accuracy, bias and age appropriateness",
      "duration": "30 min",
      "type": "CRITICAL REVIEW",
      "body": [
        "AI output can contain invented references, inaccurate explanations, stereotypes or examples that do not fit the local context. Check factual claims using trusted sources and verify that cited links and publications actually exist.",
        "Review examples for cultural assumptions, gender stereotypes, disability representation and language level. A resource written for one country or curriculum may not match Caribbean classrooms or CSEC/CAPE requirements.",
        "For high-stakes decisions about grades, discipline, placement or learner wellbeing, do not delegate decisions to a generative AI system. Follow school policy and use accountable professional processes."
      ],
      "resources": [{"title":"UNESCO guidance on generative AI in education","url":"https://unesdoc.unesco.org/ark:/48223/pf0000386693"}],
      "task": "Take an AI-generated paragraph or activity. Mark each factual claim for verification and identify one possible bias or local-context issue. Rewrite it for your learners.",
      "quiz": {
        "question": "What should a teacher do with an AI-generated citation?",
        "options": [
          "Assume it is real if it looks scholarly",
          "Open and verify the source before relying on it",
          "Use it only if the title sounds familiar"
        ],
        "answer": 1,
        "explain": "AI systems may invent citations. Open the source and verify its author, title and content."
      }
    },
    {
      "id": "ai-classroom-workflow",
      "title": "Create teaching materials with human oversight",
      "duration": "30 min",
      "type": "PRACTICAL BUILD",
      "body": [
        "AI can help draft question banks, reading-level variations, lesson hooks, worked examples, feedback stems and parent communication. Start from your learning objective and decide what evidence of learning you want.",
        "Review every generated item for accuracy, curriculum alignment, reading level, accessibility and copyright or licensing implications. Do not assume that generated content is automatically free of rights issues or suitable for publication.",
        "Keep a record of significant edits and be transparent when AI assistance is relevant to the task. Make sure the final material reflects your professional judgement and your learners' context."
      ],
      "resources": [{"title":"UNESCO AI competency framework for teachers","url":"https://www.unesco.org/en/articles/ai-competency-framework-teachers"}],
      "task": "Create one draft classroom resource with AI assistance, then annotate at least five edits you made before using it. Include the objective and how learners will use it.",
      "quiz": {
        "question": "Which step must happen before using an AI-generated worksheet?",
        "options": [
          "Check it against the learning objective, accuracy, learner level and accessibility",
          "Publish it immediately to save time",
          "Assume the system has checked the curriculum"
        ],
        "answer": 0,
        "explain": "Teacher review is essential before classroom use."
      }
    },
    {
      "id": "ai-policy",
      "title": "Set classroom boundaries and a responsible-use plan",
      "duration": "35 min",
      "type": "FINAL PROJECT",
      "body": [
        "A responsible AI plan should explain approved tools, age and account requirements, privacy boundaries, disclosure expectations, checking requirements and what learners may or may not submit. Follow local law, ministry guidance and school policy.",
        "Teach learners to question outputs, compare sources, protect personal information and acknowledge assistance where required. Design tasks that value process, discussion, drafts and personal application—not only polished final text.",
        "AI policy should be revisited as tools and guidance change. Include colleagues, learners and families in age-appropriate conversations and provide an alternative for learners who cannot or should not use a particular service."
      ],
      "resources": [{"title":"UNESCO guidance on generative AI in education","url":"https://unesdoc.unesco.org/ark:/48223/pf0000386693"}],
      "task": "Write a one-page classroom AI agreement with five rules, a privacy boundary, a verification routine and an alternative for learners without access to the tool.",
      "quiz": {
        "question": "What is the strongest foundation for a classroom AI agreement?",
        "options": [
          "Ban every discussion of AI",
          "Clear learning purposes, privacy safeguards, verification and transparent expectations",
          "Allow any tool as long as it is popular"
        ],
        "answer": 1,
        "explain": "Responsible use requires clear purposes, safeguards and expectations—not popularity or novelty."
      }
    }
  ],
  "summary": "Develop a thoughtful, practical approach to generative AI. Learn to plan prompts, create teaching materials, review outputs and protect learners.",
  "outcome": "Use AI as a supervised teaching assistant while retaining professional judgement and protecting learner information.",
  "skills": [
    "Generative AI",
    "Prompt design",
    "AI literacy",
    "Responsible use"
  ],
  "accent": "mint",
  "objectives": [
    "Explain what generative AI can and cannot reliably do.",
    "Write prompts with context, task, audience and constraints.",
    "Review AI outputs for accuracy, bias, accessibility and suitability.",
    "Create a teacher resource with transparent human review."
  ]
},
{
  "id": "digital-assessment",
  "title": "Design Better Digital Assessments and Feedback",
  "category": "ASSESSMENT & FEEDBACK",
  "level": "Intermediate",
  "duration": "2 hours 20 minutes",
  "outcome":"Design a balanced digital assessment sequence with clear criteria and actionable feedback.",
  "objectives":["Match assessment methods to intended learning evidence.","Write clear questions and meaningful distractors.","Build transparent rubrics and feedback.","Use results ethically to plan next teaching steps."],
  "skills":["Formative assessment","Rubrics","Feedback","Digital quizzes"],
  "accent":"peach",
 project:{"title":"Build a Complete Digital Assessment Cycle","brief":"Design a balanced sequence that checks prior knowledge, supports practice and gives learners actionable feedback.","deliverable":"A diagnostic check, assessment task, rubric and feedback/reteaching plan.","template":"/downloads/digital-assessment-planner.txt","rubric":[["Evidence alignment","Assessment methods match the intended learning objective."],["Question and task quality","Questions are clear and distractors reflect plausible misconceptions."],["Criteria and feedback","Rubric is observable and feedback gives actionable next steps."],["Use of evidence","Plan explains how results will inform teaching and learner support."]]},
  "lessons": [
    {
      "id": "assessment-purpose",
      "title": "Start with the evidence of learning",
      "duration": "25 min",
      "type": "ASSESSMENT DESIGN",
      "body": [
        "Begin with the learning objective and ask what learners should know or be able to do. Then decide what evidence would demonstrate that learning: an explanation, performance, worked solution, discussion, product or decision.",
        "A digital quiz is useful for some kinds of evidence, especially recall and selected-response practice. It is not sufficient for every skill. Practical work, extended reasoning, oral explanation and creative products may need other assessment formats.",
        "Use a balance of diagnostic checks, formative practice and summative assessment. Low-stakes checks help teachers adjust instruction while learners still have time to improve."
      ],
      "resources": [{"title":"Moodle quiz activity documentation","url":"https://docs.moodle.org/en/Quiz_activity"}],
      "task": "Choose one learning objective and list two different forms of evidence that could show whether learners achieved it.",
      "quiz": {
        "question": "What should guide the choice of an assessment method?",
        "options": [
          "The platform's most colourful feature",
          "The learning objective and the evidence needed",
          "The number of questions available"
        ],
        "answer": 1,
        "explain": "Assessment should be selected to reveal the intended learning."
      }
    },
    {
      "id": "question-writing",
      "title": "Write clear questions and useful distractors",
      "duration": "30 min",
      "type": "QUESTION WRITING LAB",
      "body": [
        "A strong question focuses on one important idea and uses language learners can understand. Avoid unnecessary complexity, clues in the wording and trick questions that test reading puzzles instead of the intended knowledge.",
        "Distractors should reflect plausible misconceptions. If every wrong answer is obviously silly, the question tells you little about understanding. Use feedback to explain why an answer is incorrect and how to think it through.",
        "Vary question formats when appropriate. Multiple choice, matching, short response, ordering and scenario-based questions can reveal different kinds of thinking. Check that the platform supports the format accessibly."
      ],
      "resources": [{"title":"Moodle question bank documentation","url":"https://docs.moodle.org/en/Question_bank"}],
      "task": "Write three questions for one topic. Include plausible distractors and feedback for at least one common misconception.",
      "quiz": {
        "question": "What makes a distractor useful in a multiple-choice question?",
        "options": [
          "It is obviously ridiculous",
          "It reflects a plausible misconception related to the learning objective",
          "It is longer than the correct answer"
        ],
        "answer": 1,
        "explain": "Plausible distractors can reveal misunderstandings that need teaching attention."
      }
    },
    {
      "id": "rubrics",
      "title": "Build transparent rubrics and success criteria",
      "duration": "25 min",
      "type": "RUBRIC WORKSHOP",
      "body": [
        "A rubric describes what quality looks like. Use criteria that connect directly to the task and learning objective. Avoid vague labels such as 'good effort' unless they are clearly defined.",
        "Keep performance levels distinct and observable. For example, a science explanation might be assessed for scientific accuracy, use of evidence and clarity. Describe what each level demonstrates rather than relying only on adjectives.",
        "Share criteria before learners begin. Where suitable, invite learners to use the rubric for self-assessment or peer review. A rubric should guide improvement, not surprise learners after submission."
      ],
      "resources": [{"title":"Moodle rubric guide","url":"https://docs.moodle.org/en/Rubrics"}],
      "task": "Create a four-criterion rubric for a classroom task. Write observable descriptors for at least three performance levels.",
      "quiz": {
        "question": "When should learners see the assessment criteria?",
        "options": [
          "Only after the teacher has graded the work",
          "Before they begin, so expectations are clear",
          "Only if they ask"
        ],
        "answer": 1,
        "explain": "Sharing criteria in advance supports clarity and helps learners plan their work."
      }
    },
    {
      "id": "feedback-loop",
      "title": "Give feedback learners can act on",
      "duration": "30 min",
      "type": "FEEDBACK PRACTICE",
      "body": [
        "Effective feedback is timely, specific and connected to the success criteria. It should help learners understand the gap between their current work and the intended outcome.",
        "Use a manageable feedback routine: identify one strength, name one priority for improvement and suggest a next action. For large classes, whole-class feedback on common patterns can complement individual comments.",
        "Build time for learners to use feedback. A comment without an opportunity to revise or practise may have limited effect. Ask learners to explain what they changed and why."
      ],
      "resources": [{"title":"Moodle feedback activity documentation","url":"https://docs.moodle.org/en/Feedback_activity"}],
      "task": "Write feedback on a sample response using one strength, one improvement priority and one next step. Add a short learner reflection prompt.",
      "quiz": {
        "question": "Which practice makes feedback more likely to improve learning?",
        "options": [
          "Give comments but move immediately to a new topic",
          "Provide time for learners to act on feedback and revise",
          "Focus only on the final score"
        ],
        "answer": 1,
        "explain": "Learners need an opportunity to use feedback and improve their work."
      }
    },
    {
      "id": "assessment-cycle",
      "title": "Use assessment results to plan next steps",
      "duration": "30 min",
      "type": "FINAL PROJECT",
      "body": [
        "Digital results can reveal patterns: a question many learners missed, a misconception shared across a class or a learner who may need a different explanation. Check the question itself before assuming the result is only a learner problem.",
        "Use more than one source of evidence. Quiz scores, submitted work, class discussion and learner reflection each show different aspects of learning. Protect assessment records and share them only with authorised people.",
        "Plan a response to the evidence: reteach a concept, offer a worked example, create an extension task or provide individual support. Assessment is most useful when it changes what happens next."
      ],
      "resources": [{"title":"Moodle reports documentation","url":"https://docs.moodle.org/en/Reports"}],
      "task": "Design a short assessment cycle: objective, diagnostic question, practice task, rubric or success criteria, feedback routine and a teaching response to likely results.",
      "quiz": {
        "question": "What is the most useful response to a class-wide pattern of incorrect answers?",
        "options": [
          "Assume the class did not study",
          "Review the question and reteach the underlying misconception with another example",
          "Remove the topic from the course"
        ],
        "answer": 1,
        "explain": "A shared error can reveal a teaching or question-design issue that needs a targeted response."
      }
    }
  ],
  "summary": "Build assessment activities that reveal learner thinking, provide timely feedback and support improvement—not just collect scores.",
  "outcome": "Design a balanced digital assessment sequence with clear criteria and actionable feedback.",
  "skills": [
    "Formative assessment",
    "Rubrics",
    "Feedback",
    "Digital quizzes"
  ],
  "accent": "peach",
  "objectives": [
    "Match assessment methods to intended learning evidence.",
    "Write clear questions and meaningful distractors.",
    "Build transparent rubrics and feedback.",
    "Use results ethically to plan next teaching steps."
  ]
},
{
  "id": "open-educational-resources",
  "title": "Open Educational Resources: Find, Adapt and Share",
  "category": "FREE & OPEN LEARNING",
  "level": "Beginner to Intermediate",
  "duration": "2 hours 15 minutes",
  "outcome":"Create an adapted teaching resource with correct attribution and a clear reuse licence.",
  "objectives":["Distinguish free access from open licensing.","Find resources in trusted OER repositories.","Interpret common Creative Commons licences.","Adapt and attribute resources responsibly."],
  "skills":["OER","Creative Commons","Copyright","Resource curation"],
  "accent":"blue",
 project:{"title":"Publish an Adapted Open Teaching Resource","brief":"Find a resource with a suitable open licence, adapt it for your learners and prepare accurate attribution.","deliverable":"An adapted classroom resource with attribution, licence statement and source record.","template":"/downloads/oer-attribution-worksheet.txt","rubric":[["Source quality","Resource source and curriculum fit are checked."],["Licence understanding","Exact licence and its conditions are correctly interpreted."],["Adaptation","Changes improve relevance, accessibility or local context."],["Attribution","Creator, title, source, licence and changes are clearly recorded."]]},
  "lessons": [
    {
      "id": "free-vs-open",
      "title": "Understand free access, copyright and OER",
      "duration": "25 min",
      "type": "FOUNDATIONS",
      "body": [
        "A resource can be free to view without being free to copy, adapt or redistribute. Open Educational Resources are teaching, learning and research materials that are in the public domain or released under an open licence that permits specified uses.",
        "Open licences make permissions more predictable, but conditions matter. Some licences require attribution, some require adaptations to use the same licence, and some restrict commercial use or derivative works.",
        "Always check the licence on the specific resource. Do not assume that a search result, website or platform label applies to every image, video or document on that site."
      ],
      "resources": [{"title":"Creative Commons licence overview","url":"https://creativecommons.org/share-your-work/cclicenses/"}],
      "task": "Find one resource you use and record whether it is free to access, openly licensed, public domain or unclear. Do not reuse it until you verify the terms.",
      "quiz": {
        "question": "A worksheet is free to download but has no reuse licence. What should you assume?",
        "options": [
          "You may freely modify and republish it",
          "It remains protected by copyright unless permission or an exception applies",
          "Credit alone gives you every reuse right"
        ],
        "answer": 1,
        "explain": "Free access does not automatically grant permission to adapt or republish."
      }
    },
    {
      "id": "find-oer",
      "title": "Search trusted open resource libraries",
      "duration": "25 min",
      "type": "RESOURCE DISCOVERY",
      "body": [
        "Start with repositories that identify sources and licences. Examples include OpenStax for openly licensed textbooks, OER Commons for teaching materials, PhET for interactive simulations and the Digital Library of the Caribbean for regional primary sources and teaching resources.",
        "Search by subject, grade band, learning objective and resource type. Check the source institution, publication date, curriculum fit, accessibility and licence before selecting a resource.",
        "A repository listing is a starting point, not a quality guarantee. Preview the material and check that links, media and downloads still work."
      ],
      "resources": [{"title":"OER Commons","url":"https://www.oercommons.org/"},{"title":"OpenStax open textbooks","url":"https://openstax.org/"}],
      "task": "Find two resources for one topic. Record the creator, source URL, publication or update date if shown, licence and one reason each resource fits your learners.",
      "quiz": {
        "question": "What should you check before selecting an item from an OER repository?",
        "options": [
          "Only the thumbnail image",
          "Source, licence, accuracy, accessibility and curriculum fit",
          "Whether the title contains the word free"
        ],
        "answer": 1,
        "explain": "Repository search helps discovery, but each resource still needs review."
      }
    },
    {
      "id": "creative-commons",
      "title": "Read and apply Creative Commons licences",
      "duration": "30 min",
      "type": "LICENCE WORKSHOP",
      "body": [
        "Creative Commons licences combine conditions. BY requires attribution. SA requires adaptations to be shared under the same or a compatible licence. NC limits uses to non-commercial purposes. ND does not allow sharing adapted material under the licence.",
        "The licence elements combine in different ways, such as CC BY, CC BY-SA, CC BY-NC and CC BY-NC-SA. Public domain tools such as CC0 communicate a different status from a standard CC licence.",
        "When combining materials, check whether the licences are compatible. Keep attribution information with each item and do not remove notices that identify creators or licence terms."
      ],
      "resources": [{"title":"Creative Commons licence chooser","url":"https://creativecommons.org/chooser/"}],
      "task": "Choose a Creative Commons resource. Identify its exact licence and write an attribution with title, creator, source, licence and a note about changes you make.",
      "quiz": {
        "question": "What does the SA condition in a Creative Commons licence mean?",
        "options": [
          "The resource cannot be adapted",
          "Adaptations must be shared under the same or a compatible licence",
          "Attribution is optional"
        ],
        "answer": 1,
        "explain": "ShareAlike requires adaptations to be distributed under the same or a compatible licence."
      }
    },
    {
      "id": "adapt-oer",
      "title": "Adapt resources for your curriculum and context",
      "duration": "25 min",
      "type": "ADAPTATION LAB",
      "body": [
        "Adaptation can include simplifying language, adding local examples, translating, changing formats or combining compatible openly licensed materials. Make sure the licence permits the change you plan to make.",
        "Review the resource for cultural relevance, representation, accessibility and alignment with your curriculum. A high-quality resource from another country may use unfamiliar examples, units or terminology.",
        "Keep a record of what you changed. Do not imply that the original creator endorses your adaptation, and distinguish your additions from the original material."
      ],
      "resources": [{"title":"Creative Commons FAQ","url":"https://creativecommons.org/faq/"}],
      "task": "Adapt one openly licensed resource for a Caribbean classroom. Add a local example, identify your changes and preserve the original attribution and licence conditions.",
      "quiz": {
        "question": "What is a responsible way to adapt an openly licensed lesson?",
        "options": [
          "Remove the creator's name and licence",
          "Check the licence, make useful contextual changes and clearly attribute the original",
          "Assume every open licence allows every possible use"
        ],
        "answer": 1,
        "explain": "Adaptation must follow the specific licence and preserve attribution requirements."
      }
    },
    {
      "id": "publish-oer",
      "title": "Publish and share your teaching resource",
      "duration": "30 min",
      "type": "FINAL PROJECT",
      "body": [
        "When you share an adapted resource, include a clear title, intended audience, subject, learning objective, accessibility notes and source attributions. State the licence for your own contributions and make clear which third-party components have different terms.",
        "Use formats that are practical for your audience. A PDF may be convenient for printing, while an editable document supports adaptation. If internet access is limited, provide a manageable download and avoid unnecessarily large media files.",
        "Before publishing, test the file, check all links and confirm that you have permission for every included image, excerpt and media item. Keep an editable master copy."
      ],
      "resources": [{"title":"Open Educational Resources at UNESCO","url":"https://www.unesco.org/en/open-educational-resources"}],
      "task": "Publish-ready one-page lesson resource: include objective, learner instructions, source credits, licence statement and an offline-friendly version.",
      "quiz": {
        "question": "Before publishing an adapted OER, what must you verify?",
        "options": [
          "That every included component can be shared under the permissions you state",
          "That the file uses the largest images possible",
          "That all original credits are removed"
        ],
        "answer": 0,
        "explain": "Every component must be cleared for sharing, and the licence statement must accurately reflect the material."
      }
    }
  ],
  "summary": "Find high-quality free and openly licensed teaching materials, understand reuse permissions and adapt resources responsibly for your learners.",
  "outcome": "Create an adapted teaching resource with correct attribution and a clear reuse licence.",
  "skills": [
    "OER",
    "Creative Commons",
    "Copyright",
    "Resource curation"
  ],
  "accent": "blue",
  "objectives": [
    "Distinguish free access from open licensing.",
    "Find resources in trusted OER repositories.",
    "Interpret common Creative Commons licences.",
    "Adapt and attribute resources responsibly."
  ]
},
{
  "id": "low-bandwidth-teaching",
  "title": "Teaching Well with Limited Internet and Shared Devices",
  "category": "CARIBBEAN CLASSROOMS",
  "level": "All levels",
  "duration": "2 hours 20 minutes",
  "outcome":"Design a resilient lesson that works online, offline and across different device situations.",
  "objectives":["Audit classroom access constraints respectfully.","Prepare lightweight and offline learning materials.","Design flexible participation and feedback routines.","Create a continuity plan for disrupted connectivity."],
  "skills":["Low bandwidth","Offline learning","Inclusive design","Caribbean teaching"],
  "accent":"lavender",
 project:{"title":"Design a Resilient Low-Bandwidth Lesson","brief":"Create a lesson that preserves the essential learning goal across online, low-data and offline conditions.","deliverable":"A continuity plan with lightweight materials, offline task, flexible submission and feedback routes.","template":"/downloads/low-bandwidth-continuity-plan.txt","rubric":[["Learning goal","Core objective remains meaningful across access modes."],["Resource design","Materials are lightweight, clear and usable offline."],["Participation","Flexible timing and multiple submission routes are practical."],["Inclusion and privacy","Access barriers are handled respectfully and learner information is protected."]]},
  "lessons": [
    {
      "id": "access-audit",
      "title": "Understand your learners' access conditions",
      "duration": "25 min",
      "type": "CLASSROOM AUDIT",
      video:{"id":"YOBgx_rvebI","title":"Kolibri: Free Offline App for Universal Education","source":"Learning Equality","note":"An introductory video about Kolibri's offline-learning approach. Check the current Kolibri documentation for setup requirements."},"body": [
        "Do not assume every learner has a personal device, reliable data, a quiet study space or uninterrupted electricity. Access can vary from week to week and within the same household.",
        "Gather information respectfully. Ask what formats and times are workable, provide private ways to explain barriers and avoid asking learners to disclose sensitive household details publicly.",
        "Design for a range of access conditions from the start. A flexible lesson can offer a live option, a downloadable or printed alternative and a way to submit work later without penalising circumstances beyond a learner's control."
      ],
      "resources": [{"title":"Kolibri offline learning platform","url":"https://learningequality.org/kolibri/"}],
      "task": "Create an access checklist for one class: device availability, shared-device timing, connectivity, file formats, accessibility needs and a non-digital alternative.",
      "quiz": {
        "question": "Which planning assumption is most inclusive?",
        "options": [
          "Every learner can join a live video lesson",
          "Learners may have different devices, data access and schedules",
          "A learner without a camera cannot participate"
        ],
        "answer": 1,
        "explain": "Plan around varied access rather than assuming identical conditions."
      }
    },
    {
      "id": "lightweight-materials",
      "title": "Create lightweight and offline-ready materials",
      "duration": "30 min",
      "type": "RESOURCE DESIGN",
      "body": [
        "Text documents, compressed images and short audio clips can be easier to access than long high-resolution videos. Use media only when it adds learning value and provide a text summary or transcript.",
        "Prepare resources that can be downloaded once and used offline. Give files descriptive names and organise them in a predictable folder. If learners use phones, test the file on a small screen before sharing.",
        "Avoid requiring multiple large downloads or accounts for a single lesson. Where appropriate, provide printed copies, USB or local-network distribution through approved school processes."
      ],
      "resources": [{"title":"Kolibri for offline-first learning","url":"https://learningequality.org/kolibri/"}],
      "task": "Convert one online-heavy lesson into a low-bandwidth pack: short text, one compressed visual, an activity and a printable or offline alternative.",
      "quiz": {
        "question": "Which option is generally more practical for learners with limited data?",
        "options": [
          "A required 90-minute HD video",
          "A concise downloadable guide with a small optional video and transcript",
          "A lesson that requires five new accounts"
        ],
        "answer": 1,
        "explain": "A lightweight resource with an optional media enhancement reduces data and access barriers."
      }
    },
    {
      "id": "offline-learning",
      "title": "Design meaningful offline learning activities",
      "duration": "25 min",
      "type": "OFFLINE LESSON DESIGN",
      "body": [
        "Offline learning should not be a lesser version of the lesson. Provide a clear objective, worked example, task, success criteria and a route for learners to ask questions or submit evidence when they reconnect.",
        "Use locally available materials and familiar contexts. Learners can observe, measure, interview, sketch, read, solve problems or create a paper prototype without continuous internet access.",
        "Plan how feedback will reach learners. This may be a printed answer guide, a scheduled check-in, a phone call through approved channels or feedback when work is collected."
      ],
      "resources": [{"title":"Island Class Caribbean learning resources","url":"https://islandclass.org/"}],
      "task": "Redesign one lesson so learners can complete its core learning offline and receive feedback later. Include an extension for learners who do have connectivity.",
      "quiz": {
        "question": "What makes an offline task educationally strong?",
        "options": [
          "It is simply extra homework with no guidance",
          "It has a clear objective, structured task, success criteria and feedback route",
          "It removes all assessment"
        ],
        "answer": 1,
        "explain": "Offline lessons still need structure, evidence of learning and feedback."
      }
    },
    {
      "id": "flexible-participation",
      "title": "Support participation across shared devices",
      "duration": "30 min",
      "type": "PARTICIPATION DESIGN",
      "body": [
        "When devices are shared, avoid deadlines that assume continuous access. Offer a reasonable submission window and make clear which activities can be completed on paper or collaboratively.",
        "Use asynchronous participation where possible. A discussion prompt, short reflection or voice note can allow learners to contribute at different times. Provide an alternative for learners who cannot use the platform or upload a file.",
        "Protect privacy when learners share devices. Remind them to sign out, avoid saving passwords and keep personal work separate. Use school-approved channels for communication."
      ],
      "resources": [{"title":"Digital Library of the Caribbean teacher resources","url":"https://www.dloc.com/teach"}],
      "task": "Create a participation plan for a week in which learners share devices. Include a flexible time window, two submission formats and a privacy reminder.",
      "quiz": {
        "question": "Which approach best supports learners sharing one household device?",
        "options": [
          "Require everyone to attend the same live session",
          "Provide an asynchronous option and a reasonable submission window",
          "Mark learners absent if they cannot upload immediately"
        ],
        "answer": 1,
        "explain": "Flexible asynchronous participation helps learners work around shared-device schedules."
      }
    },
    {
      "id": "continuity-plan",
      "title": "Build a resilient blended-learning continuity plan",
      "duration": "30 min",
      "type": "FINAL PROJECT",
      "body": [
        "A continuity plan identifies the essential learning goal, the minimum materials learners need, how instructions will reach them and how they can show their learning if the platform is unavailable.",
        "Prepare a simple backup route: downloadable pack, printed copy, approved communication channel and a clear process for reconnecting. Keep learner data protected and avoid moving confidential information to personal accounts.",
        "Review the plan after use. Ask learners which parts were accessible, where they lost time and what alternative worked. Improve the plan based on evidence rather than assumptions."
      ],
      "resources": [{"title":"Kolibri offline learning platform","url":"https://learningequality.org/kolibri/"}],
      "task": "Create a one-page continuity plan for a lesson: online route, offline route, low-data route, submission options, feedback method and privacy safeguards.",
      "quiz": {
        "question": "What should a continuity plan prioritise?",
        "options": [
          "Keeping every digital feature available",
          "Protecting the essential learning goal and providing realistic alternative routes",
          "Making learners responsible for solving every access problem"
        ],
        "answer": 1,
        "explain": "A resilient plan preserves the learning goal while offering practical routes through disruption."
      }
    }
  ],
  "summary": "Plan inclusive learning experiences for classrooms where connectivity, data, devices and electricity may be limited or shared.",
  "outcome": "Design a resilient lesson that works online, offline and across different device situations.",
  "skills": [
    "Low bandwidth",
    "Offline learning",
    "Inclusive design",
    "Caribbean teaching"
  ],
  "accent": "lavender",
  "objectives": [
    "Audit real classroom access constraints without stigma.",
    "Prepare lightweight and offline learning materials.",
    "Design flexible participation and feedback routines.",
    "Create a continuity plan for disrupted connectivity."
  ]
}
];
