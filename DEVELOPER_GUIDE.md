# Developer Guide: Customization & Maintenance

This guide provides instructions for developers to customize the QR POS Soundbox application, including replacing assets, updating fonts, and modifying content.

## 1. Replacing Logos and Icons

### Logo
The main logo component is located at `src/components/Logo.tsx`.
- **Current Implementation**: CSS-only styled component.
- **To Replace**:
  1. Import your SVG or Image file: `import logoSrc from "@/assets/logo.svg";`
  2. Replace the CSS structure in `Logo.tsx` with an `<img>` tag:
     ```tsx
     export function Logo({ className }: { className?: string }) {
       return <img src={logoSrc} alt="QR POS" className={className} />;
     }
     ```

### Icons
The app uses `lucide-react` for icons.
- **To Change Icons**:
  1. Browse [Lucide Icons](https://lucide.dev/icons).
  2. Import the desired icon in the relevant component (e.g., `LandingPage.tsx`).
  3. Replace the component usage (e.g., `<Zap />` to `<Activity />`).

## 2. Updating Fonts

The application uses Google Fonts configured in `src/index.css`.

### Current Fonts
- **Sans Serif**: Inter
- **Monospace**: JetBrains Mono
- **Sinhala**: Gemunu Libre (Headings/Modern), Noto Sans Sinhala (Body)

### How to Change Fonts
1. **Select Font**: Choose a font from [Google Fonts](https://fonts.google.com/).
2. **Update Import**: Edit `src/index.css` and update the `@import` URL.
   ```css
   @import url('https://fonts.googleapis.com/css2?family=Your+New+Font:wght@400;700&display=swap');
   ```
3. **Update Theme**: Update the Tailwind theme configuration in `src/index.css`.
   ```css
   @theme {
     --font-sans: "Your New Font", ...;
   }
   ```

## 3. Modifying Content & Translations

Content is managed via `i18next` in `src/lib/i18n.ts`.

### Adding/Editing Text
1. Open `src/lib/i18n.ts`.
2. Locate the language object (`en`, `si`, `ta`).
3. Update the value for the specific key.

### Adding a New Language
1. Add a new key to the `resources` object (e.g., `fr` for French).
2. Add the language to the `languages` array in `src/components/Navbar.tsx`.

## 4. Hero Section & Animations

### Hero Content
Located in `src/pages/LandingPage.tsx`.
- Modify the `<h1>`, `<p>`, and buttons inside the `Hero Section` comment block.

### Background Animation
The neural network animation is in `src/components/NetworkBackground.tsx`.
- **Adjust Density**: Change `particleCount` in `useEffect`.
- **Adjust Color**: Modify `ctx.fillStyle` and `ctx.strokeStyle`.
- **Adjust Speed**: Modify `this.vx` and `this.vy` in the `Particle` class.

## 5. Currency Configuration

Currency is currently hardcoded as "LKR".
- To make it dynamic, create a configuration constant in `src/lib/constants.ts` or use a formatting utility.
