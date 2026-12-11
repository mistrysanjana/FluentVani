import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  Mic,
  MicOff,
  Sparkles,
  Clock,
  Volume2,
  RotateCcw,
  Save,
  Trash2,
  Play,
  Pause,
  Square,
  FileText,
  AudioLines,
  AlertCircle,
  CheckCircle2,
  Headphones,
  MessageSquareText,
  History,
  CircleHelp,
} from 'lucide-react'

import './SpeakingStudio.css'
import DashboardSidebar from '../components/DashboardSidebar'

const topics = [
  // 1–10: Daily Life
  { category: 'Daily Life', title: 'Describe Your Daily Routine', description: 'Talk about how you usually spend your day, from morning until night.' },
  { category: 'Daily Life', title: 'Your Favourite Part of the Day', description: 'Describe the time of day you enjoy most and explain why.' },
  { category: 'Daily Life', title: 'A Perfect Weekend', description: 'Explain how you would spend your ideal weekend.' },
  { category: 'Daily Life', title: 'Your Morning Habits', description: 'Talk about your morning routine and habits.' },
  { category: 'Daily Life', title: 'How You Spend Your Free Time', description: 'Describe your favourite activities during your free time.' },
  { category: 'Daily Life', title: 'A Memorable Day', description: 'Share a day that you will always remember.' },
  { category: 'Daily Life', title: 'Your Favourite Childhood Memory', description: 'Describe a happy or meaningful memory from your childhood.' },
  { category: 'Daily Life', title: 'A Person Who Inspires You', description: 'Talk about someone who motivates you and explain why.' },
  { category: 'Daily Life', title: 'Your Favourite Family Tradition', description: 'Describe a family tradition that is important to you.' },
  { category: 'Daily Life', title: 'How Your Life Has Changed', description: 'Explain how your lifestyle, habits, or priorities have changed over time.' },

  // 11–20: Technology
  { category: 'Technology', title: 'How Technology Has Changed Our Lives', description: 'Explain how technology influences learning, work, and communication.' },
  { category: 'Technology', title: 'The Future of Artificial Intelligence', description: 'Discuss how AI might change our everyday lives.' },
  { category: 'Technology', title: 'Are Smartphones Making Us Smarter?', description: 'Share your opinion about the advantages and disadvantages of smartphones.' },
  { category: 'Technology', title: 'The Importance of Cybersecurity', description: 'Explain why protecting personal information online matters.' },
  { category: 'Technology', title: 'How the Internet Connects People', description: 'Discuss how the internet helps people communicate and share information.' },
  { category: 'Technology', title: 'Will Robots Replace Human Workers?', description: 'Share your thoughts about automation and the future of jobs.' },
  { category: 'Technology', title: 'Technology in Education', description: 'Describe how digital tools have changed the learning experience.' },
  { category: 'Technology', title: 'The Advantages of Online Shopping', description: 'Discuss the convenience and challenges of shopping online.' },
  { category: 'Technology', title: 'Social Media and Technology', description: 'Explain how social platforms influence modern communication.' },
  { category: 'Technology', title: 'A Technology You Cannot Live Without', description: 'Describe a technology you use regularly and why it matters.' },

  // 21–30: Career
  { category: 'Career', title: 'Your Dream Career', description: 'Talk about your career goals, the skills you want to develop, and why.' },
  { category: 'Career', title: 'Where Do You See Yourself in Five Years?', description: 'Describe your professional and personal goals for the next five years.' },
  { category: 'Career', title: 'The Qualities of a Good Leader', description: 'Explain the qualities that make someone an effective leader.' },
  { category: 'Career', title: 'Working in a Team', description: 'Discuss the benefits and challenges of teamwork.' },
  { category: 'Career', title: 'Your First Job Interview', description: 'Imagine attending your first interview and explain how you would prepare.' },
  { category: 'Career', title: 'Skills Every Professional Needs', description: 'Talk about the skills that help people succeed in the workplace.' },
  { category: 'Career', title: 'Starting Your Own Business', description: 'Describe a business you would like to start and how you would manage it.' },
  { category: 'Career', title: 'The Importance of Networking', description: 'Explain how professional connections can help career growth.' },
  { category: 'Career', title: 'Remote Work vs Office Work', description: 'Compare the advantages and disadvantages of working remotely and in an office.' },
  { category: 'Career', title: 'How to Handle Workplace Challenges', description: 'Discuss ways to solve problems and remain professional at work.' },

  // 31–40: Personal Growth
  { category: 'Personal Growth', title: 'A Skill You Want to Learn', description: 'Describe a skill you would like to learn and how it could help you.' },
  { category: 'Personal Growth', title: 'How to Build Self-Confidence', description: 'Share practical ways to become more confident.' },
  { category: 'Personal Growth', title: 'The Importance of Discipline', description: 'Explain how discipline can help people achieve their goals.' },
  { category: 'Personal Growth', title: 'How to Overcome Fear', description: 'Discuss ways to face fears and become more courageous.' },
  { category: 'Personal Growth', title: 'Learning from Your Mistakes', description: 'Describe why mistakes are valuable learning opportunities.' },
  { category: 'Personal Growth', title: 'The Power of Positive Thinking', description: 'Explain how a positive mindset can influence everyday life.' },
  { category: 'Personal Growth', title: 'How to Manage Your Time', description: 'Share techniques for managing time and avoiding distractions.' },
  { category: 'Personal Growth', title: 'Stepping Outside Your Comfort Zone', description: 'Talk about why trying unfamiliar things can help personal development.' },
  { category: 'Personal Growth', title: 'Your Biggest Personal Achievement', description: 'Describe something you have achieved and why it matters to you.' },
  { category: 'Personal Growth', title: 'The Person You Want to Become', description: 'Describe the qualities and habits you want to develop.' },

  // 41–50: Education
  { category: 'Education', title: 'The Importance of Practical Learning', description: 'Share your thoughts on learning through projects, activities, and real experiences.' },
  { category: 'Education', title: 'Online Education vs Classroom Learning', description: 'Compare online learning with traditional classroom education.' },
  { category: 'Education', title: 'Should Students Learn Coding?', description: 'Discuss the benefits of introducing programming to students.' },
  { category: 'Education', title: 'The Importance of Reading Books', description: 'Explain how reading can improve knowledge and communication.' },
  { category: 'Education', title: 'Your Favourite School Subject', description: 'Talk about your favourite subject and what makes it interesting.' },
  { category: 'Education', title: 'How to Prepare for Examinations', description: 'Describe your approach to studying and preparing for exams.' },
  { category: 'Education', title: 'The Role of Teachers in Society', description: 'Explain how teachers influence students and communities.' },
  { category: 'Education', title: 'Should Homework Be Reduced?', description: 'Share your opinion about homework and student learning.' },
  { category: 'Education', title: 'Learning Beyond the Classroom', description: 'Discuss the importance of experiences outside formal education.' },
  { category: 'Education', title: 'The Value of Lifelong Learning', description: 'Explain why people should continue learning throughout their lives.' },

  // 51–60: Communication
  { category: 'Communication', title: 'What Makes Someone a Good Communicator?', description: 'Discuss the qualities that make communication clear, confident, and effective.' },
  { category: 'Communication', title: 'Why Is English Communication Important?', description: 'Explain how English can help in education, careers, and everyday interactions.' },
  { category: 'Communication', title: 'The Importance of Active Listening', description: 'Describe why listening carefully is essential for good communication.' },
  { category: 'Communication', title: 'How to Speak Confidently in Public', description: 'Share techniques for overcoming nervousness while speaking in public.' },
  { category: 'Communication', title: 'Body Language and First Impressions', description: 'Explain how facial expressions, gestures, and posture affect communication.' },
  { category: 'Communication', title: 'How to Handle a Difficult Conversation', description: 'Discuss ways to communicate calmly during disagreements.' },
  { category: 'Communication', title: 'The Art of Asking Questions', description: 'Explain why asking thoughtful questions improves conversations.' },
  { category: 'Communication', title: 'Verbal vs Non-Verbal Communication', description: 'Compare spoken communication with body language and other non-verbal signals.' },
  { category: 'Communication', title: 'How to Improve Your Vocabulary', description: 'Share practical ways to learn and use new words.' },
  { category: 'Communication', title: 'The Importance of Clear Communication', description: 'Explain how clear communication prevents misunderstandings.' },

  // 61–70: Society
  { category: 'Society', title: 'How Can We Make Our Community Better?', description: 'Share practical ideas that could improve the community around you.' },
  { category: 'Society', title: 'The Importance of Helping Others', description: 'Discuss how small acts of kindness can improve society.' },
  { category: 'Society', title: 'Should Everyone Volunteer?', description: 'Share your thoughts on volunteering and community service.' },
  { category: 'Society', title: 'The Role of Young People in Society', description: 'Explain how young people can contribute to positive social change.' },
  { category: 'Society', title: 'Equality and Equal Opportunities', description: 'Discuss why everyone should have fair opportunities.' },
  { category: 'Society', title: 'The Importance of Respecting Differences', description: 'Explain why respecting different opinions and backgrounds matters.' },
  { category: 'Society', title: 'How to Reduce Poverty', description: 'Share ideas that could help reduce poverty in communities.' },
  { category: 'Society', title: 'The Impact of Population Growth', description: 'Discuss how population growth affects resources and cities.' },
  { category: 'Society', title: 'The Importance of Public Transport', description: 'Explain how public transportation benefits people and the environment.' },
  { category: 'Society', title: 'How Can We Make Cities Safer?', description: 'Suggest ways to improve safety in urban communities.' },

  // 71–80: Creativity
  { category: 'Creativity', title: 'If You Could Create an App', description: 'Imagine an app that solves a real problem and explain its features.' },
  { category: 'Creativity', title: 'If You Could Invent Something', description: 'Describe an invention that would make everyday life easier.' },
  { category: 'Creativity', title: 'A Business Idea You Would Love to Build', description: 'Present a creative business idea and explain who it would help.' },
  { category: 'Creativity', title: 'If You Could Design Your Dream Home', description: 'Describe the design, rooms, and features of your ideal home.' },
  { category: 'Creativity', title: 'Imagine a World Without the Internet', description: 'Explain how everyday life might change without internet access.' },
  { category: 'Creativity', title: 'If You Could Travel Through Time', description: 'Choose a time period you would visit and explain your reasons.' },
  { category: 'Creativity', title: 'Create a New Festival', description: 'Imagine a festival and describe its activities and traditions.' },
  { category: 'Creativity', title: 'If Animals Could Talk', description: 'Imagine what animals might say and how human life would change.' },
  { category: 'Creativity', title: 'Design Your Own Video Game', description: 'Describe the story, characters, and challenges of your game.' },
  { category: 'Creativity', title: 'Imagine Your Perfect Future City', description: 'Describe a city with innovative technology and comfortable living spaces.' },

  // 81–90: Lifestyle
  { category: 'Lifestyle', title: 'The Importance of a Healthy Lifestyle', description: 'Talk about habits that help people maintain a balanced lifestyle.' },
  { category: 'Lifestyle', title: 'Why Is Sleep Important?', description: 'Explain how proper sleep supports everyday well-being.' },
  { category: 'Lifestyle', title: 'The Benefits of Regular Exercise', description: 'Discuss how physical activity can improve daily life.' },
  { category: 'Lifestyle', title: 'Your Favourite Food', description: 'Describe your favourite food and explain why you enjoy it.' },
  { category: 'Lifestyle', title: 'Home-Cooked Food vs Restaurant Food', description: 'Compare the benefits and disadvantages of eating at home and outside.' },
  { category: 'Lifestyle', title: 'How to Maintain a Work-Life Balance', description: 'Share ideas for balancing professional responsibilities and personal life.' },
  { category: 'Lifestyle', title: 'The Importance of Hobbies', description: 'Explain how hobbies can make life more enjoyable.' },
  { category: 'Lifestyle', title: 'Minimalism and Simple Living', description: 'Discuss whether owning fewer things can improve quality of life.' },
  { category: 'Lifestyle', title: 'How to Reduce Screen Time', description: 'Suggest ways to spend less time on digital devices.' },
  { category: 'Lifestyle', title: 'The Benefits of Waking Up Early', description: 'Share your opinion about early mornings and productivity.' },

  // 91–100: Environment
  { category: 'Environment', title: 'Small Steps to Protect the Environment', description: 'Explain simple actions people can take to care for the environment.' },
  { category: 'Environment', title: 'The Problem of Plastic Pollution', description: 'Discuss how plastic waste affects the planet and what can be done.' },
  { category: 'Environment', title: 'Why Should We Plant More Trees?', description: 'Explain the importance of trees for people, wildlife, and the climate.' },
  { category: 'Environment', title: 'Climate Change and Its Effects', description: 'Describe how climate change affects communities and nature.' },
  { category: 'Environment', title: 'The Importance of Saving Water', description: 'Share practical ways to reduce water waste.' },
  { category: 'Environment', title: 'Renewable Energy for the Future', description: 'Discuss how solar, wind, and other renewable sources can help.' },
  { category: 'Environment', title: 'How to Keep Your City Clean', description: 'Suggest practical ways citizens can reduce litter and waste.' },
  { category: 'Environment', title: 'The Importance of Protecting Wildlife', description: 'Explain why protecting animals and their habitats matters.' },
  { category: 'Environment', title: 'Electric Vehicles and the Environment', description: 'Discuss the potential benefits and challenges of electric vehicles.' },
  { category: 'Environment', title: 'Living a More Sustainable Life', description: 'Describe everyday choices that can reduce environmental impact.' },

  // 101–110: Opinion
  { category: 'Opinion', title: 'Is Social Media Helpful or Harmful?', description: 'Present your opinion and support it with everyday examples.' },
  { category: 'Opinion', title: 'Is Money More Important Than Happiness?', description: 'Share your perspective on money, happiness, and life satisfaction.' },
  { category: 'Opinion', title: 'Should College Attendance Be Mandatory?', description: 'Discuss the value of higher education and alternative career paths.' },
  { category: 'Opinion', title: 'Is Competition Good for Students?', description: 'Explain the positive and negative effects of competition.' },
  { category: 'Opinion', title: 'Books vs Movies', description: 'Compare reading a story with watching its movie adaptation.' },
  { category: 'Opinion', title: 'Is Artificial Intelligence a Threat?', description: 'Present your views about the opportunities and risks of AI.' },
  { category: 'Opinion', title: 'Should Everyone Have a Personal Goal?', description: 'Discuss whether setting goals is necessary for a meaningful life.' },
  { category: 'Opinion', title: 'Are Online Friendships Real Friendships?', description: 'Share your opinion about relationships formed through the internet.' },
  { category: 'Opinion', title: 'Is Failure Necessary for Success?', description: 'Explain whether failures are important for personal development.' },
  { category: 'Opinion', title: 'Should Students Work While Studying?', description: 'Discuss the advantages and challenges of part-time work for students.' },

  // 111–120: Travel
  { category: 'Travel', title: 'A Place You Would Love to Visit', description: 'Describe a place you want to visit and what makes it interesting.' },
  { category: 'Travel', title: 'Your Most Memorable Trip', description: 'Talk about a memorable journey and what made it special.' },
  { category: 'Travel', title: 'Mountains vs Beaches', description: 'Compare the experience of visiting mountains and beaches.' },
  { category: 'Travel', title: 'Why Do People Love Travelling?', description: 'Explain how travelling can introduce people to new experiences.' },
  { category: 'Travel', title: 'A Country You Want to Explore', description: 'Describe a country you would like to visit and its attractions.' },
  { category: 'Travel', title: 'Solo Travel vs Group Travel', description: 'Compare travelling alone with travelling alongside friends or family.' },
  { category: 'Travel', title: 'Your Dream Road Trip', description: 'Plan a road trip and describe the places you would explore.' },
  { category: 'Travel', title: 'The Importance of Learning Local Culture', description: 'Explain why understanding local customs makes travel meaningful.' },
  { category: 'Travel', title: 'Adventure Tourism', description: 'Talk about adventurous activities you would like to experience.' },
  { category: 'Travel', title: 'How Tourism Helps Local Communities', description: 'Discuss how tourism can create opportunities for local people.' },

  // 121–130: Relationships
  { category: 'Relationships', title: 'What Makes a Good Friend?', description: 'Describe the qualities that make someone a trustworthy friend.' },
  { category: 'Relationships', title: 'The Importance of Family Support', description: "Explain how family support can influence a person's life." },
  { category: 'Relationships', title: 'How to Build Strong Relationships', description: 'Discuss habits that help people develop meaningful relationships.' },
  { category: 'Relationships', title: 'The Value of Trust', description: 'Explain why trust is important in friendships and relationships.' },
  { category: 'Relationships', title: 'How to Resolve Conflicts', description: 'Share ways to handle disagreements respectfully.' },
  { category: 'Relationships', title: 'The Importance of Spending Time Together', description: 'Describe why quality time matters in relationships.' },
  { category: 'Relationships', title: 'How to Make New Friends', description: 'Talk about ways to meet people and build friendships.' },
  { category: 'Relationships', title: 'Learning to Say No', description: 'Explain why setting healthy boundaries is important.' },
  { category: 'Relationships', title: 'The Meaning of Respect', description: 'Discuss how respect strengthens personal and professional relationships.' },
  { category: 'Relationships', title: 'How to Deal with Peer Pressure', description: 'Describe ways to make independent decisions when facing peer pressure.' },

  // 131–140: Money and Finance
  { category: 'Money and Finance', title: 'The Importance of Saving Money', description: 'Explain why saving money is useful for future needs.' },
  { category: 'Money and Finance', title: 'Needs vs Wants', description: 'Discuss the difference between essential expenses and optional purchases.' },
  { category: 'Money and Finance', title: 'How Students Can Manage Money', description: 'Share simple budgeting tips for students.' },
  { category: 'Money and Finance', title: 'The Benefits of Financial Independence', description: 'Explain why learning to manage your own finances matters.' },
  { category: 'Money and Finance', title: 'Online Payments and Digital Banking', description: 'Discuss how digital payments have changed everyday transactions.' },
  { category: 'Money and Finance', title: 'Is Expensive Always Better?', description: 'Share your thoughts about price, quality, and value.' },
  { category: 'Money and Finance', title: 'The Importance of Financial Education', description: 'Explain why people should learn about budgeting, saving, and investing.' },
  { category: 'Money and Finance', title: 'How Advertising Influences Spending', description: "Describe how advertisements affect people's buying decisions." },
  { category: 'Money and Finance', title: 'The Advantages of Having a Budget', description: 'Explain how planning expenses can help people manage money.' },
  { category: 'Money and Finance', title: 'Entrepreneurship and Financial Freedom', description: 'Discuss how starting a business can create financial opportunities.' },

  // 141–150: Food and Culture
  { category: 'Food and Culture', title: 'A Traditional Dish from Your Region', description: 'Describe a traditional dish and explain its cultural importance.' },
  { category: 'Food and Culture', title: 'How Food Brings People Together', description: 'Discuss how meals and food traditions connect families and communities.' },
  { category: 'Food and Culture', title: 'Your Favourite Festival', description: 'Describe your favourite festival and how people celebrate it.' },
  { category: 'Food and Culture', title: 'The Importance of Cultural Traditions', description: 'Explain why traditions are meaningful to different communities.' },
  { category: 'Food and Culture', title: 'Street Food vs Fine Dining', description: 'Compare the experience of eating street food and dining in restaurants.' },
  { category: 'Food and Culture', title: 'How Music Connects Cultures', description: 'Explain how music brings people from different backgrounds together.' },
  { category: 'Food and Culture', title: 'A Cultural Custom You Admire', description: 'Describe a cultural practice you find meaningful or interesting.' },
  { category: 'Food and Culture', title: 'How Fashion Reflects Culture', description: 'Discuss how clothing can represent identity and cultural traditions.' },
  { category: 'Food and Culture', title: 'The Importance of Learning Other Languages', description: 'Explain how languages help people understand different cultures.' },
  { category: 'Food and Culture', title: 'Traditional Food vs Fast Food', description: 'Compare traditional meals with modern fast-food choices.' },

  // 151–160: Problem Solving
  { category: 'Problem Solving', title: 'How to Make Better Decisions', description: 'Explain the steps you follow when making an important decision.' },
  { category: 'Problem Solving', title: 'Solving Problems Under Pressure', description: 'Describe how you would stay calm and find solutions under pressure.' },
  { category: 'Problem Solving', title: 'A Challenge You Successfully Overcame', description: 'Talk about a difficult situation and how you handled it.' },
  { category: 'Problem Solving', title: 'How to Handle Unexpected Situations', description: 'Discuss how flexibility and calm thinking help in unexpected situations.' },
  { category: 'Problem Solving', title: 'The Importance of Critical Thinking', description: 'Explain how evaluating information helps people solve problems.' },
  { category: 'Problem Solving', title: 'How to Avoid Procrastination', description: 'Share methods for starting tasks and completing them on time.' },
  { category: 'Problem Solving', title: 'Turning a Problem into an Opportunity', description: 'Describe how challenges can sometimes lead to new opportunities.' },
  { category: 'Problem Solving', title: 'How to Handle Failure in a Project', description: 'Explain how you would identify mistakes and improve a failed project.' },
  { category: 'Problem Solving', title: 'The Importance of Patience', description: 'Discuss how patience helps when dealing with difficult situations.' },
  { category: 'Problem Solving', title: 'Finding Creative Solutions to Everyday Problems', description: 'Share an example of an everyday problem and a creative solution.' },

  // 161–170: Media and Entertainment
  { category: 'Media and Entertainment', title: 'Your Favourite Movie', description: 'Describe your favourite movie and explain what makes it memorable.' },
  { category: 'Media and Entertainment', title: 'The Influence of Social Media Influencers', description: "Discuss how online creators influence people's opinions and choices." },
  { category: 'Media and Entertainment', title: 'Why Do People Enjoy Watching Sports?', description: 'Explain why sports attract audiences around the world.' },
  { category: 'Media and Entertainment', title: 'The Impact of Online Gaming', description: 'Discuss the benefits and possible drawbacks of online gaming.' },
  { category: 'Media and Entertainment', title: 'Podcasts vs Traditional Radio', description: 'Compare podcasts with traditional radio programmes.' },
  { category: 'Media and Entertainment', title: 'How Movies Influence Society', description: "Explain how films can influence people's thoughts and behaviour." },
  { category: 'Media and Entertainment', title: 'The Future of Digital Entertainment', description: 'Discuss how technology may change entertainment in the future.' },
  { category: 'Media and Entertainment', title: 'Your Favourite Music Genre', description: 'Describe the type of music you enjoy and why.' },
  { category: 'Media and Entertainment', title: 'Should Children Have Screen-Time Limits?', description: "Share your opinion about children's use of digital entertainment." },
  { category: 'Media and Entertainment', title: 'The Importance of Responsible News Consumption', description: 'Explain how people can identify reliable news and avoid misinformation.' },

  // 171–180: Leadership and Teamwork
  { category: 'Leadership and Teamwork', title: 'What Makes a Great Team?', description: 'Describe the qualities that help a team work successfully.' },
  { category: 'Leadership and Teamwork', title: 'A Leader You Admire', description: 'Talk about a leader you respect and the qualities you admire.' },
  { category: 'Leadership and Teamwork', title: 'How to Motivate a Team', description: 'Explain how a team leader can encourage members to perform well.' },
  { category: 'Leadership and Teamwork', title: 'The Importance of Responsibility', description: 'Discuss why taking responsibility matters in group activities.' },
  { category: 'Leadership and Teamwork', title: 'Leadership vs Management', description: 'Explain the differences between leading people and managing tasks.' },
  { category: 'Leadership and Teamwork', title: 'How to Give Constructive Feedback', description: 'Describe how to give feedback that helps others improve.' },
  { category: 'Leadership and Teamwork', title: 'Working with Different Personalities', description: 'Discuss how to cooperate with people who have different working styles.' },
  { category: 'Leadership and Teamwork', title: 'The Importance of Team Communication', description: 'Explain how communication helps teams achieve shared goals.' },
  { category: 'Leadership and Teamwork', title: 'How to Become a Responsible Leader', description: 'Share habits that can help someone become a responsible leader.' },
  { category: 'Leadership and Teamwork', title: 'Handling Disagreements in a Team', description: 'Describe how team members can resolve disagreements constructively.' },

  // 181–190: Future and Innovation
  { category: 'Future and Innovation', title: 'What Will the World Look Like in 2050?', description: 'Imagine how technology, education, and everyday life may change by 2050.' },
  { category: 'Future and Innovation', title: 'The Future of Smart Homes', description: 'Describe how connected devices might change our homes.' },
  { category: 'Future and Innovation', title: 'Will Self-Driving Cars Become Common?', description: 'Discuss the possible benefits and challenges of autonomous vehicles.' },
  { category: 'Future and Innovation', title: 'The Future of Space Exploration', description: 'Talk about why humans explore space and what might happen next.' },
  { category: 'Future and Innovation', title: 'How Will Education Change in the Future?', description: 'Imagine how classrooms and learning methods may evolve.' },
  { category: 'Future and Innovation', title: 'The Future of Healthcare Technology', description: 'Discuss how new technologies could improve healthcare services.' },
  { category: 'Future and Innovation', title: 'Can Technology Solve Every Problem?', description: 'Share your opinion about the possibilities and limitations of technology.' },
  { category: 'Future and Innovation', title: 'The Future of Electric Transportation', description: 'Describe how electric vehicles and public transport might develop.' },
  { category: 'Future and Innovation', title: 'Living in a Smart City', description: 'Imagine how technology could make cities more efficient and comfortable.' },
  { category: 'Future and Innovation', title: 'An Innovation That Could Change the World', description: 'Describe an innovation that could solve an important global problem.' },

  // 191–200: Speaking Challenges
  { category: 'Speaking Challenges', title: 'Introduce Yourself in Two Minutes', description: 'Give a confident introduction covering your background, interests, and goals.' },
  { category: 'Speaking Challenges', title: 'Explain a Complex Topic Simply', description: 'Choose a difficult topic and explain it in language anyone can understand.' },
  { category: 'Speaking Challenges', title: 'Speak About a Random Object', description: 'Choose an everyday object and describe its uses and importance.' },
  { category: 'Speaking Challenges', title: 'Describe a Picture Without Naming It', description: 'Imagine an object or scene and describe it using detailed clues.' },
  { category: 'Speaking Challenges', title: 'Give a One-Minute Motivational Speech', description: 'Deliver a short speech encouraging people to take action.' },
  { category: 'Speaking Challenges', title: 'Tell a Story with a Surprise Ending', description: 'Create a short story with interesting characters and an unexpected ending.' },
  { category: 'Speaking Challenges', title: 'Argue for an Unpopular Opinion', description: 'Present a viewpoint and support it with logical reasons.' },
  { category: 'Speaking Challenges', title: 'Explain How to Do Something', description: 'Choose a task and explain its steps clearly and in the correct order.' },
  { category: 'Speaking Challenges', title: 'Describe Your Ideal Life', description: 'Talk about where you would live, what you would do, and what matters most.' },
  { category: 'Speaking Challenges', title: 'Speak Without Using Filler Words', description: 'Speak about any familiar subject while avoiding unnecessary pauses and filler words.' },
]

const API_URL = 'http://localhost:5000/api/speaking'

function mapSession(session) {
  return {
    id: session.id,
    title: session.topic_title,
    category: session.category || '',
    transcript: session.transcript || '',
    words: session.word_count || 0,
    sentences: session.sentence_count || 0,
    duration: session.duration_seconds || 0,
    createdAt: new Date(session.created_at).getTime(),
    audio_path: session.audio_path || null,
    audio: null,
  }
}


function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60

  return `${String(minutes).padStart(2, '0')}:${String(
    remainingSeconds
  ).padStart(2, '0')}`
}

function countWords(text) {
  return text.trim() ? text.trim().split(/\s+/).length : 0
}

function countSentences(text) {
  const matches = text.match(/[.!?]+(?=\s|$)/g)
  return matches ? matches.length : 0
}

function SpeakingStudio() {
  const [topicIndex, setTopicIndex] = useState(0)
  const [transcript, setTranscript] = useState('')
  const [interimTranscript, setInterimTranscript] = useState('')
  const [recordingStatus, setRecordingStatus] = useState('idle')
  const [duration, setDuration] = useState(0)
  const [sessions, setSessions] = useState([])
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [isSupported, setIsSupported] = useState(true)
  const [isLoadingHistory, setIsLoadingHistory] = useState(true)
  const [selectedSession, setSelectedSession] = useState(null)
  const [audioUrl, setAudioUrl] = useState('')
  const [isPlaying, setIsPlaying] = useState(false)

  const recognitionRef = useRef(null)
  const mediaRecorderRef = useRef(null)
  const mediaStreamRef = useRef(null)
  const audioChunksRef = useRef([])
  const audioBlobRef = useRef(null)
  const timerRef = useRef(null)
  const shouldRestartRecognitionRef = useRef(false)
  const transcriptRef = useRef('')
  const transcriptBoxRef = useRef(null)
  const audioStopPromiseRef = useRef(null)
  const resolveAudioStopRef = useRef(null)
  const audioCacheRef = useRef(new Map())
  const audioUrlsRef = useRef(new Map())
  const audioRequestRef = useRef(0)

  const currentTopic = topics[topicIndex]

  const words = countWords(transcript)
  const sentences = countSentences(transcript)
  useEffect(() => {
  const transcriptBox = transcriptBoxRef.current

  if (transcriptBox) {
    transcriptBox.scrollTo({
      top: transcriptBox.scrollHeight,
      behavior: 'smooth',
    })
  }
}, [transcript, interimTranscript])

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition

    setIsSupported(Boolean(SpeechRecognition))

    loadHistory()

    return () => {
      clearInterval(timerRef.current)

      shouldRestartRecognitionRef.current = false

      if (recognitionRef.current) {
        recognitionRef.current.onend = null
        recognitionRef.current.stop()
      }

      if (
        mediaRecorderRef.current &&
        mediaRecorderRef.current.state !== 'inactive'
      ) {
        mediaRecorderRef.current.onstop = null
        mediaRecorderRef.current.stop()
      }

      mediaStreamRef.current?.getTracks().forEach((track) => track.stop())
    }
  }, [])

  useEffect(() => {
    transcriptRef.current = transcript
  }, [transcript])

  useEffect(() => {
    if (recordingStatus === 'recording') {
      timerRef.current = setInterval(() => {
        setDuration((previous) => previous + 1)
      }, 1000)
    } else {
      clearInterval(timerRef.current)
    }

    return () => clearInterval(timerRef.current)
  }, [recordingStatus])

  useEffect(() => {
    return () => {
      audioUrlsRef.current.forEach((url) => {
        URL.revokeObjectURL(url)
      })

      audioUrlsRef.current.clear()
      audioCacheRef.current.clear()
    }
  }, [])


async function loadHistory() {
  try {
    setIsLoadingHistory(true)

    const response = await fetch(API_URL, {
      method: 'GET',
      credentials: 'include',
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Could not load speaking history.')
    }

    const savedSessions = (data.sessions || []).map(mapSession)
    setSessions(savedSessions)
  } catch (error) {
    console.error('Speaking history error:', error)
    setError(error.message || 'Could not load saved sessions.')
  } finally {
    setIsLoadingHistory(false)
  }
}


  function generateTopic() {
    let nextIndex = topicIndex

    while (topics.length > 1 && nextIndex === topicIndex) {
      nextIndex = Math.floor(Math.random() * topics.length)
    }

    setTopicIndex(nextIndex)
    setMessage('A new speaking topic is ready!')
    setError('')
  }

  function createSpeechRecognition() {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition

    if (!SpeechRecognition) {
      setError(
        'Live speech-to-text is not supported in this browser. Please use Google Chrome or Microsoft Edge.'
      )
      return null
    }

    const recognition = new SpeechRecognition()

    recognition.continuous = true
    recognition.interimResults = true
    recognition.lang = 'en-US'

    recognition.onresult = (event) => {
      let finalText = ''
      let interimText = ''

      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const result = event.results[i]
        const spokenText = result[0].transcript

        if (result.isFinal) {
          finalText += spokenText
        } else {
          interimText += spokenText
        }
      }

      if (finalText) {
        setTranscript((previous) => {
          const separator = previous && !/\s$/.test(previous) ? ' ' : ''
          return previous + separator + finalText.trim()
        })
      }

      setInterimTranscript(interimText)
    }

    recognition.onerror = (event) => {
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        setError('Microphone or speech recognition permission was denied.')
        shouldRestartRecognitionRef.current = false
        setRecordingStatus('paused')
      } else if (event.error === 'no-speech') {
        // The user may simply be silent. Keep the session available.
      } else if (event.error !== 'aborted') {
        setError(`Speech recognition error: ${event.error}`)
      }
    }

    recognition.onend = () => {
      if (shouldRestartRecognitionRef.current) {
        try {
          recognition.start()
        } catch {
          // The browser may still be finishing the previous recognition cycle.
        }
      }
    }

    recognitionRef.current = recognition
    return recognition
  }

  async function startRecording() {
    setError('')
    setMessage('')

    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      setError('Audio recording is not supported in this browser.')
      return
    }

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition

    if (!SpeechRecognition) {
      setError(
        'Please open FluentVani in Google Chrome or Microsoft Edge to use live transcription.'
      )
      return
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      })

      mediaStreamRef.current = stream
      audioChunksRef.current = []
      audioBlobRef.current = null
      audioStopPromiseRef.current = null
      resolveAudioStopRef.current = null

      const mediaRecorder = new MediaRecorder(stream)
      mediaRecorderRef.current = mediaRecorder

      mediaRecorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          audioChunksRef.current.push(event.data)
        }
      }

      mediaRecorder.onstop = () => {
        const blob = new Blob(audioChunksRef.current, {
          type: mediaRecorder.mimeType || 'audio/webm',
        })

        audioBlobRef.current = blob

        mediaStreamRef.current?.getTracks().forEach((track) => track.stop())
        mediaStreamRef.current = null

        if (resolveAudioStopRef.current) {
          resolveAudioStopRef.current(blob)
          resolveAudioStopRef.current = null
        }
      }

      mediaRecorder.start()

      const recognition = createSpeechRecognition()

      if (!recognition) {
        mediaRecorder.stop()
        return
      }

      shouldRestartRecognitionRef.current = true
      recognition.start()

      setRecordingStatus('recording')
      setMessage('Recording started. Start speaking!')
    } catch (err) {
      setRecordingStatus('idle')

      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        setError('Please allow microphone access in your browser settings.')
      } else {
        setError('Could not start recording. Check your microphone and try again.')
      }
    }
  }

  function pauseRecording() {
    shouldRestartRecognitionRef.current = false

    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop()
      } catch {
        // Recognition may already be stopped.
      }
    }

    if (mediaRecorderRef.current?.state === 'recording') {
      mediaRecorderRef.current.pause()
    }

    setInterimTranscript('')
    setRecordingStatus('paused')
    setMessage('Recording paused.')
  }

  function resumeRecording() {
    setError('')

    try {
      if (mediaRecorderRef.current?.state === 'paused') {
        mediaRecorderRef.current.resume()
      }

      if (recognitionRef.current) {
        shouldRestartRecognitionRef.current = true
        recognitionRef.current.start()
      } else {
        createSpeechRecognition()?.start()
        shouldRestartRecognitionRef.current = true
      }

      setRecordingStatus('recording')
      setMessage('Recording resumed.')
    } catch {
      setError('Could not resume recording. Please try again.')
    }
  }

  function stopRecording() {
  shouldRestartRecognitionRef.current = false

  if (recognitionRef.current) {
    recognitionRef.current.onend = null

    try {
      recognitionRef.current.stop()
    } catch {
      // Recognition may already be stopped.
    }
  }

  if (
    mediaRecorderRef.current &&
    mediaRecorderRef.current.state !== 'inactive'
  ) {
    audioStopPromiseRef.current = new Promise((resolve) => {
      resolveAudioStopRef.current = resolve
    })

    mediaRecorderRef.current.stop()
  } else {
    mediaStreamRef.current?.getTracks().forEach((track) => track.stop())
    mediaStreamRef.current = null
  }

  setInterimTranscript('')
  setRecordingStatus('stopped')
  setMessage('Speaking session stopped. Save your session to keep it.')
}

  function resetSession() {
    if (recordingStatus === 'recording' || recordingStatus === 'paused') {
      setError('Stop your current recording before starting a new session.')
      return
    }

    setTranscript('')
    setInterimTranscript('')
    setDuration(0)
    setRecordingStatus('idle')
    setMessage('')
    setError('')
    setSelectedSession(null)
    audioBlobRef.current = null
    audioChunksRef.current = []

    setAudioUrl('')
    setIsPlaying(false)
  }

  async function saveSession() {
    if (!transcript.trim()) {
      setError('Speak something before saving your session.')
      return
    }

    if (recordingStatus === 'recording' || recordingStatus === 'paused') {
      setError('Stop your recording before saving the session.')
      return
    }

    try {
      setError('')

      // Wait until the audio recording has finished processing.
      if (audioStopPromiseRef.current) {
        await audioStopPromiseRef.current
      }

      const formData = new FormData()

      formData.append('topicTitle', currentTopic.title)
      formData.append('category', currentTopic.category)
      formData.append('transcript', transcript.trim())
      formData.append('wordCount', String(words))
      formData.append('sentenceCount', String(sentences))
      formData.append('durationSeconds', String(duration))

      if (audioBlobRef.current) {
        const extension = audioBlobRef.current.type.includes('mp4')
          ? 'mp4'
          : 'webm'

        formData.append(
          'audio',
          audioBlobRef.current,
          `speaking-session.${extension}`
        )
      }

      const response = await fetch(API_URL, {
        method: 'POST',
        credentials: 'include',
        body: formData,
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Could not save speaking session.')
      }

      await loadHistory()

      setMessage('Your speaking session has been saved!')
      setError('')
    } catch (error) {
      console.error('Save speaking session error:', error)
      setError(error.message || 'Could not save your session. Please try again.')
    }
  }

  
async function openSession(session) {
  setSelectedSession(session)
  setTranscript(session.transcript || '')
  setDuration(session.duration || 0)
  setRecordingStatus('stopped')
  setInterimTranscript('')
  setMessage('Saved transcript opened.')
  setError('')

  const audioElement = document.getElementById('speaking-saved-audio')

    if (audioElement) {
      audioElement.pause()
      audioElement.currentTime = 0
    }

    setIsPlaying(false)

const requestId = ++audioRequestRef.current
const sessionId = String(session.id)

if (audioUrlsRef.current.has(sessionId)) {
  setAudioUrl(audioUrlsRef.current.get(sessionId))
} else if (session.audio_path) {
  try {
    let audioBlob = audioCacheRef.current.get(sessionId)

    if (!audioBlob) {
      const response = await fetch(`${API_URL}/${session.id}/audio`, {
        method: 'GET',
        credentials: 'include',
      })

      if (!response.ok) {
        throw new Error('Could not load saved audio.')
      }

      audioBlob = await response.blob()
      audioCacheRef.current.set(sessionId, audioBlob)
    }

    const url = URL.createObjectURL(audioBlob)
    audioUrlsRef.current.set(sessionId, url)

    if (requestId === audioRequestRef.current) {
      setAudioUrl(url)
    }
  } catch (error) {
    console.error('Saved audio error:', error)

    if (requestId === audioRequestRef.current) {
      setAudioUrl('')
      setError('Transcript opened, but the saved audio could not be loaded.')
    }
  }
} else {
  setAudioUrl('')
}

  const matchingTopic = topics.findIndex(
    (topic) => topic.title === session.title
  )

  if (matchingTopic >= 0) {
    setTopicIndex(matchingTopic)
  }
}


  async function deleteSession(id) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this speaking session?'
    )

    if (!confirmed) return

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Could not delete this session.')
      }
      const sessionId = String(id)
      const cachedUrl = audioUrlsRef.current.get(sessionId)

      if (cachedUrl) {
        URL.revokeObjectURL(cachedUrl)
      }

      audioUrlsRef.current.delete(sessionId)
      audioCacheRef.current.delete(sessionId)

      if (String(selectedSession?.id) === String(id)) {
        setSelectedSession(null)
        setTranscript('')
        setDuration(0)

        if (audioUrl) {
          URL.revokeObjectURL(audioUrl)
          setAudioUrl('')
        }
      }

      await loadHistory()

      setMessage('Speaking session deleted.')
      setError('')
    } catch (error) {
      console.error('Delete speaking session error:', error)
      setError(error.message || 'Could not delete this session. Please try again.')
    }
  }

  function playSavedAudio() {
    const audio = document.getElementById('speaking-saved-audio')

    if (!audio) return

    if (audio.paused) {
      audio.play()
      setIsPlaying(true)
    } else {
      audio.pause()
      setIsPlaying(false)
    }
  }

  function handleAudioEnded() {
    setIsPlaying(false)
  }

  return (
    <div className="dashboard-page">
    <DashboardSidebar />
    <div className="speaking-page">

      <main className="speaking-container">
        {/* PAGE HEADING */}
        <section className="speaking-heading">
          <div>
            <p className="speaking-eyebrow">SPEAK WITH CONFIDENCE</p>
            <h1>Speaking Studio</h1>
            <p>
              Practice speaking English, see your words appear as you speak, and save your speaking sessions.
            </p>
          </div>

          <div className="speaking-heading-icon">
            <AudioLines size={34} />
          </div>
        </section>

        {/* TOPIC CARD */}
        <section className="speaking-topic-card">
          <div className="speaking-topic-content">
            <div className="speaking-topic-label">
              <Sparkles size={15} />
              <span>{currentTopic.category.toUpperCase()} · SPEAKING TOPIC</span>
            </div>

            <h2>{currentTopic.title}</h2>
            <p>{currentTopic.description}</p>
          </div>

          <button
            className="speaking-generate-button"
            onClick={generateTopic}
            disabled={recordingStatus === 'recording' || recordingStatus === 'paused'}
          >
            <Sparkles size={16} />
            Generate Topic
          </button>
        </section>

        {/* STATISTICS */}
        <section className="speaking-stats">
          <div className="speaking-stat-card">
            <div className="speaking-stat-icon">
              <MessageSquareText size={20} />
            </div>
            <div>
              <strong>{words}</strong>
              <span>Words spoken</span>
            </div>
          </div>

          <div className="speaking-stat-card">
            <div className="speaking-stat-icon">
              <FileText size={20} />
            </div>
            <div>
              <strong>{sentences}</strong>
              <span>Sentences</span>
            </div>
          </div>

          <div className="speaking-stat-card">
            <div className="speaking-stat-icon">
              <Clock size={20} />
            </div>
            <div>
              <strong>{formatTime(duration)}</strong>
              <span>Speaking time</span>
            </div>
          </div>

          <div className="speaking-stat-card">
            <div className="speaking-stat-icon">
              <Headphones size={20} />
            </div>
            <div>
              <strong>{sessions.length}</strong>
              <span>Saved sessions</span>
            </div>
          </div>
        </section>

        {/* SPEAKING WORKSPACE */}
        <section className="speaking-workspace">
          <div className="speaking-transcript-panel">
            <div className="speaking-editor-heading">
              <div>
                <h2>Live Transcript</h2>
                <p>Your spoken words will appear here automatically.</p>
              </div>

              <button
                className="speaking-clear-button"
                onClick={resetSession}
                disabled={!transcript && duration === 0}
                title="Start a new session"
              >
                <RotateCcw size={14} />
                Reset
              </button>
            </div>

            <div className="speaking-recording-status">
              <span
                className={`speaking-status-dot ${
                  recordingStatus === 'recording' ? 'is-recording' : ''
                }`}
              />
              {recordingStatus === 'recording'
                ? 'Recording and listening'
                : recordingStatus === 'paused'
                  ? 'Recording paused'
                  : recordingStatus === 'stopped'
                    ? 'Session stopped'
                    : 'Ready to practice'}
            </div>

            <div
                className="speaking-transcript-box"
                ref={transcriptBoxRef}
                aria-live="polite"
                aria-label="Live speech transcript"
            >
              {transcript || interimTranscript ? (
                <>
                  <span>{transcript}</span>
                  {interimTranscript && (
                    <span className="speaking-interim-text">
                      {transcript && ' '}
                      {interimTranscript}
                    </span>
                  )}
                </>
              ) : (
                <div className="speaking-transcript-placeholder">
                  <Mic size={30} />
                  <p>Your transcript will appear here.</p>
                  <span>
                    Press Start Speaking and begin talking in English.
                  </span>
                </div>
              )}
            </div>

            <div className="speaking-editor-footer">
              <span>{words} words</span>
              <span>{sentences} sentences</span>
              <span>{transcript.length} characters</span>
            </div>

            {!isSupported && (
              <div className="speaking-notice speaking-warning">
                <AlertCircle size={17} />
                <span>
                  Live transcription is not supported by this browser. Try
                  Chrome or Edge.
                </span>
              </div>
            )}
          </div>

          {/* RECORDING TOOLS */}
          <aside className="speaking-tools-panel">
            <div className="speaking-tool-title">
              <Mic size={19} />
              <h3>Recording Controls</h3>
            </div>

            <div className="speaking-timer">
              {formatTime(duration)}
            </div>

            <p className="speaking-tool-description">
              Your speaking session duration
            </p>

            <div className="speaking-recording-actions">
              {recordingStatus === 'idle' || recordingStatus === 'stopped' ? (
                <button
                  className="speaking-primary-button"
                  onClick={startRecording}
                >
                  <Mic size={17} />
                  Start Speaking
                </button>
              ) : recordingStatus === 'recording' ? (
                <button
                  className="speaking-primary-button speaking-pause-button"
                  onClick={pauseRecording}
                >
                  <Pause size={17} />
                  Pause
                </button>
              ) : (
                <button
                  className="speaking-primary-button"
                  onClick={resumeRecording}
                >
                  <Mic size={17} />
                  Resume
                </button>
              )}

              {(recordingStatus === 'recording' ||
                recordingStatus === 'paused') && (
                <button
                  className="speaking-stop-button"
                  onClick={stopRecording}
                  title="Stop recording"
                >
                  <Square size={16} />
                </button>
              )}
            </div>

            <div className="speaking-tool-divider" />

            <div className="speaking-review-note">
              <div className="speaking-tool-title">
                <Volume2 size={18} />
                <h3>Pronunciation Review</h3>
              </div>

              <p>
                Pronunciation assessment can identify words that need
                improvement when an assessment service is connected.
              </p>

              <div className="speaking-coming-soon">
                <CircleHelp size={13} />
                Assessment service not connected
              </div>

              <p className="speaking-review-small">
                This version does not label words as mispronounced without
                audio-based assessment.
              </p>
            </div>

            <div className="speaking-tool-divider" />

            <div className="speaking-audio-section">
              <div className="speaking-tool-title">
                <Headphones size={18} />
                <h3>Saved Audio</h3>
              </div>

              {audioUrl ? (
                <>
                  <audio
                    id="speaking-saved-audio"
                    src={audioUrl}
                    onEnded={handleAudioEnded}
                    controls
                  />
                </>
              ) : (
                <p className="speaking-tool-description speaking-audio-empty">
                  Save a session with a recording to replay your voice here.
                </p>
              )}
            </div>
          </aside>
        </section>

        {/* SAVE SESSION */}
        <section className="speaking-save-row">
          <div>
            {message && (
              <p className="speaking-message">
                <CheckCircle2 size={16} />
                {message}
              </p>
            )}

            {error && (
              <p className="speaking-error">
                <AlertCircle size={16} />
                {error}
              </p>
            )}
          </div>

          <button
            className="speaking-save-button"
            onClick={saveSession}
            disabled={
              !transcript.trim() ||
              recordingStatus === 'recording' ||
              recordingStatus === 'paused'
            }
          >
            <Save size={17} />
            Save Speaking Session
          </button>
        </section>

        {/* SPEAKING HISTORY */}
        <section className="speaking-history-section">
          <div className="speaking-history-heading">
            <div>
              <p className="speaking-eyebrow">YOUR PRACTICE JOURNEY</p>
              <h2>Speaking History</h2>
              <p>
                Revisit your previous transcripts and listen to saved audio.
              </p>
            </div>

            <span className="speaking-history-count">
              {sessions.length} sessions
            </span>
          </div>

          {isLoadingHistory ? (
            <div className="speaking-empty-history">
              Loading your speaking history...
            </div>
          ) : sessions.length === 0 ? (
            <div className="speaking-empty-history">
              <div className="speaking-empty-icon">
                <History size={25} />
              </div>
              <h3>No speaking sessions yet</h3>
              <p>
                Your saved speaking sessions will appear here after your first
                practice.
              </p>
            </div>
          ) : (
            <div className="speaking-history-list">
              {sessions.map((session) => (
                <div className="speaking-history-item" key={session.id}>
                  <div className="speaking-history-icon">
                    <AudioLines size={20} />
                  </div>

                  <div className="speaking-history-info">
                    <h3>{session.title}</h3>
                    <p>
                      {session.category} · {session.words} words ·{' '}
                      {formatTime(session.duration || 0)}
                    </p>
                    <span>
                      {new Date(session.createdAt).toLocaleString()}
                    </span>
                  </div>

                  <div className="speaking-history-actions">
                    <button
                      onClick={() => openSession(session)}
                      title="Open transcript"
                      aria-label="Open transcript"
                    >
                      <FileText size={16} />
                    </button>

                    <button
                      onClick={() => deleteSession(session.id)}
                      title="Delete session"
                      aria-label="Delete session"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
    </div>
  )
}

export default SpeakingStudio