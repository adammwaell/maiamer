# Quick Setup Guide - Contact Form

## ⚡ Fastest Method: Formspree (2 minutes)

### Step 1: Create Account
1. Visit: https://formspree.io/
2. Click "Sign Up" (top right)
3. Use your email (this is where messages will be sent)
4. Verify your email

### Step 2: Create Form
1. Click "New Form" button
2. Name: "FURnature Contact"
3. **Copy the Form URL** (looks like: `https://formspree.io/f/abc123xyz`)

### Step 3: Update Your Website
1. Open `contact.html`
2. Find line 54: `<form class="contact-form" action="#" method="POST" data-contact>`
3. Replace `action="#"` with your Formspree URL:
   ```html
   <form class="contact-form" action="YOUR_FORMSPREE_URL_HERE" method="POST" data-contact>
   ```
4. Save the file
5. Test it!

---

## 📧 What Happens Next?

- When someone fills out your contact form, you'll receive an email at the address you used to sign up for Formspree
- Free plan: 50 submissions per month
- No coding needed after setup!

---

## ❓ Need Help?

If you get stuck, just share your Formspree URL and I'll update the file for you!



