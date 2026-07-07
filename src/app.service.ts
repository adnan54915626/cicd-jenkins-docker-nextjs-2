import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getResume() {
    return {
      name: "John Doe",
      title: "Full Stack Developer",
      email: "john@example.com",
      phone: "+1 123-456-7890",
      location: "Toronto, Canada",

      summary:
        "Passionate Full Stack Developer with experience in React, NestJS, Docker and Jenkins.",

      education: [
        {
          degree: "Bachelor of Computer Science",
          university: "ABC University",
          year: "2024",
        },
      ],

      experience: [
        {
          company: "XYZ Technologies",
          role: "Software Developer",
          duration: "2024 - Present",
        },
      ],

      skills: [
        "React",
        "TypeScript",
        "NestJS",
        "Docker",
        "Jenkins",
        "Git",
      ],
    };
  }
}