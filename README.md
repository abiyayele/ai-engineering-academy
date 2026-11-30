# AI Engineering Academy — LMS

A project-based, 12-week AI engineering academy hosted on GitHub Pages with Supabase authentication, progress tracking and instructor controls.

## Website
https://abiyayele.github.io/ai-engineering-academy/

## Curriculum
12 modules · 36 lessons · 12 weekly projects · 36 formative knowledge-check questions.
Each lesson has a 120-minute teaching plan with objectives, a timed agenda, step-by-step lab instructions, assessment criteria, homework and resources.

Read [all 36 instructor lesson plans](LESSON_PLANS.md).

## Student features
- Email/password registration and email confirmation through Supabase Auth
- Automatic enrollment on new signup
- View curriculum and detailed lesson plans
- Complete lessons and track progress
- Submit weekly GitHub projects for instructor feedback
- Complete formative one-question knowledge checks
- Watch instructor-hosted external videos or signed private academy video uploads
- Print a completion certificate after instructor issuance

## Instructor features
- Instructor tab: review submissions, comment, approve or request revisions
- Course Admin tab: edit course title, description and publish flag
- Edit each lesson title, overview, objectives, 120-minute agenda, homework and resource links
- Edit self-check questions and explanations
- Upload MP4/WebM lesson videos to the private Supabase bucket (up to 50 MB each)
- Activate, suspend or complete student enrollments
- Issue certificates after 36 completed lessons and 12 approved projects

## Hosting and security
- Static web app on GitHub Pages, deployed via .github/workflows/pages.yml
- Supabase project: pgdpacnuljkjjwepmjyl (eu-central-1)
- PostgreSQL with RLS on course, profile, progress, quizzes, enrollment, and certificate tables
- Publishable client API key only; never commit service role credentials
- Instructor-sensitive mutations enforced by database RLS or permission-checked RPCs
- Private student video storage with signed URLs and enrollment-aware policies
- The public home page and curriculum overview do not require authentication

## Known scope and launch readiness
The platform supports one fully authored course. Multi-course course-builder workflows, subscriptions and payments, automated video transcription, proctored assessments, verified public certificate lookup and downloadable platform-wide analytics are *not* implemented.
Lessons have practical written instructions and instructor plans, but prerecorded lecture videos have not been produced or uploaded.
Database migrations and code were applied/committed. Do a live browser acceptance test with student and instructor accounts before admitting paying students.
Enable compromised-password protection under Supabase Authentication settings if available.

## Release verification checklist
1. Visit the live site and sign in as an instructor.
2. Open Course Admin; edit a lesson objective and save it.
3. Create a test student account and confirm their email.
4. Sign in as student, complete a lesson and answer its quiz.
5. Submit a synthetic project URL and verify instructor review.
6. Confirm enrollment suspension prevents new progress/project submissions.
7. Test a private video upload and signed link with a student account.
8. Test certificate issuance only after all completion conditions are satisfied.

## Project files
- `index.html`: primary UI, curriculum and authentication
- `academy-plus.js`: instructor course management, lesson plans, videos, enrollment and certificates
- `academy-quizzes.js`: student knowledge checks and instructor quiz editor
- `LESSON_PLANS.md`: full 36 lesson syllabus and teaching plans
