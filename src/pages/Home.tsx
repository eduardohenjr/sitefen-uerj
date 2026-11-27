import { ArrowRight, FlaskConical, GraduationCap } from 'lucide-react';
import DepartmentCard from '../components/DepartmentCard';
import NewsCard from '../components/NewsCard';
import NewsHero from '../components/NewsHero';
import Reveal from '../components/Reveal';
import { SectionHeading, StateMessage } from '../components/Section';
import type { Department, NewsItem, Tab } from '../types';

interface HomeProps {
  news: NewsItem[];
  newsLoading: boolean;
  newsError: string;
  departments: Department[];
  departmentsLoading: boolean;
  departmentsError: string;
  onNavigate: (tab: Tab) => void;
  onOpenNews: (item: NewsItem) => void;
  onOpenDepartment: (department: Department) => void;
}

export default function Home({
  news,
  newsLoading,
  newsError,
  departments,
  departmentsLoading,
  departmentsError,
  onNavigate,
  onOpenNews,
  onOpenDepartment,
}: HomeProps) {
  const featured = news.find((n) => n.isHero) ?? news[0];
  const latest = news.filter((n) => n.id !== featured?.id).slice(0, 3);

  const scrollToNews = () => {
    document.getElementById('titulo-noticias')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Hero: a notícia em destaque é a primeira coisa da página */}
      <NewsHero featured={featured} onOpenNews={onOpenNews} onNavigate={onNavigate} onScrollDown={scrollToNews} />

      {/* Notícias */}
      <section className="container-page pt-20 sm:pt-28" aria-labelledby="titulo-noticias">
        <Reveal>
          <SectionHeading
            id="titulo-noticias"
            eyebrow="Comunicação"
            title="Notícias"
            actionLabel="Ver todas"
            onAction={() => onNavigate('news')}
          />
        </Reveal>
        <div className="mt-10 space-y-6">
          <StateMessage loading={newsLoading} error={newsError} loadingText="Carregando notícias..." />
          {!newsLoading && !newsError && (
            <div className="grid gap-3 sm:gap-6 md:grid-cols-3">
              {latest.map((item, i) => (
                <Reveal key={item.id} delay={i * 120}>
                  <NewsCard item={item} onOpen={onOpenNews} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Departamentos */}
      <section className="mt-20 border-y border-navy-100 bg-white py-16 sm:mt-28 sm:py-24" aria-labelledby="titulo-departamentos">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              id="titulo-departamentos"
              eyebrow="Graduação"
              title="Departamentos"
              actionLabel="Ver detalhes"
              onAction={() => onNavigate('departments')}
            />
          </Reveal>
          <div className="mt-10">
            <StateMessage loading={departmentsLoading} error={departmentsError} loadingText="Carregando departamentos..." />
            {!departmentsLoading && !departmentsError && (
              <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
                {departments.map((dept, i) => (
                  <Reveal key={dept.id} delay={(i % 3) * 90}>
                    <DepartmentCard department={dept} onOpen={onOpenDepartment} compact />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Públicos */}
      <section className="container-page pt-20 sm:pt-28" aria-label="Estudantes e pesquisadores">
        <div className="grid gap-5 md:grid-cols-2">
          <Reveal>
            <button
              type="button"
              onClick={() => onNavigate('secfen')}
              className="group flex h-full w-full flex-col items-start rounded-lg bg-navy-900 p-7 text-left text-white transition-colors hover:bg-navy-800 sm:p-9"
            >
              <GraduationCap className="h-7 w-7 text-gold-400" aria-hidden="true" />
              <span className="mt-6 font-serif text-2xl font-semibold">Para estudantes</span>
              <span className="mt-2 text-navy-200">Requerimentos, prazos e colação de grau na SECFEN.</span>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold-300">
                Acessar a secretaria <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </button>
          </Reveal>
          <Reveal delay={120}>
            <button
              type="button"
              onClick={() => onNavigate('postgrad')}
              className="group flex h-full w-full flex-col items-start rounded-lg bg-navy-950 p-7 text-left text-white transition-colors hover:bg-navy-800 sm:p-9"
            >
              <FlaskConical className="h-7 w-7 text-gold-400" aria-hidden="true" />
              <span className="mt-6 font-serif text-2xl font-semibold">Para pesquisadores</span>
              <span className="mt-2 text-navy-200">Mestrado, doutorado e linhas de pesquisa.</span>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold-300">
                Conhecer a pós-graduação <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
