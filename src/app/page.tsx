import Image from 'next/image';
import Link from 'next/link';
import { projects, personalInfo } from '@/lib/data';
import ProjectCard from '@/components/ProjectCard';

export default function Home() {
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <section className="text-center mb-12">
        <div className="relative w-32 h-32 mx-auto mb-4">
          <Image
            src={personalInfo.avatar}
            alt={personalInfo.name}
            fill
            className="rounded-full object-cover"
            priority
            sizes="128px"
          />
        </div>
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
          {personalInfo.name}
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-4">
          {personalInfo.title}
        </p>
        <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-8">
          {personalInfo.description}
        </p>

        <div className="flex gap-4 justify-center">
          <a
            href="/projects"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Ver Proyectos
          </a>
          <a
            href="/about"
            className="bg-gray-300 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-400 transition"
          >
            Sobre Mí
          </a>
        </div>
      </section>

      {/* Featured Projects */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
          Proyectos Destacados
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}