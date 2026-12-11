
import { useEffect, useState } from 'react'
import DashboardSidebar from '../components/DashboardSidebar'
import {
  saveWritingSession,
  getWritingSessions,
  deleteWritingSession,
} from '../services/writingService'

import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Clock3,
  FileText,
  Lightbulb,
  Pause,
  PenLine,
  Play,
  RotateCcw,
  Save,
  Sparkles,
  Target,
  Trash2,
  Type,
} from 'lucide-react'

import './WritingStudio.css'

const writingTopics = [
  // DAILY LIFE — 20 TOPICS
  { category: 'Daily Life', title: 'A Day I Will Always Remember', description: 'Describe a memorable day and explain why it matters to you.' },
  { category: 'Daily Life', title: 'My Perfect Morning Routine', description: 'Describe how you would like to start your ideal day.' },
  { category: 'Daily Life', title: 'A Person Who Inspires Me', description: 'Write about someone who motivates you and what you learn from them.' },
  { category: 'Daily Life', title: 'My Favourite Childhood Memory', description: 'Take the reader back to a special moment from your childhood.' },
  { category: 'Daily Life', title: 'How I Spend My Weekends', description: 'Describe your weekend activities and how you relax.' },
  { category: 'Daily Life', title: 'The Best Advice I Have Ever Received', description: 'Explain the advice, who gave it to you and how it influenced you.' },
  { category: 'Daily Life', title: 'My Favourite Place', description: 'Describe a place where you feel happy, peaceful or comfortable.' },
  { category: 'Daily Life', title: 'A Typical Day in My Life', description: 'Explain how you spend your day from morning until night.' },
  { category: 'Daily Life', title: 'My Favourite Festival', description: 'Describe how you celebrate your favourite festival and why you enjoy it.' },
  { category: 'Daily Life', title: 'A Memorable Journey', description: 'Write about a journey that gave you unforgettable experiences.' },
  { category: 'Daily Life', title: 'The Role of Family in My Life', description: 'Explain how your family supports and influences you.' },
  { category: 'Daily Life', title: 'My Favourite Food', description: 'Describe your favourite food, its taste and why you love it.' },
  { category: 'Daily Life', title: 'An Unexpected Surprise', description: 'Write about a surprise that made you happy or changed your day.' },
  { category: 'Daily Life', title: 'A Friendship I Value', description: 'Describe a meaningful friendship and what makes it special.' },
  { category: 'Daily Life', title: 'The Most Beautiful Place I Have Visited', description: 'Describe the place, its atmosphere and your experience there.' },
  { category: 'Daily Life', title: 'My Favourite Season', description: 'Explain which season you enjoy most and what makes it special.' },
  { category: 'Daily Life', title: 'A Day Without Technology', description: 'Imagine spending an entire day without digital devices.' },
  { category: 'Daily Life', title: 'Something That Makes Me Happy', description: 'Describe the simple things that bring happiness to your life.' },
  { category: 'Daily Life', title: 'A Challenge in My Daily Routine', description: 'Discuss a daily challenge and how you deal with it.' },
  { category: 'Daily Life', title: 'If I Could Change One Thing About My Daily Life', description: 'Explain what you would change and how it would improve your life.' },

  // PERSONAL GROWTH — 20 TOPICS
  { category: 'Personal Growth', title: 'The Person I Want to Become', description: 'Write about your future goals and the person you hope to become.' },
  { category: 'Personal Growth', title: 'Five Things I Want to Achieve in Life', description: 'Describe five meaningful goals and why they matter to you.' },
  { category: 'Personal Growth', title: 'Why Self-Confidence Matters', description: 'Explain how confidence can influence personal and professional growth.' },
  { category: 'Personal Growth', title: 'Learning from My Mistakes', description: 'Discuss how mistakes can become valuable learning experiences.' },
  { category: 'Personal Growth', title: 'How to Overcome Fear', description: 'Share practical ways people can face their fears.' },
  { category: 'Personal Growth', title: 'The Importance of Being Independent', description: 'Write about independence and taking responsibility for your decisions.' },
  { category: 'Personal Growth', title: 'How to Develop a Positive Mindset', description: 'Discuss habits that help people maintain a positive outlook.' },
  { category: 'Personal Growth', title: 'The Power of Self-Discipline', description: 'Explain why discipline is important for achieving long-term goals.' },
  { category: 'Personal Growth', title: 'Why Stepping Outside Your Comfort Zone Matters', description: 'Describe how trying unfamiliar things can help people grow.' },
  { category: 'Personal Growth', title: 'How I Handle Failure', description: 'Explain how you respond to setbacks and learn from them.' },
  { category: 'Personal Growth', title: 'The Importance of Patience', description: 'Discuss why patience is valuable in personal and professional life.' },
  { category: 'Personal Growth', title: 'How to Build Better Habits', description: 'Describe practical ways to develop habits that support your goals.' },
  { category: 'Personal Growth', title: 'Why Comparing Yourself to Others Is Harmful', description: 'Explore how comparison affects confidence and personal growth.' },
  { category: 'Personal Growth', title: 'The Value of Accepting Criticism', description: 'Explain how constructive feedback can help you improve.' },
  { category: 'Personal Growth', title: 'How to Stay Motivated During Difficult Times', description: 'Share strategies for staying focused when life becomes challenging.' },
  { category: 'Personal Growth', title: 'The Importance of Knowing Yourself', description: 'Discuss self-awareness, strengths, weaknesses and personal values.' },
  { category: 'Personal Growth', title: 'Why Consistency Is More Important Than Motivation', description: 'Explain how consistent effort helps achieve meaningful results.' },
  { category: 'Personal Growth', title: 'How to Become Emotionally Strong', description: 'Discuss ways to understand and manage your emotions.' },
  { category: 'Personal Growth', title: 'The Importance of Setting Goals', description: 'Explain how clear goals provide direction and purpose.' },
  { category: 'Personal Growth', title: 'What Does Personal Success Mean to Me?', description: 'Describe your own definition of success and what it takes to achieve it.' },

  // TECHNOLOGY — 20 TOPICS
  { category: 'Technology', title: 'How Artificial Intelligence Is Changing Our Lives', description: 'Explore how AI is transforming education, work and everyday activities.' },
  { category: 'Technology', title: 'A World Without the Internet', description: 'Imagine how communication, education and entertainment would change.' },
  { category: 'Technology', title: 'Are Smartphones Making Us Less Social?', description: 'Discuss the positive and negative effects of smartphone usage.' },
  { category: 'Technology', title: 'The Future of Technology', description: 'Predict how technology might change the world in the next 20 years.' },
  { category: 'Technology', title: 'Should Children Have Their Own Smartphones?', description: 'Present arguments for and against children using smartphones.' },
  { category: 'Technology', title: 'How Social Media Influences Young People', description: 'Discuss the impact of social media on habits, relationships and confidence.' },
  { category: 'Technology', title: 'Can AI Replace Human Intelligence?', description: 'Compare artificial intelligence with human creativity, reasoning and emotions.' },
  { category: 'Technology', title: 'The Advantages and Disadvantages of Online Shopping', description: 'Discuss how online shopping has changed consumer behaviour.' },
  { category: 'Technology', title: 'How Technology Is Transforming Education', description: 'Explore the role of digital tools in modern learning.' },
  { category: 'Technology', title: 'Are We Becoming Too Dependent on Technology?', description: 'Discuss the benefits and risks of relying heavily on technology.' },
  { category: 'Technology', title: 'The Future of Robots in Everyday Life', description: 'Imagine how robots might support people at home and work.' },
  { category: 'Technology', title: 'The Importance of Cybersecurity', description: 'Explain why protecting personal information online is essential.' },
  { category: 'Technology', title: 'How Technology Has Changed Communication', description: 'Compare traditional communication with modern digital communication.' },
  { category: 'Technology', title: 'Can Technology Make Healthcare Better?', description: 'Discuss how digital tools can improve healthcare services.' },
  { category: 'Technology', title: 'The Impact of Video Games on Young People', description: 'Explore the positive and negative effects of gaming.' },
  { category: 'Technology', title: 'Will Self-Driving Cars Become Common?', description: 'Discuss the possibilities and challenges of autonomous vehicles.' },
  { category: 'Technology', title: 'The Role of Technology in Protecting the Environment', description: 'Describe technologies that can help reduce environmental damage.' },
  { category: 'Technology', title: 'Should People Trust AI-Generated Information?', description: 'Discuss the importance of accuracy, verification and responsible AI use.' },
  { category: 'Technology', title: 'How Smartphones Have Changed Our Lifestyle', description: 'Explore how smartphones influence work, entertainment and relationships.' },
  { category: 'Technology', title: 'The Importance of Digital Literacy', description: 'Explain why everyone should understand how to use technology responsibly.' },

  // EDUCATION — 20 TOPICS
  { category: 'Education', title: 'Is Learning Outside the Classroom Important?', description: 'Explain the value of practical learning and real-world experiences.' },
  { category: 'Education', title: 'The Importance of Learning English', description: 'Discuss how English can create educational and career opportunities.' },
  { category: 'Education', title: 'Online Learning vs Classroom Learning', description: 'Compare both learning methods and explain which you prefer.' },
  { category: 'Education', title: 'Should Schools Teach Financial Literacy?', description: 'Explain why students should understand saving, budgeting and money.' },
  { category: 'Education', title: 'The Role of Teachers in Shaping Society', description: 'Write about how teachers influence students and communities.' },
  { category: 'Education', title: 'Is a College Degree Enough to Build a Career?', description: 'Discuss the importance of skills, experience and formal education.' },
  { category: 'Education', title: 'Why Practical Knowledge Matters', description: 'Explain why applying knowledge is as important as understanding theory.' },
  { category: 'Education', title: 'Should Students Be Allowed to Choose Their Subjects?', description: 'Discuss the benefits and limitations of student choice.' },
  { category: 'Education', title: 'The Importance of Reading Books', description: 'Explore how reading develops knowledge, vocabulary and imagination.' },
  { category: 'Education', title: 'Are Examinations the Best Way to Evaluate Students?', description: 'Discuss alternative ways to measure student learning.' },
  { category: 'Education', title: 'How Can Students Improve Their Concentration?', description: 'Suggest habits and techniques that support focused learning.' },
  { category: 'Education', title: 'The Benefits of Learning a Second Language', description: 'Explain how learning another language can broaden opportunities.' },
  { category: 'Education', title: 'Why Every Student Should Learn Computer Skills', description: 'Discuss the importance of digital and technical knowledge.' },
  { category: 'Education', title: 'The Importance of Extracurricular Activities', description: 'Explain how activities outside academics support student development.' },
  { category: 'Education', title: 'How Can Education Reduce Poverty?', description: 'Explore the connection between education and economic opportunities.' },
  { category: 'Education', title: 'Should Attendance Be Compulsory in Colleges?', description: 'Present arguments for and against mandatory attendance.' },
  { category: 'Education', title: 'The Importance of Asking Questions', description: 'Discuss how curiosity and questioning improve understanding.' },
  { category: 'Education', title: 'How Can Students Manage Academic Pressure?', description: 'Suggest ways to balance studies, expectations and personal well-being.' },
  { category: 'Education', title: 'The Role of Technology in Modern Classrooms', description: 'Explain how digital resources can support teachers and students.' },
  { category: 'Education', title: 'What Makes Someone a Lifelong Learner?', description: 'Describe the mindset and habits needed to keep learning throughout life.' },

  // COMMUNICATION — 20 TOPICS
  { category: 'Communication', title: 'The Importance of Good Communication', description: 'Explain how communication helps people in personal and professional life.' },
  { category: 'Communication', title: 'How to Become a Better Listener', description: 'Describe habits that help people listen carefully and understand others.' },
  { category: 'Communication', title: 'The Art of Expressing Your Thoughts', description: 'Explore how to communicate ideas clearly and confidently.' },
  { category: 'Communication', title: 'Why Public Speaking Is an Important Skill', description: 'Discuss the benefits of speaking confidently in front of others.' },
  { category: 'Communication', title: 'How to Handle Difficult Conversations', description: 'Explain how to communicate respectfully during disagreements.' },
  { category: 'Communication', title: 'The Difference Between Hearing and Listening', description: 'Explore why active listening is more than simply hearing sounds.' },
  { category: 'Communication', title: 'How to Start a Conversation with Strangers', description: 'Share practical ways to begin conversations with unfamiliar people.' },
  { category: 'Communication', title: 'Why Body Language Matters', description: 'Explain how facial expressions, gestures and posture communicate messages.' },
  { category: 'Communication', title: 'How to Improve English Speaking Skills', description: 'Suggest daily activities that can improve spoken English.' },
  { category: 'Communication', title: 'The Importance of Asking the Right Questions', description: 'Discuss how thoughtful questions lead to better conversations.' },
  { category: 'Communication', title: 'How to Communicate with Confidence', description: 'Describe ways to express ideas without unnecessary hesitation.' },
  { category: 'Communication', title: 'The Role of Communication in Relationships', description: 'Explain how honest communication builds trust and understanding.' },
  { category: 'Communication', title: 'Why Empathy Is Important in Communication', description: 'Discuss how understanding other perspectives improves conversations.' },
  { category: 'Communication', title: 'How to Give and Receive Feedback', description: 'Explain how to share feedback respectfully and respond constructively.' },
  { category: 'Communication', title: 'The Importance of Clear Writing', description: 'Explore how organized writing helps people communicate effectively.' },
  { category: 'Communication', title: 'How to Overcome the Fear of Speaking English', description: 'Share practical methods to become more comfortable speaking English.' },
  { category: 'Communication', title: 'Formal Communication vs Informal Communication', description: 'Compare communication styles and explain when each is appropriate.' },
  { category: 'Communication', title: 'How to Disagree Without Being Disrespectful', description: 'Describe ways to express different opinions politely.' },
  { category: 'Communication', title: 'The Importance of Storytelling', description: 'Explain how stories help people share ideas and connect with others.' },
  { category: 'Communication', title: 'How to Communicate Effectively in a Team', description: 'Discuss the communication habits that make teamwork successful.' },

  // SOCIETY — 20 TOPICS
  { category: 'Society', title: 'What Makes a Good Society?', description: 'Describe the values and behaviours that make communities better.' },
  { category: 'Society', title: 'The Importance of Helping Others', description: 'Explain how kindness and community support can make a difference.' },
  { category: 'Society', title: 'Should Everyone Have Equal Opportunities?', description: 'Discuss equality and access to education and employment.' },
  { category: 'Society', title: 'The Impact of Population Growth', description: 'Explore how population growth affects cities, resources and the environment.' },
  { category: 'Society', title: 'Why Respecting Differences Matters', description: 'Write about accepting different opinions, backgrounds and perspectives.' },
  { category: 'Society', title: 'The Role of Young People in Nation Building', description: "Explain how young people can contribute to their country's future." } ,
  { category: 'Society', title: 'The Importance of Education for Everyone', description: 'Discuss why access to education benefits individuals and communities.' },
  { category: 'Society', title: 'How Can We Reduce Poverty?', description: 'Explore practical approaches to reducing poverty in society.' },
  { category: 'Society', title: 'The Importance of Gender Equality', description: 'Discuss equal rights and opportunities for all people.' },
  { category: 'Society', title: 'How Social Media Shapes Society', description: 'Explore how social platforms influence opinions and communities.' },
  { category: 'Society', title: 'Why Should We Respect Public Property?', description: 'Explain how caring for shared spaces benefits everyone.' },
  { category: 'Society', title: 'The Importance of Volunteering', description: 'Discuss how volunteering can improve communities and develop individuals.' },
  { category: 'Society', title: 'How Can Young People Become Responsible Citizens?', description: 'Describe the responsibilities young people have towards society.' },
  { category: 'Society', title: 'The Problem of Unemployment', description: 'Explore the causes and effects of unemployment and possible solutions.' },
  { category: 'Society', title: 'Why Is Road Safety Everyone’s Responsibility?', description: 'Explain how responsible behaviour can prevent road accidents.' },
  { category: 'Society', title: 'The Importance of Preserving Cultural Traditions', description: 'Discuss why traditions and cultural heritage should be protected.' },
  { category: 'Society', title: 'How Can Communities Support Older People?', description: 'Suggest ways to make communities more supportive of elderly people.' },
  { category: 'Society', title: 'The Impact of Urbanization', description: 'Discuss how growing cities affect housing, transport and daily life.' },
  { category: 'Society', title: 'Why Should Everyone Follow Rules?', description: 'Explain how laws and social rules help communities function.' },
  { category: 'Society', title: 'What Does Being a Responsible Citizen Mean?', description: 'Describe the qualities and actions of a responsible citizen.' },

  // CREATIVITY — 20 TOPICS
  { category: 'Creativity', title: 'If I Could Travel Anywhere', description: 'Describe where you would go, what you would explore and why.' },
  { category: 'Creativity', title: 'If I Could Have One Superpower', description: 'Imagine having a superpower and explain how you would use it.' },
  { category: 'Creativity', title: 'A Letter to My Future Self', description: 'Write a letter to yourself ten years from today.' },
  { category: 'Creativity', title: 'If I Could Invent Something', description: 'Describe an invention that could solve an everyday problem.' },
  { category: 'Creativity', title: 'A World Where Everyone Tells the Truth', description: 'Imagine how relationships and society would change.' },
  { category: 'Creativity', title: 'If I Could Live in Any Historical Period', description: 'Choose a period in history and explain why you would visit it.' },
  { category: 'Creativity', title: 'If Animals Could Talk', description: 'Imagine what animals might say about humans and the world.' },
  { category: 'Creativity', title: 'A Journey to Another Planet', description: 'Describe an imaginary trip to a planet beyond Earth.' },
  { category: 'Creativity', title: 'If I Woke Up with a Million Dollars', description: 'Imagine how you would use the money and why.' },
  { category: 'Creativity', title: 'A World Without Rules', description: 'Imagine how people would live in a world without rules.' },
  { category: 'Creativity', title: 'If I Could Meet My Favourite Historical Figure', description: 'Describe whom you would meet and what you would ask them.' },
  { category: 'Creativity', title: 'The Secret Life of an Everyday Object', description: 'Write a creative story from the perspective of an ordinary object.' },
  { category: 'Creativity', title: 'If I Could Create My Own Country', description: 'Describe its laws, culture, environment and way of life.' },
  { category: 'Creativity', title: 'A City in the Clouds', description: 'Imagine a futuristic city floating above the Earth.' },
  { category: 'Creativity', title: 'If I Could Pause Time', description: 'Explain what you would do if you could stop time temporarily.' },
  { category: 'Creativity', title: 'A Conversation with My Future Self', description: 'Imagine meeting your future self and discussing life.' },
  { category: 'Creativity', title: 'If Dreams Could Become Reality', description: 'Describe how the world might change if dreams came true.' },
  { category: 'Creativity', title: 'The Last Human on Earth', description: 'Write a fictional story about being the last person alive.' },
  { category: 'Creativity', title: 'If I Could Change One Event in History', description: 'Choose a historical event and imagine a different outcome.' },
  { category: 'Creativity', title: 'A World Where Nobody Needs to Sleep', description: 'Imagine how society and daily routines would change.' },

  // LIFESTYLE — 20 TOPICS
  { category: 'Lifestyle', title: 'Small Habits That Make a Big Difference', description: 'Discuss simple habits that can improve everyday life.' },
  { category: 'Lifestyle', title: 'The Importance of a Healthy Lifestyle', description: 'Write about physical activity, food, sleep and daily routines.' },
  { category: 'Lifestyle', title: 'Why Time Management Is Important', description: 'Explain how planning and prioritising can improve productivity.' },
  { category: 'Lifestyle', title: 'Is Travelling the Best Way to Learn?', description: 'Explore how visiting new places can teach people about the world.' },
  { category: 'Lifestyle', title: 'The Benefits of Reading Every Day', description: 'Discuss how reading improves knowledge, imagination and communication.' },
  { category: 'Lifestyle', title: 'Finding a Balance Between Work and Personal Life', description: 'Explain why balance matters and how people can achieve it.' },
  { category: 'Lifestyle', title: 'The Importance of Getting Enough Sleep', description: 'Explain how sleep affects energy, concentration and daily performance.' },
  { category: 'Lifestyle', title: 'Why Exercise Should Be Part of Our Routine', description: 'Discuss the benefits of regular physical activity.' },
  { category: 'Lifestyle', title: 'Minimalism: Living with Less', description: 'Explore how owning fewer things can influence lifestyle and priorities.' },
  { category: 'Lifestyle', title: 'The Benefits of Spending Time in Nature', description: 'Describe how nature can improve relaxation and well-being.' },
  { category: 'Lifestyle', title: 'How to Create a Productive Daily Schedule', description: 'Explain how to organize daily activities effectively.' },
  { category: 'Lifestyle', title: 'The Importance of Eating Healthy Food', description: 'Discuss how food choices influence everyday health and energy.' },
  { category: 'Lifestyle', title: 'Why Everyone Needs a Hobby', description: 'Explore how hobbies support creativity and relaxation.' },
  { category: 'Lifestyle', title: 'The Benefits of Waking Up Early', description: 'Discuss how an early start can influence daily productivity.' },
  { category: 'Lifestyle', title: 'How to Reduce Screen Time', description: 'Suggest practical ways to develop healthier digital habits.' },
  { category: 'Lifestyle', title: 'The Importance of Personal Finance', description: 'Explain why budgeting, saving and planning money matter.' },
  { category: 'Lifestyle', title: 'Living in a City vs Living in a Village', description: 'Compare the lifestyle, opportunities and challenges of both.' },
  { category: 'Lifestyle', title: 'Why Taking Breaks Improves Productivity', description: 'Explain how rest can improve concentration and performance.' },
  { category: 'Lifestyle', title: 'The Benefits of Keeping a Journal', description: 'Discuss how writing regularly can support reflection and self-expression.' },
  { category: 'Lifestyle', title: 'How to Build a Balanced Lifestyle', description: 'Describe how to balance responsibilities, relationships and personal interests.' },

  // ENVIRONMENT — 20 TOPICS
  { category: 'Environment', title: 'How Can We Protect Our Planet?', description: 'Suggest practical actions individuals can take to protect the environment.' },
  { category: 'Environment', title: 'The Importance of Saving Water', description: 'Explain why water conservation is essential for future generations.' },
  { category: 'Environment', title: 'Climate Change and Its Effects', description: 'Discuss how climate change affects people, animals and nature.' },
  { category: 'Environment', title: 'Why Should We Plant More Trees?', description: 'Explore the environmental benefits of trees and forests.' },
  { category: 'Environment', title: 'Can Technology Help Save the Environment?', description: 'Discuss technologies that can reduce pollution and waste.' },
  { category: 'Environment', title: 'The Problem of Plastic Pollution', description: 'Explain how plastic waste harms ecosystems and what can be done.' },
  { category: 'Environment', title: 'The Importance of Renewable Energy', description: 'Discuss how solar, wind and other renewable sources can support the future.' },
  { category: 'Environment', title: 'How Can Students Protect the Environment?', description: 'Suggest practical environmental activities students can follow.' },
  { category: 'Environment', title: 'The Causes and Effects of Air Pollution', description: 'Explore the sources of air pollution and their consequences.' },
  { category: 'Environment', title: 'Why Is Wildlife Conservation Important?', description: 'Explain why protecting animals and their habitats matters.' },
  { category: 'Environment', title: 'The Importance of Recycling', description: 'Discuss how recycling reduces waste and saves resources.' },
  { category: 'Environment', title: 'How Can We Reduce Food Waste?', description: 'Suggest ways households and communities can avoid wasting food.' },
  { category: 'Environment', title: 'The Future of Electric Vehicles', description: 'Explore how electric vehicles could influence transportation and pollution.' },
  { category: 'Environment', title: 'Why Should We Protect Oceans?', description: 'Discuss the importance of oceans and marine ecosystems.' },
  { category: 'Environment', title: 'The Effects of Deforestation', description: 'Explain how cutting down forests affects the environment.' },
  { category: 'Environment', title: 'How Can Cities Become Greener?', description: 'Suggest ways to create cleaner, more sustainable cities.' },
  { category: 'Environment', title: 'The Importance of Clean Drinking Water', description: 'Explain why safe drinking water is essential for communities.' },
  { category: 'Environment', title: 'Can Individual Actions Make a Difference?', description: 'Discuss how everyday environmental choices can create wider change.' },
  { category: 'Environment', title: 'The Problem of Noise Pollution', description: 'Explore the sources and effects of excessive noise.' },
  { category: 'Environment', title: 'What Will Our Planet Look Like in 100 Years?', description: 'Imagine possible environmental changes over the next century.' },

  // CAREER — 20 TOPICS
  { category: 'Career', title: 'My Dream Career', description: 'Describe your ideal career and the steps needed to achieve it.' },
  { category: 'Career', title: 'Skills Every Student Should Learn', description: 'Identify important technical and interpersonal skills for students.' },
  { category: 'Career', title: 'Why Teamwork Matters in the Workplace', description: 'Explain how collaboration helps teams achieve their goals.' },
  { category: 'Career', title: 'The Importance of a Good First Impression', description: 'Discuss how people can create positive first impressions.' },
  { category: 'Career', title: 'Is Working from Home Better Than Working in an Office?', description: 'Compare remote work and office work.' },
  { category: 'Career', title: 'How to Prepare for a Job Interview', description: 'Describe the steps that help candidates prepare confidently.' },
  { category: 'Career', title: 'The Importance of Networking', description: 'Explain how professional relationships can create career opportunities.' },
  { category: 'Career', title: 'Why Communication Skills Matter at Work', description: 'Discuss how clear communication improves professional relationships.' },
  { category: 'Career', title: 'How to Build a Strong Resume', description: 'Describe the important elements of an effective resume.' },
  { category: 'Career', title: 'The Importance of Internships for Students', description: 'Explain how internships help students gain practical experience.' },
  { category: 'Career', title: 'Should You Choose Passion or Salary?', description: 'Discuss the factors to consider when choosing a career.' },
  { category: 'Career', title: 'How to Handle Workplace Challenges', description: 'Suggest ways to deal with professional difficulties.' },
  { category: 'Career', title: 'The Importance of Leadership Skills', description: 'Explain how leadership helps individuals and teams succeed.' },
  { category: 'Career', title: 'How to Become a Better Team Player', description: 'Describe behaviours that support successful collaboration.' },
  { category: 'Career', title: 'The Future of Jobs in the Age of AI', description: 'Explore how artificial intelligence may change careers and workplaces.' },
  { category: 'Career', title: 'Why Continuous Learning Matters in a Career', description: 'Discuss why professionals should keep updating their skills.' },
  { category: 'Career', title: 'The Importance of Professional Ethics', description: 'Explain why honesty, responsibility and integrity matter at work.' },
  { category: 'Career', title: 'How to Deal with Workplace Stress', description: 'Suggest practical approaches to managing professional pressure.' },
  { category: 'Career', title: 'Entrepreneurship vs Employment', description: 'Compare starting a business with working for an organization.' },
  { category: 'Career', title: 'Where Do I See Myself in Five Years?', description: 'Describe your professional goals and plans for the future.' },

  // OPINION AND DEBATE — 20 TOPICS
  { category: 'Opinion', title: 'Is Money More Important Than Happiness?', description: 'Present your perspective and support it with examples.' },
  { category: 'Opinion', title: 'Do Exams Really Measure Intelligence?', description: 'Discuss the strengths and limitations of examinations.' },
  { category: 'Opinion', title: 'Is Failure the First Step Towards Success?', description: 'Explore how setbacks can contribute to personal growth.' },
  { category: 'Opinion', title: 'Should Everyone Learn to Code?', description: 'Discuss the relevance of programming skills in modern society.' },
  { category: 'Opinion', title: 'Does Success Require Hard Work or Smart Work?', description: 'Compare both approaches and explain your viewpoint.' },
  { category: 'Opinion', title: 'Can Social Media Be a Positive Influence?', description: 'Discuss how social media can be used constructively.' },
  { category: 'Opinion', title: 'Is Experience More Important Than Education?', description: 'Present arguments about the value of practical experience and formal education.' },
  { category: 'Opinion', title: 'Should College Education Be Free?', description: 'Discuss the advantages and disadvantages of free higher education.' },
  { category: 'Opinion', title: 'Is Competition Good for Personal Growth?', description: 'Explore how competition can motivate or discourage people.' },
  { category: 'Opinion', title: 'Should Artificial Intelligence Have Limits?', description: 'Discuss the need for responsible AI development and regulation.' },
  { category: 'Opinion', title: 'Is Honesty Always the Best Policy?', description: 'Explore whether honesty is appropriate in every situation.' },
  { category: 'Opinion', title: 'Does Technology Bring People Closer or Push Them Apart?', description: 'Present arguments about technology and human relationships.' },
  { category: 'Opinion', title: 'Should Students Work Part-Time While Studying?', description: 'Discuss the benefits and challenges of working during education.' },
  { category: 'Opinion', title: 'Is Travelling More Valuable Than Buying Expensive Things?', description: 'Compare experiences with material possessions.' },
  { category: 'Opinion', title: 'Should Everyone Have the Right to Work Remotely?', description: 'Discuss the benefits and limitations of remote work.' },
  { category: 'Opinion', title: 'Is Privacy More Important Than Convenience?', description: 'Explore the balance between personal privacy and modern technology.' },
  { category: 'Opinion', title: 'Can Money Buy a Good Education?', description: 'Discuss the relationship between wealth and educational opportunities.' },
  { category: 'Opinion', title: 'Should School Uniforms Be Compulsory?', description: 'Present arguments for and against school uniforms.' },
  { category: 'Opinion', title: 'Is It Better to Be a Leader or a Follower?', description: 'Compare the qualities and responsibilities of both roles.' },
  { category: 'Opinion', title: 'What Matters More: Talent or Practice?', description: 'Discuss the role of natural ability and consistent effort in success.' },
]
function shuffleTopics(topics) {
  const shuffled = [...topics]

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }

  return shuffled
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60

  return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`
}

function WritingStudio() {
  const [topic, setTopic] = useState(writingTopics[0])
  const [remainingTopics, setRemainingTopics] = useState(() => shuffleTopics(writingTopics.slice(1)))
  const [usedTopicCount, setUsedTopicCount] = useState(1)
  const [writing, setWriting] = useState('')
  const [target, setTarget] = useState(200)
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [history, setHistory] = useState([])
  const [writingLoading, setWritingLoading] = useState(true)
  const [message, setMessage] = useState('')

  const words = writing.trim() ? writing.trim().split(/\s+/).length : 0
  const characters = writing.length
  const sentences = writing.trim()
    ? writing.split(/[.!?]+/).filter((sentence) => sentence.trim()).length
    : 0

  const progress = Math.min((words / target) * 100, 100)

  useEffect(() => {
  async function loadWritingHistory() {
    try {
      const sessions = await getWritingSessions()

      const formattedSessions = sessions.map((session) => ({
        id: session.id,
        title: session.topic_title,
        category: session.category,
        content: session.content,
        words: Number(session.word_count) || 0,
        duration: Number(session.duration_seconds) || 0,
        date: new Date(session.created_at).toLocaleString(),
      }))

      setHistory(formattedSessions)
    } catch (error) {
      setMessage(error.message || 'Unable to load writing history.')
    } finally {
      setWritingLoading(false)
    }
  }

  loadWritingHistory()
}, [])

  useEffect(() => {
    if (!isRunning) return undefined

    const interval = window.setInterval(() => {
      setSeconds((current) => current + 1)
    }, 1000)

    return () => window.clearInterval(interval)
  }, [isRunning])

  function generateTopic() {
  let nextTopic
  let updatedTopics

  if (remainingTopics.length > 0) {
    // Select the next unused topic.
    nextTopic = remainingTopics[0]
    updatedTopics = remainingTopics.slice(1)

    setUsedTopicCount((count) => count + 1)
  } else {
    // All topics have been used. Start a new shuffled round.
    const newRound = shuffleTopics(
      writingTopics.filter((item) => item.title !== topic.title)
    )

    nextTopic = newRound[0]
    updatedTopics = newRound.slice(1)

    setUsedTopicCount(1)
  }

  setTopic(nextTopic)
  setRemainingTopics(updatedTopics)
  setMessage('')
}

  async function saveWriting() {
    if (!writing.trim()) {
      setMessage('Please write something before saving.')
      return
    }

    try {
      const savedSession = await saveWritingSession({
        topicTitle: topic.title,
        category: topic.category,
        content: writing,
        wordCount: words,
        sentenceCount: writing
          .split(/[.!?]+/)
          .filter((sentence) => sentence.trim()).length,
        durationSeconds: seconds,
      })

      const formattedSession = {
        id: savedSession.id,
        title: savedSession.topic_title,
        category: savedSession.category,
        content: savedSession.content,
        words: Number(savedSession.word_count) || 0,
        duration: Number(savedSession.duration_seconds) || 0,
        date: new Date(savedSession.created_at).toLocaleString(),
      }

      setHistory((current) => [formattedSession, ...current])
      setMessage('Your writing session has been saved.')
    } catch (error) {
      setMessage(error.message || 'Unable to save writing session.')
    }
  }

  function loadSession(session) {
    setTopic({
      title: session.title,
      category: session.category,
      description: 'Continue editing your saved writing practice.',
    })
    setWriting(session.content)
    setSeconds(session.duration)
    setIsRunning(false)
    setMessage('Saved writing loaded successfully.')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function deleteSession(id) {
    try {
      await deleteWritingSession(id)

      setHistory((current) =>
        current.filter((session) => session.id !== id)
      )

      setMessage('Writing session deleted successfully.')
    } catch (error) {
      setMessage(error.message || 'Unable to delete writing session.')
    }
  }

  function resetTimer() {
    setIsRunning(false)
    setSeconds(0)
  }

  function clearEditor() {
    if (!writing.trim()) return

    const confirmed = window.confirm(
      'Are you sure you want to clear your writing?',
    )

    if (confirmed) {
      setWriting('')
      setMessage('')
    }
  }

  return (
    
    <div className="dashboard-page">
      <DashboardSidebar />
      <div className="writing-page">
      <main className="writing-container">
        <section className="writing-heading">
          <div>
            <p className="writing-eyebrow">YOUR PERSONAL LEARNING SPACE</p>
            <h1>Writing Studio</h1>
            <p>
              Turn your thoughts into words. Practise regularly and become a
              more confident writer.
            </p>
          </div>

          <div className="writing-heading-icon">
            <BookOpen size={35} strokeWidth={1.5} />
          </div>
        </section>

        <section className="writing-topic-card">
          <div className="writing-topic-content">
            <div className="writing-topic-label">
              <Lightbulb size={17} />
              <span>{topic.category} · TODAY'S WRITING TOPIC</span>
            </div>

            <h2>{topic.title}</h2>
            <p>{topic.description}</p>
          </div>

          <button
            type="button"
            className="writing-generate-button"
            onClick={generateTopic}
          >
            <Sparkles size={17} />
            Generate topic
          </button>
        </section>

        <section className="writing-stats">
          <div className="writing-stat-card">
            <div className="writing-stat-icon">
              <Type size={20} />
            </div>
            <div>
              <strong>{words}</strong>
              <span>Words written</span>
            </div>
          </div>

          <div className="writing-stat-card">
            <div className="writing-stat-icon">
              <FileText size={20} />
            </div>
            <div>
              <strong>{characters}</strong>
              <span>Characters</span>
            </div>
          </div>

          <div className="writing-stat-card">
            <div className="writing-stat-icon">
              <BookOpen size={20} />
            </div>
            <div>
              <strong>{sentences}</strong>
              <span>Sentences</span>
            </div>
          </div>

          <div className="writing-stat-card">
            <div className="writing-stat-icon">
              <Clock3 size={20} />
            </div>
            <div>
              <strong>{formatTime(seconds)}</strong>
              <span>Time spent</span>
            </div>
          </div>
        </section>

        <section className="writing-workspace">
          <div className="writing-editor-panel">
            <div className="writing-editor-heading">
              <div>
                <h2>Your writing space</h2>
                <p>Take your time. Express your ideas freely.</p>
              </div>

              <button
                type="button"
                className="writing-clear-button"
                onClick={clearEditor}
                disabled={!writing}
              >
                <Trash2 size={15} />
                Clear
              </button>
            </div>

            <textarea
              className="writing-textarea"
              value={writing}
              onChange={(event) => {
                setWriting(event.target.value)
                setMessage('')
              }}
              placeholder="Start writing your thoughts here...

Try to write naturally. Don't worry about making mistakes. The goal is to practise and improve."
              aria-label="Your writing practice"
              spellCheck="true"
            />

            <div className="writing-editor-footer">
              <span>{words} words</span>
              <span>Keep writing. You're making progress.</span>
            </div>
          </div>

          <aside className="writing-tools-panel">
            <div className="writing-tool-section">
              <div className="writing-tool-title">
                <Clock3 size={19} />
                <h3>Practice timer</h3>
              </div>

              <div className="writing-timer">{formatTime(seconds)}</div>

              <p className="writing-tool-description">
                Track the time you spend practising.
              </p>

              <div className="writing-timer-actions">
                <button
                  type="button"
                  className="writing-primary-button"
                  onClick={() => setIsRunning((current) => !current)}
                >
                  {isRunning ? <Pause size={16} /> : <Play size={16} />}
                  {isRunning ? 'Pause' : 'Start'}
                </button>

                <button
                  type="button"
                  className="writing-reset-button"
                  onClick={resetTimer}
                  aria-label="Reset timer"
                  title="Reset timer"
                >
                  <RotateCcw size={17} />
                </button>
              </div>
            </div>

            <div className="writing-tool-divider" />

            <div className="writing-tool-section">
              <div className="writing-tool-title">
                <Target size={19} />
                <h3>Writing goal</h3>
              </div>

              <label className="writing-goal-label" htmlFor="writing-target">
                Target number of words
              </label>

              <select
                id="writing-target"
                className="writing-goal-select"
                value={target}
                onChange={(event) => setTarget(Number(event.target.value))}
              >
                <option value={100}>100 words</option>
                <option value={200}>200 words</option>
                <option value={300}>300 words</option>
                <option value={500}>500 words</option>
                <option value={750}>750 words</option>
                <option value={1000}>1000 words</option>
              </select>

              <div className="writing-goal-progress">
                <div className="writing-goal-progress-heading">
                  <span>Your progress</span>
                  <strong>{Math.round(progress)}%</strong>
                </div>

                <div className="writing-goal-track">
                  <div
                    className="writing-goal-fill"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <p>{words} of {target} words completed</p>
              </div>
            </div>

            <div className="writing-tool-divider" />

            <div className="writing-tool-section writing-review-note">
              <div className="writing-tool-title">
                <Sparkles size={19} />
                <h3>Writing feedback</h3>
              </div>
              <p>
                AI-powered grammar checks, spelling suggestions and writing
                feedback will be available when the backend is connected.
              </p>
              <span className="writing-coming-soon">
                <Sparkles size={13} />
                Coming soon
              </span>
            </div>
          </aside>
        </section>

        <div className="writing-save-row">
          <div className="writing-message" role="status">
            {message && (
              <>
                <Check size={16} />
                <span>{message}</span>
              </>
            )}
          </div>

          <button
            type="button"
            className="writing-save-button"
            onClick={saveWriting}
          >
            <Save size={17} />
            Save writing
          </button>
        </div>

        <section className="writing-history-section">
          <div className="writing-history-heading">
            <div>
              <p className="writing-eyebrow">YOUR PROGRESS</p>
              <h2>Writing history</h2>
              <p>Revisit your previous writing practice sessions.</p>
            </div>

            <span className="writing-history-count">
              {history.length} {history.length === 1 ? 'session' : 'sessions'}
            </span>
          </div>

          {history.length === 0 ? (
            <div className="writing-empty-history">
              <div className="writing-empty-icon">
                <FileText size={25} />
              </div>
              <h3>Your writing journey starts here</h3>
              <p>
                Your saved writing sessions will appear here after your first
                practice.
              </p>
            </div>
          ) : (
            <div className="writing-history-list">
              {history.map((session) => (
                <article className="writing-history-item" key={session.id}>
                  <div className="writing-history-icon">
                    <FileText size={20} />
                  </div>

                  <div className="writing-history-info">
                    <h3>{session.title}</h3>
                    <p>
                      {session.category} · {session.words} words ·{' '}
                      {formatTime(session.duration)}
                    </p>
                    <span>{session.date}</span>
                  </div>

                  <div className="writing-history-actions">
                    <button
                      type="button"
                      onClick={() => loadSession(session)}
                      aria-label={`Open ${session.title}`}
                      title="Open writing"
                    >
                      <ArrowRight size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteSession(session.id)}
                      aria-label={`Delete ${session.title}`}
                      title="Delete writing"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
    </div>
  )
}

export default WritingStudio
