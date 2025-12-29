import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admissions',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Header -->
    <div class="bg-navy text-white py-20 relative overflow-hidden">
       <div class="absolute inset-0 bg-gold/10 opacity-20 bg-[linear-gradient(45deg,_var(--tw-gradient-stops))] from-navy via-gold/20 to-navy"></div>
       <div class="container mx-auto px-6 relative z-10 text-center">
        <h1 class="text-5xl font-serif font-bold mb-4 animate-slide-up">Admissions</h1>
        <p class="text-xl text-gray-300 max-w-2xl mx-auto animate-fade-in">Join our community of scholars. We are excited to welcome you.</p>
      </div>
    </div>

    <section class="py-24 bg-slate-50">
      <div class="container mx-auto px-6">
        
        <!-- Introduction -->
        <div class="max-w-4xl mx-auto text-center mb-20 bg-white p-10 rounded-3xl shadow-xl border border-gray-100">
          <h2 class="text-3xl font-serif font-bold text-navy mb-6">Welcome to Your Future</h2>
          <p class="text-gray-600 leading-relaxed text-lg">
            Thank you for considering Secondary School for your education. We look for students who are curious, ambitious, and ready to make a difference. 
            Admission is based on academic merit and potential.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          <!-- Requirements (Cards) -->
          <div>
            <h2 class="text-3xl font-serif font-bold text-navy mb-8 flex items-center">
              <span class="w-10 h-10 bg-gold rounded-full flex items-center justify-center text-navy text-xl mr-4">📝</span>
              Requirements
            </h2>
            <div class="space-y-6">
              <div class="bg-white p-6 rounded-2xl shadow-md border-l-4 border-navy hover:shadow-lg transition-shadow duration-300">
                <h3 class="font-bold text-lg text-navy mb-2">Academic Records</h3>
                <p class="text-gray-500 text-sm">Completed application form and copies of previous academic records (Report Cards).</p>
              </div>
              <div class="bg-white p-6 rounded-2xl shadow-md border-l-4 border-gold hover:shadow-lg transition-shadow duration-300">
                <h3 class="font-bold text-lg text-navy mb-2">Identification</h3>
                <p class="text-gray-500 text-sm">Transfer letter from previous school and copy of Birth Certificate.</p>
              </div>
              <div class="bg-white p-6 rounded-2xl shadow-md border-l-4 border-navy hover:shadow-lg transition-shadow duration-300">
                <h3 class="font-bold text-lg text-navy mb-2">Photographs</h3>
                <p class="text-gray-500 text-sm">Two recent passport-sized photographs.</p>
              </div>
            </div>

            <!-- Important Dates (New) -->
            <div class="mt-12">
               <h2 class="text-2xl font-serif font-bold text-navy mb-6 flex items-center">
                <span class="w-10 h-10 bg-navy/10 rounded-full flex items-center justify-center text-navy text-xl mr-4">📅</span>
                Important Dates
              </h2>
              <div class="bg-gold/10 p-6 rounded-2xl border border-gold/20">
                <ul class="space-y-4">
                  <li class="flex justify-between items-center text-sm">
                    <span class="font-bold text-navy">Application Deadline:</span>
                    <span class="bg-white px-3 py-1 rounded-full text-navy shadow-sm">Nov 30, 2024</span>
                  </li>
                  <li class="flex justify-between items-center text-sm">
                    <span class="font-bold text-navy">Entrance Exam:</span>
                    <span class="bg-white px-3 py-1 rounded-full text-navy shadow-sm">Dec 15, 2024</span>
                  </li>
                   <li class="flex justify-between items-center text-sm">
                    <span class="font-bold text-navy">Interview Week:</span>
                    <span class="bg-white px-3 py-1 rounded-full text-navy shadow-sm">Jan 6-10, 2025</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Process (Vertical Stepper) -->
          <div class="bg-white p-10 rounded-3xl shadow-xl relative overflow-hidden">
             <!-- Decor -->
             <div class="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full blur-2xl -mr-10 -mt-10"></div>

            <h2 class="text-3xl font-serif font-bold text-navy mb-10">Application Process</h2>
            
            <div class="relative border-l-2 border-gray-200 ml-4 space-y-10 pl-8">
              <!-- Step 1 -->
              <div class="relative group">
                <div class="absolute -left-[41px] top-0 w-8 h-8 bg-white border-2 border-gold rounded-full flex items-center justify-center text-xs font-bold text-navy shadow-sm group-hover:bg-gold transition-colors duration-300">1</div>
                <h3 class="text-xl font-bold text-navy mb-2 group-hover:text-gold transition-colors">Submit Application</h3>
                <p class="text-gray-600 text-sm">Obtain the form from the school office or download it online. Submit with all required documents.</p>
              </div>

              <!-- Step 2 -->
              <div class="relative group">
                <div class="absolute -left-[41px] top-0 w-8 h-8 bg-white border-2 border-navy rounded-full flex items-center justify-center text-xs font-bold text-navy shadow-sm group-hover:bg-navy group-hover:text-white transition-colors duration-300">2</div>
                <h3 class="text-xl font-bold text-navy mb-2 group-hover:text-gold transition-colors">Assessment Test</h3>
                <p class="text-gray-600 text-sm">Prospective students will be invited for an entrance interview and assessment test.</p>
              </div>

              <!-- Step 3 -->
              <div class="relative group">
                <div class="absolute -left-[41px] top-0 w-8 h-8 bg-white border-2 border-gold rounded-full flex items-center justify-center text-xs font-bold text-navy shadow-sm group-hover:bg-gold transition-colors duration-300">3</div>
                <h3 class="text-xl font-bold text-navy mb-2 group-hover:text-gold transition-colors">Offer of Admission</h3>
                <p class="text-gray-600 text-sm">Successful candidates will receive an admission letter with fee structure.</p>
              </div>
            </div>
            
            <div class="mt-12 text-center">
              <button class="bg-navy text-white px-8 py-4 rounded-full font-bold hover:bg-gold hover:text-navy transition-all duration-300 shadow-xl w-full sm:w-auto transform hover:-translate-y-1">
                Download Application Form
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  `
})
export class AdmissionsComponent {}
