import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <!-- Hero Section -->
    <div class="relative h-screen flex items-center justify-center overflow-hidden">
      <!-- Background Image -->
      <div class="absolute inset-0 z-0">
        <img src="assets/images/hero_bg.png" alt="School Campus" class="w-full h-full object-cover animate-pulse-slow">
        <div class="absolute inset-0 bg-navy/60 backdrop-blur-[2px]"></div>
      </div>
      
      <div class="container mx-auto px-6 relative z-10 text-center">
        <div class="animate-slide-up">
          <h1 class="text-6xl md:text-8xl font-serif font-bold mb-6 text-white tracking-tight drop-shadow-2xl">
            Excellence in <br/>
            <span class="text-transparent bg-clip-text bg-gradient-to-r from-gold to-yellow-200">Education</span>
          </h1>
          <p class="text-xl md:text-3xl mb-10 text-gray-200 font-light max-w-3xl mx-auto drop-shadow-md">
            Empowering the next generation of leaders through holistic education and character development.
          </p>
          <div class="flex justify-center gap-6">
            <a routerLink="/admissions" class="bg-gold text-navy font-bold py-4 px-10 rounded-full hover:scale-105 transition-transform duration-300 shadow-xl border-2 border-gold">
              Enroll Now
            </a>
             <a routerLink="/about" class="bg-transparent border-2 border-white text-white font-bold py-4 px-10 rounded-full hover:bg-white hover:text-navy transition-all duration-300 shadow-xl">
              Virtual Tour
            </a>
          </div>
        </div>
      </div>

       <!-- Scroll Indicator -->
       <div class="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
         <svg class="w-10 h-10 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/></svg>
       </div>
    </div>

    <!-- Highlights Section -->
    <section class="py-24 bg-slate-50 relative">
      <div class="container mx-auto px-6 relative z-10">
        <div class="text-center mb-20">
          <span class="text-navy font-bold tracking-widest uppercase text-sm">Discover Our Strengths</span>
          <h2 class="text-4xl md:text-5xl font-serif font-bold text-navy mt-3 mb-6">Why Choose Us?</h2>
          <div class="w-24 h-1 bg-gold mx-auto rounded-full"></div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-10">
          <!-- Academics -->
          <div class="group relative rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 hover:-translate-y-3">
             <div class="absolute inset-0 bg-gradient-to-t from-navy to-transparent opacity-90 z-10"></div>
             <img src="assets/images/academics.png" alt="Academics" class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700">
             
             <div class="absolute bottom-0 left-0 p-8 z-20 w-full">
               <div class="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 group-hover:bg-gold/90 group-hover:border-gold transition-colors duration-300">
                  <h3 class="text-2xl font-bold text-white group-hover:text-navy mb-2">Academics</h3>
                  <p class="text-gray-200 text-sm group-hover:text-navy/80 mb-4 line-clamp-2">
                    Rigorous curriculum designed to challenge and inspire students across all disciplines.
                  </p>
                  <a routerLink="/academics" class="text-gold group-hover:text-navy font-bold flex items-center text-sm uppercase tracking-wide">
                    Explore <span class="ml-2">→</span>
                  </a>
               </div>
             </div>
          </div>

          <!-- Discipline -->
          <div class="group relative rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 hover:-translate-y-3">
             <div class="absolute inset-0 bg-gradient-to-t from-navy to-transparent opacity-90 z-10"></div>
             <img src="assets/images/discipline.png" alt="Discipline" class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700">
             
             <div class="absolute bottom-0 left-0 p-8 z-20 w-full">
               <div class="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 group-hover:bg-gold/90 group-hover:border-gold transition-colors duration-300">
                  <h3 class="text-2xl font-bold text-white group-hover:text-navy mb-2">Discipline</h3>
                  <p class="text-gray-200 text-sm group-hover:text-navy/80 mb-4 line-clamp-2">
                    Fostering character, integrity, and responsibility in a supportive environment.
                  </p>
                  <span class="text-gold group-hover:text-navy font-bold flex items-center text-sm uppercase tracking-wide cursor-pointer">
                    Our Values <span class="ml-2">→</span>
                  </span>
               </div>
             </div>
          </div>

          <!-- Sports -->
          <div class="group relative rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 hover:-translate-y-3">
             <div class="absolute inset-0 bg-gradient-to-t from-navy to-transparent opacity-90 z-10"></div>
             <img src="assets/images/sports.png" alt="Sports" class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700">
             
             <div class="absolute bottom-0 left-0 p-8 z-20 w-full">
               <div class="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 group-hover:bg-gold/90 group-hover:border-gold transition-colors duration-300">
                  <h3 class="text-2xl font-bold text-white group-hover:text-navy mb-2">Sports</h3>
                  <p class="text-gray-200 text-sm group-hover:text-navy/80 mb-4 line-clamp-2">
                    Developing teamwork and physical fitness through a variety of competitive sports.
                  </p>
                  <span class="text-gold group-hover:text-navy font-bold flex items-center text-sm uppercase tracking-wide cursor-pointer">
                    Activities <span class="ml-2">→</span>
                  </span>
               </div>
             </div>
          </div>
        </div>
      </div>
    </section>

     <!-- Welcome Section (Redesigned) -->
    <section class="py-32 bg-navy text-white relative overflow-hidden">
       <!-- Decorative Circles -->
       <div class="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-gold/10 rounded-full blur-3xl"></div>
       <div class="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>

      <div class="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-16">
        <div class="md:w-1/2 relative">
          <div class="absolute inset-0 bg-gold transform rotate-6 rounded-3xl opacity-20"></div>
          <img src="assets/images/academics.png" alt="Students" class="relative rounded-3xl shadow-2xl w-full object-cover aspect-[4/3] grayscale hover:grayscale-0 transition-all duration-500">
        </div>
        <div class="md:w-1/2">
          <h2 class="text-4xl md:text-5xl font-serif font-bold mb-8">Welcome to <span class="text-gold">Gregory High School</span></h2>
          <p class="text-gray-300 text-lg mb-8 leading-relaxed">
            We are dedicated to providing a world-class education that prepares students for success in university and beyond. Our holistic approach ensures that every student develops academically, socially, and emotionally.
          </p>
          <a routerLink="/about" class="group inline-flex items-center text-white border border-gold px-8 py-3 rounded-full hover:bg-gold hover:text-navy transition-all duration-300 font-bold">
            Read Our Story
            <svg class="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
          </a>
        </div>
      </div>
    </section>
  `
})
export class HomeComponent {}
