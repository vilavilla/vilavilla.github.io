import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, MotionConfig, useScroll, useSpring } from 'framer-motion';
import {
    Sun, Moon, Globe, Github, Linkedin, Mail, ExternalLink,
    Briefcase, GraduationCap, Code2, Brain, Terminal, Cpu,
    Eye, Gamepad2, Bot, Database, Cloud, Container,
    ChevronRight, Sparkles, MapPin, Calendar, ArrowRight, Copy, Check,
    Menu, X, Download, LockKeyhole, Award
} from 'lucide-react';

// ═══════════════════════════════════════════════════════════════════════════════
// TRANSLATIONS — Multi-language support (EN, ES, CAT, IT, FR, DE)
// ═══════════════════════════════════════════════════════════════════════════════

const translations = {
    en: {
        nav: {
            about: 'About',
            experience: 'Experience',
            projects: 'Projects',
            skills: 'Skills',
            contact: 'Contact'
        },
        header: {
            name: 'Joan Vila Orús',
            role: 'Computer Vision & Applied AI Engineer',
            subtitle: "Building computer vision and AI systems for real-world applications — industrial vision, LLM systems and 3D/VR",
            status: "Open to collaborations",
            cta: 'View Projects',
            download: 'Download CV'
        },
        about: {
            title: 'About Me',
            description: 'I build end-to-end AI systems — backend, model integration, data pipelines and real user-facing interaction. Main focus: computer vision, 3D perception, applied LLMs and VR',
            passion: 'Passionate about pushing the boundaries of human-computer interaction through immersive technologies and intelligent systems',
            location: 'Girona, Spain',
            stat1: '1+ yr', stat1label: "Hands-on AI Experience",
            stat2: '4+', stat2label: 'AI Systems Built'
        },
        experience: {
            title: 'Experience & Education',
            timeline: [
                {
                    org: "Tavil Ind, SAU",
                    subtitle: "R&D",
                    role: "Computer Vision Engineer",
                    desc: "Computer vision and AI for industrial automation, inspection and production equipment — image processing, deep learning and industrial camera integration",
                    period: "Nov 2026 – Present",
                    type: 'work'
                },
                {
                    org: 'Hospital Clínic de Barcelona',
                    subtitle: 'Research Unit',
                    role: "Machine Learning Engineer Intern",
                    desc: "Implemented, fine-tuned and evaluated BERT-based models for clinical-text anonymization. Designed reproducible benchmarks, explored LLM-based synthetic data and integrated Google Vertex AI into the experimentation workflow.",
                    period: 'Sep 2025 – Mar 2026',
                    type: 'work'
                },
                {
                    org: 'Sapienza Università di Roma',
                    subtitle: 'Erasmus+ Scholar',
                    role: 'Exchange Student',
                    desc: 'AI, data management, robotics and computer vision coursework',
                    period: 'Feb 2026 – Jul 2026',
                    type: 'education'
                },
                {
                    org: 'UPC – FIB',
                    subtitle: 'Barcelona',
                    role: 'Computer Engineering Degree',
                    desc: "Algorithms, Python, C++, computer graphics, ML and system design · Bachelor Thesis grade: 9.5/10",
                    period: '2022 – 2026',
                    type: 'education'
                },
                {
                    org: 'Magnus Award 2026',
                    subtitle: 'FIB-UPC',
                    role: "Award",
                    desc: "AI applied to energy markets, for the transfer proposal of my thesis' AI assistant architecture.",
                    period: '2026',
                    type: 'award'
                }
            ]
        },
        projects: {
            title: 'Featured Systems',
            items: [
                {
                    name: 'Embodied AI VR Assistant',
                    tag: 'Thesis Project',
                    tagColor: 'blue',
                    desc: 'AI-powered interactive guide for a VR anatomy simulation with voice interaction and RAG',
                    arch: ['Unity VR', 'FastAPI Backend', 'RAG Retrieval', 'Local LLM', 'Voice Response'],
                    tech: ['Unity', 'C#', 'Python', 'FastAPI', 'RAG', 'ChromaDB', 'Whisper', 'Piper', 'Ollama'],
                    link: 'https://github.com/vilavilla/vr-embodied-ai-agent'
                },
                {
                    name: 'Assistive Computer Vision',
                    tag: 'Computer Vision',
                    tagColor: 'purple',
                    desc: 'Real-time object detection system designed to assist visually impaired users navigate',
                    arch: ['Camera Input', 'YOLOv8 Detection', 'Object Filtering', 'Audio Output'],
                    tech: ['Python', 'YOLOv8', 'OpenCV'],
                    link: 'https://github.com/vilavilla/BlindNav'
                },
                {
                    name: 'Clinical NLP Anonymization Pipeline',
                    tag: 'Research Internship',
                    tagColor: 'amber',
                    desc: 'AI pipeline to anonymize sensitive clinical documents in a medical research context',
                    arch: ['Clinical Docs', 'Python Pipeline', 'AI Anonymization', 'Benchmarks', 'Evaluation'],
                    tech: ['Python', 'PyTorch', 'Transformers', 'BERT', 'Fine-tuning', 'NLP', 'Vertex AI', 'Benchmarking', 'Data pipelines'],
                    availability: 'Completed · Private repository',
                    link: null
                },
                {
                    name: 'AI Performance Coach',
                    tag: 'Work in Progress',
                    tagColor: 'green',
                    desc: 'Training assistant that generates adaptive workout plans using LLM reasoning and user goals',
                    arch: ['User Goals', 'Constraints', 'LLM Reasoning', 'Progression Rules', 'Workout Plan'],
                    tech: ['Python', 'FastAPI', 'LangChain', 'LLM APIs', 'prompt engineering', 'RAG', 'REST APIs'],
                    link: 'https://github.com/vilavilla/ENTRENADOR'
                }
            ]
        },
        skills: {
            title: 'Tech Stack',
            copyLabel: 'Click to copy',
            copiedLabel: 'Copied!',
            groups: [
                {
                    title: 'AI / LLMs',
                    icon: 'brain',
                    strong: ['Python', 'PyTorch', 'Transformers', 'LLM APIs', 'Prompt Engineering'],
                    working: ['RAG', 'ChromaDB', 'Cross-Encoder', 'LLM Evaluation'],
                    exploring: ['LangChain', 'Agentic AI', 'Fine-tuning']
                },
                {
                    title: 'Backend / Systems',
                    icon: 'terminal',
                    strong: ['Python', 'FastAPI', 'REST APIs', 'Git / GitHub'],
                    working: ['Docker', 'Linux', 'Data Pipelines', 'API Integration'],
                    exploring: ['Cloud Deployment', 'GCP / Vertex AI', 'AWS (basic)']
                },
                {
                    title: '3D / XR',
                    icon: 'gamepad',
                    strong: ['Unity', 'C#', 'VR Interaction'],
                    working: ['C++', 'OpenGL', '3D Graphics', 'Real-time Systems'],
                    exploring: ['Spatial AI', 'AR', 'CV for Immersive']
                },
                {
                    title: 'Computer Vision / Data',
                    icon: 'eye',
                    strong: [],
                    working: ['OpenCV', 'YOLOv8', 'Image Processing', 'Benchmarking'],
                    exploring: ['3D Vision', 'Scene Understanding']
                }
            ]
        },
        contact: {
            title: "Let's Connect",
            subtitle: "Open to computer vision, perception, applied AI and immersive technology opportunities",
            copyBtn: 'Click to copy email',
            copiedBtn: 'Email copied!'
        },
        footer: {
            built: 'Built with React, Tailwind & Framer Motion',
            rights: 'All rights reserved'
        }
    },

    es: {
        nav: {
            about: 'Sobre mí',
            experience: 'Experiencia',
            projects: 'Proyectos',
            skills: 'Habilidades',
            contact: 'Contacto'
        },
        header: {
            name: 'Joan Vila Orús',
            role: 'Ingeniero de Visión por Computador e IA Aplicada',
            subtitle: "Construyo sistemas de visión por computador e IA para aplicaciones reales — visión industrial, sistemas LLM y 3D/VR",
            status: "Abierto a colaboraciones",
            cta: 'Ver Proyectos',
            download: 'Descargar CV'
        },
        about: {
            title: 'Sobre Mí',
            description: 'Construyo sistemas de IA de extremo a extremo — backend, modelos, pipelines e interacción real. Foco principal: visión por computador, percepción 3D, LLMs aplicados y VR',
            passion: 'Apasionado por expandir los límites de la interacción humano-computadora a través de tecnologías inmersivas y sistemas inteligentes',
            location: 'Girona, España',
            stat1: '+1 año', stat1label: "Experiencia práctica en IA",
            stat2: '4+', stat2label: 'Sistemas IA'
        },
        experience: {
            title: 'Experiencia y Educación',
            timeline: [
                {
                    org: "Tavil Ind, SAU",
                    subtitle: "I+D",
                    role: "Ingeniero de Visión por Computador",
                    desc: "Visión por computador e IA para automatización industrial, inspección y equipos de producción — procesamiento de imagen, deep learning e integración con cámaras industriales",
                    period: "Nov 2026 – Presente",
                    type: 'work'
                },
                {
                    org: 'Hospital Clínic de Barcelona',
                    subtitle: 'Unidad de Investigación',
                    role: "Ingeniero de Machine Learning (Prácticas)",
                    desc: "Implementación, fine-tuning y evaluación de modelos basados en BERT para la anonimización de textos clínicos. Diseño de benchmarks reproducibles, exploración de datos sintéticos basados en LLM e integración de Google Vertex AI en el flujo de experimentación.",
                    period: 'Sep 2025 – Mar 2026',
                    type: 'work'
                },
                {
                    org: 'Sapienza Università di Roma',
                    subtitle: 'Beca Erasmus+',
                    role: 'Estudiante de Intercambio',
                    desc: 'IA, gestión de datos, robótica y visión por computador',
                    period: 'Feb 2026 – Jul 2026',
                    type: 'education'
                },
                {
                    org: 'UPC – FIB',
                    subtitle: 'Barcelona',
                    role: 'Grado en Ingeniería Informática',
                    desc: "Algoritmos, Python, C++, gráficos, ML y diseño de sistemas · Nota del Trabajo de Fin de Grado: 9,5/10",
                    period: '2022 – 2026',
                    type: 'education'
                },
                {
                    org: 'Magnus Award 2026',
                    subtitle: 'FIB-UPC',
                    role: "Premio",
                    desc: "IA aplicada a los mercados energéticos, por la propuesta de transferencia de la arquitectura del asistente de IA de mi TFG.",
                    period: '2026',
                    type: 'award'
                }
            ]
        },
        projects: {
            title: 'Sistemas Destacados',
            items: [
                {
                    name: 'Asistente VR con IA Encarnada',
                    tag: 'Proyecto de Tesis',
                    tagColor: 'blue',
                    desc: 'Guía interactiva con IA para una simulación de anatomía en VR. Construida con Unity/C#, Python/FastAPI, LLMs locales, RAG, speech-to-text y text-to-speech',
                    arch: ['Unity VR', 'Backend FastAPI', 'Recuperación RAG', 'LLM Local', 'Respuesta de Voz'],
                    tech: ['Unity', 'C#', 'Python', 'FastAPI', 'RAG', 'ChromaDB', 'Whisper', 'Piper', 'Ollama'],
                    link: 'https://github.com/vilavilla/vr-embodied-ai-agent'
                },
                {
                    name: 'Visión por Computador Asistiva',
                    tag: 'Visión por Computador',
                    tagColor: 'purple',
                    desc: 'Prototipo de detección de objetos para navegación asistiva, enfocado en detectar objetos relevantes para personas con discapacidad visual',
                    arch: ['Entrada Cámara', 'Detección YOLOv8', 'Filtrado', 'Salida de Audio'],
                    tech: ['Python', 'YOLOv8', 'OpenCV'],
                    link: 'https://github.com/vilavilla/BlindNav'
                },
                {
                    name: 'Pipeline de Anonimización NLP Clínico',
                    tag: 'Prácticas de Investigación',
                    tagColor: 'amber',
                    desc: 'Pipeline para procesar y anonimizar documentos clínicos usando técnicas de IA/NLP. Incluyó scripts Python, benchmarking de modelos, evaluación de LLMs y flujos de procesamiento con privacidad',
                    arch: ['Documentos Clínicos', 'Pipeline Python', 'Anonimización IA', 'Benchmarks', 'Evaluación'],
                    tech: ['Python', 'PyTorch', 'Transformers', 'BERT', 'Fine-tuning', 'NLP', 'Vertex AI', 'Benchmarking', 'Pipelines'],
                    availability: 'Completado · Repositorio privado',
                    link: null
                },
                {
                    name: 'AI Performance Coach',
                    tag: 'En Desarrollo',
                    tagColor: 'green',
                    desc: 'Asistente de entrenamiento con IA que genera planes de ejercicio adaptativos usando objetivos del usuario, restricciones, reglas de progresión y razonamiento LLM',
                    arch: ['Objetivos', 'Restricciones', 'Razonamiento LLM', 'Reglas Progresión', 'Plan'],
                    tech: ['Python', 'FastAPI', 'LangChain', 'LLM APIs', 'Prompt Eng.', 'RAG', 'REST APIs'],
                    link: 'https://github.com/vilavilla/ENTRENADOR'
                }
            ]
        },
        skills: {
            title: 'Stack Tecnológico',
            groups: [
                {
                    title: 'IA / LLMs',
                    icon: 'brain',
                    strong: ['Python', 'PyTorch', 'Transformers', 'LLM APIs', 'Prompt Engineering'],
                    working: ['RAG', 'ChromaDB', 'Cross-Encoder', 'Evaluación LLMs'],
                    exploring: ['LangChain', 'IA Agéntica', 'Fine-tuning']
                },
                {
                    title: 'Backend / Sistemas',
                    icon: 'terminal',
                    strong: ['Python', 'FastAPI', 'REST APIs', 'Git / GitHub'],
                    working: ['Docker', 'Linux', 'Pipelines de Datos', 'Integración APIs'],
                    exploring: ['Cloud', 'GCP / Vertex AI', 'AWS (basic)']
                },
                {
                    title: '3D / XR',
                    icon: 'gamepad',
                    strong: ['Unity', 'C#', 'Interacción VR'],
                    working: ['C++', 'OpenGL', 'Gráficos 3D', 'Tiempo Real'],
                    exploring: ['IA Espacial', 'AR', 'CV Inmersivo']
                },
                {
                    title: 'Visión por Computador / Datos',
                    icon: 'eye',
                    strong: [],
                    working: ['OpenCV', 'YOLOv8', 'Procesado de Imagen', 'Benchmarking'],
                    exploring: ['Visión 3D', 'Comprensión de Escena']
                }
            ]
        },
        contact: {
            title: 'Conectemos',
            subtitle: "Abierto a oportunidades en visión por computador, percepción, IA aplicada y tecnologías inmersivas",
            copyBtn: 'Clic para copiar email',
            copiedBtn: '¡Email copiado!'
        },
        footer: {
            built: 'Construido con React, Tailwind y Framer Motion',
            rights: 'Todos los derechos reservados'
        }
    },

    cat: {
        nav: {
            about: 'Sobre mi',
            experience: 'Experiència',
            projects: 'Projectes',
            skills: 'Habilitats',
            contact: 'Contacte'
        },
        header: {
            name: 'Joan Vila Orús',
            role: 'Enginyer de Visió per Computador i IA Aplicada',
            subtitle: "Construeixo sistemes de visió per computador i IA per a aplicacions reals — visió industrial, sistemes LLM i 3D/VR",
            status: "Obert a col·laboracions",
            cta: 'Veure Projectes',
            download: 'Descarregar CV'
        },
        about: {
            title: 'Sobre Mi',
            description: "Construeixo sistemes d'IA d'extrem a extrem — backend, models, pipelines i interacció real. Focus principal: visió per computador, percepció 3D, LLMs aplicats i VR",
            passion: "Apassionat per expandir els límits de la interacció humà-ordinador a través de tecnologies immersives i sistemes intel·ligents",
            location: 'Girona, Espanya',
            stat1: '+1 any', stat1label: "Experiència pràctica en IA",
            stat2: '4+', stat2label: 'Sistemes IA'
        },
        experience: {
            title: 'Experiència i Educació',
            timeline: [
                {
                    org: "Tavil Ind, SAU",
                    subtitle: "R+D",
                    role: "Enginyer de Visió per Computador",
                    desc: "Visió per computador i IA per a automatització industrial, inspecció i equips de producció — processament d'imatge, deep learning i integració amb càmeres industrials",
                    period: "Nov 2026 – Present",
                    type: 'work'
                },
                {
                    org: 'Hospital Clínic de Barcelona',
                    subtitle: 'Unitat de Recerca',
                    role: "Enginyer de Machine Learning (Pràctiques)",
                    desc: "Implementació, fine-tuning i avaluació de models basats en BERT per a l'anonimització de textos clínics. Disseny de benchmarks reproduïbles, exploració de dades sintètiques basades en LLM i integració de Google Vertex AI en el flux d'experimentació.",
                    period: 'Set 2025 – Mar 2026',
                    type: 'work'
                },
                {
                    org: 'Sapienza Università di Roma',
                    subtitle: 'Beca Erasmus+',
                    role: "Estudiant d'Intercanvi",
                    desc: 'IA, gestió de dades, robòtica i visió per computador',
                    period: 'Feb 2026 – Jul 2026',
                    type: 'education'
                },
                {
                    org: 'UPC – FIB',
                    subtitle: 'Barcelona',
                    role: "Grau en Enginyeria Informàtica",
                    desc: "Algorismes, Python, C++, gràfics, ML i disseny de sistemes · Nota del Treball de Fi de Grau: 9,5/10",
                    period: '2022 – 2026',
                    type: 'education'
                },
                {
                    org: 'Magnus Award 2026',
                    subtitle: 'FIB-UPC',
                    role: "Premi",
                    desc: "IA aplicada als mercats energètics, per la proposta de transferència de l'arquitectura de l'assistent d'IA del meu TFG.",
                    period: '2026',
                    type: 'award'
                }
            ]
        },
        projects: {
            title: 'Sistemes Destacats',
            items: [
                {
                    name: 'Assistent VR amb IA Encarnada',
                    tag: 'Projecte de Tesi',
                    tagColor: 'blue',
                    desc: "Guia interactiva amb IA per a una simulació d'anatomia en VR. Construïda amb Unity/C#, Python/FastAPI, LLMs locals, RAG, speech-to-text i text-to-speech",
                    arch: ['Unity VR', 'Backend FastAPI', 'Recuperació RAG', 'LLM Local', 'Resposta de Veu'],
                    tech: ['Unity', 'C#', 'Python', 'FastAPI', 'RAG', 'ChromaDB', 'Whisper', 'Piper', 'Ollama'],
                    link: 'https://github.com/vilavilla/vr-embodied-ai-agent'
                },
                {
                    name: 'Visió per Computador Assistiva',
                    tag: 'Visió per Computador',
                    tagColor: 'purple',
                    desc: "Prototip de detecció d'objectes per a navegació assistiva, enfocat a detectar objectes rellevants per a persones amb discapacitat visual",
                    arch: ['Entrada Càmera', 'Detecció YOLOv8', 'Filtrat', 'Sortida Àudio'],
                    tech: ['Python', 'YOLOv8', 'OpenCV'],
                    link: 'https://github.com/vilavilla/BlindNav'
                },
                {
                    name: 'Pipeline NLP Clínic',
                    tag: 'Pràctiques de Recerca',
                    tagColor: 'amber',
                    desc: "Pipeline per processar i anonimitzar documents clínics usant tècniques d'IA/NLP. Va incloure scripts Python, benchmarking de models i fluxos d'avaluació amb privacitat",
                    arch: ['Documents Clínics', 'Pipeline Python', 'Anonimització IA', 'Benchmarks', 'Avaluació'],
                    tech: ['Python', 'PyTorch', 'Transformers', 'BERT', 'Fine-tuning', 'NLP', 'Vertex AI', 'Benchmarking', 'Pipelines'],
                    availability: 'Completat · Repositori privat',
                    link: null
                },
                {
                    name: 'AI Performance Coach',
                    tag: 'En Desenvolupament',
                    tagColor: 'green',
                    desc: "Assistent d'entrenament amb IA que genera plans d'exercici adaptatius usant objectius, restriccions, regles de progressió i raonament LLM",
                    arch: ['Objectius', 'Restriccions', 'Raonament LLM', 'Regles Progressió', 'Pla'],
                    tech: ['Python', 'FastAPI', 'LangChain', 'LLM APIs', 'Prompt Eng.', 'RAG', 'REST APIs'],
                    link: 'https://github.com/vilavilla/ENTRENADOR'
                }
            ]
        },
        skills: {
            title: 'Stack Tecnològic',
            groups: [
                {
                    title: 'IA / LLMs',
                    icon: 'brain',
                    strong: ['Python', 'PyTorch', 'Transformers', 'LLM APIs', 'Prompt Engineering'],
                    working: ['RAG', 'ChromaDB', 'Cross-Encoder', 'Avaluació LLMs'],
                    exploring: ['LangChain', 'IA Agèntica', 'Fine-tuning']
                },
                {
                    title: 'Backend / Sistemes',
                    icon: 'terminal',
                    strong: ['Python', 'FastAPI', 'REST APIs', 'Git / GitHub'],
                    working: ['Docker', 'Linux', 'Pipelines de Dades', 'Integració APIs'],
                    exploring: ['Cloud', 'GCP / Vertex AI', 'AWS (basic)']
                },
                {
                    title: '3D / XR',
                    icon: 'gamepad',
                    strong: ['Unity', 'C#', 'Interacció VR'],
                    working: ['C++', 'OpenGL', 'Gràfics 3D', 'Temps Real'],
                    exploring: ['IA Espacial', 'AR', 'CV Immersiu']
                },
                {
                    title: 'Visió per Computador / Dades',
                    icon: 'eye',
                    strong: [],
                    working: ['OpenCV', 'YOLOv8', 'Processament Imatge', 'Benchmarking'],
                    exploring: ['Visió 3D', 'Comprensió Escena']
                }
            ]
        },
        contact: {
            title: 'Connectem',
            subtitle: "Obert a oportunitats en visió per computador, percepció, IA aplicada i tecnologies immersives",
            copyBtn: 'Clic per copiar email',
            copiedBtn: 'Email copiat!'
        },
        footer: {
            built: 'Construït amb React, Tailwind i Framer Motion',
            rights: 'Tots els drets reservats'
        }
    },

    it: {
        nav: {
            about: 'Chi Sono',
            experience: 'Esperienza',
            projects: 'Progetti',
            skills: 'Competenze',
            contact: 'Contatti'
        },
        header: {
            name: 'Joan Vila Orús',
            role: 'Ingegnere di Computer Vision e IA Applicata',
            subtitle: "Sviluppo sistemi di computer vision e IA per applicazioni reali — visione industriale, sistemi LLM e 3D/VR",
            status: "Aperto a collaborazioni",
            cta: 'Vedi Progetti',
            download: 'Scarica CV'
        },
        about: {
            title: 'Chi Sono',
            description: "Costruisco sistemi IA end-to-end — backend, modelli, pipeline e interazione reale. Focus principale: computer vision, percezione 3D, LLM applicati e VR",
            passion: "Appassionato nel superare i confini dell'interazione uomo-computer attraverso tecnologie immersive e sistemi intelligenti",
            location: 'Girona, Spagna',
            stat1: '+1 anno', stat1label: "Esperienza pratica in IA",
            stat2: '4+', stat2label: 'Sistemi IA'
        },
        experience: {
            title: 'Esperienza e Formazione',
            timeline: [
                {
                    org: "Tavil Ind, SAU",
                    subtitle: "R&S",
                    role: "Ingegnere di Computer Vision",
                    desc: "Computer vision e IA per automazione industriale, ispezione e impianti di produzione — elaborazione di immagini, deep learning e integrazione con telecamere industriali",
                    period: "Nov 2026 – Presente",
                    type: 'work'
                },
                {
                    org: 'Hospital Clínic de Barcelona',
                    subtitle: 'Unità di Ricerca',
                    role: "Machine Learning Engineer (Stage)",
                    desc: "Implementazione, fine-tuning e valutazione di modelli basati su BERT per l'anonimizzazione di testi clinici. Progettazione di benchmark riproducibili, esplorazione di dati sintetici basati su LLM e integrazione di Google Vertex AI nel flusso di sperimentazione.",
                    period: 'Set 2025 – Mar 2026',
                    type: 'work'
                },
                {
                    org: 'Sapienza Università di Roma',
                    subtitle: 'Borsa Erasmus+',
                    role: 'Studente di Scambio',
                    desc: 'IA, gestione dati, robotica e computer vision',
                    period: 'Feb 2026 – Lug 2026',
                    type: 'education'
                },
                {
                    org: 'UPC – FIB',
                    subtitle: 'Barcellona',
                    role: 'Laurea in Ingegneria Informatica',
                    desc: "Algoritmi, Python, C++, computer graphics, ML e progettazione sistemi · Voto della tesi di laurea: 9,5/10",
                    period: '2022 – 2026',
                    type: 'education'
                },
                {
                    org: 'Magnus Award 2026',
                    subtitle: 'FIB-UPC',
                    role: "Premio",
                    desc: "IA applicata ai mercati energetici, per la proposta di trasferimento dell'architettura dell'assistente IA della mia tesi.",
                    period: '2026',
                    type: 'award'
                }
            ]
        },
        projects: {
            title: 'Sistemi in Evidenza',
            items: [
                {
                    name: 'Assistente VR con IA Embodied',
                    tag: 'Progetto di Tesi',
                    tagColor: 'blue',
                    desc: 'Guida interattiva con IA per una simulazione VR di anatomia. Realizzata con Unity/C#, Python/FastAPI, LLMs locali, RAG, speech-to-text e text-to-speech',
                    arch: ['Unity VR', 'Backend FastAPI', 'RAG Retrieval', 'LLM Locale', 'Risposta Vocale'],
                    tech: ['Unity', 'C#', 'Python', 'FastAPI', 'RAG', 'ChromaDB', 'Whisper', 'Piper', 'Ollama'],
                    link: 'https://github.com/vilavilla/vr-embodied-ai-agent'
                },
                {
                    name: 'Computer Vision Assistiva',
                    tag: 'Computer Vision',
                    tagColor: 'purple',
                    desc: 'Prototipo di rilevamento oggetti per navigazione assistiva, focalizzato sul rilevamento in tempo reale di oggetti rilevanti per persone ipovedenti',
                    arch: ['Input Fotocamera', 'Rilevamento YOLOv8', 'Filtraggio', 'Output Audio'],
                    tech: ['Python', 'YOLOv8', 'OpenCV'],
                    link: 'https://github.com/vilavilla/BlindNav'
                },
                {
                    name: 'Pipeline NLP Clinico',
                    tag: 'Stage di Ricerca',
                    tagColor: 'amber',
                    desc: 'Pipeline per processare e anonimizzare documenti clinici con tecniche IA/NLP. Include script Python, benchmarking di modelli, valutazione LLM e flussi di elaborazione incentrati sulla privacy',
                    arch: ['Doc. Clinici', 'Pipeline Python', 'Anonimizzazione IA', 'Benchmarks', 'Valutazione'],
                    tech: ['Python', 'PyTorch', 'Transformers', 'BERT', 'Fine-tuning', 'NLP', 'Vertex AI', 'Benchmarking', 'Pipeline'],
                    availability: 'Completato · Repository privato',
                    link: null
                },
                {
                    name: 'AI Performance Coach',
                    tag: 'In Sviluppo',
                    tagColor: 'green',
                    desc: "Assistente di allenamento basato su IA che genera piani di workout adattativi usando obiettivi utente, vincoli, regole di progressione e ragionamento LLM",
                    arch: ['Obiettivi', 'Vincoli', 'Ragionamento LLM', 'Regole Progressione', 'Piano'],
                    tech: ['Python', 'FastAPI', 'LangChain', 'LLM APIs', 'Prompt Eng.', 'RAG', 'REST APIs'],
                    link: 'https://github.com/vilavilla/ENTRENADOR'
                }
            ]
        },
        skills: {
            title: 'Stack Tecnologico',
            groups: [
                {
                    title: 'IA / LLMs',
                    icon: 'brain',
                    strong: ['Python', 'PyTorch', 'Transformers', 'LLM APIs', 'Prompt Engineering'],
                    working: ['RAG', 'ChromaDB', 'Cross-Encoder', 'Valutazione LLMs'],
                    exploring: ['LangChain', 'IA Agentiva', 'Fine-tuning']
                },
                {
                    title: 'Backend / Sistemi',
                    icon: 'terminal',
                    strong: ['Python', 'FastAPI', 'REST APIs', 'Git / GitHub'],
                    working: ['Docker', 'Linux', 'Pipeline di Dati', 'Integrazione API'],
                    exploring: ['Cloud', 'GCP / Vertex AI', 'AWS (basic)']
                },
                {
                    title: '3D / XR',
                    icon: 'gamepad',
                    strong: ['Unity', 'C#', 'Interazione VR'],
                    working: ['C++', 'OpenGL', 'Grafica 3D', 'Sistemi Real-time'],
                    exploring: ['IA Spaziale', 'AR', 'CV Immersivo']
                },
                {
                    title: 'Computer Vision / Dati',
                    icon: 'eye',
                    strong: [],
                    working: ['OpenCV', 'YOLOv8', 'Elaborazione Immagini', 'Benchmarking'],
                    exploring: ['Visione 3D', 'Scene Understanding']
                }
            ]
        },
        contact: {
            title: 'Connettiamoci',
            subtitle: "Aperto a opportunità in computer vision, percezione, IA applicata e tecnologie immersive",
            copyBtn: 'Clic per copiare email',
            copiedBtn: 'Email copiata!'
        },
        footer: {
            built: 'Costruito con React, Tailwind e Framer Motion',
            rights: 'Tutti i diritti riservati'
        }
    },

    fr: {
        nav: {
            about: 'À Propos',
            experience: 'Expérience',
            projects: 'Projets',
            skills: 'Compétences',
            contact: 'Contact'
        },
        header: {
            name: 'Joan Vila Orús',
            role: 'Ingénieur en Vision par Ordinateur et IA Appliquée',
            subtitle: "Je développe des systèmes de vision par ordinateur et d'IA pour des applications réelles — vision industrielle, systèmes LLM et 3D/VR",
            status: "Ouvert aux collaborations",
            cta: 'Voir Projets',
            download: 'Télécharger CV'
        },
        about: {
            title: 'À Propos',
            description: "Je construis des systèmes IA de bout en bout — backend, modèles, pipelines et interaction réelle. Focus principal : vision par ordinateur, perception 3D, LLMs appliqués et VR",
            passion: "Passionné par repousser les limites de l'interaction homme-machine grâce aux technologies immersives et aux systèmes intelligents",
            location: 'Girona, Espagne',
            stat1: '+1 an', stat1label: "Expérience pratique en IA",
            stat2: '4+', stat2label: 'Systèmes IA'
        },
        experience: {
            title: 'Expérience et Formation',
            timeline: [
                {
                    org: "Tavil Ind, SAU",
                    subtitle: "R&D",
                    role: "Ingénieur en Vision par Ordinateur",
                    desc: "Vision par ordinateur et IA pour l'automatisation industrielle, l'inspection et les équipements de production — traitement d'images, deep learning et intégration de caméras industrielles",
                    period: "Nov 2026 – Présent",
                    type: 'work'
                },
                {
                    org: 'Hospital Clínic de Barcelona',
                    subtitle: 'Unité de Recherche',
                    role: "Ingénieur Machine Learning (Stage)",
                    desc: "Implémentation, fine-tuning et évaluation de modèles basés sur BERT pour l'anonymisation de textes cliniques. Conception de benchmarks reproductibles, exploration de données synthétiques basées sur les LLM et intégration de Google Vertex AI dans le flux d'expérimentation.",
                    period: 'Sep 2025 – Mars 2026',
                    type: 'work'
                },
                {
                    org: 'Sapienza Università di Roma',
                    subtitle: 'Bourse Erasmus+',
                    role: "Étudiant d'Échange",
                    desc: "IA, gestion des données, robotique et vision par ordinateur",
                    period: 'Fév 2026 – Juil 2026',
                    type: 'education'
                },
                {
                    org: 'UPC – FIB',
                    subtitle: 'Barcelone',
                    role: "Licence en Ingénierie Informatique",
                    desc: "Algorithmes, Python, C++, infographie, ML et conception de systèmes · Note du mémoire de fin d'études : 9,5/10",
                    period: '2022 – 2026',
                    type: 'education'
                },
                {
                    org: 'Magnus Award 2026',
                    subtitle: 'FIB-UPC',
                    role: "Prix",
                    desc: "IA appliquée aux marchés de l'énergie, pour la proposition de transfert de l'architecture de l'assistant IA de mon mémoire.",
                    period: '2026',
                    type: 'award'
                }
            ]
        },
        projects: {
            title: 'Systèmes en Vedette',
            items: [
                {
                    name: 'Assistant VR IA Embodied',
                    tag: 'Projet de Thèse',
                    tagColor: 'blue',
                    desc: "Guide interactif IA pour une simulation VR d'anatomie. Construit avec Unity/C#, Python/FastAPI, LLMs locaux, RAG, speech-to-text et text-to-speech",
                    arch: ['Unity VR', 'Backend FastAPI', 'Récupération RAG', 'LLM Local', 'Réponse Vocale'],
                    tech: ['Unity', 'C#', 'Python', 'FastAPI', 'RAG', 'ChromaDB', 'Whisper', 'Piper', 'Ollama'],
                    link: 'https://github.com/vilavilla/vr-embodied-ai-agent'
                },
                {
                    name: 'Vision par Ordinateur Assistive',
                    tag: 'Vision par Ordinateur',
                    tagColor: 'purple',
                    desc: "Prototype de détection d'objets pour la navigation assistive, axé sur la détection d'objets pertinents pour les malvoyants en temps réel",
                    arch: ["Entrée Caméra", "Détection YOLOv8", "Filtrage", "Sortie Audio"],
                    tech: ['Python', 'YOLOv8', 'OpenCV'],
                    link: 'https://github.com/vilavilla/BlindNav'
                },
                {
                    name: 'Pipeline NLP Clinique',
                    tag: 'Stage de Recherche',
                    tagColor: 'amber',
                    desc: "Pipeline pour traiter et anonymiser des documents cliniques avec des techniques IA/NLP. Inclut des scripts Python, benchmarking de modèles, évaluation LLM et flux de traitement axés sur la confidentialité",
                    arch: ['Doc. Cliniques', 'Pipeline Python', 'Anonymisation IA', 'Benchmarks', 'Évaluation'],
                    tech: ['Python', 'PyTorch', 'Transformers', 'BERT', 'Fine-tuning', 'NLP', 'Vertex AI', 'Benchmarking', 'Pipelines'],
                    availability: 'Terminé · Dépôt privé',
                    link: null
                },
                {
                    name: 'AI Performance Coach',
                    tag: 'En Cours',
                    tagColor: 'green',
                    desc: "Assistant d'entraînement IA qui génère des plans de workout adaptatifs via objectifs utilisateur, contraintes, règles de progression et raisonnement LLM",
                    arch: ['Objectifs', 'Contraintes', 'Raisonnement LLM', 'Règles Progression', 'Plan'],
                    tech: ['Python', 'FastAPI', 'LangChain', 'LLM APIs', 'Prompt Eng.', 'RAG', 'REST APIs'],
                    link: 'https://github.com/vilavilla/ENTRENADOR'
                }
            ]
        },
        skills: {
            title: 'Stack Technologique',
            groups: [
                {
                    title: 'IA / LLMs',
                    icon: 'brain',
                    strong: ['Python', 'PyTorch', 'Transformers', 'LLM APIs', 'Prompt Engineering'],
                    working: ['RAG', 'ChromaDB', 'Cross-Encoder', 'Évaluation LLMs'],
                    exploring: ['LangChain', 'IA Agentique', 'Fine-tuning']
                },
                {
                    title: 'Backend / Systèmes',
                    icon: 'terminal',
                    strong: ['Python', 'FastAPI', 'REST APIs', 'Git / GitHub'],
                    working: ['Docker', 'Linux', 'Pipelines de Données', 'Intégration API'],
                    exploring: ['Cloud', 'GCP / Vertex AI', 'AWS (basic)']
                },
                {
                    title: '3D / XR',
                    icon: 'gamepad',
                    strong: ['Unity', 'C#', 'Interaction VR'],
                    working: ['C++', 'OpenGL', 'Graphiques 3D', 'Temps Réel'],
                    exploring: ['IA Spatiale', 'AR', 'CV Immersif']
                },
                {
                    title: 'Vision / Données',
                    icon: 'eye',
                    strong: [],
                    working: ['OpenCV', 'YOLOv8', 'Traitement Image', 'Benchmarking'],
                    exploring: ['Vision 3D', 'Compréhension Scène']
                }
            ]
        },
        contact: {
            title: 'Connectons-nous',
            subtitle: "Ouvert aux opportunités en vision par ordinateur, perception, IA appliquée et technologies immersives",
            copyBtn: 'Cliquer pour copier email',
            copiedBtn: 'Email copié !'
        },
        footer: {
            built: 'Construit avec React, Tailwind et Framer Motion',
            rights: 'Tous droits réservés'
        }
    },

    de: {
        nav: {
            about: 'Über Mich',
            experience: 'Erfahrung',
            projects: 'Projekte',
            skills: 'Fähigkeiten',
            contact: 'Kontakt'
        },
        header: {
            name: 'Joan Vila Orús',
            role: 'Computer Vision & Applied AI Engineer',
            subtitle: "Ich entwickle Computer-Vision- und KI-Systeme für reale Anwendungen — industrielle Bildverarbeitung, LLM-Systeme und 3D/VR",
            status: "Offen für Kooperationen",
            cta: 'Projekte Ansehen',
            download: 'CV Herunterladen'
        },
        about: {
            title: 'Über Mich',
            description: 'Ich baue KI-Systeme von Anfang bis Ende — Backend, Modellintegration, Datenpipelines und reale Nutzerinteraktion. Schwerpunkte: Computer Vision, 3D-Wahrnehmung, angewandte LLMs und VR',
            passion: 'Leidenschaftlich daran interessiert, die Grenzen der Mensch-Computer-Interaktion durch immersive Technologien und intelligente Systeme zu erweitern',
            location: 'Girona, Spanien',
            stat1: '+1 Jahr', stat1label: "Praktische KI-Erfahrung",
            stat2: '4+', stat2label: 'KI-Systeme'
        },
        experience: {
            title: 'Erfahrung und Ausbildung',
            timeline: [
                {
                    org: "Tavil Ind, SAU",
                    subtitle: "F&E",
                    role: "Computer Vision Engineer",
                    desc: "Computer Vision und KI für industrielle Automatisierung, Inspektion und Produktionsanlagen — Bildverarbeitung, Deep Learning und Integration von Industriekameras",
                    period: "Nov 2026 – Aktuell",
                    type: 'work'
                },
                {
                    org: 'Hospital Clínic de Barcelona',
                    subtitle: 'Forschungsabteilung',
                    role: "Machine Learning Engineer (Praktikum)",
                    desc: "Implementierung, Fine-Tuning und Evaluation BERT-basierter Modelle zur Anonymisierung klinischer Texte. Entwurf reproduzierbarer Benchmarks, Erkundung LLM-basierter synthetischer Daten und Integration von Google Vertex AI in den Experimentier-Workflow.",
                    period: 'Sep 2025 – Mär 2026',
                    type: 'work'
                },
                {
                    org: 'Sapienza Università di Roma',
                    subtitle: 'Erasmus+ Stipendium',
                    role: 'Austauschstudent',
                    desc: 'KI, Datenmanagement, Robotik und Computer Vision',
                    period: 'Feb 2026 – Jul 2026',
                    type: 'education'
                },
                {
                    org: 'UPC – FIB',
                    subtitle: 'Barcelona',
                    role: 'Bachelor Informatik',
                    desc: "Algorithmen, Python, C++, Computergrafik, ML und Systemdesign · Note der Bachelorarbeit: 9,5/10",
                    period: '2022 – 2026',
                    type: 'education'
                },
                {
                    org: 'Magnus Award 2026',
                    subtitle: 'FIB-UPC',
                    role: "Auszeichnung",
                    desc: "KI für Energiemärkte, für den Transfervorschlag der KI-Assistenten-Architektur meiner Bachelorarbeit.",
                    period: '2026',
                    type: 'award'
                }
            ]
        },
        projects: {
            title: 'Ausgewählte Systeme',
            items: [
                {
                    name: 'Embodied AI VR-Assistent',
                    tag: 'Thesis Projekt',
                    tagColor: 'blue',
                    desc: 'KI-gestützter interaktiver Guide für eine VR-Anatomiesimulation. Gebaut mit Unity/C#, Python/FastAPI, lokalen LLMs, RAG, Speech-to-Text und Text-to-Speech',
                    arch: ['Unity VR', 'FastAPI Backend', 'RAG Retrieval', 'Lokales LLM', 'Sprachantwort'],
                    tech: ['Unity', 'C#', 'Python', 'FastAPI', 'RAG', 'ChromaDB', 'Whisper', 'Piper', 'Ollama'],
                    link: 'https://github.com/vilavilla/vr-embodied-ai-agent'
                },
                {
                    name: 'Assistive Computer Vision',
                    tag: 'Computer Vision',
                    tagColor: 'purple',
                    desc: 'Objekterkennungsprototyp für assistive Navigation, fokussiert auf die Echtzeit-Erkennung relevanter Objekte für sehbehinderte Personen',
                    arch: ['Kamera-Eingang', 'YOLOv8-Erkennung', 'Filterung', 'Audio-Ausgabe'],
                    tech: ['Python', 'YOLOv8', 'OpenCV'],
                    link: 'https://github.com/vilavilla/BlindNav'
                },
                {
                    name: 'Klinische NLP-Anonymisierungspipeline',
                    tag: 'Forschungspraktikum',
                    tagColor: 'amber',
                    desc: 'Pipeline zur Verarbeitung und Anonymisierung klinischer Dokumente mit KI/NLP. Enthält Python-Skripte, Modell-Benchmarking, LLM-Evaluation und datenschutzorientierte Verarbeitungsworkflows',
                    arch: ['Klin. Dokumente', 'Python Pipeline', 'KI-Anonymisierung', 'Benchmarks', 'Evaluation'],
                    tech: ['Python', 'PyTorch', 'Transformers', 'BERT', 'Fine-tuning', 'NLP', 'Vertex AI', 'Benchmarking', 'Datenpipelines'],
                    availability: 'Abgeschlossen · Privates Repository',
                    link: null
                },
                {
                    name: 'AI Performance Coach',
                    tag: 'In Entwicklung',
                    tagColor: 'green',
                    desc: 'KI-gestützter Trainingsassistent, der adaptive Workoutpläne mit Nutzerzielen, Einschränkungen, Progressionsregeln und LLM-Reasoning generiert',
                    arch: ['Ziele', 'Einschränkungen', 'LLM-Reasoning', 'Progressionsregeln', 'Trainingsplan'],
                    tech: ['Python', 'FastAPI', 'LangChain', 'LLM APIs', 'Prompt Eng.', 'RAG', 'REST APIs'],
                    link: 'https://github.com/vilavilla/ENTRENADOR'
                }
            ]
        },
        skills: {
            title: 'Technologie Stack',
            groups: [
                {
                    title: 'KI / LLMs',
                    icon: 'brain',
                    strong: ['Python', 'PyTorch', 'Transformers', 'LLM APIs', 'Prompt Engineering'],
                    working: ['RAG', 'ChromaDB', 'Cross-Encoder', 'LLM-Evaluation'],
                    exploring: ['LangChain', 'Agentische KI', 'Fine-tuning']
                },
                {
                    title: 'Backend / Systeme',
                    icon: 'terminal',
                    strong: ['Python', 'FastAPI', 'REST APIs', 'Git / GitHub'],
                    working: ['Docker', 'Linux', 'Datenpipelines', 'API-Integration'],
                    exploring: ['Cloud', 'GCP / Vertex AI', 'AWS (basic)']
                },
                {
                    title: '3D / XR',
                    icon: 'gamepad',
                    strong: ['Unity', 'C#', 'VR-Interaktion'],
                    working: ['C++', 'OpenGL', '3D-Grafik', 'Echtzeitsysteme'],
                    exploring: ['Räumliche KI', 'AR', 'CV für Immersive']
                },
                {
                    title: 'Computer Vision / Daten',
                    icon: 'eye',
                    strong: [],
                    working: ['OpenCV', 'YOLOv8', 'Bildverarbeitung', 'Benchmarking'],
                    exploring: ['3D Vision', 'Scene Understanding']
                }
            ]
        },
        contact: {
            title: 'Verbinden wir uns',
            subtitle: "Offen für Möglichkeiten in Computer Vision, Wahrnehmung, angewandter KI und immersiven Technologien",
            copyBtn: 'Klicken zum Kopieren der E-Mail',
            copiedBtn: 'E-Mail kopiert!'
        },
        footer: {
            built: 'Erstellt mit React, Tailwind und Framer Motion',
            rights: 'Alle Rechte vorbehalten'
        }
    }
};

// ═══════════════════════════════════════════════════════════════════════════════
// ANIMATION VARIANTS
// ═══════════════════════════════════════════════════════════════════════════════

const fadeInUp = {
    hidden: { opacity: 0, y: 38, filter: 'blur(8px)' },
    visible: {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
    }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.08, delayChildren: 0.05 }
    }
};

const scaleIn = {
    hidden: { opacity: 0, scale: 0.82, filter: 'blur(8px)' },
    visible: {
        opacity: 1,
        scale: 1,
        filter: 'blur(0px)',
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    }
};

const slideInLeft = {
    hidden: { opacity: 0, x: -40 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
    }
};

// ═══════════════════════════════════════════════════════════════════════════════
// TAG COLOR MAP
// ═══════════════════════════════════════════════════════════════════════════════

const tagColorMap = {
    blue: {
        bg: 'bg-blue-500/10 dark:bg-blue-500/15',
        border: 'border-blue-400/30',
        text: 'text-blue-600 dark:text-blue-400'
    },
    amber: {
        bg: 'bg-amber-500/10 dark:bg-amber-500/15',
        border: 'border-amber-400/30',
        text: 'text-amber-600 dark:text-amber-400'
    },
    green: {
        bg: 'bg-emerald-500/10 dark:bg-emerald-500/15',
        border: 'border-emerald-400/30',
        text: 'text-emerald-600 dark:text-emerald-400'
    },
    purple: {
        bg: 'bg-purple-500/10 dark:bg-purple-500/15',
        border: 'border-purple-400/30',
        text: 'text-purple-600 dark:text-purple-400'
    }
};

// ═══════════════════════════════════════════════════════════════════════════════
// COMPONENTS
// ═══════════════════════════════════════════════════════════════════════════════

// Language Selector
const LanguageSelector = ({ currentLang, setLang }) => {
    const [isOpen, setIsOpen] = useState(false);
    const ref = useRef(null);

    const languages = [
        { code: 'en',  label: 'English',  flag: '🇬🇧' },
        { code: 'es',  label: 'Español',  flag: '🇪🇸' },
        { code: 'cat', label: 'Català',   flag: '🇪🇸' },
        { code: 'it',  label: 'Italiano', flag: '🇮🇹' },
        { code: 'fr',  label: 'Français', flag: '🇫🇷' },
        { code: 'de',  label: 'Deutsch',  flag: '🇩🇪' },
    ];

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (ref.current && !ref.current.contains(e.target)) setIsOpen(false);
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="relative" ref={ref}>
            <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setIsOpen(!isOpen)}
                className="control-button flex items-center gap-2 px-3.5 py-2.5 text-sm font-medium"
                aria-label="Select language"
                aria-expanded={isOpen}
            >
                <Globe className="w-3.5 h-3.5 opacity-60" />
                {languages.find(l => l.code === currentLang)?.flag && (
                    <span>{languages.find(l => l.code === currentLang)?.flag}</span>
                )}
                <span className="hidden sm:inline">{languages.find(l => l.code === currentLang)?.label}</span>
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="language-menu absolute top-full right-0 mt-3 py-2 px-2
                       backdrop-blur-2xl rounded-2xl border shadow-2xl min-w-[154px] z-50"
                    >
                        {languages.map((lang) => (
                            <button
                                key={lang.code}
                                onClick={() => { setLang(lang.code); setIsOpen(false); }}
                                className={`language-option w-full flex items-center gap-2.5 px-3 py-2 rounded-xl
                                   text-sm transition-all duration-200 text-left
                                   ${currentLang === lang.code ? 'is-active' : ''}`}
                            >
                                <span className="text-base">{lang.flag}</span>
                                <span className="font-medium">{lang.label}</span>
                            </button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

// Theme Toggle
const ThemeToggle = ({ isDark, setIsDark }) => (
    <motion.button
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => setIsDark(!isDark)}
        className="control-button p-2.5"
        aria-label="Toggle theme"
    >
        <AnimatePresence mode="wait">
            {isDark ? (
                <motion.div key="sun"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                >
                    <Sun className="w-4 h-4 text-yellow-400" />
                </motion.div>
            ) : (
                <motion.div key="moon"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                >
                    <Moon className="w-4 h-4 text-blue-500" />
                </motion.div>
            )}
        </AnimatePresence>
    </motion.button>
);

// Bento Card
const BentoCard = ({ children, className = '', delay = 0, hover = true }) => (
    <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-40px" }}
        transition={{ delay }}
        whileHover={hover ? { y: -7, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } } : {}}
        className={`bento-card group relative p-6 sm:p-7 ${className}`}
    >
        <div className="card-shine absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none" />
        <div className="relative z-10">{children}</div>
    </motion.div>
);

// Timeline Item
const TimelineItem = ({ item, isLast }) => (
    <motion.div variants={slideInLeft} className="relative pl-8 pb-8">
        {!isLast && (
            <div className="absolute left-[11px] top-7 w-0.5 h-full
                      bg-gradient-to-b from-blue-500/40 to-transparent" />
        )}
        <motion.div
            whileHover={{ scale: 1.2 }}
            className={`absolute left-0 top-1 w-5 h-5 rounded-full border-2
                  flex items-center justify-center
                  ${item.type === 'work'
                    ? 'border-blue-500 bg-blue-500/15'
                    : 'border-purple-500 bg-purple-500/15'}`}
        >
            {item.type === 'work'
                ? <Briefcase className="w-2.5 h-2.5 text-blue-400" />
                : item.type === 'award'
                    ? <Award className="w-2.5 h-2.5 text-purple-400" />
                    : <GraduationCap className="w-2.5 h-2.5 text-purple-400" />
            }
        </motion.div>

        <motion.div
            whileHover={{ x: 4 }}
            transition={{ duration: 0.2 }}
            className="timeline-card rounded-2xl p-5 sm:p-6 border transition-all duration-300"
        >
            <div className="flex items-start justify-between flex-wrap gap-2 mb-1.5">
                <div>
                    <h4 className="font-semibold dark:text-white text-slate-900">{item.org}</h4>
                    <p className="text-xs dark:text-zinc-500 text-slate-400 mt-0.5">{item.subtitle}</p>
                </div>
                <span className="flex items-center gap-1 text-xs dark:text-zinc-500 text-slate-400
                        dark:bg-zinc-800/60 bg-slate-100 px-2 py-1 rounded-full font-code">
                    <Calendar className="w-3 h-3" />
                    {item.period}
                </span>
            </div>
            <p className="text-blue-500 dark:text-blue-400 text-sm font-medium mb-2">{item.role}</p>
            <p className="text-sm dark:text-zinc-400 text-slate-500 leading-relaxed">{item.desc}</p>
        </motion.div>
    </motion.div>
);

// Project Card
const gradientMap = {
    blue:   'from-blue-500 to-indigo-500',
    amber:  'from-amber-500 to-orange-500',
    green:  'from-emerald-500 to-teal-500',
    purple: 'from-purple-500 to-pink-500'
};

const projectIcons = [Bot, Eye, Database, Brain];

const ProjectCard = ({ project, index }) => {
    const colors  = tagColorMap[project.tagColor] || tagColorMap.blue;
    const gradient = gradientMap[project.tagColor] || gradientMap.blue;
    const ProjectIcon = projectIcons[index % projectIcons.length];
    return (
        <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: index * 0.08 }}
            whileHover={{ y: -8, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } }}
            className="bento-card project-card group relative overflow-hidden flex flex-col"
        >
            <div className={`project-accent absolute inset-x-0 top-0 h-px bg-gradient-to-r ${gradient}`} />
            <div className="project-watermark" aria-hidden="true">
                <ProjectIcon />
            </div>

            <div className="p-6 sm:p-7 flex flex-col h-full relative z-10">
                {/* Tag + link */}
                <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
                    <span className={`px-2.5 py-1 text-xs font-medium rounded-full border ${colors.bg} ${colors.border} ${colors.text}`}>
                        {project.tag}
                    </span>
                    {project.link ? (
                        <motion.a
                            href={project.link} target="_blank" rel="noopener noreferrer"
                            whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.9 }}
                            className="project-link p-2.5 rounded-xl transition-all"
                            aria-label={`View ${project.name}`}
                        >
                            <ExternalLink className="w-4 h-4" />
                        </motion.a>
                    ) : (
                        <span className="project-availability" aria-label={project.availability}>
                            <LockKeyhole className="w-3.5 h-3.5" aria-hidden="true" />
                            {project.availability}
                        </span>
                    )}
                </div>

                {/* Name */}
                <h3 className={`text-lg font-bold mb-2 bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}>
                    {project.name}
                </h3>

                {/* Desc */}
                <p className="text-sm leading-relaxed dark:text-zinc-400 text-slate-500 flex-grow">
                    {project.desc}
                </p>

                <div className="arch-flow mt-5" aria-hidden="true">
                    {project.arch.map((node, nodeIndex) => (
                        <div key={node} className="contents">
                            <span className="arch-node">{node}</span>
                            {nodeIndex < project.arch.length - 1 && (
                                <ArrowRight className="arch-arrow w-3 h-3" />
                            )}
                        </div>
                    ))}
                </div>

                {/* Tech pills */}
                <div className="flex flex-wrap gap-1.5 mt-5 pt-5 border-t dark:border-white/[0.07] border-slate-200/70">
                    {project.tech.map((tech) => (
                        <span key={tech} className="tech-pill px-2.5 py-1 text-[11px] font-code rounded-lg border">
                            {tech}
                        </span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

// Skill Group Card
const skillCfg = {
    brain:    { icon: Brain,    accent: '#8b5cf6', iconBg: 'rgba(139,92,246,0.15)', iconColor: '#a78bfa' },
    terminal: { icon: Terminal, accent: '#3b82f6', iconBg: 'rgba(59,130,246,0.15)',  iconColor: '#60a5fa' },
    gamepad:  { icon: Gamepad2, accent: '#10b981', iconBg: 'rgba(16,185,129,0.15)',  iconColor: '#34d399' },
    eye:      { icon: Eye,      accent: '#ec4899', iconBg: 'rgba(236,72,153,0.15)',  iconColor: '#f472b6' }
};

const SkillGroupCard = ({ group, delay }) => {
    const cfg = skillCfg[group.icon] || skillCfg.brain;
    const IconComp = cfg.icon;
    const technicalSkills = [...new Set([
        ...group.strong,
        ...group.working,
        ...group.exploring
    ])];

    return (
        <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="skill-card group relative rounded-3xl p-6 sm:p-7 transition-all duration-300 overflow-hidden border"
            style={{ boxShadow: `0 0 0 1px ${cfg.accent}22, 0 4px 24px ${cfg.accent}0a` }}
        >
            {/* Left accent bar */}
            <div className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-2xl"
                 style={{ background: `linear-gradient(to bottom, ${cfg.accent}, ${cfg.accent}44)` }} />

            {/* Hover glow */}
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                 style={{ background: `radial-gradient(ellipse at top left, ${cfg.accent}08, transparent 60%)` }} />

            {/* Icon + title */}
            <div className="flex items-center gap-3 mb-5">
                <div className="p-2.5 rounded-xl flex items-center justify-center"
                     style={{ background: cfg.iconBg }}>
                    <IconComp className="w-5 h-5" style={{ color: cfg.iconColor }} />
                </div>
                <h3 className="font-bold dark:text-white text-slate-900 text-base">{group.title}</h3>
            </div>

            <div className="flex flex-wrap gap-2">
                {technicalSkills.map(item => (
                    <span
                        key={item}
                        className="technical-skill-badge"
                        style={{ '--skill-accent': cfg.accent }}
                    >
                        {item}
                    </span>
                ))}
            </div>
        </motion.div>
    );
};

// Floating Particles — original density restored
const FloatingParticles = () => {
    const particles = Array.from({ length: 28 }, (_, i) => ({
        id: i,
        size: 1 + ((i * 7) % 4),
        x: (i * 37) % 100,
        y: (i * 53) % 100,
        duration: 8 + (i % 7),
        delay: (i % 6) * 0.65,
        color: i % 4 === 0 ? 'bg-blue-400' : i % 4 === 1 ? 'bg-purple-400' : i % 4 === 2 ? 'bg-cyan-400' : 'bg-pink-400'
    }));

    const orbs = [
        { x: 12, y: 18, size: 420, color: 'from-blue-500/20 to-transparent', delay: 0 },
        { x: 88, y: 52, size: 520, color: 'from-purple-500/15 to-transparent', delay: 2 },
        { x: 42, y: 88, size: 440, color: 'from-cyan-500/15 to-transparent', delay: 4 },
    ];

    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
            {orbs.map((orb, i) => (
                <motion.div
                    key={`orb-${i}`}
                    className={`absolute rounded-full bg-gradient-radial ${orb.color} blur-3xl`}
                    style={{
                        width: orb.size, height: orb.size,
                        left: `${orb.x}%`, top: `${orb.y}%`,
                        transform: 'translate(-50%, -50%)',
                    }}
                    animate={{ scale: [1, 1.16, 1], opacity: [0.25, 0.48, 0.25], x: [0, 34, 0], y: [0, -24, 0] }}
                    transition={{ duration: 12 + i * 2, repeat: Infinity, delay: orb.delay, ease: "easeInOut" }}
                />
            ))}

            {particles.map((p) => (
                <motion.div
                    key={p.id}
                    className={`absolute rounded-full ${p.color}`}
                    style={{ width: p.size, height: p.size, left: `${p.x}%`, top: `${p.y}%` }}
                    animate={{ y: [0, -70, 0], x: [0, Math.sin(p.id) * 26, 0], opacity: [0.12, 0.5, 0.12], scale: [1, 1.7, 1] }}
                    transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
                />
            ))}

            <div className="ambient-grid absolute inset-0" />
        </div>
    );
};

const HeroVisual = () => {
    const orbitNodes = [
        { Icon: Brain, className: 'orbit-node node-1' },
        { Icon: Code2, className: 'orbit-node node-2' },
        { Icon: Database, className: 'orbit-node node-3' },
        { Icon: Eye, className: 'orbit-node node-4' },
        { Icon: Container, className: 'orbit-node node-5' },
        { Icon: Cloud, className: 'orbit-node node-6' },
    ];

    return (
        <motion.div variants={scaleIn} className="hero-visual relative mx-auto" aria-hidden="true">
            <motion.div
                className="hero-orbit orbit-outer"
                animate={{ rotate: 360 }}
                transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
                className="hero-orbit orbit-inner"
                animate={{ rotate: -360 }}
                transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
            />
            <div className="hero-core-wrap">
                <motion.div
                    className="hero-core"
                    animate={{ y: [0, -8, 0], rotate: [0, 1.5, 0] }}
                    transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                    <span>JV</span>
                    <div className="core-scanline" />
                </motion.div>
            </div>
            {orbitNodes.map(({ Icon, className }, index) => (
                <motion.div
                    key={className}
                    className={className}
                    animate={{ y: [0, index % 2 === 0 ? -8 : 8, 0] }}
                    transition={{ duration: 4 + index * 0.35, repeat: Infinity, ease: 'easeInOut' }}
                >
                    <Icon className="w-5 h-5" />
                </motion.div>
            ))}
            <div className="visual-glow" />
        </motion.div>
    );
};

// ═══════════════════════════════════════════════════════════════════════════════
// MAIN APP COMPONENT
// ═══════════════════════════════════════════════════════════════════════════════

function App() {
    const [isDark, setIsDark] = useState(true);
    const [lang, setLang] = useState('en');
    const [activeSection, setActiveSection] = useState('');
    const [emailCopied, setEmailCopied] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { scrollYProgress } = useScroll();
    const progressScale = useSpring(scrollYProgress, { stiffness: 150, damping: 30, restDelta: 0.001 });
    const t = translations[lang];

    useEffect(() => {
        document.documentElement.classList.toggle('dark', isDark);
        document.documentElement.classList.toggle('light', !isDark);
    }, [isDark]);

    // Active section tracking via IntersectionObserver
    useEffect(() => {
        const sections = document.querySelectorAll('section[id]');
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) setActiveSection(entry.target.id);
                });
            },
            { rootMargin: '-40% 0px -55% 0px' }
        );
        sections.forEach(s => observer.observe(s));
        return () => observer.disconnect();
    }, []);

    const handleCopyEmail = () => {
        navigator.clipboard.writeText('joanvilaa4@gmail.com');
        setEmailCopied(true);
        setTimeout(() => setEmailCopied(false), 2500);
    };

    return (
        <MotionConfig reducedMotion="user">
        <div className={`site-shell min-h-screen transition-colors duration-500
                    ${isDark ? 'bg-zinc-950 text-white' : 'bg-slate-50 text-slate-900'}`}>

            <motion.div className="scroll-progress" style={{ scaleX: progressScale }} />

            <FloatingParticles />

            {/* Background glow blobs */}
            <div className="fixed inset-0 pointer-events-none" aria-hidden="true">
                <div className={`absolute top-0 left-1/3 w-80 h-80 rounded-full blur-3xl
                        ${isDark ? 'bg-blue-500/8' : 'bg-blue-500/4'}`} />
                <div className={`absolute bottom-1/3 right-1/4 w-64 h-64 rounded-full blur-3xl
                        ${isDark ? 'bg-purple-500/8' : 'bg-purple-500/4'}`} />
            </div>

            {/* ═══════════════════════ NAVBAR ═══════════════════════ */}
            <motion.nav
                initial={{ y: -80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="fixed top-3 sm:top-4 left-0 right-0 z-50 px-3 sm:px-6"
            >
                <div className="nav-shell max-w-7xl mx-auto flex items-center justify-between px-3 py-2.5 sm:px-4">
                    <motion.a href="#" whileHover={{ scale: 1.03 }} className="flex items-center gap-2.5">
                        <div className="brand-mark w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600
                           flex items-center justify-center font-bold text-white text-sm">
                            JV
                        </div>
                        <span className={`font-semibold text-sm hidden sm:block
                            ${isDark ? 'text-zinc-200' : 'text-slate-800'}`}>
                            Joan Vila
                        </span>
                    </motion.a>

                    <div className="hidden md:flex items-center gap-7">
                        {Object.entries(t.nav).map(([key, label]) => (
                            <a
                                key={key}
                                href={`#${key}`}
                                className={`text-sm font-medium transition-colors duration-200 relative pb-1
                                    ${activeSection === key
                                        ? 'nav-link-active text-blue-500'
                                        : isDark ? 'text-zinc-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}
                            >
                                {label}
                            </a>
                        ))}
                    </div>

                    <div className="flex items-center gap-2">
                        <LanguageSelector currentLang={lang} setLang={setLang} />
                        <ThemeToggle isDark={isDark} setIsDark={setIsDark} />
                        <motion.button
                            whileTap={{ scale: 0.94 }}
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="control-button md:hidden p-2.5"
                            aria-label="Toggle navigation"
                            aria-expanded={mobileMenuOpen}
                        >
                            <AnimatePresence mode="wait">
                                {mobileMenuOpen ? (
                                    <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                                        <X className="w-4 h-4" />
                                    </motion.div>
                                ) : (
                                    <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                                        <Menu className="w-4 h-4" />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.button>
                    </div>
                </div>

                <AnimatePresence>
                    {mobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -10, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -10, scale: 0.97 }}
                            transition={{ duration: 0.22 }}
                            className="mobile-menu md:hidden max-w-7xl mx-auto mt-2 p-2 rounded-2xl"
                        >
                            {Object.entries(t.nav).map(([key, label], index) => (
                                <motion.a
                                    key={key}
                                    href={`#${key}`}
                                    onClick={() => setMobileMenuOpen(false)}
                                    initial={{ opacity: 0, x: -8 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.035 }}
                                    className={`mobile-nav-link ${activeSection === key ? 'active' : ''}`}
                                >
                                    <span className="mobile-nav-index">0{index + 1}</span>
                                    <span>{label}</span>
                                    <ChevronRight className="w-4 h-4 ml-auto" />
                                </motion.a>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.nav>

            {/* ═══════════════════════ MAIN ═══════════════════════ */}
            <main className="relative z-10 pt-20">

                {/* ── HERO ── */}
                <section id="hero" className="hero-section min-h-[94vh] flex items-center justify-center px-5 sm:px-6 py-24 sm:py-28">
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        animate="visible"
                        className="max-w-7xl w-full mx-auto grid lg:grid-cols-[1.08fr_.92fr] items-center gap-14 lg:gap-8"
                    >
                        <div className="text-center lg:text-left relative z-10">
                            {/* Status badge */}
                            <motion.div
                                variants={scaleIn}
                                className="status-badge inline-flex items-center gap-2.5 px-4 py-2 rounded-full mb-8"
                            >
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                                </span>
                                <span className="text-sm font-medium text-emerald-400">
                                    {t.header.status}
                                </span>
                            </motion.div>

                            {/* Name */}
                            <motion.h1
                                variants={fadeInUp}
                                className="hero-title text-6xl sm:text-7xl xl:text-8xl font-bold mb-6 tracking-[-0.055em] leading-[0.88]"
                            >
                                <span className="dark:text-white text-slate-950">
                                    {t.header.name.split(' ')[0]}
                                </span>
                                <br />
                                <span className="gradient-text">
                                    {t.header.name.split(' ').slice(1).join(' ')}
                                </span>
                            </motion.h1>

                            {/* Role */}
                            <motion.p
                                variants={fadeInUp}
                                className="text-lg sm:text-xl mb-3 font-medium dark:text-zinc-300 text-slate-700 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
                            >
                                {t.header.role}
                            </motion.p>

                            {/* Subtitle */}
                            <motion.p
                                variants={fadeInUp}
                                className="text-base mb-7 dark:text-zinc-400 text-slate-500 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
                            >
                                {t.header.subtitle}
                            </motion.p>

                            {/* Tech pills */}
                            <motion.div
                                variants={fadeInUp}
                                className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-9"
                            >
                                {['Python', 'FastAPI', 'LLMs', 'RAG', 'NLP', 'Unity / VR', '3D Graphics'].map((tag, index) => (
                                    <motion.span
                                        key={tag}
                                        whileHover={{ y: -3, scale: 1.03 }}
                                        transition={{ duration: 0.2 }}
                                        className="hero-tech-pill px-3 py-1.5 text-xs font-code rounded-full border"
                                    >
                                        <span className="tech-dot" style={{ animationDelay: `${index * 0.3}s` }} />
                                        {tag}
                                    </motion.span>
                                ))}
                            </motion.div>

                            {/* CTA Buttons */}
                            <motion.div
                                variants={fadeInUp}
                                className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-8"
                            >
                                <motion.a
                                    href="#projects"
                                    whileHover={{ scale: 1.035, y: -3 }}
                                    whileTap={{ scale: 0.97 }}
                                    className="primary-cta group flex items-center gap-2 px-6 py-3.5 rounded-2xl text-white text-sm font-semibold"
                                >
                                    <Sparkles className="w-4 h-4" />
                                    {t.header.cta}
                                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                                </motion.a>

                                <motion.a
                                    href="/CV_Joan_vila_orus.pdf"
                                    download
                                    whileHover={{ scale: 1.035, y: -3 }}
                                    whileTap={{ scale: 0.97 }}
                                    className="secondary-cta flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-semibold border"
                                >
                                    <Download className="w-4 h-4" />
                                    {t.header.download}
                                </motion.a>
                            </motion.div>

                            {/* Social links */}
                            <motion.div variants={fadeInUp} className="flex items-center justify-center lg:justify-start gap-3">
                                {[
                                    { icon: Github, href: 'https://github.com/vilavilla', label: 'GitHub' },
                                    { icon: Linkedin, href: 'https://www.linkedin.com/in/joan-vila-orus-a82840278/', label: 'LinkedIn' },
                                ].map((social) => (
                                    <motion.a
                                        key={social.label}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ scale: 1.08, y: -3 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="social-button p-3 rounded-xl border transition-all duration-200"
                                        aria-label={social.label}
                                    >
                                        <social.icon className="w-4 h-4" />
                                    </motion.a>
                                ))}
                            </motion.div>
                        </div>

                        <div className="hidden sm:block">
                            <HeroVisual />
                        </div>
                    </motion.div>
                </section>

                {/* ── ABOUT ── */}
                <section id="about" className="content-section py-24 sm:py-28 px-5 sm:px-6">
                    <div className="max-w-7xl mx-auto">
                        <motion.div
                            variants={staggerContainer}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-80px" }}
                            className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6"
                        >
                            <BentoCard className="lg:col-span-2">
                                <div className="flex items-start gap-4 mb-5">
                                    <div className="p-2.5 rounded-xl bg-gradient-to-br from-blue-500/15 to-purple-500/15
                                         border border-blue-500/15 flex-shrink-0">
                                        <Brain className="w-5 h-5 text-blue-400" />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-bold dark:text-white text-slate-900">
                                            {t.about.title}
                                        </h2>
                                        <p className="text-xs dark:text-zinc-500 text-slate-400 mt-1 flex items-center gap-1">
                                            <MapPin className="w-3 h-3" />
                                            {t.about.location}
                                        </p>
                                    </div>
                                </div>
                                <p className="text-base leading-relaxed dark:text-zinc-300 text-slate-600 mb-4">
                                    {t.about.description}
                                </p>
                                <p className="text-sm leading-relaxed dark:text-zinc-400 text-slate-500">
                                    {t.about.passion}
                                </p>
                            </BentoCard>

                            <div className="flex flex-col gap-5">
                                <BentoCard className="flex items-center justify-center flex-1 min-h-[130px]">
                                    <div className="text-center">
                                        <div className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
                                            {t.about.stat1}
                                        </div>
                                        <p className="text-sm dark:text-zinc-400 text-slate-500 font-medium">
                                            {t.about.stat1label}
                                        </p>
                                    </div>
                                </BentoCard>

                                <BentoCard className="flex items-center justify-center flex-1 min-h-[130px]">
                                    <div className="text-center">
                                        <div className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-2">
                                            {t.about.stat2}
                                        </div>
                                        <p className="text-sm dark:text-zinc-400 text-slate-500 font-medium">
                                            {t.about.stat2label}
                                        </p>
                                    </div>
                                </BentoCard>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* ── EXPERIENCE ── */}
                <section id="experience" className="content-section section-tinted py-24 sm:py-28 px-5 sm:px-6">
                    <div className="max-w-4xl mx-auto">
                        <motion.div
                            variants={staggerContainer}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-80px" }}
                        >
                            <motion.div variants={fadeInUp} className="section-heading text-center mb-14 sm:mb-16">
                                <h2 className="text-3xl font-bold mb-3 dark:text-white text-slate-900">
                                    {t.experience.title}
                                </h2>
                                <div className="w-16 h-0.5 mx-auto rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
                            </motion.div>

                            <div className="relative">
                                {t.experience.timeline.map((item, index) => (
                                    <TimelineItem
                                        key={index}
                                        item={item}
                                        index={index}
                                        isLast={index === t.experience.timeline.length - 1}
                                    />
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* ── PROJECTS ── */}
                <section id="projects" className="content-section py-24 sm:py-28 px-5 sm:px-6">
                    <div className="max-w-7xl mx-auto">
                        <motion.div
                            variants={staggerContainer}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-80px" }}
                        >
                            <motion.div variants={fadeInUp} className="section-heading text-center mb-14 sm:mb-16">
                                <h2 className="text-3xl font-bold mb-3 dark:text-white text-slate-900">
                                    {t.projects.title}
                                </h2>
                                <div className="w-16 h-0.5 mx-auto rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
                            </motion.div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                                {t.projects.items.map((project, index) => (
                                    <ProjectCard key={index} project={project} index={index} />
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* ── SKILLS ── */}
                <section id="skills" className="content-section section-tinted py-24 sm:py-28 px-5 sm:px-6">
                    <div className="max-w-6xl mx-auto">
                        <motion.div
                            variants={staggerContainer}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-80px" }}
                        >
                            <motion.div variants={fadeInUp} className="section-heading text-center mb-14 sm:mb-16">
                                <h2 className="text-3xl font-bold mb-3 dark:text-white text-slate-900">
                                    {t.skills.title}
                                </h2>
                                <div className="w-16 h-0.5 mx-auto rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
                            </motion.div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                                {t.skills.groups.map((group, i) => (
                                    <SkillGroupCard key={group.title} group={group} delay={i * 0.07} />
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* ── CONTACT ── */}
                <section id="contact" className="content-section py-24 sm:py-32 px-5 sm:px-6">
                    <div className="max-w-3xl mx-auto">
                        <motion.div
                            variants={staggerContainer}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-80px" }}
                            className="text-center"
                        >
                            <BentoCard className="border-gradient">
                                <motion.div variants={fadeInUp}>
                                    <h2 className="text-3xl font-bold mb-3 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                                        {t.contact.title}
                                    </h2>
                                    <p className="mb-8 dark:text-zinc-400 text-slate-500 text-sm">
                                        {t.contact.subtitle}
                                    </p>

                                    {/* Email copy */}
                                    <motion.button
                                        onClick={handleCopyEmail}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="w-full group cursor-pointer mb-5"
                                        aria-label="Copy email address"
                                    >
                                        <div className={`flex items-center justify-between gap-3 p-4 rounded-xl
                                            border-2 transition-all duration-200
                                            ${emailCopied
                                                ? 'border-emerald-500/40 dark:bg-emerald-500/5 bg-emerald-50'
                                                : 'dark:bg-zinc-800/50 bg-slate-50 dark:border-zinc-700/50 border-slate-200 hover:border-blue-500/40'}`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <Mail className={`w-5 h-5 flex-shrink-0 ${emailCopied ? 'text-emerald-500' : 'text-blue-500'}`} />
                                                <span className="font-medium dark:text-white text-slate-900 text-sm sm:text-base">
                                                    joanvilaa4@gmail.com
                                                </span>
                                            </div>
                                            <span className={`flex items-center p-1.5 rounded-lg flex-shrink-0
                                                ${emailCopied
                                                    ? 'text-emerald-500 bg-emerald-500/10'
                                                    : 'dark:text-zinc-400 text-slate-500 dark:bg-zinc-800/60 bg-slate-100'}`}>
                                                {emailCopied
                                                    ? <Check className="w-3.5 h-3.5" />
                                                    : <Copy className="w-3.5 h-3.5" />
                                                }
                                            </span>
                                        </div>
                                    </motion.button>

                                    {/* Social links in contact */}
                                    <div className="flex items-center justify-center gap-3">
                                        {[
                                            { icon: Github, href: 'https://github.com/vilavilla', label: 'GitHub' },
                                            { icon: Linkedin, href: 'https://www.linkedin.com/in/joan-vila-orus-a82840278/', label: 'LinkedIn' },
                                        ].map((s) => (
                                            <motion.a
                                                key={s.label}
                                                href={s.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                whileHover={{ scale: 1.08, y: -2 }}
                                                whileTap={{ scale: 0.95 }}
                                                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border transition-all duration-200
                                                ${isDark
                                                        ? 'bg-zinc-800/50 border-zinc-700/40 text-zinc-300 hover:text-white hover:border-zinc-600'
                                                        : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300'}`}
                                                aria-label={s.label}
                                            >
                                                <s.icon className="w-4 h-4" />
                                                {s.label}
                                            </motion.a>
                                        ))}
                                    </div>
                                </motion.div>
                            </BentoCard>
                        </motion.div>
                    </div>
                </section>

                {/* ── FOOTER ── */}
                <footer className={`py-7 px-6 border-t
                           ${isDark ? 'border-zinc-800/40 bg-zinc-950/60' : 'border-slate-200 bg-white/60'}`}>
                    <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                        <p className={isDark ? 'text-zinc-600' : 'text-slate-400'}>
                            © {new Date().getFullYear()} Joan Vila Orús. {t.footer.rights}
                        </p>
                        <p className={isDark ? 'text-zinc-700' : 'text-slate-300'}>
                            {t.footer.built}
                        </p>
                    </div>
                </footer>
            </main>
        </div>
        </MotionConfig>
    );
}

export default App;
