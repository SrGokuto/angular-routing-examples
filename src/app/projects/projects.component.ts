import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

export interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  image: string;
  link: string;
}

@Component({
  selector: 'app-projects',
  imports: [CommonModule, RouterLink],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent {
  openLink(url: string) {
    window.open(url, '_blank');
  }
  projects: Project[] = [
    {
      id: 1,
      title: 'DisTrix Bridge',
      description: 'Script sencillo de Node.js que hace de puente entre un chat de Matrix y un canal de Discord, utilizando la API de Discord y el SDK de Matrix.',
      technologies: ['Node.js'],
      image: 'https://rawcdn.githack.com/SrGokuto/cdn-inferna/fd3f7d24cf186aa65ecbbc25c9e97f4fc64e79e0/20210502154633!Matrix_icon.svg.jpg',
      link: 'https://github.com/SrGokuto/DisTrix'
    },
    {
      id: 2,
      title: 'Woltack-RE',
      description: 'Aplicación hecha en C# para generar codigos de regalo (Todos codigos sin probar, pues se generan de forma pseudoaleatoria).de diferentes plataformas. Le tengo especial cariño a este proyecto ya que fue mi primer proyecto público',
      technologies: ['C#'],
      image: 'https://raw.githack.com/SrGokuto/cdn-inferna/main/icon.png',
      link: 'https://github.com/SrGokuto/Woltack-RE'
    },
    {
      id: 3,
      title: 'BalatroFolio',
      description: 'Página web tipo portafolio hecha con tecnologías vanilla (HTML, CSS, JS). Un proyecto sencillo a largo plazo para practicar y mejorar mis habilidades en desarrollo web front-end.',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      image: 'https://support.discord.com/hc/user_images/5O_1di3yc-0yQiCpsQ576w.png',
      link: 'https://github.com/SrGokuto/BalatroFolio'
    },
    {
      id: 4,
      title: 'TackTube',
      description: 'Aplicacion android hecha en Python para descargar videos de YouTube.',
      technologies: ['Python'],
      image: 'https://support.discord.com/hc/user_images/5O_1di3yc-0yQiCpsQ576w.png',
      link: 'https://github.com/SrGokuto/TackTube'
    }
  ];
}
