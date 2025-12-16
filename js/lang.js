(function(){
  const translations = {
    ur: {
      'index.hero.title': 'Quality Healthcare\nYou Can Trust',
      'index.hero.title.ur': 'اعتماد کے قابل معیاری صحت کی دیکھ بھال',
      'index.hero.subtitle': 'Serving families across Pakistan with trusted medical care.',
      'index.hero.subtitle.ur': 'پورے پاکستان میں خاندانوں کے لیے قابلِ اعتماد طبی نگہداشت',
      'testimonial.1.text': '"مریضوں نے ہمارے عملے کی مدد اور دیکھ بھال کی تعریف کی۔"',
      'testimonial.1.author': '- عائشہ',
      'testimonial.2.text': '"ڈاکٹر نے علاج اردو اور انگریزی میں واضح کیا — بہت تسلی بخش۔"',
      'testimonial.2.author': '- عمران',
      'service.learn': 'مزید جانیں',
      'service.cardiology.title': 'دل کی بیماریوں کا علاج',
      'service.cardiology.desc': 'دل کے مریضوں کے لیے جامع دیکھ بھال، تشخیص اور جدید علاج۔',
      'service.ortho.title': 'دماغی اعصابی/ہڈیوں کا علاج',
      'service.ortho.desc': 'ہڈیوں، جوڑوں اور لیگامینٹس کے مسائل کا علاج۔',
      'service.neuro.title': 'نیورولوجی',
      'service.neuro.desc': 'دماغ اور ریڑھ کی ہڈی کے امراض کے لیے خصوصی نگہداشت۔',
      'contact.name.label': 'آپ کا نام',
      'contact.name.placeholder': 'آپ کا نام درج کریں',
      'contact.email.label': 'آپ کا ای میل',
      'contact.email.placeholder': 'آپ کا ای میل درج کریں',
      'contact.subject.label': 'موضوع',
      'contact.subject.placeholder': 'موضوع درج کریں',
      'contact.message.label': 'پیغام',
      'contact.message.placeholder': 'اپنا پیغام درج کریں',
      'contact.send': 'پیغام بھیجیں',

      'appointment.name.label': 'آپ کا نام',
      'appointment.name.placeholder': 'آپ کا نام درج کریں',
      'appointment.email.label': 'آپ کا ای میل',
      'appointment.email.placeholder': 'آپ کا ای میل درج کریں',
      'appointment.phone.label': 'فون نمبر',
      'appointment.phone.placeholder': 'فون نمبر درج کریں',
      'appointment.date.label': 'تاریخِ ملاقات',
      'appointment.department.label': 'شعبہ',
      'appointment.department.placeholder': 'شعبہ منتخب کریں',
      'appointment.doctor.label': 'ڈاکٹر',
      'appointment.doctor.placeholder': 'ڈاکٹر منتخب کریں',
      'appointment.language.label': 'ترجیحی زبان',
      'appointment.message.label': 'اضافی پیغام (اختیاری)',
      'appointment.message.placeholder': 'اپنا پیغام درج کریں',
      'appointment.submit': 'ملاقات مقرر کریں'
    },
    en: {
      'index.hero.title': 'Quality Healthcare\nYou Can Trust',
      'index.hero.title.ur': 'اعتماد کے قابل معیاری صحت کی دیکھ بھال',
      'index.hero.subtitle': 'Serving families across Pakistan with trusted medical care.',
      'index.hero.subtitle.ur': 'پورے پاکستان میں خاندانوں کے لیے قابلِ اعتماد طبی نگہداشت',
      'testimonial.1.text': '"The staff at MediCare was incredibly supportive during my surgery. I felt safe and well-cared for."',
      'testimonial.1.author': '- Ayesha R.',
      'testimonial.2.text': '"Dr. Ahmed explained the treatment in Urdu and English — very reassuring."',
      'testimonial.2.author': '- Imran S.',
      'service.learn': 'Learn More',
      'service.cardiology.title': 'Cardiology',
      'service.cardiology.desc': 'Comprehensive care for patients with heart diseases including diagnosis and advanced treatments.',
      'service.ortho.title': 'Orthopedics',
      'service.ortho.desc': 'Treatment of musculoskeletal system issues, including bones, joints, ligaments, and tendons.',
      'service.neuro.title': 'Neurology',
      'service.neuro.desc': 'Specialized care for disorders of the nervous system, including the brain and spinal cord.',
      'contact.name.label': 'Your Name',
      'contact.name.placeholder': 'Your Name',
      'contact.email.label': 'Your Email',
      'contact.email.placeholder': 'Your Email',
      'contact.subject.label': 'Subject',
      'contact.subject.placeholder': 'Subject',
      'contact.message.label': 'Message',
      'contact.message.placeholder': 'Message',
      'contact.send': 'Send Message',

      'appointment.name.label': 'Your Name',
      'appointment.name.placeholder': 'Your Name',
      'appointment.email.label': 'Your Email',
      'appointment.email.placeholder': 'Your Email',
      'appointment.phone.label': 'Your Phone',
      'appointment.phone.placeholder': 'Your Phone',
      'appointment.date.label': 'Appointment Date',
      'appointment.department.label': 'Department',
      'appointment.department.placeholder': 'Select Department',
      'appointment.doctor.label': 'Doctor',
      'appointment.doctor.placeholder': 'Select Doctor',
      'appointment.language.label': 'Preferred Language',
      'appointment.message.label': 'Additional Message (Optional)',
      'appointment.message.placeholder': 'Leave a message here',
      'appointment.submit': 'Make an Appointment'
    }
  };

  function applyLang(lang){
    // labels and other elements
    document.querySelectorAll('[data-i18n-key]').forEach(el => {
      const key = el.getAttribute('data-i18n-key');
      if(translations[lang] && translations[lang][key]) el.textContent = translations[lang][key];
    });
    // placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if(translations[lang] && translations[lang][key]) el.setAttribute('placeholder', translations[lang][key]);
    });

    // handle direction and Urdu font
    if(lang === 'ur'){
      document.documentElement.lang = 'ur';
      document.body.dir = 'rtl';
      document.body.classList.add('urdu');
    } else {
      document.documentElement.lang = 'en';
      document.body.dir = 'ltr';
      document.body.classList.remove('urdu');
    }

    // update active state of toggle buttons
    document.querySelectorAll('#lang-toggle [data-lang]').forEach(btn => {
      if(btn.getAttribute('data-lang') === lang) btn.classList.add('active'); else btn.classList.remove('active');
    });

    // save preference
    try{ localStorage.setItem('site-lang', lang); } catch(e){ }
  }

  function init(){
    // attach toggle click handlers
    document.querySelectorAll('#lang-toggle [data-lang]').forEach(btn => {
      btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang');
        applyLang(lang);
      });
    });

    // initial language
    const stored = (function(){ try{ return localStorage.getItem('site-lang'); } catch(e){ return null;} })() || 'en';
    applyLang(stored);
  }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
