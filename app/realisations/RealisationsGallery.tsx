"use client";

import { useState } from "react";
import Image from "next/image";
import { FadeIn } from "@/app/components/animations/FadeIn";
import { MapPin, Calendar } from "lucide-react";

export default function RealisationsGallery() {
  const [activeFilter, setActiveFilter] = useState("all");

  const projects = [
    {
      id: 1,
      category: "education",
      categoryLabel: "Éducation",
      status: "Terminé",
      title: 'Construction du Complexe Scolaire "Avenir"',
      location: "Kinshasa, RDC",
      date: "Septembre 2023",
      desc: "Construction d'une école primaire de 12 salles de classe, offrant un environnement d'apprentissage sûr et moderne à plus de 500 enfants défavorisés.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD_HV7ltuLeZX8hYU_egQHyzRVrnP7czxsm1cMNVBd65oDsGT7iucddLvtKeeb7DA9BVimTCBAbyEZYZPzPAGsUC5mtNVdjLLEO7IqkcEb8BFT-R0wy5p4owxEh_OwofyRN9W6TLvssi00p4_w2VWoUapUKBWmB3tvmwUO7OlaWNeYdHtjMuNbdVXO2ShRWZAcB_T8imPn6ZnpTkP5tLEmmI-6t48ALAWSNMOpmn7vWDqbLIA3B9N5-",
      span: "col-span-1 md:col-span-8 row-span-2",
      large: true
    },
    {
      id: 2,
      category: "infrastructure",
      categoryLabel: "Infrastructure",
      title: "Forage de Puits d'Eau Potable",
      location: "Village de Kenge",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDYfIyvKmvPEr9OJarfBSaUm0HZrmVXbTtajhxSELoU6tfz7dwwet0bKEi7ZvFhq8FdkL-EMrFK4zdLB8U2JIOrqTmTUNV6mc43GRjL-r1mHwvpIblYbBY2v_o5J6Ih1YwF-0MMENIbXNsKD9qai-zU6jMaJJPjMQTbX9dT9HsWwtR9Yh3jEue-ZvLhdQN5SBzeCjLkayYqrkJ-hu5j0JMoBdkY_cOxpiP3537RZUccMxQg2emrRWCB",
      span: "col-span-1 md:col-span-4 row-span-1",
      large: false
    },
    {
      id: 3,
      category: "sante",
      categoryLabel: "Santé",
      title: "Clinique Mobile Rurale",
      location: "Province du Kwilu",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAj7MVq0xytWPBY2ej6uRcr7VYBy7SkP950dO9OsCJsoBmZrp7SkYfgREv1DYequne0fLjrX6VXltH6g-2PhW-QuGGDI3Pxs34aTU_o26j6G_ygoIiE0zmzppBldthGESAlFmk2d9VlTFvjIf97XDVd-QkwZjd53jW38XsmQrxJHkqNGxxxRg9goiaemIlY-gdYET_5-CeyYeeytCwyxH3jyJcnTfaLn2N3Cggdg6ph78pXsDKiDRw7",
      span: "col-span-1 md:col-span-4 row-span-1",
      large: false
    }
  ];

  const filters = [
    { id: "all", label: "Tous les projets" },
    { id: "education", label: "Éducation" },
    { id: "sante", label: "Santé" },
    { id: "infrastructure", label: "Infrastructure" },
    { id: "urgence", label: "Aide d'urgence" }
  ];

  const filteredProjects = projects.filter(
    (p) => activeFilter === "all" || p.category === activeFilter
  );

  return (
    <>
      {/* Filtering / Categories */}
      <section className="w-full px-gutter max-w-container-max mx-auto mb-xl">
        <FadeIn delay={0.1} className="flex flex-wrap gap-sm">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-md py-sm rounded-full border border-primary/20 font-label-bold text-label-bold uppercase transition-colors ${
                activeFilter === filter.id
                  ? "bg-secondary-container text-on-primary border-secondary-container"
                  : "text-primary hover:bg-primary/5"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </FadeIn>
      </section>

      {/* Project Gallery (Bento Grid Style) */}
      <section className="w-full px-gutter max-w-container-max mx-auto pb-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter auto-rows-[300px]">
          {filteredProjects.map((project, index) => (
            <FadeIn
              key={project.id}
              delay={0.1 + index * 0.1}
              className={`group relative overflow-hidden rounded bg-surface border border-primary/10 flex flex-col justify-end ${project.span}`}
            >
              <div className="absolute inset-0 z-0">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${project.large ? "from-primary/90 via-primary/40" : "from-primary/90"} to-transparent`}></div>
              </div>
              <div className={`relative z-10 text-on-primary ${project.large ? "p-lg" : "p-md"}`}>
                {project.large ? (
                  <>
                    <div className="flex gap-xs mb-sm">
                      <span className="px-sm py-xs bg-secondary-container text-on-primary rounded-full font-label-sm text-label-sm uppercase">
                        {project.categoryLabel}
                      </span>
                      {project.status && (
                        <span className="px-sm py-xs bg-surface/20 backdrop-blur-sm text-on-primary rounded-full font-label-sm text-label-sm uppercase border border-on-primary/30">
                          {project.status}
                        </span>
                      )}
                    </div>
                    <h2 className="font-headline-lg text-headline-lg mb-sm">{project.title}</h2>
                    <div className="flex items-center gap-md font-label-bold text-label-bold uppercase text-on-primary/80 mb-md">
                      <div className="flex items-center gap-xs">
                        <MapPin className="w-4 h-4" />
                        <span>{project.location}</span>
                      </div>
                      <div className="flex items-center gap-xs">
                        <Calendar className="w-4 h-4" />
                        <span>{project.date}</span>
                      </div>
                    </div>
                    <p className="font-body-md text-body-md text-on-primary/90 max-w-[80%] hidden md:block">
                      {project.desc}
                    </p>
                  </>
                ) : (
                  <>
                    <span className="px-sm py-xs bg-secondary-container text-on-primary rounded-full font-label-sm text-label-sm uppercase mb-sm inline-block">
                      {project.categoryLabel}
                    </span>
                    <h3 className="font-headline-lg text-headline-lg text-[24px] leading-[32px] mb-xs">{project.title}</h3>
                    <div className="flex items-center gap-xs font-label-sm text-label-sm uppercase text-on-primary/80">
                      <MapPin className="w-3 h-3" />
                      <span>{project.location}</span>
                    </div>
                  </>
                )}
              </div>
            </FadeIn>
          ))}
        </div>
      </section>
    </>
  );
}
