import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-academics',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Header -->
    <div class="bg-navy text-white py-20 relative overflow-hidden">
       <div class="absolute inset-0 bg-gold/10 opacity-20 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-gold via-transparent to-transparent"></div>
       <div class="container mx-auto px-6 relative z-10 text-center">
        <h1 class="text-5xl font-serif font-bold mb-4 animate-slide-up">Academics</h1>
        <p class="text-xl text-gray-300 max-w-2xl mx-auto animate-fade-in">Challenging curricula designed to inspire a lifelong love of learning.</p>
      </div>
    </div>

    <!-- Levels Section -->
    <section class="py-24">
      <div class="container mx-auto px-6">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
          <!-- Junior Secondary -->
          <div class="bg-white p-10 rounded-3xl shadow-xl border-l-8 border-gold hover:-translate-y-2 transition-transform duration-300">
            <h2 class="text-3xl font-serif font-bold text-navy mb-6">Junior Secondary</h2>
            <p class="text-gray-600 mb-8 leading-relaxed">
              Our Junior Secondary program focuses on building a strong foundation in core subjects while encouraging exploration and creativity.
            </p>
            <ul class="space-y-4">
              <li class="flex items-center text-gray-700">
                <span class="w-2 h-2 bg-gold rounded-full mr-3"></span> Grades 7 - 9
              </li>
              <li class="flex items-center text-gray-700">
                <span class="w-2 h-2 bg-gold rounded-full mr-3"></span> Core Curriculum Focus
              </li>
              <li class="flex items-center text-gray-700">
                <span class="w-2 h-2 bg-gold rounded-full mr-3"></span> Introduction to Electives
              </li>
            </ul>
          </div>

          <!-- Senior Secondary -->
          <div class="bg-navy text-white p-10 rounded-3xl shadow-xl border-l-8 border-white hover:-translate-y-2 transition-transform duration-300">
            <h2 class="text-3xl font-serif font-bold text-white mb-6">Senior Secondary</h2>
            <p class="text-gray-300 mb-8 leading-relaxed">
              The Senior Secondary years prepare students for university and careers through specialized tracks and rigorous assessment.
            </p>
            <ul class="space-y-4">
              <li class="flex items-center text-gray-300">
                <span class="w-2 h-2 bg-gold rounded-full mr-3"></span> Grades 10 - 12
              </li>
              <li class="flex items-center text-gray-300">
                <span class="w-2 h-2 bg-gold rounded-full mr-3"></span> Science & Arts Streams
              </li>
              <li class="flex items-center text-gray-300">
                <span class="w-2 h-2 bg-gold rounded-full mr-3"></span> University Prep
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Academic Calendar -->
    <section class="py-24">
      <div class="container mx-auto px-6">
        <div class="bg-navy p-12 rounded-3xl shadow-xl text-center relative overflow-hidden">
           <div class="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
           <div class="relative z-10">
             <h2 class="text-3xl font-serif font-bold text-gold mb-8">Academic Calendar 2024</h2>
             <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-white">
               <div class="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
                 <h3 class="font-bold text-xl mb-2">Term 1</h3>
                 <p class="text-gray-300">Jan 15 - April 12</p>
               </div>
               <div class="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
                 <h3 class="font-bold text-xl mb-2">Term 2</h3>
                 <p class="text-gray-300">May 6 - August 9</p>
               </div>
               <div class="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
                 <h3 class="font-bold text-xl mb-2">Term 3</h3>
                 <p class="text-gray-300">Sept 2 - Nov 29</p>
               </div>
             </div>
           </div>
        </div>
      </div>
    </section>

    <!-- Subjects Grid -->
    <section class="py-24 bg-slate-50">
      <div class="container mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="text-4xl font-serif font-bold text-navy">Our Departments</h2>
           <div class="w-24 h-1 bg-gold mx-auto mt-4 rounded-full"></div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div *ngFor="let subject of subjects" class="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-gray-100 group">
            <div class="text-5xl mb-6 transform group-hover:scale-110 transition-transform duration-300">{{subject.icon}}</div>
            <h3 class="text-2xl font-bold text-navy mb-3 group-hover:text-gold transition-colors">{{subject.name}}</h3>
            <p class="text-gray-500">Comprehensive curriculum covering all key areas of {{subject.name.toLowerCase()}}.</p>
          </div>
        </div>
      </div>
    </section>
  `
})
export class AcademicsComponent {
  subjects = [
    { name: 'Mathematics', icon: '📐' },
    { name: 'English', icon: '📚' },
    { name: 'Science', icon: '🔬' },
    { name: 'Social Studies', icon: '🌍' },
    { name: 'Computer Studies', icon: '💻' }
  ];
}
