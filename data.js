/* ═══════════════════════════════════════════
   داده‌ی نمونه‌ی پلاگین‌ها
   برای افزودن پلاگین جدید، فقط یک آبجکت به این آرایه اضافه کنید.
   بعداً این داده از Supabase خوانده می‌شود (به js/api.js مراجعه کنید).
   ═══════════════════════════════════════════ */
window.Toolix = window.Toolix || {};

Toolix.DATA = {
  plugins: [
    {
      slug: 'json-formatter',
      icon: 'braces', hue: 187,
      pricing: 'free', category: 'dev',
      version: '2.1.0', downloads: 18400,
      updated: { fa: 'مرداد ۱۴۰۴', en: 'Aug 2025' },
      name:     { fa: 'فرمت‌دهنده‌ی JSON', en: 'JSON Formatter' },
      short:    { fa: 'JSON', en: 'JSON' },
      tagline:  { fa: 'JSON نامرتب را بده، خروجی تمیز و رنگی تحویل بگیر.',
                  en: 'Paste messy JSON, get clean, highlighted output.' },
      description: {
        fa: 'فرمت‌دهنده‌ی JSON ابزاری سبک برای اعتبارسنجی، مرتب‌سازی و زیباسازی فایل‌های JSON است. خطاها با شماره‌ی خط و پیش‌نمایش دقیق مشخص می‌شوند و خروجی با فرورفتگی دلخواه (۲ یا ۴ فاصله) و هایلایت سینتکس نمایش داده می‌شود. حالت فشرده‌سازی (Minify) و کپی با یک کلیک هم در دسترس است.',
        en: 'A lightweight tool to validate, format and beautify JSON files. Errors are pinpointed with line numbers, and the output supports custom indentation and syntax highlighting. A one-click Minify mode and copy button are included.'
      },
      steps: {
        fa: ['متن یا فایل JSON را در کادر ورودی قرار بده.', 'روی «مرتب‌سازی» بزن تا خطاها و خروجی نمایش داده شود.', 'خروجی را کپی کن یا به‌صورت فایل دانلود کن.'],
        en: ['Paste your JSON or drop a file into the editor.', 'Hit “Format” to see errors and the cleaned output.', 'Copy the result or download it as a file.']
      }
    },
    {
      slug: 'qr-studio',
      icon: 'qr', hue: 42,
      pricing: 'free', category: 'media',
      version: '1.3.5', downloads: 9300,
      updated: { fa: 'تیر ۱۴۰۴', en: 'Jul 2025' },
      name:     { fa: 'سازنده‌ی QR کد', en: 'QR Studio' },
      short:    { fa: 'QR کد', en: 'QR Code' },
      tagline:  { fa: 'از لینک و متن تا Wi‑Fi؛ QR دلخواهت را در چند ثانیه بساز.',
                  en: 'From links and text to Wi-Fi — build any QR code in seconds.' },
      description: {
        fa: 'با QR Studio هر چیزی را به کد QR تبدیل کن: لینک، متن، شماره تماس، موقعیت مکانی یا رمز شبکه‌ی Wi-Fi. رنگ و قالب کد را شخصی‌سازی کن و خروجی را با کیفیت بالا در قالب PNG یا SVG دانلود کن.',
        en: 'Turn anything into a QR code: URLs, text, phone numbers, locations or Wi-Fi credentials. Customize colors and style, then export crisp PNG or SVG files.'
      },
      steps: {
        fa: ['نوع محتوا (لینک، متن، Wi-Fi و…) را انتخاب کن.', 'محتوا را وارد کن و رنگ‌ها را شخصی‌سازی کن.', 'پیش‌نمایش را تأیید و تصویر را دانلود کن.'],
        en: ['Choose the content type (URL, text, Wi-Fi…).', 'Enter your content and customize the colors.', 'Preview, then download the image.']
      }
    },
    {
      slug: 'image-compressor',
      icon: 'image', hue: 338,
      pricing: 'paid', category: 'media',
      version: '3.0.1', downloads: 25700,
      updated: { fa: 'مرداد ۱۴۰۴', en: 'Aug 2025' },
      name:     { fa: 'فشرده‌ساز تصویر', en: 'Image Compressor' },
      short:    { fa: 'تصویر', en: 'Image' },
      tagline:  { fa: 'حجم تصاویر را تا ۸۰٪ کم کن، بدون افت کیفیتِ محسوس.',
                  en: 'Shrink images by up to 80% with no visible quality loss.' },
      description: {
        fa: 'فشرده‌ساز تصویر Toolix از الگوریتم‌های هوشمند برای کاهش حجم فایل‌های JPG، PNG و WebP استفاده می‌کند. امکان فشرده‌سازی دسته‌ای، مقایسه‌ی قبل/بعد و تنظیم دقیق کیفیت وجود دارد. همه‌ی پردازش‌ها در مرورگر انجام می‌شود و هیچ فایلی به سرور ارسال نمی‌شود.',
        en: 'Toolix Image Compressor uses smart algorithms to shrink JPG, PNG and WebP files. Batch processing, before/after comparison and fine quality control included. All processing happens in your browser — files never leave your device.'
      },
      steps: {
        fa: ['تصاویر را بکش و در کادر رها کن.', 'سطح کیفیت را تنظیم کن و پیش‌نمایش را ببین.', 'فایل‌های فشرده را تکی یا یک‌جا دانلود کن.'],
        en: ['Drag & drop your images.', 'Adjust the quality level and check the preview.', 'Download files one by one or as a batch.']
      }
    },
    {
      slug: 'palette-studio',
      icon: 'droplet', hue: 158,
      pricing: 'free', category: 'design',
      version: '1.8.0', downloads: 12100,
      updated: { fa: 'خرداد ۱۴۰۴', en: 'Jun 2025' },
      name:     { fa: 'پالت‌ساز رنگ', en: 'Palette Studio' },
      short:    { fa: 'رنگ', en: 'Colors' },
      tagline:  { fa: 'از هر تصویری، پالت رنگی حرفه‌ای استخراج کن.',
                  en: 'Extract professional color palettes from any image.' },
      description: {
        fa: 'تصویر را آپلود کن تا رنگ‌های غالب با کد HEX، RGB و HSL استخراج شوند. پالت را به‌صورت متغیرهای CSS یا فرمت‌های Tailwind و Figma خروجی بگیر و با یک کلیک هر رنگ را کپی کن.',
        en: 'Upload an image to extract its dominant colors with HEX, RGB and HSL codes. Export palettes as CSS variables, Tailwind config or Figma tokens, and copy any color with one click.'
      },
      steps: {
        fa: ['تصویر را آپلود یا در کادر رها کن.', 'تعداد رنگ‌های پالت را انتخاب کن.', 'کد رنگ‌ها را کپی یا پالت را خروجی بگیر.'],
        en: ['Upload or drop an image.', 'Choose how many colors to extract.', 'Copy color codes or export the palette.']
      }
    },
    {
      slug: 'regex-lab',
      icon: 'asterisk', hue: 262,
      pricing: 'paid', category: 'dev',
      version: '2.4.2', downloads: 6400,
      updated: { fa: 'مرداد ۱۴۰۴', en: 'Aug 2025' },
      name:     { fa: 'آزمایشگاه Regex', en: 'Regex Lab' },
      short:    { fa: 'Regex', en: 'Regex' },
      tagline:  { fa: 'الگوهای Regex را زنده آزمایش کن، با توضیح هر بخش.',
                  en: 'Test regex patterns live, with an explanation for every part.' },
      description: {
        fa: 'محیطی کامل برای ساخت و دیباگ عبارات باقاعده: تطبیق زنده، هایلایت گروه‌ها، توضیح گام‌به‌گام الگو و کتابخانه‌ای از الگوهای آماده مثل ایمیل، شماره کارت و شماره موبایل ایران. خروجی الگو برای JavaScript، Python و Go آماده است.',
        en: 'A complete playground to build and debug regular expressions: live matching, group highlighting, step-by-step pattern explanations and a library of ready-made patterns. Export for JavaScript, Python or Go.'
      },
      steps: {
        fa: ['الگوی Regex را وارد یا از کتابخانه انتخاب کن.', 'متن آزمایش را بچسبان و تطبیق‌ها را زنده ببین.', 'الگو را برای زبان دلخواه خروجی بگیر.'],
        en: ['Type a pattern or pick one from the library.', 'Paste test text and watch live matches.', 'Export the pattern for your language of choice.']
      }
    },
    {
      slug: 'base64-kit',
      icon: 'terminal', hue: 210,
      pricing: 'free', category: 'security',
      version: '1.1.3', downloads: 14800,
      updated: { fa: 'تیر ۱۴۰۴', en: 'Jul 2025' },
      name:     { fa: 'انکودر Base64', en: 'Base64 Kit' },
      short:    { fa: 'Base64', en: 'Base64' },
      tagline:  { fa: 'انکد و دی‌کد Base64 برای متن و فایل، با پشتیبانی از UTF-8.',
                  en: 'Encode & decode Base64 for text and files, with full UTF-8 support.' },
      description: {
        fa: 'ابزاری سریع برای تبدیل متن و فایل به Base64 و برعکس. از کاراکترهای فارسی و یونیکد به‌خوبی پشتیبانی می‌کند، حالت URL-safe دارد و برای داده‌های حجیم هم بهینه است.',
        en: 'A fast utility to convert text and files to Base64 and back. Handles Persian/Unicode gracefully, offers a URL-safe mode and stays snappy with large payloads.'
      },
      steps: {
        fa: ['حالت «انکد» یا «دی‌کد» را انتخاب کن.', 'متن یا فایل را وارد کن.', 'نتیجه را کپی یا دانلود کن.'],
        en: ['Pick “Encode” or “Decode”.', 'Enter your text or file.', 'Copy or download the result.']
      }
    }
  ]
};