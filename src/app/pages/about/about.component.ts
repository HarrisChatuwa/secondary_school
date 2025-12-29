import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Header -->
    <div class="bg-navy text-white py-20 relative overflow-hidden">
       <div class="absolute inset-0 bg-gold/10 opacity-20 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-gold via-transparent to-transparent"></div>
       <div class="container mx-auto px-6 relative z-10 text-center">
        <h1 class="text-5xl font-serif font-bold mb-4 animate-slide-up">About Us</h1>
        <p class="text-xl text-gray-300 max-w-2xl mx-auto animate-fade-in">Discover our history, our values, and the people who make our school a home for learning.</p>
      </div>
    </div>

    <!-- Principal's Message -->
    <section class="py-24">
      <div class="container mx-auto px-6">
        <div class="flex flex-col md:flex-row items-center gap-16">
          <div class="md:w-1/3 relative group">
             <div class="absolute inset-0 bg-gold rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
            <img src="assets/images/principal.png" alt="Head Teacher" class="rounded-2xl shadow-2xl relative z-10 w-full object-cover aspect-[3/4] transform group-hover:scale-[1.02] transition-transform duration-500">
             <div class="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl z-20 hidden md:block border border-gray-100">
               <p class="font-serif font-bold text-navy text-lg">Mrs. Sarah Johnson</p>
               <p class="text-gold text-sm uppercase tracking-wide font-bold">Head Teacher</p>
             </div>
          </div>
          <div class="md:w-2/3">
            <span class="text-gold font-bold tracking-widest uppercase text-sm mb-2 block">Welcome Message</span>
            <h2 class="text-4xl font-serif font-bold text-navy mb-8">Head Teacher's Message</h2>
            <div class="prose prose-lg text-gray-600 space-y-6">
              <p>
                "Welcome to Secondary School, where we believe that every student has the potential to achieve greatness. 
                Our community is built on mutual respect, academic ambition, and a commitment to service."
              </p>
              <p>
                "For over 30 years, we have nurtured young minds to become critical thinkers and compassionate leaders.
                We invite you to join us on this exciting journey of discovery and growth."
              </p>
            </div>
             <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Signature_sample.svg/1200px-Signature_sample.svg.png" alt="Signature" class="h-12 mt-8 opacity-60">
          </div>
        </div>
      </div>
    </section>

    <!-- Mission & Vision (Modern Grid) -->
    <section class="py-24 bg-slate-50 relative overflow-hidden">
      <!-- Background Image -->
      <div class="absolute inset-0 opacity-5">
         <img src="assets/images/mission.png" class="w-full h-full object-cover">
      </div>

      <div class="container mx-auto px-6 relative z-10">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div class="bg-white p-10 rounded-3xl shadow-xl border border-gray-100 hover:border-gold/50 transition-colors duration-300">
            <div class="w-16 h-16 bg-navy/10 rounded-2xl flex items-center justify-center mb-6">
              <span class="text-4xl">🚀</span>
            </div>
            <h2 class="text-3xl font-serif font-bold text-navy mb-6">Our Mission</h2>
            <p class="text-gray-600 leading-relaxed">
              To provide a nurturing environment where students are challenged to reach their full potential, developing the skills and character needed to succeed in a rapidly changing world.
            </p>
          </div>

          <div class="bg-navy p-10 rounded-3xl shadow-xl text-white relative overflow-hidden group">
            <div class="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-gold/10 rounded-full blur-3xl group-hover:bg-gold/20 transition-colors duration-500"></div>
            <div class="relative z-10">
              <div class="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
                 <span class="text-4xl">👁️</span>
              </div>
              <h2 class="text-3xl font-serif font-bold text-white mb-6">Our Vision</h2>
              <p class="text-gray-300 leading-relaxed">
                To be a beacon of educational excellence, recognized globally for producing innovative, ethical, and compassionate leaders who transform their communities.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- History (Timeline) -->
    <section class="py-24">
      <div class="container mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="text-4xl font-serif font-bold text-navy">Our History</h2>
           <div class="w-24 h-1 bg-gold mx-auto mt-4 rounded-full"></div>
        </div>
        
        <div class="relative border-l-4 border-navy/10 ml-6 md:ml-auto md:mr-auto md:w-2/3 space-y-12">
          <!-- Item 1 -->
          <div class="relative pl-12">
            <div class="absolute -left-3.5 top-2 w-6 h-6 bg-gold rounded-full border-4 border-white shadow-md"></div>
            <span class="text-sm font-bold text-gold tracking-widest uppercase mb-1 block">1990</span>
            <h3 class="text-2xl font-bold text-navy mb-2">Foundation</h3>
            <p class="text-gray-600">Founded with just 50 students and a vision to provide quality education to the local community.</p>
          </div>
          <!-- Item 2 -->
          <div class="relative pl-12">
            <div class="absolute -left-3.5 top-2 w-6 h-6 bg-navy rounded-full border-4 border-white shadow-md"></div>
            <span class="text-sm font-bold text-gold tracking-widest uppercase mb-1 block">2005</span>
            <h3 class="text-2xl font-bold text-navy mb-2">Campus Expansion</h3>
            <p class="text-gray-600">Inaugurated the new science wing and library, expanding our capacity to 500 students.</p>
          </div>
           <!-- Item 3 -->
          <div class="relative pl-12">
            <div class="absolute -left-3.5 top-2 w-6 h-6 bg-gold rounded-full border-4 border-white shadow-md"></div>
            <span class="text-sm font-bold text-gold tracking-widest uppercase mb-1 block">2023</span>
            <h3 class="text-2xl font-bold text-navy mb-2">Digital Transformation</h3>
            <p class="text-gray-600">Implemented state-of-the-art computer labs and smart classrooms for all grade levels.</p>
          </div>
        </div>
      </div>
    </section>
  `
})
export class AboutComponent {}
