import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <!-- Header -->
    <div class="bg-navy text-white py-20 relative overflow-hidden">
       <div class="absolute inset-0 bg-gold/5 opacity-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold via-transparent to-transparent"></div>
       <div class="container mx-auto px-6 relative z-10 text-center">
        <h1 class="text-5xl font-serif font-bold mb-4 animate-slide-up">Contact Us</h1>
        <p class="text-xl text-gray-300 max-w-2xl mx-auto animate-fade-in">We'd love to hear from you. Get in touch with us for any inquiries.</p>
      </div>
    </div>

    <section class="py-24 bg-slate-50 relative">
      <div class="container mx-auto px-6 relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <!-- Contact Info -->
          <div class="space-y-10">
            <div class="bg-white p-10 rounded-3xl shadow-xl border border-gray-100">
               <h2 class="text-3xl font-serif font-bold text-navy mb-8">Get In Touch</h2>
               <div class="space-y-6">
                 <div class="flex items-start">
                   <div class="w-12 h-12 bg-navy/5 rounded-full flex items-center justify-center text-2xl mr-4 text-navy">📍</div>
                   <div>
                     <p class="font-bold text-navy text-lg">Visit Us</p>
                     <p class="text-gray-600">123 Education Lane, Cityville, ST 12345</p>
                   </div>
                 </div>
                 <div class="flex items-start">
                   <div class="w-12 h-12 bg-navy/5 rounded-full flex items-center justify-center text-2xl mr-4 text-navy">📞</div>
                   <div>
                     <p class="font-bold text-navy text-lg">Call Us</p>
                     <p class="text-gray-600">(555) 123-4567</p>
                   </div>
                 </div>
                 <div class="flex items-start">
                   <div class="w-12 h-12 bg-navy/5 rounded-full flex items-center justify-center text-2xl mr-4 text-navy">✉️</div>
                   <div>
                     <p class="font-bold text-navy text-lg">Email Us</p>
                     <p class="text-gray-600">info&#64;secondaryschool.edu</p>
                     <p class="text-gray-600">admissions&#64;secondaryschool.edu</p>
                   </div>
                 </div>
               </div>
            </div>

            <!-- Map Placeholder -->
            <div class="bg-gray-200 rounded-3xl h-80 w-full overflow-hidden shadow-xl border border-gray-100 relative group">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509374!2d144.95373531531664!3d-37.816279742021665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0xf577d6a32f7f1f84!2sFederation+Square!5e0!3m2!1sen!2sau!4v1509419137351" 
                width="100%" 
                height="100%" 
                style="border:0;" 
                allowfullscreen="" 
                loading="lazy"
                class="grayscale group-hover:grayscale-0 transition-all duration-700 opacity-80 group-hover:opacity-100"
              ></iframe>
            </div>
          </div>

          <!-- Contact Form -->
          <div class="bg-white p-10 rounded-3xl shadow-2xl border-t-8 border-gold">
            <h2 class="text-3xl font-serif font-bold text-navy mb-8">Send a Message</h2>
            
            <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" class="space-y-6">
              
              <!-- Name Input -->
              <div class="relative">
                <input type="text" id="name" formControlName="name" 
                       class="peer w-full px-4 py-3 border-2 border-gray-200 rounded-xl outline-none focus:border-navy transition-colors bg-transparent placeholder-transparent" 
                       placeholder="Full Name">
                <label for="name" 
                       class="absolute left-4 -top-2.5 bg-white px-1 text-sm text-gray-500 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-navy font-bold">
                       Full Name
                </label>
                <div *ngIf="contactForm.get('name')?.invalid && (contactForm.get('name')?.dirty || contactForm.get('name')?.touched)" class="text-red-500 text-xs mt-1 ml-1">
                  Name is required (min 3 characters).
                </div>
              </div>

              <!-- Email Input -->
              <div class="relative">
                <input type="email" id="email" formControlName="email" 
                       class="peer w-full px-4 py-3 border-2 border-gray-200 rounded-xl outline-none focus:border-navy transition-colors bg-transparent placeholder-transparent" 
                       placeholder="Email Address">
                <label for="email" 
                       class="absolute left-4 -top-2.5 bg-white px-1 text-sm text-gray-500 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-navy font-bold">
                       Email Address
                </label>
                 <div *ngIf="contactForm.get('email')?.invalid && (contactForm.get('email')?.dirty || contactForm.get('email')?.touched)" class="text-red-500 text-xs mt-1 ml-1">
                  Please enter a valid email.
                </div>
              </div>

              <!-- Message Input -->
              <div class="relative">
                <textarea id="message" formControlName="message" rows="5"
                          class="peer w-full px-4 py-3 border-2 border-gray-200 rounded-xl outline-none focus:border-navy transition-colors bg-transparent placeholder-transparent resize-none" 
                          placeholder="Your Message"></textarea>
                <label for="message" 
                       class="absolute left-4 -top-2.5 bg-white px-1 text-sm text-gray-500 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-navy font-bold">
                       Your Message
                </label>
                 <div *ngIf="contactForm.get('message')?.invalid && (contactForm.get('message')?.dirty || contactForm.get('message')?.touched)" class="text-red-500 text-xs mt-1 ml-1">
                  Message required (min 10 characters).
                </div>
              </div>

              <button type="submit" [disabled]="contactForm.invalid" 
                      class="w-full bg-navy text-white font-bold py-4 rounded-xl hover:bg-gold hover:text-navy transition-all duration-300 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-95">
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  `
})
export class ContactComponent {
  contactForm: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.contactForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  onSubmit() {
    if (this.contactForm.valid) {
      this.submitted = true;
      console.log('Form Submitted', this.contactForm.value);
      this.contactForm.reset();
      
      // Reset submission state after 3 seconds for demo
      setTimeout(() => this.submitted = false, 3000);
    } else {
      this.contactForm.markAllAsTouched();
    }
  }
}
