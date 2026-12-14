import { Component, DestroyRef, ElementRef, HostListener, afterNextRender, inject, signal } from '@angular/core';
import { EXPERIENCIA, Foto, HABILIDADES, OTROS, PERSONA, PROYECTOS, SOBRE_MI } from './datos';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly persona = PERSONA;
  protected readonly sobreMi = SOBRE_MI;
  protected readonly experiencia = EXPERIENCIA;
  protected readonly proyectos = PROYECTOS;
  protected readonly otros = OTROS;
  protected readonly habilidades = HABILIDADES;

  protected readonly secciones = [
    { id: 'sobre-mi', texto: 'Sobre mí' },
    { id: 'experiencia', texto: 'Experiencia' },
    { id: 'proyectos', texto: 'Proyectos' },
    { id: 'habilidades', texto: 'Habilidades' },
  ];

  protected readonly activa = signal('sobre-mi');

  /** Foto abierta en grande, con las demás del mismo proyecto para pasar entre ellas. */
  protected readonly visor = signal<{ fotos: Foto[]; i: number } | null>(null);

  private readonly host = inject(ElementRef<HTMLElement>);

  constructor() {
    const destroyRef = inject(DestroyRef);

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
      for (const s of this.secciones) {
        const el = this.host.nativeElement.querySelector(`#${s.id}`);
        if (el) observador.observe(el);
      }
      destroyRef.onDestroy(() => observador.disconnect());
    });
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
