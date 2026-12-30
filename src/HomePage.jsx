import { useEffect, useState } from "react";

const BASE = "https://attendance.runtime-solutions.net/mahadnyandeep";
const url = (p) => `${BASE}/${p}`;
const subjects = ["Cyber Security", "Data Science", "Yoga and Wellbeing", "Agriculture", "Python", "the Constitution"];
const areas = ["All", "Higher Education", "Indian Knowledge", "Open Electives", "Job Skills"];
// title|area|university|duration|price|path
const uni = { S: "Sahyadri Demo University", G: "Godavari Demo University", M: "MahaDnyandeep Central" };
const courses = `Cloud Computing Fundamentals|4|S|4 h 13 min|999|cloud-computing-fundamentals/33
Digital Marketing|1|G|2 h 58 min|899|digital-marketing/32
Yoga and Wellbeing|2|M|3 h 44 min|299|yoga-and-wellbeing/31
Introduction to Indian Knowledge System|2|M|4 h 3 min|0|introduction-to-indian-knowledge-system/30
English Communication for Academic and Professional Skills|4|M|8 h 8 min|249|english-communication-for-academic-and-professional-skills/29
Fundamentals of Agriculture|3|M|3 h 52 min|0|fundamentals-of-agriculture/28
Financial Accounting and GST|3|G|3 h 47 min|699|financial-accounting-and-gst/27
Python Programming for Beginners|4|S|2 h 27 min|599|python-programming-for-beginners/26
Basics of Marketing|3|G|3 h 17 min|399|
Designing Learner-Centric MOOCs|4|M|1 h 11 min|0|
Environmental Studies|3|M|5 h 26 min|0|
Entrepreneurship Essentials|4|G|4 h 26 min|499|
Constitution of India and Fundamental Rights|3|M|4 h 50 min|0|
Cyber Law and Digital Safety in India|1|M|4 h 5 min|0|
Network Security Essentials|1|M|3 h 59 min|0|
Ethical Hacking Basics|1|M|3 h 16 min|0|
Cyber Security: From Beginner to Expert|1|M|3 h 45 min|1499|
Data Science for Beginners|1|M|3 h 33 min|0|
Introduction to Artificial Intelligence|1|M|2 h 23 min|0|
Cyber Security Fundamentals|1|M|3 h 35 min|0|`.split("\n").map((r) => { const [t, a, u, h, pr, path] = r.split("|"); return [t, +a, uni[u], h, +pr, path]; });
const cats = [
  ["Higher Education", "higher-education", "Cyber security, artificial intelligence, data science and marketing."],
  ["Indian Knowledge System", "indian-knowledge-system", "Philosophy, science, language and the arts, rooted in Indian traditions."],
  ["Open and Generic Electives", "open-and-generic-electives", "Electives outside your main subject, from farming to the Constitution."],
  ["Skill Enhancement Courses", "skill-enhancement-courses", "Communication, coding, teaching and business."],
];
const steps = [["Sign up", "Your name and email are enough."], ["Pick a course", "Search, or browse by subject."], ["Watch", "Preview a lesson, then go at your own pace."], ["Revise and test", "Every course ends with notes and a quiz."]];
const faqs = [
  ["What is MahaDnyandeep?", "A digital education initiative by the Higher and Technical Education Department, Government of Maharashtra, to deliver quality online education."],
  ["Which policy is this initiative based on?", "The guiding principles of the National Education Policy 2020."],
  ["Which universities are implementing it?", "Yashwantrao Chavan Maharashtra Open University, Savitribai Phule Pune University, University of Mumbai, Shivaji University and SNDT Women’s University."],
  ["What is a MOOC?", "A massive open online course that can be taken from anywhere."],
  ["What types of courses are available?", "A variety of Massive Open Online Courses on diverse subjects."],
];
const inst = ["NPTEL", "IIT Madras", "IIT Bombay", "IIT Kharagpur", "IIT Kanpur", "IIT Roorkee", "IISc Bengaluru", "CEC"];

// cap, pillared building, shapes, spanner
const icons = ["M12 3 1 8l11 5 9-4.1V15h2V8L12 3ZM5 12.5V17c2 3 12 3 14 0v-4.5l-7 3.2-7-3.2Z", "M12 2 2 7v2h20V7L12 2ZM4 10h3v8H4v-8Zm6.5 0h3v8h-3v-8ZM17 10h3v8h-3v-8ZM2 19h20v3H2v-3Z", "M12 2 7 10h10l-5-8ZM7 13a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Zm7 0h8v8h-8v-8Z", "M22 6.5a6 6 0 0 1-8 6.8L6 21.5 2.5 18l8.2-8A6 6 0 0 1 17.5 2l-3.3 3.3.9 3.6 3.6.9L22 6.5Z"];

// Add course pictures here: "Course title": "image address"
const pictures = {};

// one line drawing per subject
const drawings = [
  [/cyber|hack|security/i, "M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6l8-3ZM9 12l2 2 4-4"],
  [/python|programming|cloud/i, "M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"],
  [/data|accounting|entrepreneur/i, "M4 20h16M6 17v-6M12 17V5M18 17v-9"],
  [/marketing/i, "M4 10v4h4l9 5V5L8 10H4ZM8 14l2 6M20 9v6"],
  [/yoga/i, "M12 4a2 2 0 1 0 .1 0M12 9v6M5 11l7 2 7-2M5 20c3-5 11-5 14 0"],
  [/agri|environment/i, "M12 21V9M12 13c-5 0-7-3-7-7 5 0 7 3 7 7Zm0-2c0-5 3-7 7-7 0 5-3 7-7 7Z"],
  [/artificial/i, "M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"],
  [/constitution|law/i, "M12 4v16M7 20h10M5 7h14M5 7l-3 7h6L5 7Zm14 0-3 7h6l-3-7Z"],
];
const art = (t) => (drawings.find(([re]) => re.test(t)) || [0, "M3 5c4-1 7 0 9 2 2-2 5-3 9-2v14c-4-1-7 0-9 2-2-2-5-3-9-2V5ZM12 7v14"])[1];

const css = `
@import url("https://fonts.googleapis.com/css2?family=Anek+Devanagari:wdth,wght@75..125,300..800&display=swap");
html{scroll-behavior:smooth}body{margin:0}
.p{--g:#3b1f14;--o:#e8710a;--l:#ead9c3;font-family:"Anek Devanagari",system-ui,sans-serif;background:#fff6e9;color:var(--g);line-height:1.5;font-size:15px;overflow-x:clip}
.p *{box-sizing:border-box;margin:0;padding:0}
.p a{color:inherit;text-decoration:none}.p :focus-visible{outline:3px solid var(--o);outline-offset:3px}
.p .w{max-width:1180px;margin:auto;padding-inline:24px}
.p nav{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;padding-block:18px;font-weight:600}
.p nav div{display:flex;gap:26px;flex-wrap:wrap}
.p .hero{padding-block:48px 56px;display:grid;grid-template-columns:1.1fr 1fr;gap:40px;align-items:center}
.p .hero img{width:100%;border-radius:200px 200px 16px 16px}
.p h1{font-size:clamp(30px,4vw,52px);line-height:1.12;font-weight:800;font-stretch:80%}
.p h1 span{display:block}
.p .learn{font-size:clamp(18px,1.8vw,22px);font-weight:300;line-height:1.3;margin-top:20px}
.p .swap{display:inline-block;color:var(--o);font-weight:700}
.p form{display:flex;border-bottom:3px solid var(--g);margin-top:40px;max-width:720px}
.p input{flex:1;min-width:0;border:0;font:400 17px "Anek Devanagari",sans-serif;color:var(--g);padding:12px 0}
.p form button{border:0;background:none;font:700 16px "Anek Devanagari",sans-serif;color:var(--o);cursor:pointer}
.p .tape{background:var(--g);color:#fff;padding:18px 0;overflow:hidden;white-space:nowrap}
.p .tape div{display:inline-flex;gap:56px;padding-right:56px;font-size:20px;font-weight:600}
.p section{padding-block:clamp(56px,8vw,110px)}
.p h2{font-size:clamp(26px,3vw,36px);font-stretch:80%;line-height:1.15;margin-bottom:32px}
.p .tabs{display:flex;gap:28px;flex-wrap:wrap;margin-bottom:24px}
.p .tabs button{border:0;background:none;font:600 15px "Anek Devanagari",sans-serif;color:var(--g);cursor:pointer;padding-bottom:4px;background:linear-gradient(var(--o),var(--o)) left bottom/0 3px no-repeat;transition:background-size .3s}
.p .tabs button[aria-pressed=true]{background-size:100% 3px}
.p .in-now{animation:fade .5s both}@keyframes fade{from{opacity:0;transform:translateX(-24px)}}
.p .row{display:grid;grid-template-columns:1fr auto;gap:4px 24px;align-items:center;padding:24px 0;border-top:1px solid var(--l);background:linear-gradient(var(--g),var(--g)) left/0 100% no-repeat;transition:background-size .45s,color .3s,padding .3s}
.p .row:hover,.p .row:focus-visible{background-size:100% 100%;color:#fff;padding-inline:20px}
.p .row strong{font-size:clamp(17px,1.8vw,21px);font-weight:600;line-height:1.3}
.p .row small{font-size:14px;grid-column:1}
.p .row b{grid-column:2;grid-row:1/3;font-size:17px}
.p .path{display:grid;grid-template-columns:repeat(4,1fr);gap:28px;list-style:none;position:relative;padding-top:36px}
.p .path::before{content:"";position:absolute;top:0;left:0;height:4px;width:100%;background:var(--o);transform-origin:left;transform:scaleX(0);transition:transform 1.6s ease}
.p .path.in::before{transform:none}
.p .path strong{font-size:20px;display:block}
.p .ask{display:grid;grid-template-columns:1fr 1.4fr;gap:40px}
.p details{border-top:1px solid var(--l);padding:20px 0}.p summary{font-size:17px;font-weight:600;cursor:pointer}
.p .end{background:var(--o);color:#fff}
.p .end a{display:inline-block;font-size:clamp(28px,4vw,48px);font-weight:800;font-stretch:80%;line-height:1.2;border-bottom:5px solid}
.p footer{background:var(--g);color:#fff;padding:40px 0;font-size:14px}

.p .top{background:var(--g);color:#fff}.p .top .hero{padding-top:36px}
.p .top input{background:transparent;color:#fff}.p .top input::placeholder{color:#e9d8cc}.p .top form{border-color:#ffc247}.p .top form button,.p .top .swap{color:#ffc247}
.p .gov{background:#24120b;color:#fff;font-size:14px;padding-block:5px}
.p .yellow{background:#ffc247}.p .orange{background:#ffe2c2}.p .blue{background:var(--g);color:#fff}.p .blue .row{color:#fff}.p .blue .row:hover{background-image:linear-gradient(#6a3a22,#6a3a22)}
.p .flow{display:flex;flex-wrap:wrap;gap:28px 56px;justify-content:space-between;text-align:center}
.p .flow>*{flex:1 1 180px}.p .flow img{width:130px;height:130px;border-radius:50%;object-fit:cover;border:5px solid var(--o);transition:transform .4s}.p .flow a:hover img{transform:scale(1.08) rotate(4deg)}
.p .num b{display:block;font-size:40px;line-height:1.2}

.p .bar{position:fixed;top:0;left:0;height:4px;width:100%;background:var(--o);z-index:9;transform-origin:left;transform:scaleX(0)}
@media(prefers-reduced-motion:no-preference){
@supports (animation-timeline:scroll()){.p .bar{animation:grow linear;animation-timeline:scroll()}}
@keyframes grow{to{transform:scaleX(1)}}
.p .r{translate:-48px 0}.p .r:nth-child(even){translate:48px 0}.p .r.in{translate:0}
.p .flow .r{translate:0 60px;scale:.85;transition:opacity .7s,translate .7s,scale .7s}.p .flow .r.in{translate:0;scale:1}
.p .r:nth-child(2){transition-delay:.1s}.p .r:nth-child(3){transition-delay:.2s}.p .r:nth-child(4){transition-delay:.3s}
.p .end a{animation:pulse 2.4s ease-in-out infinite}@keyframes pulse{50%{translate:14px 0}}
.p .tape.back div{animation-direction:reverse}
}
.p .tape div{min-width:100%;justify-content:space-around}
.p .tape.back{background:var(--o);color:#24120b}

.p .top .hero{padding-block:12px 32px;align-items:center}
.p .top nav{padding-block:10px}
.p .hero img{width:auto;max-width:100%;height:auto;max-height:max(280px,calc(100vh - 170px));justify-self:center;border-radius:0;object-fit:contain}
.p .hero form{margin-top:24px}

.p .skills{background:#fff6e9}
.p .panels{display:flex;gap:12px;height:360px}
.p .panel{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:flex-end;gap:10px;padding:24px;border-radius:22px;background:#7e1f17;color:#fff;overflow:hidden;transition:flex-grow .6s cubic-bezier(.2,.8,.2,1)}
.p .panel:nth-child(2){background:#1f4650}.p .panel:nth-child(3){background:#a94500}.p .panel:nth-child(4){background:#4b2a1c}
.p .panel.on{flex-grow:3}
.p .panel svg{width:44px;height:44px;flex:none;fill:#ffc247;margin-bottom:auto;transition:transform .6s}.p .panel.on svg{transform:scale(1.7) rotate(-8deg);transform-origin:left top}
.p .panel strong{font-size:21px;line-height:1.3}
.p .panel span{display:block;max-height:0;opacity:0;transition:max-height .5s,opacity .4s}
.p .panel span>em{font-style:normal}.p .panel span{overflow:hidden}.p .panel u{text-decoration:none;font-weight:700;color:#ffc247;display:block;margin-top:12px}
.p .panel.on span{max-height:180px;opacity:1;transition-delay:.15s}
@media(prefers-reduced-motion:reduce){.p .panel,.p .panel *{transition:none!important}}
@media(max-width:760px){.p .panels{flex-direction:column;height:auto}.p .panel{min-height:230px}.p .panel span{max-height:none;opacity:1}.p .panel.on svg{transform:none}}

.p .courses{height:300px;margin-bottom:12px;animation:fade .5s both}
.p .courses .panel{position:relative;isolation:isolate}
.p .courses .a1{background:#7e1f17}.p .courses .a2{background:#1f4650}.p .courses .a3{background:#a94500}.p .courses .a4{background:#4b2a1c}
.p .panel img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2;transition:scale .6s}.p .panel.on img{scale:1.08}
.p .panel img~strong{margin-top:auto}.p .panel:has(img)::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(transparent 30%,rgba(20,8,2,.9))}
.p .panel em{font-style:normal}
.p .more{margin-top:12px;border:2px solid var(--o);background:none;color:var(--g);border-radius:30px;padding:10px 24px;font:700 16px "Anek Devanagari",sans-serif;cursor:pointer}
@media(max-width:760px){.p .courses{height:auto}.p .courses .panel{min-height:210px}}

.p .cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:24px}
.p .card{display:flex;flex-direction:column;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 1px 3px rgba(59,31,20,.12);animation:pop .6s both;transition:translate .3s,box-shadow .3s}
.p .card:hover{translate:0 -8px;box-shadow:0 18px 32px rgba(59,31,20,.18)}
.p .cover{aspect-ratio:16/9;display:grid;place-items:center;overflow:hidden;background:#fbe3d6;color:#9a3412}
.p .cover.t2{background:#dcebee;color:#1f4650}.p .cover.t3{background:#e6eed6;color:#46601c}.p .cover.t4{background:#fdecc4;color:#8a5200}
.p .cover svg{width:72px;fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round;transition:scale .4s}
.p .cover img{width:100%;height:100%;object-fit:cover;transition:scale .5s}.p .card:hover :is(svg,img){scale:1.12}
.p .info{display:flex;flex:1;flex-direction:column;gap:6px;padding:18px}
.p .info small{font-size:14px;color:#a94500;font-weight:700}.p .info strong{font-size:19px;line-height:1.35}
.p .info .foot{display:flex;justify-content:space-between;margin-top:auto;padding-top:12px;border-top:1px solid var(--l)}
@keyframes pop{from{opacity:0;transform:translateY(24px)}}
@media(prefers-reduced-motion:reduce){.p .card,.p .card *{animation:none;transition:none!important}}

.p .soon,.p .faq,.p .blog,.p .join{padding-block:64px}
.p .soon{background:var(--g);color:#fff}
.p .duo{display:grid;grid-template-columns:1fr 1fr;gap:48px}
.p .duo a{display:flex;gap:24px;align-items:flex-start}
.p i{flex:none;display:grid;place-items:center;width:96px;height:96px;border-radius:50%;border:2px dashed #ffc247;color:#ffc247}
.p i svg{width:48px;fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round}
.p .duo a:hover i{animation:spin 1s ease}@keyframes spin{to{rotate:360deg}}
.p .duo span{display:flex;flex-direction:column;gap:8px}.p .duo strong,.p .posts strong{font-size:21px;line-height:1.35}.p .duo em{font-style:normal}
.p u{text-decoration:none;font-weight:700;color:var(--o)}.p .duo u{color:#ffc247}
.p .faq .ask{align-items:start}
.p .faq details{background:#fff;border:0;border-radius:14px;padding:16px 22px;margin-bottom:10px;box-shadow:0 1px 3px rgba(59,31,20,.1)}
.p .faq summary{font-size:17px;list-style:none;display:flex;justify-content:space-between;gap:16px}.p .faq summary::-webkit-details-marker{display:none}
.p .faq summary::after{content:"+";color:var(--o);font-size:24px;line-height:1;transition:rotate .3s}.p .faq [open] summary::after{rotate:45deg}
.p .faq details p{padding-top:10px}.p .faq details[open] p{animation:fade .4s}
.p .blog{background:#ffe2c2}
.p .posts{display:grid;grid-template-columns:repeat(3,1fr);gap:40px}
.p .posts a{display:flex;flex-direction:column;gap:10px;align-items:flex-start;border-top:3px solid var(--g);padding-top:24px;transition:border-color .3s}
.p .posts a:hover{border-color:var(--o)}.p .posts i{border-color:var(--o);color:var(--o);width:72px;height:72px}.p .posts i svg{width:36px}.p .posts a:hover i{rotate:12deg;scale:1.1}.p .posts i{transition:.3s}
.p .join{background:var(--o);color:#fff;text-align:center}.p .join h2{margin-bottom:8px}
.p .join div div{display:flex;justify-content:center;flex-wrap:wrap;gap:12px;margin-top:24px}
.p .pill{display:inline-block;border:2px solid currentColor;border-radius:30px;padding:10px 26px;font-weight:700;margin-top:12px;transition:translate .2s}.p .pill:hover{translate:0 -3px}
.p .join .pill{margin:0}.p .join .solid{background:#fff;border-color:#fff;color:var(--g)}
.p .foot-grid{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:32px}.p .foot-grid a{display:block;padding-block:3px}.p .foot-grid a:hover{color:#ffc247}
.p .copy{margin-top:28px;padding-top:16px;border-top:1px solid #6a4a3a}
@media(max-width:760px){.p .duo,.p .posts,.p .foot-grid{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.p i,.p .faq *,.p .pill{animation:none!important;transition:none!important}}
@media(max-width:760px){.p .hero,.p .path,.p .ask{grid-template-columns:1fr}}
@media(prefers-reduced-motion:no-preference){
.p h1 span,.p .learn{animation:up .9s cubic-bezier(.2,.8,.2,1) both}.p h1 span+span{animation-delay:.15s}.p .learn{animation-delay:.35s}
.p .swap{animation:up .5s both}
.p .hero img{animation:up 1s .2s both,float 6s 1.2s ease-in-out infinite}@keyframes float{50%{translate:0 -12px}}
.p .tape div{animation:run 30s linear infinite}
.p .r{opacity:0;translate:0 40px;transition:opacity .7s,translate .7s}.p .r.in{opacity:1;translate:0}
@keyframes up{from{opacity:0;translate:0 .5em;clip-path:inset(0 0 100% 0)}to{clip-path:inset(-20% 0)}}
@keyframes run{to{transform:translateX(-100%)}}
}

/* Refined visual system */
.p{background:#fdfaf4}
.p .gov{letter-spacing:.01em}
.p .top{position:relative;overflow:hidden}
.p .top::after{content:"";position:absolute;right:-12%;bottom:-90px;width:520px;height:520px;border-radius:50%;border:1px solid rgba(255,194,71,.14);box-shadow:0 0 0 54px rgba(255,194,71,.025),0 0 0 108px rgba(255,194,71,.018);pointer-events:none}
.p nav{position:relative;z-index:2}
.p nav div{gap:22px}
.p nav div a{position:relative;padding:8px 0;transition:color .25s}
.p nav div a::after{content:"";position:absolute;left:0;right:100%;bottom:2px;height:2px;background:#ffc247;transition:right .25s}
.p nav div a:hover::after{right:0}
.p nav div a:last-child{border:1px solid rgba(255,194,71,.72);border-radius:999px;padding:8px 16px;color:#ffc247}
.p nav div a:last-child::after{display:none}
.p nav div a:last-child:hover{background:#ffc247;color:var(--g)}
.p .top .hero{min-height:610px;gap:54px;position:relative;z-index:1}
.p h1{font-size:clamp(48px,6vw,82px);letter-spacing:-.055em;line-height:.94}
.p h1 span{font-weight:800}
.p .learn{max-width:520px;font-size:clamp(19px,2vw,25px);margin-top:28px}
.p .hero form{position:relative;max-width:540px;margin-top:34px;border:0;background:#fff;border-radius:999px;padding:7px 7px 7px 24px;box-shadow:0 16px 42px rgba(36,18,11,.22)}
.p .hero form input{background:transparent!important;border:0;color:var(--g)!important;padding:10px 8px 10px 0}
.p .hero form input::placeholder{color:#9b8172}
.p .hero form button{border-radius:999px;background:#ffc247!important;color:var(--g)!important;padding:11px 22px;transition:transform .25s,background .25s}
.p .hero form button:hover{background:#ffd36d!important;transform:translateX(2px)}
.p .hero-art{position:relative;justify-self:center;width:min(100%,520px);height:500px;display:grid;place-items:center;isolation:isolate}
.p .hero-art::before{content:"";position:absolute;width:430px;height:430px;border-radius:50%;background:linear-gradient(145deg,#ffc247 0%,#ed9a2d 58%,#c85d18 100%);box-shadow:0 28px 80px rgba(0,0,0,.22);z-index:-2}
.p .hero-art::after{content:"";position:absolute;width:475px;height:475px;border:1px solid rgba(255,194,71,.32);border-radius:48% 52% 57% 43%/53% 43% 57% 47%;z-index:-3;animation:orbit 16s linear infinite}
.p .hero-art img{width:410px!important;height:410px!important;max-height:none!important;border-radius:48% 52% 50% 50%!important;object-position:center!important;object-fit:cover!important;mix-blend-mode:multiply}
.p .hero-card{position:absolute;background:rgba(255,255,255,.96);color:var(--g);border-radius:16px;padding:13px 16px;box-shadow:0 14px 34px rgba(36,18,11,.18);font-weight:700;animation:float 5s ease-in-out infinite}
.p .hero-card.one{left:-24px;top:82px}.p .hero-card.two{right:-18px;bottom:72px;animation-delay:-2.5s}
.p .hero-card small{display:block;color:#9a3412;font-size:12px;margin-bottom:2px}
.p .hero-card strong{font-size:17px}
@keyframes orbit{to{transform:rotate(360deg)}}
.p .skills{background:#fff}
.p section h2{letter-spacing:-.025em}
.p .panels{gap:16px;height:390px}
.p .panel{border-radius:20px;box-shadow:0 14px 30px rgba(59,31,20,.08);position:relative}
.p .panel::after{content:"";position:absolute;width:160px;height:160px;right:-50px;bottom:-70px;border:1px solid rgba(255,255,255,.14);border-radius:50%}
.p .panel.on{box-shadow:0 20px 42px rgba(59,31,20,.16)}
.p .panel strong{font-size:23px}
.p .cards{gap:20px}
.p .card{border:1px solid rgba(59,31,20,.06);border-radius:18px;box-shadow:0 8px 24px rgba(59,31,20,.07)}
.p .card:hover{box-shadow:0 22px 42px rgba(59,31,20,.16)}
.p .cover{aspect-ratio:16/8.8}
.p .tabs{border-bottom:1px solid var(--l);gap:8px;margin-bottom:28px}
.p .tabs button{border-radius:999px;padding:9px 15px;margin-bottom:-1px;transition:background .25s,color .25s}
.p .tabs button[aria-pressed=true]{background:#3b1f14;color:#fff;background-size:0}
.p .blue{background:#342016}
.p .orange{background:#f5d4aa}
.p .faq{background:#fffaf2}
.p .faq details{border:1px solid rgba(59,31,20,.08)}
.p .posts a{border-top:0;border-radius:18px;background:rgba(255,255,255,.62);padding:24px;box-shadow:0 8px 24px rgba(59,31,20,.06)}
.p .posts a:hover{transform:translateY(-6px)}
.p .join{position:relative;overflow:hidden}
.p .join::before,.p .join::after{content:"";position:absolute;width:260px;height:260px;border:1px solid rgba(255,255,255,.24);border-radius:50%;top:-150px}
.p .join::before{left:-80px}.p .join::after{right:-80px}
@media(max-width:760px){
.p nav{gap:8px}.p nav div{order:2;width:100%;overflow-x:auto;flex-wrap:nowrap;gap:18px;padding:4px 0 8px;scrollbar-width:none}.p nav div a:last-child{white-space:nowrap}
.p .top .hero{min-height:auto;padding-block:46px 68px;gap:18px}
.p h1{font-size:42px}.p .hero-art{height:330px;margin-top:20px}.p .hero-art::before{width:280px;height:280px}.p .hero-art::after{width:310px;height:310px}.p .hero-art img{width:270px!important;height:270px!important}.p .hero-card.one{left:0}.p .hero-card.two{right:0}
.p .hero form{border-radius:14px}.p .panels{height:auto}.p .panel{min-height:190px}.p .tabs{overflow-x:auto;flex-wrap:nowrap}.p .tabs button{white-space:nowrap}
.p .posts{gap:14px}
}
`;

export default function HomePage() {
  const [area, setArea] = useState(0);
  const [i, setI] = useState(0);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(0);
  const [all, setAll] = useState(false);
  const matching = courses.filter((c) => !area || c[1] === area);
  const visible = all ? matching : matching.slice(0, 8);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % subjects.length), 2200);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.15 });
    document.querySelectorAll(".r,.path").forEach((el) => io.observe(el));
    const count = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      count.unobserve(e.target);
      const end = +e.target.dataset.count, start = performance.now();
      const tick = (now) => { const k = Math.min(1, Math.max(0, (now - start) / 1400)); e.target.textContent = Math.round(end * k); if (k < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }));
    document.querySelectorAll("[data-count]").forEach((el) => count.observe(el));
    return () => { io.disconnect(); count.disconnect(); };
  }, []);

  const search = (e) => {
    e.preventDefault();
    window.location.href = url(`home/search?query=${encodeURIComponent(q)}`);
  };

  return (
    <div className="p">
      <style>{css}</style>
      <div className="bar" />
      <div className="gov"><div className="w">महाराष्ट्र शासन · Government of Maharashtra · <a href="https://youtu.be/GoYkkI4_xjY">How to register</a></div></div>
      <div className="top">
      <nav className="w">
        <a href={BASE} style={{display:"flex",alignItems:"center",gap:10}}><img src={url("uploads/system/mahadnyandeep-logo.png")} alt="" height="40" />महाज्ञानदीप · MahaDnyandeep</a>
        <div>
          <a href={url("home/courses")}>Courses</a>
          <a href={url("universities")}>Universities</a>
          <a href={url("home/about_us")}>About us</a>
          <a href={url("home/faq")}>FAQ</a>
          <a href={url("home/contact_us")}>Contact us</a>
          <a href={url("login")}>Log in</a>
          <a href={url("sign_up")}>Join free</a>
        </div>
      </nav>

        <header className="w hero">
          <div>
          <h1 lang="mr"><span>शिक्षण कुठेही,</span><span>कधीही!</span></h1>
          <p className="learn">Learn <span className="swap" key={i}>{subjects[i]}</span> from anywhere in Maharashtra.</p>
          <form onSubmit={search}>
            <input aria-label="Search courses" placeholder="What do you want to learn?" value={q} onChange={(e) => setQ(e.target.value)} />
            <button>Search</button>
          </form>
          </div>
          <div className="hero-art" aria-label="Students learning online">
            <div className="hero-card one"><small>Next live class</small><strong>Cyber Security</strong></div>
            <img src={url("uploads/system/mahadnyandeep-hero.webp")} alt="Two students learning together on a laptop" onError={(e) => { e.currentTarget.style.display = "none"; }} />
            <div className="hero-card two"><small>Learning streak</small><strong>12 lessons</strong></div>
          </div>
        </header>
      </div>
      <main>

        <div className="tape" aria-label={`Lectures from ${inst.join(", ")}`}>
          {[0, 1].map((n) => <div key={n} aria-hidden="true">{inst.map((x) => <span key={x}>{x}</span>)}</div>)}
        </div>

        <section className="skills"><div className="w">
          <h2 className="r">All the skills you need in one place</h2>
          <div className="panels">
            {cats.map(([n, slug, d], k) => (
              <a key={slug} className={`panel${open === k ? " on" : ""}`} href={url(`home/courses?category=${slug}`)} onMouseEnter={() => setOpen(k)} onFocus={() => setOpen(k)}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons[k]} /></svg>
                <strong>{n}</strong>
                <span><em>{d}</em><u>Explore courses →</u></span>
              </a>
            ))}
          </div>
        </div></section>

        <section className="w">
          <h2>Featured courses</h2>
          <div className="tabs">
            {areas.map((x, n) => <button key={x} aria-pressed={area === n} onClick={() => { setArea(n); }}>{x}</button>)}
          </div>
          <div className="cards" key={area}>
            {visible.map(([title, cat, uni, time, price, path], k) => (
              <a key={title} className="card" style={{ animationDelay: `${(k % 4) * 90}ms` }} href={url(path ? `home/course/${path}` : `home/search?query=${encodeURIComponent(title)}`)}>
                <div className={`cover t${cat}`}>
                  {pictures[title] ? <img src={pictures[title]} alt="" loading="lazy" /> : <svg viewBox="0 0 24 24" aria-hidden="true"><path d={art(title)} /></svg>}
                </div>
                <div className="info">
                  <small>{areas[cat]}</small>
                  <strong>{title}</strong>
                  <p>{uni}</p>
                  <p className="foot"><span>{time}</span><b>{price ? `₹${price}` : "Free"}</b></p>
                </div>
              </a>
            ))}
          </div>
          {matching.length > 8 && <button className="more" onClick={() => setAll(!all)}>{all ? "Show fewer" : `View all ${matching.length} courses`}</button>}
        </section>

        <section className="blue"><div className="w flow num">
          {[["20", "online courses"], ["132", "video lectures"], ["72", "hours of learning"], ["14", "subjects"]].map(([n, t]) => <p className="r" key={t}><b data-count={n}>{n}</b>{t}</p>)}
        </div></section>

        <section className="w">
          <h2 className="r">Start in four steps</h2>
          <ol className="path">
            {steps.map(([t, d]) => <li key={t}><strong>{t}</strong>{d}</li>)}
          </ol>
        </section>

        <section className="orange"><div className="w">
          <h2 className="r">How learning works here</h2>
          <div className="flow">
            {[["learn-at-your-own-pace", "Learn at your own pace", "Lectures are split into short sections and your progress is saved."], ["learn-from-respected-teachers", "Learn from respected teachers", "Lectures come from institutions such as the IITs, NPTEL and CEC."], ["check-what-you-have-learned", "Check what you have learned", "Every course ends with revision notes and a quiz."]].map(([img, t, d]) => (
              <div className="r" key={img}><img src={url(`uploads/system/motivations/mdd-${img}.jpg`)} alt="" loading="lazy" /><p><strong>{t}</strong></p><p>{d}</p></div>
            ))}
          </div>
        </div></section>

        <section className="soon"><div className="w">
          <h2 className="r">Coming soon</h2>
          <div className="duo">
            {[["Renewable Energy and Sustainability", "Solar, wind and bio-energy for homes, farms and industry.", "renewable-energy-and-sustainability/35"], ["Drone Technology in Agriculture", "How drones help farmers survey fields, spray crops and watch plant health.", "drone-technology-in-agriculture/34"]].map(([t, d, path]) => (
              <a className="r" key={path} href={url(`home/course/${path}`)}>
                <i><svg viewBox="0 0 24 24" aria-hidden="true"><path d={art(t)} /></svg></i>
                <span><strong>{t}</strong><em>{d}</em><u>See what is planned →</u></span>
              </a>
            ))}
          </div>
        </div></section>

        <section className="w">
          <h2 className="r">Course teams</h2>
          <div className="flow">
            {[["Open Electives", "electives", 11, "Law, environment, agriculture and communication"], ["Commerce", "commerce", 10, "Accounting, management and marketing"], ["Digital Skills", "digital", 9, "Programming and cloud"], ["IKS", "iks", 8, "Indian Knowledge System"]].map(([n, img, id, d]) => (
              <a className="r" key={id} href={url(`home/instructor_page/${id}`)}><img src={url(`uploads/user_image/optimized/mdd-team-${img}.jpg`)} alt="" loading="lazy" /><p><strong>{n} Course Team</strong></p><p>{d}</p></a>
            ))}
          </div>
        </section>

<section className="faq"><div className="w ask">
          <div className="r"><h2>Questions students ask</h2><p>Still unsure about something?</p><a className="pill" href={url("home/contact_us")}>Contact us</a></div>
          <div className="r">{faqs.map(([a, b]) => <details key={a} name="faq"><summary>{a}</summary><p>{b}</p></details>)}</div>
        </div></section>

        <div className="tape back" aria-hidden="true">
          {[0, 1].map((n) => <div key={n}>{subjects.map((x) => <span key={x}>{x}</span>)}</div>)}
        </div>

        <section className="blog"><div className="w">
          <h2 className="r">From the blog</h2>
          <div className="posts">
            {[["Your first steps in Python", "14 Dec 2026", "your-first-steps-in-python/6"], ["Yoga as a field of study", "17 Dec 2026", "yoga-as-a-field-of-study/5"], ["Choosing an open elective", "20 Dec 2026", "choosing-an-open-elective/4"]].map(([t, d, path]) => (
              <a className="r" key={path} href={url(`blog/details/${path}`)}>
                <i><svg viewBox="0 0 24 24" aria-hidden="true"><path d={art(t)} /></svg></i>
                <small>{d}</small><strong>{t}</strong><u>Read article →</u>
              </a>
            ))}
          </div>
        </div></section>

        <section className="join"><div className="w r">
          <h2>Start learning free</h2>
          <p>Create a free account and begin your first course today.</p>
          <div><a className="pill solid" href={url("sign_up")}>Create account</a><a className="pill" href={url("sign_up?instructor=yes")}>Join as an instructor</a></div>
        </div></section>
      </main>

      <footer>
        <div className="w foot-grid">
          <div><img src={url("uploads/system/mahadnyandeep-logo.png")} alt="" height="56" /><p><b>महाज्ञानदीप · MahaDnyandeep</b></p><p>Higher and Technical Education Department, Government of Maharashtra</p></div>
          {[["Learn", [["All courses", "home/courses"], ["Universities", "universities"], ["Blog", "blog"]]], ["Help", [["About us", "home/about_us"], ["Contact us", "home/contact_us"], ["Join as a university", "universities/apply"]]], ["Policies", [["Privacy policy", "home/privacy_policy"], ["Terms", "home/terms_and_condition"], ["Refund policy", "home/refund_policy"], ["Cookie policy", "home/cookie_policy"]]]].map(([h, list]) => (
            <div key={h}><p><b>{h}</b></p>{list.map(([t, path]) => <a key={path} href={url(path)}>{t}</a>)}</div>
          ))}
        </div>
        <p className="w copy">© 2026 MahaDnyandeep</p>
      </footer>
    </div>
  );
}
