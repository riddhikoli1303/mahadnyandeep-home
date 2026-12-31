import { useEffect, useState } from "react";

const B = "https://attendance.runtime-solutions.net/mahadnyandeep";
const u = (p) => `${B}/${p}`;
const up = (p) => u(`uploads/${p}`);
const thumb = (id) => up(`thumbnails/course_thumbnails/optimized/course_thumbnail_default-new_${id}${id > 20 ? 1798502400 : { 18: 1797832064, 17: 1797832059, 16: 1797832055, 12: 1797829537, 11: 1797832052, 10: 1797832048, 9: 1797832045 }[id]}.jpg`);
const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const course = (t, id) => u(`home/course/${slug(t)}/${id}`);
const cat = (c) => u(`home/courses?category=${slug(c)}`);

const programmes = [["Higher Education", "🎓", "Cyber security, artificial intelligence, data science and marketing."], ["Indian Knowledge System", "🏛️", "Philosophy, science, language and the arts, rooted in Indian traditions."], ["Open and Generic Electives", "🔷", "Electives outside your main subject, from farming to the Constitution."], ["Skill Enhancement Courses", "🛠️", "Practical skills for work: communication, coding, teaching and business."]];
// id|group|subject|title|university|lessons|time|price|old price|description
const courses = `33|3|Programming|Cloud Computing Fundamentals|S|8|4 h 13 min|999|1,499|Cloud service models, virtualisation and where cloud computing is used.
32|0|Marketing|Digital Marketing|G|8|2 h 58 min|899||Plan online campaigns using search, social media and integrated communication.
31|1|IKS Foundations|Yoga and Wellbeing|M|9|3 h 44 min|299||The philosophy of yoga, its major forms, and its effects on body and mind.
30|1|IKS Foundations|Introduction to Indian Knowledge System|M|7|4 h 3 min|||How India has created, tested and passed on knowledge through the ages.
29|3|Professional Skills|English Communication for Academic and Professional Skills|M|10|8 h 8 min|249|499|Listen, speak and write with confidence at college and at work.
28|2|Agriculture|Fundamentals of Agriculture|M|9|3 h 52 min|||Soil, water, organic farming and farm machinery.
27|2|Financial Accounting|Financial Accounting and GST|G|9|3 h 47 min|699||Read financial statements, record transactions and understand GST.
26|3|Programming|Python Programming for Beginners|S|9|2 h 27 min|599|999|Write your first programs and learn the building blocks of Python.
25|2|Management|Basics of Marketing|G|8|3 h 17 min|399|799|Understand customers, choose a market and plan how to reach it.
24|3|Teaching|Designing Learner-Centric MOOCs|M|9|1 h 11 min|||Plan and run online courses that keep learners engaged.
23|2|Environmental Studies|Environmental Studies|M|9|5 h 26 min|||Ecosystems, biodiversity, pollution and sustainable development.
22|3|Entrepreneurship|Entrepreneurship Essentials|G|9|4 h 26 min|499||Go from idea to business plan.
21|2|Law and Civics|Constitution of India and Fundamental Rights|M|9|4 h 50 min|||Why India has a Constitution and the rights it guarantees.
18|0|Cyber Security|Cyber Law and Digital Safety in India|M|8|4 h 5 min|||Your rights and duties online, and how to report cyber crime.
17|0|Cyber Security|Network Security Essentials|M|9|3 h 59 min|||How networks work and how to keep them secure.
16|0|Cyber Security|Ethical Hacking Basics|M|8|3 h 16 min|||How professionals find and fix weaknesses before attackers do.
12|0|Cyber Security|Cyber Security: From Beginner to Expert|M|9|3 h 45 min|1,499|2,499|From security foundations to threat intelligence and forensics.
11|0|Data Science|Data Science for Beginners|M|9|3 h 33 min|||Collect, clean, analyse and present data.
10|0|Artificial Intelligence|Introduction to Artificial Intelligence|M|8|2 h 23 min|||What AI is, how it works and how to use it responsibly.
9|0|Cyber Security|Cyber Security Fundamentals|M|8|3 h 35 min|||Protect yourself and your data from common online threats.`.split("\n").map((r) => r.split("|"));
const unis = { S: "Sahyadri Demo University", G: "Godavari Demo University", M: "MahaDnyandeep Central" };
const faqs = [["What is MahaDnyandeep?", "A digital education initiative by the Higher and Technical Education Department, Government of Maharashtra, to deliver quality online education."], ["Which policy is this initiative based on?", "The guiding principles of the National Education Policy 2020."], ["Which universities are implementing this initiative?", "Yashwantrao Chavan Maharashtra Open University, Savitribai Phule Pune University, University of Mumbai, Shivaji University, Kolhapur and SNDT Women’s University."], ["What is a MOOC?", "A massive open online course that can be taken from anywhere."], ["What types of courses are available?", "A variety of Massive Open Online Courses on diverse subjects."]];

const css = `
@import url("https://fonts.googleapis.com/css2?family=Mukta:wght@400;600;700;800&display=swap");
html{scroll-behavior:smooth;scroll-padding-top:90px}body{margin:0}
.m{--ink:#17333c;--teal:#1f4550;--mar:#7d1f16;--brand:#c04f00;--gold:#ffc21c;--line:#dbe2e4;--paper:#f3f6f7;--e:cubic-bezier(.22,1,.36,1);font:16px/1.6 Mukta,system-ui,sans-serif;color:#3d4f56;background:#fff;overflow-x:clip}
.m *{box-sizing:border-box;margin:0;padding:0}.m a{color:inherit;text-decoration:none}.m ul,.m ol{list-style:none}.m img{max-width:100%;display:block}
.m :focus-visible{outline:3px solid var(--gold);outline-offset:2px}
.m h1,.m h2,.m h3{color:var(--ink);line-height:1.2}.m h2{font-size:clamp(26px,3vw,36px);font-weight:800;margin-bottom:24px}.m h3{font-size:19px}
.m .w{max-width:1240px;margin:auto;padding-inline:20px}.m section{padding-block:64px}.m .band{background:var(--paper)}
.m .gov{background:var(--teal);color:#fff;padding-block:6px}.m .gov .w{display:flex;justify-content:space-between}
.m header{position:sticky;top:0;z-index:20;background:rgba(255,255,255,.93);backdrop-filter:blur(10px);border-bottom:3px solid var(--gold);transition:box-shadow .4s}.m header.s{box-shadow:0 10px 30px rgba(23,51,60,.14)}
.m nav{display:flex;align-items:center;gap:20px;flex-wrap:wrap;padding-block:10px;font-weight:600;color:var(--ink)}
.m .logo{display:flex;align-items:center;gap:10px;margin-right:auto;font-size:22px;font-weight:800;color:var(--mar);line-height:1.2}.m .logo img{height:60px}.m .logo small{display:block;font-size:14px;color:var(--ink)}
.m .drop{position:relative}.m .drop ul{position:absolute;top:100%;left:0;min-width:270px;background:#fff;border-radius:12px;box-shadow:0 16px 40px rgba(23,51,60,.2);padding:8px;opacity:0;visibility:hidden;translate:0 10px;transition:.3s var(--e)}.m .drop:hover ul,.m .drop:focus-within ul{opacity:1;visibility:visible;translate:0}.m .drop li a{display:block;padding:8px 12px;border-radius:8px}.m .drop li a:hover{background:#fff0e4}
.m .btn{display:inline-block;background:var(--brand);color:#fff;border:1px solid var(--brand);border-radius:8px;padding:9px 20px;font:600 15px Mukta,sans-serif;cursor:pointer;transition:translate .25s var(--e),box-shadow .25s}.m .btn:hover{translate:0 -2px;box-shadow:0 8px 18px rgba(192,79,0,.3)}.m .btn.line{background:#fff;color:var(--brand)}
.m .hero{background:var(--teal);color:#fff;padding-block:40px}.m .hero .w{display:grid;grid-template-columns:1.25fr 1fr;gap:48px;align-items:center}
.m .tag{font-size:clamp(22px,2.4vw,30px);font-weight:700;color:var(--gold)}.m .hero h1{color:#fff;font-size:clamp(36px,5vw,62px);font-weight:800;margin-bottom:12px}
.m form{display:flex;gap:6px;background:#fff;border-radius:12px;padding:6px;margin-block:24px 16px;max-width:620px;transition:box-shadow .3s}.m form:focus-within{box-shadow:0 0 0 4px var(--gold)}.m input{flex:1;min-width:0;border:0;outline:0;font:16px Mukta,sans-serif;padding-inline:12px}
.m .chips{display:flex;flex-wrap:wrap;gap:8px}.m .chips a{display:block;border:1px solid rgba(255,255,255,.4);border-radius:30px;padding:3px 14px;transition:.25s}.m .chips a:hover{background:#fff;color:var(--teal)}
.m .art{max-width:420px;max-height:calc(100vh - 230px);margin:auto;object-fit:contain}
.m .frieze{display:grid;grid-template-columns:repeat(8,1fr);gap:4px;border-top:4px solid var(--gold);background:var(--gold)}.m .frieze span{aspect-ratio:16/9;background-size:400% 400%}
.m .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,268px),1fr));gap:24px}
.m .prog a{display:flex;flex-direction:column;gap:10px;height:100%;padding:28px;border-radius:16px;background:var(--mar);color:#fff;transition:translate .4s var(--e),box-shadow .4s}.m .prog li:nth-child(2) a{background:var(--teal)}.m .prog li:nth-child(3) a{background:#a84400}
.m .prog a:hover{translate:0 -8px;box-shadow:0 20px 34px rgba(23,51,60,.28)}.m .prog h3{color:#fff;font-size:22px}.m .prog i{font-style:normal;font-size:34px;transition:scale .4s var(--e);align-self:flex-start}.m .prog a:hover i{scale:1.25}.m .prog b{margin-top:auto}.m .prog b::after,.m .go::after{content:" →";display:inline-block;transition:translate .3s}.m a:hover>b::after,.m a:hover .go::after{translate:6px}
.m .head{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap}
.m .tabs{display:flex;gap:8px;overflow-x:auto;padding:4px;margin-bottom:20px}.m .tabs button{flex:none;border:1px solid var(--line);background:#fff;border-radius:30px;padding:8px 20px;font:600 15px Mukta,sans-serif;color:var(--ink);cursor:pointer;transition:background .3s,color .3s}.m .tabs button[aria-pressed=true]{background:var(--teal);color:#fff}
.m .card{display:flex;flex-direction:column;height:100%;background:#fff;border:1px solid var(--line);border-radius:14px;overflow:hidden;transition:translate .4s var(--e),box-shadow .4s}.m .card:hover{translate:0 -8px;box-shadow:0 22px 36px -10px rgba(23,51,60,.25)}
.m .pic{overflow:hidden;aspect-ratio:16/9;background:var(--line)}.m .pic img{width:100%;height:100%;object-fit:cover;transition:scale .8s var(--e)}.m a:hover .pic img{scale:1.08}
.m .body{display:flex;flex:1;flex-direction:column;gap:6px;padding:16px 18px}.m .sub{color:var(--brand);font-weight:700;font-size:14px}.m .meta{font-size:14px;color:#586a71;margin-top:auto}
.m .foot{display:flex;justify-content:space-between;border-top:1px solid var(--line);padding-top:12px;margin-top:6px}.m .foot del{font-size:14px;font-weight:400;margin-left:6px}.m .go{color:var(--brand);font-weight:700}
.m .nums{background:var(--gold);color:var(--ink);padding-block:28px}.m .nums ul{display:flex;flex-wrap:wrap;justify-content:space-around;gap:20px;font-weight:600;font-size:18px}.m .nums b{font-size:46px;color:var(--mar);margin-right:8px}
.m .steps{display:grid;grid-template-columns:repeat(4,1fr);gap:28px;counter-reset:s}.m .steps li{position:relative;counter-increment:s}.m .steps li::before{content:counter(s);display:grid;place-items:center;width:46px;height:46px;border-radius:50%;background:var(--teal);color:#fff;font-weight:700;font-size:20px;margin-bottom:12px}
.m .steps li:not(:last-child)::after{content:"";position:absolute;top:22px;left:56px;right:-18px;height:2px;background:var(--gold);transform-origin:left;transition:transform .8s var(--e) calc(var(--d) + .3s)}
.m .src{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}.m .src li{display:grid;place-items:center;min-height:76px;background:#fff;border:1px solid var(--line);border-radius:10px;font-weight:700;color:var(--ink);text-align:center}
.m .two{display:grid;grid-template-columns:1fr 1fr;gap:32px;align-items:center}
.m .team img,.m .how img{width:100%;aspect-ratio:1;object-fit:cover}.m .how img{aspect-ratio:8/5}
.m .acc{border-bottom:1px solid var(--line)}.m .acc button{display:flex;justify-content:space-between;width:100%;background:none;border:0;padding:18px 4px;font:600 17px Mukta,sans-serif;color:var(--ink);cursor:pointer;text-align:left}.m .acc button::after{content:"+";font-size:24px;color:var(--brand);transition:rotate .4s var(--e)}.m .acc.on button::after{rotate:45deg}
.m .acc div{display:grid;grid-template-rows:0fr;visibility:hidden;transition:.45s var(--e)}.m .acc.on div{grid-template-rows:1fr;visibility:visible}.m .acc p{overflow:hidden}.m .acc.on p{padding-bottom:16px}
.m footer{background:var(--teal);color:#cfdcdf;border-top:4px solid var(--gold);padding-block:48px 24px}.m footer .w{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:32px}.m footer b{color:#fff}.m footer a:hover{color:var(--gold)}.m footer img{height:96px}
.m .bar{position:fixed;inset:0 0 auto;height:3px;background:var(--brand);z-index:30;transform-origin:left;transform:scaleX(0)}
@media(max-width:900px){.m .hero .w,.m .two,.m footer .w{grid-template-columns:1fr}.m .steps{grid-template-columns:1fr 1fr}.m .steps li::after{display:none}.m .src{grid-template-columns:1fr 1fr}.m .frieze{grid-template-columns:repeat(4,1fr)}.m .frieze span:nth-child(n+5){display:none}.m header{position:static}}
@media(prefers-reduced-motion:no-preference){
.m .rv{opacity:0;translate:0 36px}.m .rv.in{opacity:1;translate:0;transition:opacity .8s var(--e) var(--d),translate .8s var(--e) var(--d)}
.m .steps li:not(.in)::after{transform:scaleX(0)}
.m .hero .w>div>*{animation:up .9s var(--e) both}.m .hero .w>div>:nth-child(2){animation-delay:.08s}.m .hero .w>div>:nth-child(3){animation-delay:.16s}.m .hero .w>div>:nth-child(4){animation-delay:.24s}.m .hero .w>div>:nth-child(5){animation-delay:.32s}
.m .art{animation:up 1.1s .2s var(--e) both,float 7s 1.3s ease-in-out infinite}.m .pop{animation:up .7s var(--e) both}
@keyframes up{from{opacity:0;transform:translateY(28px)}}@keyframes float{50%{transform:translateY(-10px)}}
@supports (animation-timeline:scroll()){.m .bar{animation:grow linear;animation-timeline:scroll()}@keyframes grow{to{transform:scaleX(1)}}}}
@media(prefers-reduced-motion:reduce){.m *{transition:none!important}}
`;

const rv = (i = 0) => ({ className: "rv", style: { "--d": `${(i % 4) * 90}ms` } });

function Card({ id, subject, title, uni, desc, meta, price, old, soon }) {
  return (
    <a className="card" href={course(title, id)}>
      <div className="pic"><img src={thumb(id)} alt="" loading="lazy" /></div>
      <div className="body">
        <span className="sub">{subject}</span>
        <h3>{title}</h3>
        <span>{uni}</span>
        <p>{desc}</p>
        <span className="meta">{meta}</span>
        <div className="foot"><b>{soon ? "Coming soon" : price ? `₹${price}` : "Free"}{old && <del>₹{old}</del>}</b><span className="go">View course</span></div>
      </div>
    </a>
  );
}

export default function HomePage() {
  const [tab, setTab] = useState(-1);
  const [faq, setFaq] = useState(-1);
  const [stuck, setStuck] = useState(false);
  const shown = courses.filter((c) => tab < 0 || +c[1] === tab).slice(0, 8);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      e.target.classList.add("in");
      const n = e.target.querySelector("[data-n]");
      if (!n || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const start = performance.now();
      const tick = (t) => { const k = Math.min(1, Math.max(0, (t - start) / 1400)); n.textContent = Math.round(n.dataset.n * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }), { threshold: 0.15 });
    document.querySelectorAll(".rv").forEach((el) => io.observe(el));
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  return (
    <div className="m">
      <style>{css}</style>
      <div className="bar" />
      <div className="gov"><div className="w"><span>महाराष्ट्र शासन | Government of Maharashtra</span><a href="https://youtu.be/GoYkkI4_xjY">How to register</a></div></div>
      <header className={stuck ? "s" : ""}>
        <nav className="w">
          <a className="logo" href={B}><img src={up("system/mahadnyandeep-logo.png")} alt="" /><span>महाज्ञानदीप<small>MahaDnyandeep · Higher and Technical Education Department</small></span></a>
          <div className="drop"><a href={u("home/courses")}>Courses ▾</a><ul>{programmes.map(([p]) => <li key={p}><a href={cat(p)}>{p}</a></li>)}</ul></div>
          <a href={u("universities")}>Universities</a><a href={u("home/about_us")}>About us</a><a href={u("home/faq")}>FAQ</a><a href={u("home/contact_us")}>Contact us</a>
          <a className="btn line" href={u("login")}>Login</a><a className="btn" href={u("sign_up")}>Join now</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="w">
            <div>
              <p className="tag" lang="mr">शिक्षण कुठेही, कधीही!</p>
              <h1>Learn anywhere, any time</h1>
              <p>Online courses in Indian knowledge systems, open electives and job skills for students across Maharashtra.</p>
              <form action={u("home/search")}><input type="search" name="query" aria-label="What do you want to learn" placeholder="What do you want to learn" /><button className="btn">Search</button></form>
              <ul className="chips">{["Programming", "Marketing", "IKS Foundations", "Professional Skills", "Agriculture and Rural Development"].map((c) => <li key={c}><a href={cat(c)}>{c}</a></li>)}</ul>
            </div>
            <img className="art" src={up("system/mahadnyandeep-hero.webp")} alt="Two students learning together on a laptop" />
          </div>
        </section>
        <div className="frieze" aria-hidden="true">{[[0, 0], [1, 0], [2, 1], [3, 1], [1, 2], [2, 2], [1, 1], [3, 2]].map(([c, r]) => <span key={`${c}${r}`} style={{ backgroundImage: `url(${u("assets/frontend/default-new/image/mdd/landmarks.webp")})`, backgroundPosition: `${(c * 100) / 3}% ${(r * 100) / 3}%` }} />)}</div>

        <section><div className="w">
          <h2 className="rv">All the skills you need in one place</h2>
          <ul className="grid prog">{programmes.map(([t, icon, d], i) => <li key={t} {...rv(i)}><a href={cat(t)}><i aria-hidden="true">{icon}</i><h3>{t}</h3><p>{d}</p><b>Explore courses</b></a></li>)}</ul>
        </div></section>

        <section className="band"><div className="w">
          <div className="head"><h2>Featured courses</h2><a className="btn line" style={{ alignSelf: "start" }} href={u("home/courses")}>View all 20 courses</a></div>
          <div className="tabs">{["All", ...programmes.map((p) => p[0])].map((t, i) => <button key={t} aria-pressed={tab === i - 1} onClick={() => setTab(i - 1)}>{t}</button>)}</div>
          <div className="grid" key={tab}>{shown.map(([id, , subject, title, un, lessons, time, price, old, desc], i) => <div className="pop" style={{ animationDelay: `${(i % 4) * 80}ms` }} key={id}><Card {...{ id, subject, title, desc, price, old }} uni={unis[un]} meta={`${lessons} lessons · ${time} · ★ 4.5 (2)`} /></div>)}</div>
        </div></section>

        <section className="nums"><ul className="w">{[[20, "online courses"], [132, "video lectures"], [72, "hours of learning"], [14, "subjects"]].map(([n, t], i) => <li key={t} {...rv(i)}><b data-n={n}>{n}</b>{t}</li>)}</ul></section>

        <section><div className="w">
          <h2 className="rv">Start in four steps</h2>
          <ol className="steps">{[["Create your account", "Sign up with your name and email address."], ["Choose a course", "Browse by subject, or search for a topic you need."], ["Watch the lectures", "Preview any lesson first, then learn at your own pace."], ["Track your progress", "Pick up where you left off, on a phone or a computer."]].map(([t, d], i) => <li key={t} {...rv(i)}><h3>{t}</h3><p>{d}</p></li>)}</ol>
        </div></section>

        <section className="band"><div className="w two">
          <div className="rv"><h2>Lectures from India's leading institutions</h2><p>Courses bring together open video lectures published by these institutions.</p></div>
          <ul className="src">{["NPTEL", "IIT Madras", "IIT Bombay", "IIT Kharagpur", "IIT Kanpur", "IIT Roorkee", "IISc Bengaluru", "CEC"].map((n, i) => <li key={n} {...rv(i)}>{n}</li>)}</ul>
        </div></section>

        <section><div className="w">
          <h2 className="rv">Coming soon</h2>
          <div className="grid">{[["35", "Environmental Studies", "Renewable Energy and Sustainability", "Solar, wind and bio-energy for homes, farms and industry."], ["34", "Agriculture and Rural Development", "Drone Technology in Agriculture", "How drones help farmers survey fields, spray crops and watch plant health."]].map(([id, subject, title, desc], i) => <div key={id} {...rv(i)}><Card {...{ id: +id, subject, title, desc }} uni="MahaDnyandeep Central" meta="Beginner" soon /></div>)}</div>
        </div></section>

        <section className="band"><div className="w">
          <h2 className="rv">Course teams</h2>
          <div className="grid team">{[["Open Electives", "electives", 11, "Law, environment, agriculture and communication"], ["Commerce", "commerce", 10, "Accounting, management and marketing"], ["Digital Skills", "digital", 9, "Programming and cloud"], ["IKS", "iks", 8, "Indian Knowledge System"]].map(([n, img, id, d], i) => <div key={id} {...rv(i)}><a className="card" href={u(`home/instructor_page/${id}`)}><div className="pic" style={{ aspectRatio: 1 }}><img src={up(`user_image/optimized/mdd-team-${img}.jpg`)} alt="" loading="lazy" /></div><div className="body"><h3>{n} Course Team</h3><p>{d}</p></div></a></div>)}</div>
        </div></section>

        <section><div className="w">
          <h2 className="rv">How learning works here</h2>
          <div className="grid how">{[["learn-at-your-own-pace", "Learn at your own pace", "Lectures are split into short sections. Pause and come back later, and your progress is saved."], ["learn-from-respected-teachers", "Learn from respected teachers", "Lectures come from institutions such as the IITs, NPTEL and CEC."], ["check-what-you-have-learned", "Check what you have learned", "Every course ends with revision notes and a quiz."]].map(([img, t, d], i) => <div key={img} {...rv(i)}><div className="card"><div className="pic" style={{ aspectRatio: "8/5" }}><img src={up(`system/motivations/mdd-${img}.jpg`)} alt="" loading="lazy" /></div><div className="body"><h3>{t}</h3><p>{d}</p></div></div></div>)}</div>
        </div></section>

        <section className="band"><div className="w">
          <h2 className="rv">Frequently asked questions</h2>
          {faqs.map(([q, a], i) => <div key={q} className={`acc${faq === i ? " on" : ""}`}><button aria-expanded={faq === i} onClick={() => setFaq(faq === i ? -1 : i)}>{q}</button><div><p>{a}</p></div></div>)}
        </div></section>

        <section><div className="w">
          <h2 className="rv">From the blog</h2>
          <div className="grid">{[["Your first steps in Python", 6, "Digital Skills", "14 Dec 2026"], ["Yoga as a field of study", 5, "Indian Knowledge System", "17 Dec 2026"], ["Choosing an open elective", 4, "Study Skills", "20 Dec 2026"]].map(([t, id, s, d], i) => <div key={id} {...rv(i)}><a className="card" href={u(`blog/details/${slug(t)}/${id}`)}><div className="pic"><img src={up(`blog/thumbnail/mdd-${slug(t)}.jpg`)} alt="" loading="lazy" /></div><div className="body"><span className="sub">{s}</span><h3>{t}</h3><span className="meta">{d}</span></div></a></div>)}</div>
        </div></section>

        <section><div className="w two">
          {[["Join now to start learning", "Create a free account and begin your first course today.", "Get started", "sign_up", "#fff0e4"], ["Become a new instructor", "Share your subject with students across Maharashtra.", "Join now", "user/become_an_instructor", "#f3f6f7"]].map(([t, d, b, p, bg], i) => <div key={t} {...rv(i)}><div style={{ background: bg, borderRadius: 16, padding: 36 }}><h2 style={{ marginBottom: 6 }}>{t}</h2><p style={{ marginBottom: 20 }}>{d}</p><a className="btn" href={u(p)}>{b}</a></div></div>)}
        </div></section>
      </main>

      <footer>
        <div className="w">
          <div><img src={up("system/mahadnyandeep-logo.png")} alt="" /><p><b>महाज्ञानदीप</b></p><p>Higher and Technical Education Department, Government of Maharashtra</p></div>
          {[["Top categories", ["Cyber Security", "IKS Foundations", "Programming", "Artificial Intelligence", "Marketing", "Entrepreneurship"].map((c) => [c, cat(c)])], ["Useful links", [["Blog", u("blog")], ["All courses", u("home/courses")], ["Sign up", u("sign_up")]]], ["Help", [["Universities", "universities"], ["Join as a university", "universities/apply"], ["Contact us", "home/contact_us"], ["About us", "home/about_us"], ["Privacy policy", "home/privacy_policy"], ["Terms and condition", "home/terms_and_condition"], ["FAQ", "home/faq"], ["Refund policy", "home/refund_policy"], ["Cookie policy", "home/cookie_policy"]].map(([t, p]) => [t, u(p)])]].map(([h, l]) => <ul key={h}><li><b>{h}</b></li>{l.map(([t, href]) => <li key={t}><a href={href}>{t}</a></li>)}</ul>)}
        </div>
        <p style={{ textAlign: "center", marginTop: 32 }}>© 2026 MahaDnyandeep</p>
      </footer>
    </div>
  );
}
