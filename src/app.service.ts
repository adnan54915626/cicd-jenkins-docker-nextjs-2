import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getResumePage(): string {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>My Resume</title>

<style>

*{
margin:0;
padding:0;
box-sizing:border-box;
font-family:Arial,Helvetica,sans-serif;
}

body{
background:#f4f6f9;
display:flex;
justify-content:center;
padding:40px;
}

.container{
width:900px;
background:white;
border-radius:15px;
overflow:hidden;
box-shadow:0 10px 25px rgba(0,0,0,.15);
display:flex;
}

.left{
width:35%;
background:#0f172a;
color:white;
padding:30px;
}

.left img{
width:150px;
height:150px;
border-radius:50%;
display:block;
margin:auto;
margin-bottom:20px;
border:4px solid white;
}

.left h2{
text-align:center;
margin-bottom:5px;
}

.left h4{
text-align:center;
font-weight:normal;
color:#cbd5e1;
margin-bottom:25px;
}

.section{
margin-top:25px;
}

.section h3{
margin-bottom:10px;
border-bottom:2px solid white;
padding-bottom:5px;
}

.section p,
.section li{
font-size:15px;
margin:8px 0;
}

.right{
width:65%;
padding:40px;
}

.right h1{
color:#2563eb;
margin-bottom:10px;
}

.right h2{
margin-top:25px;
margin-bottom:10px;
color:#0f172a;
border-bottom:2px solid #2563eb;
padding-bottom:5px;
}

.card{
background:#f8fafc;
padding:15px;
border-radius:10px;
margin-bottom:15px;
}

.skills{
display:flex;
flex-wrap:wrap;
gap:10px;
}

.skill{
background:#2563eb;
color:white;
padding:8px 15px;
border-radius:20px;
font-size:14px;
}

.footer{
text-align:center;
margin-top:20px;
color:gray;
}

</style>

</head>

<body>

<div class="container">

<div class="left">

<img src="https://i.pravatar.cc/300" />

<h2>John Doe</h2>
<h4>Full Stack Developer</h4>

<div class="section">
<h3>Contact</h3>

<p>📧 john@example.com</p>
<p>📱 +1 123-456-7890</p>
<p>📍 Toronto, Canada</p>

</div>

<div class="section">

<h3>Skills</h3>

<ul>
<li>React</li>
<li>TypeScript</li>
<li>NestJS</li>
<li>Docker</li>
<li>Jenkins</li>
<li>Git</li>
<li>NodeJS</li>
<li>MongoDB</li>

</ul>

</div>

</div>

<div class="right">

<h1>Professional Summary</h1>

<p>
Passionate Full Stack Developer with experience in building modern web
applications using React, NestJS, Docker, Jenkins and CI/CD pipelines.
Strong problem-solving skills and experience developing scalable applications.
</p>

<h2>Experience</h2>

<div class="card">

<h3>Software Developer</h3>

<b>ABC Technologies</b>

<p>2024 - Present</p>

<p>
Developed enterprise web applications using React, NestJS and Docker.
Built automated CI/CD pipelines with Jenkins and GitHub.
</p>

</div>

<div class="card">

<h3>Frontend Developer Intern</h3>

<b>XYZ Solutions</b>

<p>2023 - 2024</p>

<p>
Built responsive user interfaces with React and TypeScript.
Worked with REST APIs and improved application performance.
</p>

</div>

<h2>Education</h2>

<div class="card">

<h3>Bachelor of Computer Science</h3>

<p>ABC University</p>

<p>2020 - 2024</p>

</div>

<h2>Technical Skills</h2>

<div class="skills">

<div class="skill">React</div>
<div class="skill">TypeScript</div>
<div class="skill">NestJS</div>
<div class="skill">Docker</div>
<div class="skill">Jenkins</div>
<div class="skill">GitHub</div>
<div class="skill">MongoDB</div>
<div class="skill">REST API</div>

</div>

<div class="footer">

<br><br>

Designed with ❤️ using NestJS

</div>

</div>

</div>

</body>
</html>
`;
  }
}