# How to Make Your Contact Form Send Emails

## Option 1: Formspree (EASIEST - Recommended) ⭐

### Steps:
1. Go to https://formspree.io/
2. Click "Sign Up" (free account allows 50 submissions/month)
3. After signing up, click "New Form"
4. Give it a name like "FURnature Contact"
5. Copy the form endpoint URL (looks like: `https://formspree.io/f/YOUR_FORM_ID`)

### Update Your Website:
1. Open `contact.html`
2. Find this line (around line 53):
   ```html
   <form class="contact-form" action="#" method="POST" data-contact>
   ```
3. Replace it with:
   ```html
   <form class="contact-form" action="YOUR_FORMSPREE_URL" method="POST" data-contact>
   ```
   (Replace `YOUR_FORMSPREE_URL` with the URL you copied from Formspree)

4. That's it! The form will now send emails to the email you used to sign up for Formspree.

---

## Option 2: EmailJS (More Control)

### Steps:
1. Go to https://www.emailjs.com/
2. Sign up for free (200 emails/month)
3. In dashboard, go to "Email Services" → "Add New Service"
4. Connect your email (Gmail, Outlook, etc.)
5. Copy the **Service ID**

6. Go to "Email Templates" → "Create New Template"
7. Use this template:
   ```
   Subject: New Contact from FURnature Website
   
   Name: {{from_name}}
   Email: {{from_email}}
   
   Message:
   {{message}}
   ```
8. Copy the **Template ID**

9. Go to "Account" → "General" → Copy your **Public Key**

10. Open `script.js` and find these lines (around line 125-130):
    ```javascript
    const serviceId = "YOUR_SERVICE_ID";
    const templateId = "YOUR_TEMPLATE_ID";
    const publicKey = "YOUR_PUBLIC_KEY";
    ```

11. Replace them with your actual values:
    ```javascript
    const serviceId = "service_abc123";  // Your Service ID
    const templateId = "template_xyz789"; // Your Template ID
    const publicKey = "abcdefghijklmnop"; // Your Public Key
    ```

12. Also update line 125:
    ```javascript
    emailjs.init("abcdefghijklmnop"); // Your Public Key
    ```

---

## Which Should You Use?

**Use Formspree if:**
- You want the simplest setup (just one URL)
- 50 emails/month is enough
- You want it working in 2 minutes

**Use EmailJS if:**
- You need more emails (200/month free)
- You want more customization
- You want to send from your own email address

---

## Testing

After setup:
1. Open your website
2. Go to the contact page
3. Fill out the form with a test message
4. Submit it
5. Check your email inbox!

---

## Need Help?

- Formspree Support: https://help.formspree.io/
- EmailJS Docs: https://www.emailjs.com/docs/



