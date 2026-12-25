export const categories = [
  "All tools", "Lesson Planning", "Content Creation", "Assessment",
  "Educational Games", "Teaching Resources", "AI for Teachers"
];

export const resources = [
  {
    id:"canva", name:"Canva for Education", category:"Content Creation", mark:"C", tone:"lavender",
    description:"A flexible visual design studio for creating classroom presentations, worksheets, posters and engaging learning materials.",
    use:"Design presentations, classroom posters, infographics, worksheets and visual explainers.",
    audience:"All subjects · Primary and secondary", pricing:"Free for eligible educators",
    url:"https://www.canva.com/education/", featured:true, tags:["design","visuals","presentations","worksheets"]
  },
  {
    id:"diffit", name:"Diffit", category:"AI for Teachers", mark:"D", tone:"mint",
    description:"Create differentiated reading passages and classroom activities around a topic, text or standard.",
    use:"Adapt reading materials to different reading levels and generate supporting questions and activities.",
    audience:"Literacy · Multiple subjects", pricing:"Free and paid options",
    url:"https://www.diffit.me/", featured:true, tags:["differentiation","reading","AI","literacy"]
  },
  {
    id:"curipod", name:"Curipod", category:"Lesson Planning", mark:"Cu", tone:"peach",
    description:"Build interactive lessons with activities that invite every student to think, respond and participate.",
    use:"Create interactive slides, polls, word clouds and open-ended classroom activities.",
    audience:"All subjects · Primary and secondary", pricing:"Free and paid options",
    url:"https://curipod.com/", featured:true, tags:["interactive lessons","slides","engagement"]
  },
  {
    id:"wayground", name:"Wayground", category:"Assessment", mark:"W", tone:"blue",
    description:"An interactive learning platform for quizzes, lessons and practice. Formerly known as Quizizz.",
    use:"Run formative checks, assign independent practice and review understanding with students.",
    audience:"All subjects · Primary and secondary", pricing:"Free and paid options",
    url:"https://wayground.com/", featured:true, tags:["quiz","assessment","practice","games"]
  },
  {
    id:"wordwall", name:"Wordwall", category:"Educational Games", mark:"W", tone:"yellow",
    description:"Turn lesson content into interactive activities and printable classroom resources.",
    use:"Make matching games, quizzes, random wheels, flash cards and quick review activities.",
    audience:"All subjects · Especially useful for primary", pricing:"Free and paid options",
    url:"https://wordwall.net/", featured:true, tags:["games","matching","flashcards","revision"]
  },
  {
    id:"learningapps", name:"LearningApps", category:"Educational Games", mark:"L", tone:"mint",
    description:"A collection of small, reusable interactive learning modules across a wide range of subjects.",
    use:"Create or reuse matching pairs, timelines, quizzes, cloze texts and other practice activities.",
    audience:"All subjects · Primary and secondary", pricing:"Free",
    url:"https://learningapps.org/", featured:false, tags:["interactive","practice","games"]
  },
  {
    id:"khan", name:"Khan Academy", category:"Teaching Resources", mark:"K", tone:"blue",
    description:"Free lessons, practice and instructional resources across mathematics, science, computing and more.",
    use:"Support independent practice, introduce concepts and provide additional explanations.",
    audience:"Mathematics · Science · Computing · More", pricing:"Free",
    url:"https://www.khanacademy.org/", featured:true, tags:["lessons","practice","math","science"]
  },
  {
    id:"phet", name:"PhET Interactive Simulations", category:"Teaching Resources", mark:"Ph", tone:"peach",
    description:"Explore science and mathematics through free, research-based interactive simulations.",
    use:"Help students investigate concepts by changing variables and observing what happens.",
    audience:"Science · Mathematics", pricing:"Free",
    url:"https://phet.colorado.edu/", featured:false, tags:["science","math","simulations","STEM"]
  },
  {
    id:"magic-school", name:"MagicSchool AI", category:"AI for Teachers", mark:"M", tone:"lavender",
    description:"A suite of AI-powered tools designed to support common teacher planning and classroom tasks.",
    use:"Explore support for lesson ideas, rubrics, writing feedback and adapting classroom materials.",
    audience:"Teacher workflow · Multiple subjects", pricing:"Free and paid options",
    url:"https://www.magicschool.ai/", featured:false, tags:["AI","planning","rubrics","productivity"]
  }
];