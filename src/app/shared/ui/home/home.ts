import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core'; import { RouterModule } from '@angular/router'; 
 
@Component({ 
  selector: 'app-home',   imports: [RouterModule],   templateUrl: './home.html', 
  styleUrl: './home.css' 
}) 
export class Home implements AfterViewInit, OnDestroy { 
@ViewChild('carouselEl') carouselEl!: ElementRef<HTMLDivElement>; 
 
  private slides: HTMLElement[] = []; 
  private idx = 0; 
  private intervalId: any = null;   paused = false; 
 
  ngAfterViewInit(): void {     this.slides = Array.from( 
      this.carouselEl.nativeElement.querySelectorAll<HTMLElement>('.carousel-item') 
    ); 
    this.goTo(0); 
    this.startAutoplay(); 
  } 
 
  private startAutoplay() {     this.stopAutoplay();     this.intervalId = setInterval(() => {       if (!this.paused) this.next(); 
    }, 5000); // cada 5s 
  } 
 
  private stopAutoplay() { 
    if (this.intervalId) clearInterval(this.intervalId);     this.intervalId = null; 
  } 
 
  goTo(i: number) {     if (!this.slides.length) return; 
    this.idx = (i + this.slides.length) % this.slides.length;     const target = this.slides[this.idx];     this.carouselEl.nativeElement.scrollTo({ 
      left: target.offsetLeft, 
      behavior: 'smooth', 
    }); 
  } 
 
  next() { this.goTo(this.idx + 1); } 
  prev() { this.goTo(this.idx - 1); } 
 
  onMouseEnterCarousel() { this.paused = true; } 
  onMouseLeaveCarousel() { this.paused = false; } 
 
  ngOnDestroy(): void { this.stopAutoplay(); } 
} 
