import { Component, DestroyRef, ElementRef, HostListener, afterNextRender, computed, effect, inject, signal } from '@angular/core';
import * as es from './datos';
import * as en from './datos-en';
import { Foto } from './datos';

type Idioma = 'en' | 'es';

/** Inglés por defecto (también es para empleos remotos); ?lang=es o la elección guardada lo cambian. */
function idiomaInicial(): Idioma {
  const url = new URLSearchParams(location.search).get('lang');
  if (url === 'es' || url === 'en') return url;
  try {
    return localStorage.getItem('idioma') === 'es' ? 'es' : 'en';
  } catch {
    return 'en';
  }
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly idioma = signal<Idioma>(idiomaInicial());
  /** Todo el contenido en el idioma elegido: los dos archivos tienen la misma forma. */
  protected readonly d = computed(() => (this.idioma() === 'es' ? es : en));

  protected readonly secciones = ['sobre-mi', 'experiencia', 'proyectos', 'habilidades'];

  protected readonly activa = signal('sobre-mi');

  /** Foto abierta en grande, con las demás del mismo proyecto para pasar entre ellas. */
  protected readonly visor = signal<{ fotos: Foto[]; i: number } | null>(null);

  private readonly host = inject(ElementRef<HTMLElement>);

  constructor() {
    const destroyRef = inject(DestroyRef);

    effect(() => {
      const i = this.idioma();
      document.documentElement.lang = i;
      try {
        localStorage.setItem('idioma', i);
      } catch {
        // Sin almacenamiento (modo privado): el idioma dura solo esta visita.
      }
    });

    // El menú marca la sección que se está leyendo. Se observa una franja en
    // la parte alta de la pantalla: la sección que cruza esa franja es la activa.
    afterNextRender(() => {
      const observador = new IntersectionObserver(
        (entradas) => {
          for (const e of entradas) {
            if (e.isIntersecting) this.activa.set(e.target.id);
          }
        },
        { rootMargin: '-30% 0px -60% 0px' },
      );
      for (const id of this.secciones) {
        const el = this.host.nativeElement.querySelector(`#${id}`);
        if (el) observador.observe(el);
      }
      destroyRef.onDestroy(() => observador.disconnect());
    });
  }

  protected cambiarIdioma(): void {
    this.idioma.update((i) => (i === 'es' ? 'en' : 'es'));
  }

  protected abrir(fotos: Foto[], i: number): void {
    this.visor.set({ fotos, i });
  }

  protected mover(paso: number): void {
    const v = this.visor();
    if (!v) return;
    this.visor.set({ fotos: v.fotos, i: (v.i + paso + v.fotos.length) % v.fotos.length });
  }

  protected cerrar(): void {
    this.visor.set(null);
  }

  @HostListener('document:keydown', ['$event'])
  protected tecla(e: KeyboardEvent): void {
    if (!this.visor()) return;
    if (e.key === 'Escape') this.cerrar();
    if (e.key === 'ArrowRight') this.mover(1);
    if (e.key === 'ArrowLeft') this.mover(-1);
  }

  /** "Descargar CV": la misma página, con estilos de impresión, guardada como PDF. */
  protected imprimir(): void {
    window.print();
  }

  protected readonly anio = new Date().getFullYear();
}
