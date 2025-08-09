# Prabhu P - Portfolio Website

A modern, responsive portfolio website built with React, Next.js, and Tailwind CSS, featuring scroll-based storytelling, 3D elements, and elegant animations.

## 🌟 Features

- **Scroll-based Storytelling**: Smooth scroll animations that reveal content as you navigate
- **3D Integration**: Interactive NEXBOT robot from Spline in the hero section
- **Modern Design**: Clean, professional layout with gradient accents
- **Responsive**: Fully responsive design that works on all devices
- **Dark/Light Mode**: Theme toggle for better user experience
- **Smooth Animations**: Framer Motion animations throughout the site
- **Contact Form**: Functional contact form for inquiries
- **Performance Optimized**: Built with Next.js for optimal performance

## 🚀 Tech Stack

- **Frontend**: React.js, Next.js 14
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **3D Elements**: Spline (NEXBOT robot)
- **Icons**: Lucide React
- **Theme**: next-themes for dark/light mode
- **Components**: shadcn/ui components

## 📱 Sections

1. **Hero Section**: Introduction with 3D robot character
2. **About Me**: Personal story and passion for development
3. **Skills & Tech Stack**: Interactive skill bars and technology tags
4. **Experience Timeline**: Professional experience with timeline layout
5. **Projects Showcase**: Featured projects with descriptions and links
6. **Certificates & Achievements**: Professional certifications and accomplishments
7. **Education**: Academic background and achievements
8. **Contact**: Contact form and social links

## 🛠️ Installation & Setup

1. **Clone the repository**
   \`\`\`bash
   git clone https://github.com/Prabhu-17/portfolio
   cd portfolio
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Run the development server**
   \`\`\`bash
   npm run dev
   \`\`\`

4. **Open your browser**
   Navigate to `http://localhost:3000` to see the website

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with one click

### GitHub Pages
1. Build the project: `npm run build`
2. Deploy the `out` folder to GitHub Pages

### Other Platforms
The project can be deployed to any static hosting service like Netlify, Firebase Hosting, or AWS S3.

## 🎨 Customization

### Personal Information
Update the personal information in the component files:
- `components/sections/hero.tsx` - Name, title, contact info
- `components/sections/about.tsx` - Bio and description
- `components/sections/experience.tsx` - Work experience
- `components/sections/projects.tsx` - Project details
- `components/sections/education.tsx` - Educational background

### Styling
- Colors and gradients can be customized in the Tailwind classes
- The theme can be modified in `components/theme-provider.tsx`
- Component styles are in individual section files

### 3D Model
The Spline 3D robot can be replaced by updating the iframe src in `components/sections/hero.tsx`

## 📧 Contact Form

The contact form is ready to integrate with:
- EmailJS for client-side email sending
- Netlify Forms for form handling
- Custom backend API for form processing

## 🔧 Environment Variables

Create a `.env.local` file for any environment variables:
\`\`\`env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
\`\`\`

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/Prabhu-17/portfolio/issues).

## 📞 Contact

**Prabhu P**
- Email: prabhuponnusamy35703@gmail.com
- Phone: +91 8825608155
- GitHub: [https://github.com/Prabhu-17](https://github.com/Prabhu-17)
- Location: Salem, Tamil Nadu, India

---

Built with ❤️ by Prabhu P
