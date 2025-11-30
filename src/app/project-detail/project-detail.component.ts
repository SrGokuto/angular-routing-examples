import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

interface ProjectDetail {
  id: number;
  title: string;
  description: string;
  fullDescription: string;
  technologies: string[];
  features: string[];
  image: string;
  demoUrl?: string;
  repoUrl?: string;
}

@Component({
  selector: 'app-project-detail',
  imports: [CommonModule, RouterLink],
  templateUrl: './project-detail.component.html',
  styleUrl: './project-detail.component.scss'
})
export class ProjectDetailComponent implements OnInit {
  projectId: number | null = null;
  
  // Datos de proyectos con información detallada
  projectsData: { [key: number]: ProjectDetail } = {
    1: {
      id: 1,
      title: 'Sistema de Gestión Escolar',
      description: 'Aplicación web completa para la gestión de estudiantes, profesores y calificaciones.',
      fullDescription: 'Sistema integral desarrollado para instituciones educativas que permite administrar todos los aspectos académicos y administrativos. Incluye módulos de gestión de estudiantes, profesores, calificaciones, asistencia y reportes.',
      technologies: ['Angular', 'Node.js', 'PostgreSQL', 'Express'],
      features: [
        'Dashboard administrativo con métricas en tiempo real',
        'Gestión completa de estudiantes y profesores',
        'Sistema de calificaciones y reportes académicos',
        'Control de asistencia automatizado',
        'Notificaciones por email',
        'Roles y permisos personalizables'
      ],
      image: 'https://via.placeholder.com/800x400/667eea/ffffff?text=Sistema+de+Gestion+Escolar',
      demoUrl: 'https://demo-escolar.example.com',
      repoUrl: 'https://github.com/usuario/gestion-escolar'
    },
    2: {
      id: 2,
      title: 'E-Commerce Moderno',
      description: 'Plataforma de comercio electrónico con carrito de compras y pasarela de pagos.',
      fullDescription: 'Plataforma completa de comercio electrónico construida con las últimas tecnologías web. Ofrece una experiencia de compra fluida con integración de múltiples métodos de pago y sistema de inventario en tiempo real.',
      technologies: ['React', 'TypeScript', 'MongoDB', 'Stripe'],
      features: [
        'Catálogo de productos con búsqueda avanzada',
        'Carrito de compras persistente',
        'Integración con Stripe para pagos',
        'Sistema de gestión de inventario',
        'Panel de administración completo',
        'Sistema de reseñas y calificaciones'
      ],
      image: 'https://via.placeholder.com/800x400/764ba2/ffffff?text=E-Commerce+Moderno',
      demoUrl: 'https://demo-ecommerce.example.com',
      repoUrl: 'https://github.com/usuario/ecommerce-moderno'
    },
    3: {
      id: 3,
      title: 'App de Gestión de Tareas',
      description: 'Aplicación móvil para la gestión de tareas con sincronización en la nube.',
      fullDescription: 'Aplicación móvil multiplataforma que permite a usuarios y equipos gestionar sus tareas de manera eficiente. Con sincronización en tiempo real y capacidades de colaboración.',
      technologies: ['Flutter', 'Firebase', 'Dart', 'Cloud Functions'],
      features: [
        'Creación y organización de tareas',
        'Sincronización en tiempo real',
        'Notificaciones push',
        'Trabajo colaborativo en equipos',
        'Etiquetas y categorías personalizables',
        'Modo offline con sincronización posterior'
      ],
      image: 'https://via.placeholder.com/800x400/f093fb/ffffff?text=Gestion+de+Tareas',
      demoUrl: 'https://play.google.com/store/apps/details?id=com.example.tasks',
      repoUrl: 'https://github.com/usuario/task-manager'
    },
    4: {
      id: 4,
      title: 'Dashboard Analítico',
      description: 'Panel de control con visualización de datos en tiempo real.',
      fullDescription: 'Dashboard empresarial que permite visualizar métricas y KPIs importantes a través de gráficos interactivos. Incluye capacidades de análisis predictivo y exportación de reportes.',
      technologies: ['Vue.js', 'D3.js', 'Python', 'FastAPI'],
      features: [
        'Visualización de datos en tiempo real',
        'Gráficos interactivos y personalizables',
        'Análisis predictivo con ML',
        'Exportación de reportes en múltiples formatos',
        'Alertas automáticas',
        'API REST documentada'
      ],
      image: 'https://via.placeholder.com/800x400/4facfe/ffffff?text=Dashboard+Analitico',
      demoUrl: 'https://demo-dashboard.example.com',
      repoUrl: 'https://github.com/usuario/dashboard-analitico'
    }
  };

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.projectId = +params['id'];
    });
  }

  getProject(): ProjectDetail | null {
    if (this.projectId && this.projectsData[this.projectId]) {
      return this.projectsData[this.projectId];
    }
    return null;
  }
}
