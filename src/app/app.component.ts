import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="flex flex-col min-h-screen bg-slate-50 font-sans text-slate-800">
      <!-- Navbar (Glassmorphism) -->
      <nav class="fixed top-0 w-full z-50 bg-navy/90 backdrop-blur-md shadow-lg transition-all duration-300">
        <div class="container mx-auto px-6 py-4">
          <div class="flex justify-between items-center">
            <!-- Logo -->
            <a routerLink="/" class="text-2xl font-bold flex items-center space-x-3 group">
              <span class="text-4xl group-hover:scale-110 transition-transform duration-300">🎓</span>
              <div class="flex flex-col">
                <span class="text-white font-serif tracking-wide">Secondary School</span>
                <span class="text-gold text-xs font-sans uppercase tracking-widest">Excellence in Education</span>
              </div>
            </a>

            <!-- Desktop Links -->
            <div class="hidden md:flex space-x-10 text-sm font-medium">
              <a routerLink="/" routerLinkActive="!text-gold font-bold !border-gold" [routerLinkActiveOptions]="{exact: true}" class="text-gray-200 hover:text-gold transition-all duration-300 py-2 border-b-2 border-transparent">
                Home
              </a>
              <a routerLink="/about" routerLinkActive="!text-gold font-bold !border-gold" class="text-gray-200 hover:text-gold transition-all duration-300 py-2 border-b-2 border-transparent">
                About Us
              </a>
              <a routerLink="/academics" routerLinkActive="!text-gold font-bold !border-gold" class="text-gray-200 hover:text-gold transition-all duration-300 py-2 border-b-2 border-transparent">
                Academics
              </a>
              <a routerLink="/admissions" routerLinkActive="!text-gold font-bold !border-gold" class="text-gray-200 hover:text-gold transition-all duration-300 py-2 border-b-2 border-transparent">
                Admissions
              </a>
              
              <a routerLink="/contact" class="bg-gold text-navy px-6 py-2 rounded-full font-bold hover:bg-white hover:text-navy transition-all duration-300 shadow-lg transform hover:-translate-y-1">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </nav>

      <!-- Main Content -->
      <main class="flex-grow pt-20">
        <router-outlet></router-outlet>
      </main>

      <!-- Footer -->
      <footer class="bg-navy text-white pt-20 pb-10">
        <div class="container mx-auto px-6">
          <div class="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div class="space-y-6">
              <h3 class="text-2xl font-serif font-bold text-gold mb-6">Secondary School</h3>
              <p class="text-gray-300 leading-relaxed">
                Empowering the next generation of leaders through holistic education, character development, and academic excellence since 1990.
              </p>
              <div class="flex space-x-4">
                <a href="#" class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold hover:text-navy transition-all duration-300">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                </a>
                <a href="#" class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold hover:text-navy transition-all duration-300">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.072 3.252.148 4.771 1.691 4.919 4.919.06 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
              </div>
            </div>
            
            <div>
              <h3 class="text-white text-lg font-bold mb-6 border-b border-gold/30 pb-2 inline-block">Quick Links</h3>
              <ul class="space-y-3">
                <li><a routerLink="/about" class="text-gray-300 hover:text-gold hover:translate-x-1 transition-all duration-300 inline-block">About Us</a></li>
                <li><a routerLink="/academics" class="text-gray-300 hover:text-gold hover:translate-x-1 transition-all duration-300 inline-block">Academics</a></li>
                <li><a routerLink="/admissions" class="text-gray-300 hover:text-gold hover:translate-x-1 transition-all duration-300 inline-block">Admissions</a></li>
                <li><a routerLink="/contact" class="text-gray-300 hover:text-gold hover:translate-x-1 transition-all duration-300 inline-block">Contact</a></li>
              </ul>
            </div>

            <div>
              <h3 class="text-white text-lg font-bold mb-6 border-b border-gold/30 pb-2 inline-block">Contact Info</h3>
              <address class="not-italic space-y-3 text-gray-300">
                <p class="flex items-start">
                  <span class="mr-3 text-gold">📍</span> 123 Education Lane<br>Cityville, ST 12345
                </p>
                <p class="flex items-center">
                  <span class="mr-3 text-gold">📞</span> (555) 123-4567
                </p>
                <p class="flex items-center">
                  <span class="mr-3 text-gold">✉️</span> info&#64;school.edu
                </p>
              </address>
            </div>

             <div>
              <h3 class="text-white text-lg font-bold mb-6 border-b border-gold/30 pb-2 inline-block">Newsletter</h3>
              <p class="text-gray-400 text-sm mb-4">Subscribe to stay updated.</p>
              <div class="flex">
                <input type="email" placeholder="Your email" class="bg-white/10 border-none outline-none text-white px-4 py-2 rounded-l-lg w-full placeholder-gray-500 focus:ring-1 focus:ring-gold">
                <button class="bg-gold text-navy px-4 py-2 rounded-r-lg font-bold hover:bg-white transition-colors">Go</button>
              </div>
            </div>

          </div>
          <div class="border-t border-white/10 pt-8 text-center text-sm text-gray-500">
            <p>&copy; 2024 Secondary School. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  `
})
export class AppComponent {}
