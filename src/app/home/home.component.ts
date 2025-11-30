import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  personalInfo = {
    name: 'Jeonardo José Perche Durán',
    title: 'Desarrollador Full Stack',
    bio: 'Apasionado por la tecnología y el desarrollo de software. Amante de Linux y el Software Libre.',
    image: 'https://a.ppy.sh/19030512?1614700614.jpeg',
    interests: [
      'Desarrollo Web',
      'Inteligencia Artificial',
      'Arquitectura de Software',
      'Metodologías Ágiles',
      'Software Libre',
      'Desarrollo Sostenible',
      'Hardware',
      'Ciberseguridad',
      'Videojuegos',
      'Desarrollo de Videojuegos'
    ],
    skills: [
      { name: 'Angular', level: 5 },
      { name: 'TypeScript', level: 40 },
      { name: 'Node.js', level: 30 },
      { name: 'Python', level: 20 },
      { name: 'SQL', level: 60 },
      { name: 'Git', level: 75 },
      { name: 'Docker', level: 28 },
      { name: 'Linux', level: 35 },
      { name: 'PHP', level: 60 },
      { name: 'JavaScript', level: 65 },
      { name: 'C#', level: 10 },
      { name: 'Java', level: 5 }
    ]
  };
}
