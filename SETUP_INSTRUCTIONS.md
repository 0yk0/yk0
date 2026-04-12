# Setup Instructions for Contact Form

## FormSpree Setup (Required for Contact Form)

The contact form uses FormSpree to handle form submissions without a backend. Follow these steps:

### 1. Create FormSpree Account
1. Go to https://formspree.io/
2. Sign up for a free account (up to 50 submissions/month)

### 2. Create a New Form
1. Click "New Form"
2. Name it: "Portfolio Contact Form"
3. Copy your Form ID (looks like: `xabcd123`)

### 3. Update ContactForm.tsx
1. Open `src/components/ui/ContactForm.tsx`
2. Find line 22: `const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {`
3. Replace `YOUR_FORM_ID` with your actual Form ID
4. Example: `https://formspree.io/f/xabcd123`

### 4. Configure Form Settings (Optional)
In FormSpree dashboard, you can:
- Set up email notifications
- Add custom success/error messages
- Enable spam protection
- Add file uploads

### 5. Test the Form
1. Run `npm run dev`
2. Go to the Contact section
3. Fill out and submit the form
4. Check your email for the submission

---

## Alternative: Use Netlify Forms (if deploying to Netlify)

If you're deploying to Netlify, you can use Netlify Forms instead:

1. Add `netlify` attribute to the form tag in `ContactForm.tsx`:
   ```tsx
   <form name="contact" method="POST" data-netlify="true" onSubmit={handleSubmit}>
   ```

2. Add a hidden input:
   ```tsx
   <input type="hidden" name="form-name" value="contact" />
   ```

3. Update the fetch URL to:
   ```tsx
   const response = await fetch('/', {
     method: 'POST',
     headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
     body: new URLSearchParams(formData as any).toString()
   })
   ```

---

## Update Email Address

Don't forget to update the email address in:
- `src/components/sections/Contact.tsx` (line 34)
- Change `yatheesh@example.com` to your actual email

---

## Optional: Add Calendly Integration

If you want to add a "Schedule a Call" button:

1. Create a Calendly account at https://calendly.com/
2. Create a meeting type (e.g., "30-minute intro call")
3. Copy your Calendly link
4. Add a button in the Contact section:

```tsx
<Button href="YOUR_CALENDLY_LINK" variant="secondary">
  <Calendar size={20} className="inline mr-2" /> Schedule a Call
</Button>
```

---

## Testing Checklist

- [ ] FormSpree ID updated in ContactForm.tsx
- [ ] Email address updated in Contact.tsx
- [ ] Form submits successfully
- [ ] Email notifications working
- [ ] Mobile menu opens and closes smoothly
- [ ] Resume downloads correctly
- [ ] All links work on mobile
- [ ] Availability banner displays correctly
