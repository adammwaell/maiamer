# Contact Form Setup - mayworking80@gmail.com

## ✅ EASIEST SOLUTION: Formspree (2 minutes)

Your form is currently set to use mailto (opens email client). To receive emails directly to **mayworking80@gmail.com**, set up Formspree:

### Step-by-Step:

1. **Go to Formspree:**
   - Visit: https://formspree.io/
   - Click "Sign Up" (top right)

2. **Sign Up:**
   - Use your email: **mayworking80@gmail.com**
   - Create a password
   - Verify your email

3. **Create Form:**
   - After logging in, click "New Form"
   - Name: "FURnature Contact"
   - **Copy the Form URL** (looks like: `https://formspree.io/f/abc123xyz`)

4. **Update Your Website:**
   - Open `contact.html`
   - Find line 54: `<form class="contact-form" action="#" method="POST" data-contact>`
   - Replace `action="#"` with your Formspree URL:
     ```html
     <form class="contact-form" action="YOUR_FORMSPREE_URL" method="POST" data-contact>
     ```
   - Save the file

5. **Test It:**
   - Open your website
   - Go to contact page
   - Fill out and submit the form
   - Check **mayworking80@gmail.com** inbox!

---

## 📧 Current Setup

Right now, the form uses a mailto link that opens the user's email client. This works but requires the user to send the email manually.

With Formspree, messages will come directly to **mayworking80@gmail.com** automatically!

---

## 💡 Need Help?

Once you get your Formspree URL, just share it and I'll update the file for you!



