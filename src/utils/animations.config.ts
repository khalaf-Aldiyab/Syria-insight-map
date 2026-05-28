/* ============================================================================
   🎬 FRAMER MOTION ANIMATIONS CONFIG
   ============================================================================ */

export const syrianAnimations = {
  /* ========================================================================
     ENTRANCE ANIMATIONS - أنيميشن الدخول
     ======================================================================== */

  fadeInUp: {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
  },

  fadeInDown: {
    initial: { opacity: 0, y: -30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
  },

  fadeInRight: {
    initial: { opacity: 0, x: -30 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
  },

  fadeInLeft: {
    initial: { opacity: 0, x: 30 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
  },

  scaleIn: {
    initial: { opacity: 0, scale: 0.9 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
  },

  /* ========================================================================
     CONTAINER ANIMATIONS - أنيميشن الحاويات
     ======================================================================== */

  staggerContainer: {
    initial: "initial",
    animate: "animate",
    variants: {
      initial: {
        opacity: 0,
      },
      animate: {
        opacity: 1,
        transition: {
          staggerChildren: 0.1,
          delayChildren: 0.2,
        },
      },
    },
  },

  staggerItem: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4 },
  },

  /* ========================================================================
     HOVER ANIMATIONS - أنيميشن التحويم
     ======================================================================== */

  hoverScale: {
    whileHover: { scale: 1.05, transition: { duration: 0.2 } },
    whileTap: { scale: 0.98 },
  },

  hoverLift: {
    whileHover: {
      y: -8,
      boxShadow: "0 12px 24px rgba(107, 124, 63, 0.18)",
      transition: { duration: 0.3 },
    },
  },

  hoverGlow: {
    whileHover: {
      boxShadow: "0 0 20px rgba(107, 124, 63, 0.3)",
      transition: { duration: 0.3 },
    },
  },

  /* ========================================================================
     SECTION ANIMATIONS - أنيميشن الأقسام
     ======================================================================== */

  heroEntrance: {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] },
  },

  heroTitle: {
    initial: { opacity: 0, y: 30, letterSpacing: "-0.05em" },
    animate: { opacity: 1, y: 0, letterSpacing: "0.025em" },
    transition: { duration: 0.7, ease: [0.34, 1.56, 0.64, 1] },
  },

  heroSubtitle: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.6, delay: 0.2 },
  },

  /* ========================================================================
     CARD ANIMATIONS - أنيميشن البطاقات
     ======================================================================== */

  cardHover: {
    whileHover: {
      y: -8,
      boxShadow: "0 12px 24px rgba(107, 124, 63, 0.18)",
    },
    whileTap: { scale: 0.98 },
    transition: { duration: 0.3 },
  },

  opportunityCardHover: {
    whileHover: {
      y: -12,
      scale: 1.02,
      boxShadow: "0 20px 40px rgba(232, 170, 91, 0.4)",
    },
    transition: { duration: 0.4 },
  },

  /* ========================================================================
     BUTTON ANIMATIONS - أنيميشن الأزرار
     ======================================================================== */

  buttonHover: {
    whileHover: {
      y: -2,
      boxShadow: "0 8px 16px rgba(107, 124, 63, 0.15)",
    },
    whileTap: { y: 0, scale: 0.98 },
    transition: { duration: 0.2 },
  },

  buttonGoldHover: {
    whileHover: {
      y: -3,
      scale: 1.02,
      boxShadow: "0 20px 40px rgba(232, 170, 91, 0.5)",
    },
    whileTap: { scale: 0.98 },
    transition: { duration: 0.3 },
  },

  /* ========================================================================
     SIDEBAR/PANEL ANIMATIONS - أنيميشن الأشرطة الجانبية
     ======================================================================== */

  panelSlideIn: {
    initial: { x: -300, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: -300, opacity: 0 },
    transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
  },

  panelSlideInRight: {
    initial: { x: 300, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: 300, opacity: 0 },
    transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
  },

  /* ========================================================================
     SPECIAL SYRIAN ANIMATIONS - أنيميشن سورية خاصة
     ======================================================================== */

  oliveLeafFall: {
    initial: { y: -100, opacity: 0, rotate: 0 },
    animate: { y: 200, opacity: 0, rotate: 360 },
    transition: { duration: 3, ease: "easeIn" },
  },

  wheatSway: {
    initial: { rotate: 0 },
    animate: [{ rotate: 2 }, { rotate: -2 }, { rotate: 0 }],
    transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
  },

  goldShimmer: {
    initial: { backgroundPosition: "-200% center" },
    animate: { backgroundPosition: "200% center" },
    transition: { duration: 2, repeat: Infinity, ease: "linear" },
  },

  damascusPatternReveal: {
    initial: { clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" },
    animate: { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" },
    transition: { duration: 0.8, ease: [0.34, 1.56, 0.64, 1] },
  },

  oliveGrowth: {
    initial: { scaleY: 0, transformOrigin: "bottom" },
    animate: { scaleY: 1 },
    transition: { duration: 1, ease: [0.34, 1.56, 0.64, 1] },
  },

  /* ========================================================================
     DATA ANIMATIONS - أنيميشن البيانات
     ======================================================================== */

  numberCounter: {
    initial: { opacity: 0, scale: 0.5 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.8, ease: [0.34, 1.56, 0.64, 1] },
  },

  /* ========================================================================
     MODAL ANIMATIONS - أنيميشن النوافذ
     ======================================================================== */

  modalOverlay: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: { duration: 0.3 },
  },

  modalContent: {
    initial: { opacity: 0, y: 30, scale: 0.95 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: 30, scale: 0.95 },
    transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
  },

  /* ========================================================================
     TAB ANIMATIONS - أنيميشن التبويبات
     ======================================================================== */

  tabContent: {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 10 },
    transition: { duration: 0.3 },
  },

  /* ========================================================================
     ACCORDION ANIMATIONS - أنيميشن الأكورديون
     ======================================================================== */

  accordionContent: {
    initial: { height: 0, opacity: 0 },
    animate: { height: "auto", opacity: 1 },
    exit: { height: 0, opacity: 0 },
    transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
  },

  accordionIcon: {
    initial: { rotate: 0 },
    animate: { rotate: 180 },
    transition: { duration: 0.3 },
  },

  /* ========================================================================
     LIST ANIMATIONS - أنيميشن القوائم
     ======================================================================== */

  listContainer: {
    initial: "initial",
    animate: "animate",
    variants: {
      initial: {},
      animate: {
        transition: {
          staggerChildren: 0.05,
          delayChildren: 0.1,
        },
      },
    },
  },

  listItem: {
    variants: {
      initial: { opacity: 0, x: -20 },
      animate: { opacity: 1, x: 0 },
    },
    transition: { duration: 0.4 },
  },

  /* ========================================================================
     FLOATING ANIMATIONS - أنيميشن عائمة
     ======================================================================== */

  float: {
    initial: { y: 0 },
    animate: { y: [0, -10, 0] },
    transition: { duration: 3, repeat: Infinity, ease: "easeInOut" },
  },

  pulse: {
    initial: { opacity: 1 },
    animate: { opacity: [1, 0.6, 1] },
    transition: { duration: 2, repeat: Infinity, ease: "easeInOut" },
  },

  /* ========================================================================
     NOTIFICATION ANIMATIONS - أنيميشن الإخطارات
     ======================================================================== */

  toast: {
    initial: { opacity: 0, x: 100 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 100 },
    transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
  },

  achievement: {
    initial: { opacity: 0, y: -50, scale: 0.5 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: -50, scale: 0.5 },
    transition: { duration: 0.6, ease: [0.34, 1.56, 0.64, 1] },
  },

  /* ========================================================================
     LOADING ANIMATIONS - أنيميشن التحميل
     ======================================================================== */

  spin: {
    animate: { rotate: 360 },
    transition: { duration: 1, repeat: Infinity, ease: "linear" },
  },

  bounce: {
    animate: { y: [0, -10, 0] },
    transition: { duration: 0.6, repeat: Infinity, ease: "easeInOut" },
  },

  /* ========================================================================
     PAGE TRANSITION ANIMATIONS - أنيميشن انتقالات الصفحات
     ======================================================================== */

  pageEnter: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 20 },
    transition: { duration: 0.4 },
  },

  pageExit: {
    initial: { opacity: 1 },
    exit: { opacity: 0 },
    transition: { duration: 0.3 },
  },

  /* ========================================================================
     COMBINED ANIMATIONS - أنيميشن مدمجة
     ======================================================================== */

  damascusEntrance: {
    initial: { opacity: 0, scale: 0.8, rotate: -5 },
    animate: { opacity: 1, scale: 1, rotate: 0 },
    transition: { duration: 0.6, ease: [0.34, 1.56, 0.64, 1] },
  },

  chartEnter: {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] },
  },
};

export default syrianAnimations;
