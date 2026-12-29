import type { Language } from "./config";
import en from "./i18n/en.json";
import es from "./i18n/es.json";
import fr from "./i18n/fr.json";
import de from "./i18n/de.json";
import zh from "./i18n/zh.json";
import zhTw from "./i18n/zh-TW.json";
import hi from "./i18n/hi.json";
import ar from "./i18n/ar.json";
import bn from "./i18n/bn.json";
import pt from "./i18n/pt.json";
import ru from "./i18n/ru.json";
import ko from "./i18n/ko.json";
import fa from "./i18n/fa.json";
import tr from "./i18n/tr.json";

export type AppearanceTexts = {
  dockGlassColor: string; dockGlassColorHint: string;
  dockTransparency: string; dockTransparencyHint: string;
  dockBorderBrightness: string; dockBorderBrightnessHint: string;
  dockGlassLighting: string; dockGlassLightingHint: string;
  dockOuterGlow: string; dockOuterGlowHint: string;
  dockCornerRadius: string; dockCornerRadiusHint: string;
  dockShadowStrength: string; dockShadowStrengthHint: string;
  dockShadowBlur: string; dockShadowBlurHint: string;
  dockShadowVerticalOffset: string; dockShadowVerticalOffsetHint: string;
  dockThemes: string; dockThemeName: string; dockThemeNameHint: string;
  dockThemeSave: string; dockThemeApply: string; dockThemeDelete: string; dockThemesEmpty: string;
  menuBarGlassColor: string; menuBarGlassColorHint: string;
  menuBarTransparency: string; menuBarTransparencyHint: string;
};
export type ExplorerStatusTexts = { explorerOn: string; explorerOff: string };
export type Texts = typeof en & AppearanceTexts & ExplorerTexts & ExplorerStatusTexts;
export type ResolvedLanguage = Exclude<Language, "auto">;

export type ExplorerTexts = {
  explorerIntro: string; explorerSystemWide: string; explorerReadError: string;
  explorerAppsTheme: string; explorerWindowsTheme: string; explorerTransparency: string; explorerAccentColor: string;
  explorerControlsTitle: string; explorerColors: string; explorerBackground: string; explorerThemes: string; explorerEffects: string;
  explorerOpenSettings: string; explorerLimitsTitle: string; explorerToolbarLimit: string; explorerFolderBackgroundLimit: string;
  explorerCornersLimit: string; explorerSafeNote: string;
};

const TEXTS: Record<ResolvedLanguage, typeof en> = {
  en,
  es,
  fr,
  de,
  zh,
  "zh-TW": zhTw,
  hi,
  ar,
  bn,
  pt,
  ru,
  ko,
  fa,
  tr,
};

/** Autonyms keep the language picker usable after an accidental selection. */
export const LANGUAGE_OPTIONS: readonly {
  value: ResolvedLanguage;
  label: string;
}[] = [
  { value: "en", label: "English" },
  { value: "es", label: "Español" },
  { value: "fr", label: "Français" },
  { value: "de", label: "Deutsch" },
  { value: "zh", label: "简体中文" },
  { value: "zh-TW", label: "繁體中文" },
  { value: "hi", label: "हिन्दी" },
  { value: "ar", label: "العربية" },
  { value: "bn", label: "বাংলা" },
  { value: "pt", label: "Português" },
  { value: "ru", label: "Русский" },
  { value: "ko", label: "한국어" },
  { value: "fa", label: "فارسی" },
  { value: "tr", label: "Türkçe" },
];

export function resolveLanguage(
  language: Language,
  systemLanguage: string,
): ResolvedLanguage {
  if (language !== "auto") return language;
  const normalized = systemLanguage.toLowerCase().replace("_", "-");
  if (normalized.startsWith("zh-tw") || normalized.startsWith("zh-hant") || normalized.startsWith("zh-hk") || normalized.startsWith("zh-mo")) {
    return "zh-TW";
  }
  const primary = normalized.split("-")[0];
  return Object.hasOwn(TEXTS, primary) ? primary as ResolvedLanguage : "en";
}

const APPEARANCE_TEXTS: Record<ResolvedLanguage, AppearanceTexts> = {
  en: {
    dockGlassColor:"Dock glass color",dockGlassColorHint:"Choose a custom tint for the Dock, or reset to the selected theme.",
    dockTransparency:"Dock transparency",dockTransparencyHint:"Adjust the glass tint strength. At 0%, the tint is removed; Windows backdrop blur can remain visible.",
    dockBorderBrightness:"Dock border brightness",dockBorderBrightnessHint:"Adjust the brightness of the Dock's glass outline. Set to 0% to hide the highlight.",
    dockGlassLighting:"Dock glass lighting",dockGlassLightingHint:"Control the soft light reflection across the Dock surface. Set to 0% to remove it.",
    dockOuterGlow:"Dock outer glow",dockOuterGlowHint:"Add a soft coloured glow around the Dock. It follows the selected glass colour; set to 0% to turn it off.",
    dockCornerRadius:"Dock corner radius",dockCornerRadiusHint:"Adjust how rounded the Dock corners are. 72% preserves the current shape.",
    dockShadowStrength:"Dock shadow strength",dockShadowStrengthHint:"Adjust the opacity of the Dock's natural drop shadow. Set to 0% to turn it off.",
    dockShadowBlur:"Dock shadow blur",dockShadowBlurHint:"Control how soft or sharp the Dock shadow appears.",
    dockShadowVerticalOffset:"Dock shadow vertical offset",dockShadowVerticalOffsetHint:"Move the shadow up or down relative to the Dock.",
    dockThemes:"Saved appearance themes",dockThemeName:"Theme name",dockThemeNameHint:"Save the current Dock glass, lighting, corners, shadows and menu bar appearance.",
    dockThemeSave:"Save theme",dockThemeApply:"Apply",dockThemeDelete:"Delete",dockThemesEmpty:"No saved themes yet.",
    menuBarGlassColor:"Menu bar glass color",menuBarGlassColorHint:"Choose a custom tint for the top bar, or reset to its selected appearance.",
    menuBarTransparency:"Menu bar transparency",menuBarTransparencyHint:"Adjust the top bar surface opacity. At 0% it is fully transparent; 100% preserves the selected material."
  },
  ar: {
    dockGlassColor:"لون زجاج Dock",dockGlassColorHint:"اختر لوناً مخصصاً لزجاج Dock أو ارجع إلى لون السمة المحددة.",
    dockTransparency:"شفافية Dock",dockTransparencyHint:"تحكم بقوة لون الزجاج. عند 0% يختفي التلوين، ويمكن أن يستمر تأثير ضبابية Windows.",
    dockBorderBrightness:"سطوع حواف Dock",dockBorderBrightnessHint:"تحكم بسطوع إطار الزجاج. اضبطه على 0% لإخفاء الإضاءة.",
    dockGlassLighting:"إضاءة زجاج Dock",dockGlassLightingHint:"تحكم بانعكاس الضوء الناعم على سطح Dock. اضبطه على 0% لإزالته.",
    dockOuterGlow:"التوهج الخارجي لـDock",dockOuterGlowHint:"أضف توهجاً ناعماً حول Dock يتبع لون الزجاج. اضبطه على 0% لإيقافه.",
    dockCornerRadius:"استدارة زوايا Dock",dockCornerRadiusHint:"تحكم بدرجة استدارة زوايا Dock. قيمة 72% تحافظ على الشكل الحالي.",
    dockShadowStrength:"قوة ظل Dock",dockShadowStrengthHint:"تحكم بعتامة الظل أسفل Dock. اضبطه على 0% لإيقافه.",
    dockShadowBlur:"نعومة ظل Dock",dockShadowBlurHint:"تحكم بمدى نعومة الظل أو حدّته.",
    dockShadowVerticalOffset:"الإزاحة الرأسية للظل",dockShadowVerticalOffsetHint:"حرّك الظل إلى الأعلى أو الأسفل بالنسبة إلى Dock.",
    dockThemes:"سمات المظهر المحفوظة",dockThemeName:"اسم السمة",dockThemeNameHint:"احفظ إعدادات زجاج Dock والإضاءة والزوايا والظلال ومظهر شريط القوائم الحالية.",
    dockThemeSave:"حفظ السمة",dockThemeApply:"تطبيق",dockThemeDelete:"حذف",dockThemesEmpty:"لا توجد سمات محفوظة بعد.",
    menuBarGlassColor:"لون زجاج شريط القوائم",menuBarGlassColorHint:"اختر لوناً مخصصاً للشريط العلوي أو أعده إلى مظهره المحدد.",
    menuBarTransparency:"شفافية شريط القوائم",menuBarTransparencyHint:"تحكم بعتامة سطح الشريط العلوي. عند 0% يصبح شفافاً بالكامل، وعند 100% يحتفظ بالمظهر المحدد."
  },
  es: {
    dockGlassColor:"Color del cristal del Dock",dockGlassColorHint:"Elige un tinte personalizado o vuelve al tema seleccionado.",
    dockTransparency:"Transparencia del Dock",dockTransparencyHint:"Ajusta la intensidad del tinte. Con 0% se elimina; el desenfoque de Windows puede mantenerse.",
    dockBorderBrightness:"Brillo del borde del Dock",dockBorderBrightnessHint:"Ajusta el brillo del contorno. Usa 0% para ocultarlo.",
    dockGlassLighting:"Iluminación del cristal del Dock",dockGlassLightingHint:"Controla el reflejo de luz en la superficie. Usa 0% para quitarlo.",
    dockOuterGlow:"Resplandor exterior del Dock",dockOuterGlowHint:"Añade un resplandor que sigue el color del cristal. Usa 0% para desactivarlo.",
    dockCornerRadius:"Redondez de las esquinas del Dock",dockCornerRadiusHint:"Ajusta el redondeo. El 72% conserva la forma actual.",
    dockShadowStrength:"Intensidad de la sombra del Dock",dockShadowStrengthHint:"Ajusta la opacidad de la sombra. Usa 0% para desactivarla.",
    dockShadowBlur:"Desenfoque de la sombra del Dock",dockShadowBlurHint:"Controla si la sombra se ve suave o nítida.",
    dockShadowVerticalOffset:"Desplazamiento vertical de la sombra",dockShadowVerticalOffsetHint:"Mueve la sombra hacia arriba o abajo respecto al Dock.",
    dockThemes:"Temas de apariencia guardados",dockThemeName:"Nombre del tema",dockThemeNameHint:"Guarda los ajustes actuales del cristal, luz, esquinas, sombras y barra de menús.",
    dockThemeSave:"Guardar tema",dockThemeApply:"Aplicar",dockThemeDelete:"Eliminar",dockThemesEmpty:"Todavía no hay temas guardados.",
    menuBarGlassColor:"Color del cristal de la barra",menuBarGlassColorHint:"Elige un tinte personalizado para la barra superior o vuelve a su apariencia seleccionada.",
    menuBarTransparency:"Transparencia de la barra",menuBarTransparencyHint:"Ajusta la opacidad de la barra superior. 0 % es totalmente transparente; 100 % conserva el material elegido."
  },
  fr: {
    dockGlassColor:"Couleur du verre du Dock",dockGlassColorHint:"Choisissez une teinte personnalisée ou revenez au thème sélectionné.",
    dockTransparency:"Transparence du Dock",dockTransparencyHint:"Réglez l’intensité de la teinte. À 0 %, elle disparaît ; le flou Windows peut rester actif.",
    dockBorderBrightness:"Luminosité du contour du Dock",dockBorderBrightnessHint:"Réglez la luminosité du contour. 0 % le masque.",
    dockGlassLighting:"Éclairage du verre du Dock",dockGlassLightingHint:"Contrôlez le reflet lumineux sur la surface. 0 % le supprime.",
    dockOuterGlow:"Lueur extérieure du Dock",dockOuterGlowHint:"Ajoutez une lueur suivant la couleur du verre. 0 % la désactive.",
    dockCornerRadius:"Arrondi des coins du Dock",dockCornerRadiusHint:"Réglez l’arrondi. 72 % conserve la forme actuelle.",
    dockShadowStrength:"Intensité de l’ombre du Dock",dockShadowStrengthHint:"Réglez l’opacité de l’ombre. 0 % la désactive.",
    dockShadowBlur:"Flou de l’ombre du Dock",dockShadowBlurHint:"Réglez la douceur ou la netteté de l’ombre.",
    dockShadowVerticalOffset:"Décalage vertical de l’ombre",dockShadowVerticalOffsetHint:"Déplacez l’ombre vers le haut ou le bas.",
    dockThemes:"Thèmes d’apparence enregistrés",dockThemeName:"Nom du thème",dockThemeNameHint:"Enregistrez les réglages actuels du verre, de la lumière, des coins, des ombres et de la barre de menus.",
    dockThemeSave:"Enregistrer le thème",dockThemeApply:"Appliquer",dockThemeDelete:"Supprimer",dockThemesEmpty:"Aucun thème enregistré.",
    menuBarGlassColor:"Couleur du verre de la barre",menuBarGlassColorHint:"Choisissez une teinte personnalisée pour la barre supérieure ou revenez à son apparence sélectionnée.",
    menuBarTransparency:"Transparence de la barre",menuBarTransparencyHint:"Réglez l’opacité de la barre supérieure. 0 % est transparent ; 100 % conserve le matériau choisi."
  },
  de: {
    dockGlassColor:"Dock-Glasfarbe",dockGlassColorHint:"Wähle eine eigene Tönung oder setze das ausgewählte Design zurück.",
    dockTransparency:"Dock-Transparenz",dockTransparencyHint:"Lege die Glastönung fest. Bei 0 % verschwindet sie; Windows-Unschärfe kann bleiben.",
    dockBorderBrightness:"Helligkeit des Dock-Rands",dockBorderBrightnessHint:"Lege die Helligkeit der Glaskontur fest. 0 % blendet sie aus.",
    dockGlassLighting:"Dock-Glasbeleuchtung",dockGlassLightingHint:"Steuere die Lichtreflexion. 0 % entfernt sie.",
    dockOuterGlow:"Äußerer Dock-Leuchteffekt",dockOuterGlowHint:"Füge einen sanften Leuchteffekt in Glasfarbe hinzu. 0 % deaktiviert ihn.",
    dockCornerRadius:"Dock-Eckenrundung",dockCornerRadiusHint:"Lege die Rundung fest. 72 % behält die aktuelle Form bei.",
    dockShadowStrength:"Dock-Schattenstärke",dockShadowStrengthHint:"Lege die Deckkraft des Schattens fest. 0 % deaktiviert ihn.",
    dockShadowBlur:"Dock-Schattenunschärfe",dockShadowBlurHint:"Steuere, wie weich oder scharf der Schatten erscheint.",
    dockShadowVerticalOffset:"Vertikaler Schattenversatz",dockShadowVerticalOffsetHint:"Verschiebe den Schatten nach oben oder unten.",
    dockThemes:"Gespeicherte Erscheinungsbilder",dockThemeName:"Designname",dockThemeNameHint:"Speichere die aktuellen Glas-, Licht-, Ecken-, Schatten- und Menüleisteneinstellungen.",
    dockThemeSave:"Design speichern",dockThemeApply:"Anwenden",dockThemeDelete:"Löschen",dockThemesEmpty:"Noch keine Designs gespeichert.",
    menuBarGlassColor:"Glasfarbe der Menüleiste",menuBarGlassColorHint:"Wähle eine eigene Tönung für die obere Leiste oder setze sie auf das ausgewählte Design zurück.",
    menuBarTransparency:"Transparenz der Menüleiste",menuBarTransparencyHint:"Lege die Deckkraft der oberen Leiste fest. 0 % ist vollständig transparent; 100 % behält das gewählte Material."
  },
  zh: {
    dockGlassColor:"Dock 玻璃颜色",dockGlassColorHint:"为 Dock 选择自定义色调，或恢复所选主题。",
    dockTransparency:"Dock 透明度",dockTransparencyHint:"调整玻璃色调强度。0% 会移除色调；Windows 背景模糊仍可保留。",
    dockBorderBrightness:"Dock 边框亮度",dockBorderBrightnessHint:"调整玻璃边缘亮度。0% 可隐藏高光。",
    dockGlassLighting:"Dock 玻璃光效",dockGlassLightingHint:"控制表面的柔和反光。0% 可移除。",
    dockOuterGlow:"Dock 外发光",dockOuterGlowHint:"添加跟随玻璃颜色的柔和外发光。0% 可关闭。",
    dockCornerRadius:"Dock 圆角",dockCornerRadiusHint:"调整圆角程度。72% 保留当前形状。",
    dockShadowStrength:"Dock 阴影强度",dockShadowStrengthHint:"调整阴影不透明度。0% 可关闭。",
    dockShadowBlur:"Dock 阴影模糊",dockShadowBlurHint:"控制阴影的柔和或锐利程度。",
    dockShadowVerticalOffset:"阴影垂直偏移",dockShadowVerticalOffsetHint:"相对于 Dock 向上或向下移动阴影。",
    dockThemes:"已保存的外观主题",dockThemeName:"主题名称",dockThemeNameHint:"保存当前玻璃、光效、圆角、阴影和菜单栏外观设置。",
    dockThemeSave:"保存主题",dockThemeApply:"应用",dockThemeDelete:"删除",dockThemesEmpty:"尚未保存主题。",
    menuBarGlassColor:"菜单栏玻璃颜色",menuBarGlassColorHint:"为顶部栏选择自定义色调，或恢复所选外观。",
    menuBarTransparency:"菜单栏透明度",menuBarTransparencyHint:"调整顶部栏表面的不透明度。0% 为完全透明；100% 保留所选材质。"
  },
  "zh-TW": {
    dockGlassColor:"Dock 玻璃顏色",dockGlassColorHint:"為 Dock 選擇自訂色調，或還原所選主題。",
    dockTransparency:"Dock 透明度",dockTransparencyHint:"調整玻璃色調強度。0% 會移除色調；Windows 背景模糊仍可保留。",
    dockBorderBrightness:"Dock 邊框亮度",dockBorderBrightnessHint:"調整玻璃邊緣亮度。0% 可隱藏高光。",
    dockGlassLighting:"Dock 玻璃光效",dockGlassLightingHint:"控制表面的柔和反光。0% 可移除。",
    dockOuterGlow:"Dock 外部光暈",dockOuterGlowHint:"新增跟隨玻璃顏色的柔和光暈。0% 可關閉。",
    dockCornerRadius:"Dock 圓角",dockCornerRadiusHint:"調整圓角程度。72% 保留目前形狀。",
    dockShadowStrength:"Dock 陰影強度",dockShadowStrengthHint:"調整陰影不透明度。0% 可關閉。",
    dockShadowBlur:"Dock 陰影模糊",dockShadowBlurHint:"控制陰影的柔和或銳利程度。",
    dockShadowVerticalOffset:"陰影垂直位移",dockShadowVerticalOffsetHint:"相對於 Dock 向上或向下移動陰影。",
    dockThemes:"已儲存的外觀主題",dockThemeName:"主題名稱",dockThemeNameHint:"儲存目前玻璃、光效、圓角、陰影與選單列外觀設定。",
    dockThemeSave:"儲存主題",dockThemeApply:"套用",dockThemeDelete:"刪除",dockThemesEmpty:"尚未儲存主題。",
    menuBarGlassColor:"選單列玻璃色彩",menuBarGlassColorHint:"為頂端列選擇自訂色調，或還原為目前外觀。",
    menuBarTransparency:"選單列透明度",menuBarTransparencyHint:"調整頂端列表面的不透明度。0% 為完全透明；100% 保留所選材質。"
  },
  hi: {
    dockGlassColor:"Dock ग्लास का रंग",dockGlassColorHint:"Dock के लिए अपना रंग चुनें या चुनी हुई थीम पर लौटें।",
    dockTransparency:"Dock पारदर्शिता",dockTransparencyHint:"ग्लास रंग की तीव्रता बदलें। 0% पर रंग हटता है; Windows ब्लर बना रह सकता है।",
    dockBorderBrightness:"Dock किनारे की चमक",dockBorderBrightnessHint:"ग्लास बॉर्डर की चमक बदलें। हाइलाइट छिपाने के लिए 0% करें।",
    dockGlassLighting:"Dock ग्लास रोशनी",dockGlassLightingHint:"सतह पर नरम प्रकाश प्रतिबिंब नियंत्रित करें। हटाने के लिए 0% करें।",
    dockOuterGlow:"Dock बाहरी चमक",dockOuterGlowHint:"ग्लास रंग के अनुसार नरम चमक जोड़ें। बंद करने के लिए 0% करें।",
    dockCornerRadius:"Dock कोनों की गोलाई",dockCornerRadiusHint:"कोनों की गोलाई बदलें। 72% मौजूदा आकार रखता है।",
    dockShadowStrength:"Dock छाया की तीव्रता",dockShadowStrengthHint:"छाया की अपारदर्शिता बदलें। बंद करने के लिए 0% करें।",
    dockShadowBlur:"Dock छाया धुंधलापन",dockShadowBlurHint:"छाया को नरम या तीखा नियंत्रित करें।",
    dockShadowVerticalOffset:"छाया का ऊर्ध्वाधर स्थान",dockShadowVerticalOffsetHint:"छाया को Dock के सापेक्ष ऊपर या नीचे ले जाएँ।",
    dockThemes:"सहेजी गई रूप-थीम",dockThemeName:"थीम का नाम",dockThemeNameHint:"वर्तमान ग्लास, रोशनी, कोने, छाया और मेनू बार का रूप सहेजें।",
    dockThemeSave:"थीम सहेजें",dockThemeApply:"लागू करें",dockThemeDelete:"हटाएँ",dockThemesEmpty:"अभी कोई थीम सहेजी नहीं गई है।",
    menuBarGlassColor:"मेनू बार के ग्लास का रंग",menuBarGlassColorHint:"ऊपरी बार के लिए कस्टम रंग चुनें या चुने गए रूप पर लौटें।",
    menuBarTransparency:"मेनू बार की पारदर्शिता",menuBarTransparencyHint:"ऊपरी बार की अपारदर्शिता समायोजित करें। 0% पूरी तरह पारदर्शी है; 100% चुनी हुई सामग्री बनाए रखता है।"
  },
  bn: {
    dockGlassColor:"Dock গ্লাসের রং",dockGlassColorHint:"Dock-এর জন্য কাস্টম রং বেছে নিন অথবা নির্বাচিত থিমে ফিরুন।",
    dockTransparency:"Dock স্বচ্ছতা",dockTransparencyHint:"গ্লাসের রঙের তীব্রতা বদলান। 0% হলে রং সরবে; Windows ব্লার থাকতে পারে।",
    dockBorderBrightness:"Dock সীমানার উজ্জ্বলতা",dockBorderBrightnessHint:"গ্লাসের সীমানার উজ্জ্বলতা নিয়ন্ত্রণ করুন। হাইলাইট বন্ধ করতে 0% দিন।",
    dockGlassLighting:"Dock গ্লাসের আলো",dockGlassLightingHint:"পৃষ্ঠে নরম আলোর প্রতিফলন নিয়ন্ত্রণ করুন। সরাতে 0% দিন।",
    dockOuterGlow:"Dock-এর বাইরের আভা",dockOuterGlowHint:"গ্লাসের রঙ অনুসরণ করে নরম আভা যোগ করুন। বন্ধ করতে 0% দিন।",
    dockCornerRadius:"Dock কোণের গোলাকৃতি",dockCornerRadiusHint:"কোণের গোলাকৃতি বদলান। 72% বর্তমান আকৃতি রাখে।",
    dockShadowStrength:"Dock ছায়ার তীব্রতা",dockShadowStrengthHint:"ছায়ার অস্বচ্ছতা নিয়ন্ত্রণ করুন। বন্ধ করতে 0% দিন।",
    dockShadowBlur:"Dock ছায়ার ঝাপসা",dockShadowBlurHint:"ছায়া কতটা নরম বা তীক্ষ্ণ হবে নিয়ন্ত্রণ করুন।",
    dockShadowVerticalOffset:"ছায়ার উল্লম্ব সরণ",dockShadowVerticalOffsetHint:"Dock-এর তুলনায় ছায়াকে ওপর বা নিচে সরান।",
    dockThemes:"সংরক্ষিত চেহারার থিম",dockThemeName:"থিমের নাম",dockThemeNameHint:"বর্তমান গ্লাস, আলো, কোণ, ছায়া ও মেনু বারের চেহারা সংরক্ষণ করুন।",
    dockThemeSave:"থিম সংরক্ষণ",dockThemeApply:"প্রয়োগ",dockThemeDelete:"মুছুন",dockThemesEmpty:"এখনও কোনো থিম সংরক্ষিত নেই।",
    menuBarGlassColor:"মেনু বারের গ্লাসের রং",menuBarGlassColorHint:"উপরের বারের জন্য নিজস্ব রং বেছে নিন অথবা নির্বাচিত চেহারায় ফিরুন।",
    menuBarTransparency:"মেনু বারের স্বচ্ছতা",menuBarTransparencyHint:"উপরের বারের অস্বচ্ছতা নিয়ন্ত্রণ করুন। ০% সম্পূর্ণ স্বচ্ছ; ১০০% নির্বাচিত উপাদান অপরিবর্তিত রাখে।"
  },
  pt: {
    dockGlassColor:"Cor do vidro do Dock",dockGlassColorHint:"Escolha uma tonalidade personalizada ou volte ao tema selecionado.",
    dockTransparency:"Transparência do Dock",dockTransparencyHint:"Ajuste a intensidade da tonalidade. Em 0%, ela é removida; o desfoque do Windows pode permanecer.",
    dockBorderBrightness:"Brilho da borda do Dock",dockBorderBrightnessHint:"Ajuste o brilho do contorno de vidro. Use 0% para ocultar.",
    dockGlassLighting:"Iluminação do vidro do Dock",dockGlassLightingHint:"Controle o reflexo suave de luz. Use 0% para remover.",
    dockOuterGlow:"Brilho externo do Dock",dockOuterGlowHint:"Adicione um brilho suave que acompanha a cor do vidro. Use 0% para desativar.",
    dockCornerRadius:"Arredondamento dos cantos do Dock",dockCornerRadiusHint:"Ajuste o arredondamento. 72% mantém o formato atual.",
    dockShadowStrength:"Intensidade da sombra do Dock",dockShadowStrengthHint:"Ajuste a opacidade da sombra. Use 0% para desativar.",
    dockShadowBlur:"Desfoque da sombra do Dock",dockShadowBlurHint:"Controle se a sombra fica mais suave ou nítida.",
    dockShadowVerticalOffset:"Deslocamento vertical da sombra",dockShadowVerticalOffsetHint:"Mova a sombra para cima ou para baixo em relação ao Dock.",
    dockThemes:"Temas de aparência salvos",dockThemeName:"Nome do tema",dockThemeNameHint:"Salve as configurações atuais de vidro, luz, cantos, sombras e barra de menus.",
    dockThemeSave:"Salvar tema",dockThemeApply:"Aplicar",dockThemeDelete:"Excluir",dockThemesEmpty:"Ainda não há temas salvos.",
    menuBarGlassColor:"Cor do vidro da barra",menuBarGlassColorHint:"Escolha uma tonalidade personalizada para a barra superior ou restaure a aparência selecionada.",
    menuBarTransparency:"Transparência da barra",menuBarTransparencyHint:"Ajuste a opacidade da barra superior. 0% é totalmente transparente; 100% mantém o material escolhido."
  },
  ru: {
    dockGlassColor:"Цвет стекла Dock",dockGlassColorHint:"Выберите оттенок Dock или вернитесь к выбранной теме.",
    dockTransparency:"Прозрачность Dock",dockTransparencyHint:"Настройте интенсивность оттенка. При 0% оттенок отключается; размытие Windows может сохраниться.",
    dockBorderBrightness:"Яркость границы Dock",dockBorderBrightnessHint:"Настройте яркость стеклянного контура. 0% скрывает подсветку.",
    dockGlassLighting:"Освещение стекла Dock",dockGlassLightingHint:"Настройте мягкое отражение света. 0% отключает его.",
    dockOuterGlow:"Внешнее свечение Dock",dockOuterGlowHint:"Добавьте мягкое свечение цвета стекла. 0% отключает его.",
    dockCornerRadius:"Скругление углов Dock",dockCornerRadiusHint:"Настройте скругление. 72% сохраняет текущую форму.",
    dockShadowStrength:"Интенсивность тени Dock",dockShadowStrengthHint:"Настройте непрозрачность тени. 0% отключает её.",
    dockShadowBlur:"Размытие тени Dock",dockShadowBlurHint:"Настройте мягкость или чёткость тени.",
    dockShadowVerticalOffset:"Вертикальное смещение тени",dockShadowVerticalOffsetHint:"Сдвигайте тень вверх или вниз относительно Dock.",
    dockThemes:"Сохранённые темы оформления",dockThemeName:"Название темы",dockThemeNameHint:"Сохраните параметры стекла, света, углов, теней и строки меню.",
    dockThemeSave:"Сохранить тему",dockThemeApply:"Применить",dockThemeDelete:"Удалить",dockThemesEmpty:"Сохранённых тем пока нет.",
    menuBarGlassColor:"Цвет стекла строки меню",menuBarGlassColorHint:"Выберите собственный оттенок верхней панели или вернитесь к выбранному оформлению.",
    menuBarTransparency:"Прозрачность строки меню",menuBarTransparencyHint:"Настройте непрозрачность верхней панели. 0% — полностью прозрачная; 100% сохраняет выбранный материал."
  },
  ko: {
    dockGlassColor:"Dock 유리 색상",dockGlassColorHint:"Dock의 사용자 지정 색조를 선택하거나 선택한 테마로 되돌립니다.",
    dockTransparency:"Dock 투명도",dockTransparencyHint:"유리 색조 강도를 조절합니다. 0%에서는 색조가 제거되며 Windows 흐림은 유지될 수 있습니다.",
    dockBorderBrightness:"Dock 테두리 밝기",dockBorderBrightnessHint:"유리 테두리 밝기를 조절합니다. 0%로 강조 표시를 숨깁니다.",
    dockGlassLighting:"Dock 유리 조명",dockGlassLightingHint:"표면의 부드러운 빛 반사를 조절합니다. 0%로 제거합니다.",
    dockOuterGlow:"Dock 외부 광채",dockOuterGlowHint:"유리 색상을 따르는 부드러운 광채를 추가합니다. 0%로 끕니다.",
    dockCornerRadius:"Dock 모서리 둥글기",dockCornerRadiusHint:"모서리의 둥근 정도를 조절합니다. 72%는 현재 모양을 유지합니다.",
    dockShadowStrength:"Dock 그림자 강도",dockShadowStrengthHint:"그림자 불투명도를 조절합니다. 0%로 끕니다.",
    dockShadowBlur:"Dock 그림자 흐림",dockShadowBlurHint:"그림자의 부드러움 또는 선명도를 조절합니다.",
    dockShadowVerticalOffset:"그림자 세로 오프셋",dockShadowVerticalOffsetHint:"Dock을 기준으로 그림자를 위나 아래로 이동합니다.",
    dockThemes:"저장된 모양 테마",dockThemeName:"테마 이름",dockThemeNameHint:"현재 유리, 조명, 모서리, 그림자 및 메뉴 막대 모양을 저장합니다.",
    dockThemeSave:"테마 저장",dockThemeApply:"적용",dockThemeDelete:"삭제",dockThemesEmpty:"저장된 테마가 없습니다.",
    menuBarGlassColor:"메뉴 막대 유리 색상",menuBarGlassColorHint:"상단 막대의 사용자 지정 색조를 선택하거나 선택한 모양으로 되돌립니다.",
    menuBarTransparency:"메뉴 막대 투명도",menuBarTransparencyHint:"상단 막대 표면의 불투명도를 조정합니다. 0%는 완전 투명, 100%는 선택한 재질을 유지합니다."
  },
  fa: {
    dockGlassColor:"رنگ شیشه داک",dockGlassColorHint:"رنگ دلخواه شیشه داک را انتخاب کنید یا به پوسته انتخاب‌شده برگردید.",
    dockTransparency:"شفافیت داک",dockTransparencyHint:"شدت رنگ شیشه را تنظیم کنید. در ۰٪ رنگ حذف می‌شود؛ محوشدگی ویندوز می‌تواند باقی بماند.",
    dockBorderBrightness:"روشنایی حاشیه داک",dockBorderBrightnessHint:"روشنایی قاب شیشه‌ای را تنظیم کنید. برای پنهان‌کردن درخشش، ۰٪ را انتخاب کنید.",
    dockGlassLighting:"نور شیشه داک",dockGlassLightingHint:"بازتاب نرم نور روی سطح را کنترل کنید. برای حذف آن ۰٪ را انتخاب کنید.",
    dockOuterGlow:"درخشش بیرونی داک",dockOuterGlowHint:"درخشش ملایم هم‌رنگ شیشه اضافه کنید. برای خاموش‌کردن ۰٪ را انتخاب کنید.",
    dockCornerRadius:"گردی گوشه‌های داک",dockCornerRadiusHint:"میزان گردی گوشه‌ها را تنظیم کنید. ۷۲٪ شکل فعلی را حفظ می‌کند.",
    dockShadowStrength:"شدت سایه داک",dockShadowStrengthHint:"کدری سایه را تنظیم کنید. برای خاموش‌کردن ۰٪ را انتخاب کنید.",
    dockShadowBlur:"محو‌شدگی سایه داک",dockShadowBlurHint:"نرمی یا وضوح سایه را کنترل کنید.",
    dockShadowVerticalOffset:"جابجایی عمودی سایه",dockShadowVerticalOffsetHint:"سایه را نسبت به داک به بالا یا پایین جابه‌جا کنید.",
    dockThemes:"پوسته‌های ظاهری ذخیره‌شده",dockThemeName:"نام پوسته",dockThemeNameHint:"تنظیمات فعلی شیشه، نور، گوشه‌ها، سایه‌ها و نوار منو را ذخیره کنید.",
    dockThemeSave:"ذخیره پوسته",dockThemeApply:"اعمال",dockThemeDelete:"حذف",dockThemesEmpty:"هنوز پوسته‌ای ذخیره نشده است.",
    menuBarGlassColor:"رنگ شیشه نوار منو",menuBarGlassColorHint:"برای نوار بالایی رنگ دلخواه انتخاب کنید یا به ظاهر انتخاب‌شده برگردید.",
    menuBarTransparency:"شفافیت نوار منو",menuBarTransparencyHint:"میزان کدری سطح نوار بالایی را تنظیم کنید. ۰٪ کاملاً شفاف است و ۱۰۰٪ ظاهر انتخاب‌شده را حفظ می‌کند."
  },
  tr: {
    dockGlassColor:"Dock cam rengi",dockGlassColorHint:"Dock için özel bir ton seçin veya seçili temaya dönün.",
    dockTransparency:"Dock saydamlığı",dockTransparencyHint:"Cam tonunun gücünü ayarlayın. %0'da ton kaldırılır; Windows bulanıklığı kalabilir.",
    dockBorderBrightness:"Dock kenarlık parlaklığı",dockBorderBrightnessHint:"Cam kenarlığının parlaklığını ayarlayın. Vurguyu gizlemek için %0 yapın.",
    dockGlassLighting:"Dock cam aydınlatması",dockGlassLightingHint:"Yüzeydeki yumuşak ışık yansımasını ayarlayın. Kaldırmak için %0 yapın.",
    dockOuterGlow:"Dock dış parıltısı",dockOuterGlowHint:"Cam rengini izleyen yumuşak parıltı ekleyin. Kapatmak için %0 yapın.",
    dockCornerRadius:"Dock köşe yuvarlaklığı",dockCornerRadiusHint:"Köşe yuvarlaklığını ayarlayın. %72 mevcut şekli korur.",
    dockShadowStrength:"Dock gölge yoğunluğu",dockShadowStrengthHint:"Gölgenin opaklığını ayarlayın. Kapatmak için %0 yapın.",
    dockShadowBlur:"Dock gölge bulanıklığı",dockShadowBlurHint:"Gölgenin yumuşaklığını veya keskinliğini ayarlayın.",
    dockShadowVerticalOffset:"Gölgenin dikey kaydırması",dockShadowVerticalOffsetHint:"Gölgeyi Dock'a göre yukarı veya aşağı taşıyın.",
    dockThemes:"Kaydedilmiş görünüm temaları",dockThemeName:"Tema adı",dockThemeNameHint:"Geçerli cam, ışık, köşe, gölge ve menü çubuğu görünümünü kaydedin.",
    dockThemeSave:"Temayı kaydet",dockThemeApply:"Uygula",dockThemeDelete:"Sil",dockThemesEmpty:"Henüz kaydedilmiş tema yok.",
    menuBarGlassColor:"Menü çubuğu cam rengi",menuBarGlassColorHint:"Üst çubuk için özel bir ton seçin veya seçili görünüme sıfırlayın.",
    menuBarTransparency:"Menü çubuğu saydamlığı",menuBarTransparencyHint:"Üst çubuğun opaklığını ayarlayın. %0 tamamen saydamdır; %100 seçili malzemeyi korur."
  }
};


const EXPLORER_TEXTS: Record<ResolvedLanguage, ExplorerTexts> = {
  en: { explorerIntro:"Customize Windows appearance used by File Explorer. Windows keeps all original Explorer features.", explorerSystemWide:"These are Windows-wide settings and can also affect other apps.", explorerReadError:"Windows appearance preferences could not be read.", explorerAppsTheme:"Apps theme", explorerWindowsTheme:"Windows theme", explorerTransparency:"Transparency effects", explorerAccentColor:"Windows accent color", explorerControlsTitle:"Appearance controls", explorerColors:"Colors, light/dark mode and transparency", explorerBackground:"Desktop background", explorerThemes:"Windows themes", explorerEffects:"Animation and visual effects", explorerOpenSettings:"Open Settings", explorerLimitsTitle:"What Windows does not allow Elia to change safely", explorerToolbarLimit:"The File Explorer toolbar cannot be independently redesigned through supported Windows APIs.", explorerFolderBackgroundLimit:"A different background for each folder is not supported by Windows.", explorerCornersLimit:"Per-window corner radius and Explorer-only shadows cannot be set independently.", explorerSafeNote:"Elia uses Windows Settings links and read-only system preferences. It does not patch Explorer, inject code, or modify protected system files." },
  es: { explorerIntro:"Personaliza la apariencia de Windows que utiliza el Explorador de archivos. El Explorador conserva todas sus funciones.", explorerSystemWide:"Estos ajustes afectan a todo Windows y también pueden afectar a otras aplicaciones.", explorerReadError:"No se pudieron leer las preferencias de apariencia de Windows.", explorerAppsTheme:"Tema de las aplicaciones", explorerWindowsTheme:"Tema de Windows", explorerTransparency:"Efectos de transparencia", explorerAccentColor:"Color de énfasis de Windows", explorerControlsTitle:"Controles de apariencia", explorerColors:"Colores, modo claro/oscuro y transparencia", explorerBackground:"Fondo del escritorio", explorerThemes:"Temas de Windows", explorerEffects:"Animaciones y efectos visuales", explorerOpenSettings:"Abrir Configuración", explorerLimitsTitle:"Cambios que Windows no permite realizar de forma segura", explorerToolbarLimit:"Las API compatibles de Windows no permiten rediseñar por separado la barra del Explorador.", explorerFolderBackgroundLimit:"Windows no admite un fondo diferente para cada carpeta.", explorerCornersLimit:"No se pueden configurar por separado las esquinas y sombras de cada ventana del Explorador.", explorerSafeNote:"Elia utiliza enlaces a Configuración y preferencias de solo lectura. No modifica archivos protegidos ni inyecta código." },
  fr: { explorerIntro:"Personnalisez l’apparence Windows utilisée par l’Explorateur de fichiers. Ses fonctions d’origine sont conservées.", explorerSystemWide:"Ces paramètres concernent tout Windows et peuvent aussi affecter d’autres applications.", explorerReadError:"Impossible de lire les préférences d’apparence de Windows.", explorerAppsTheme:"Thème des applications", explorerWindowsTheme:"Thème Windows", explorerTransparency:"Effets de transparence", explorerAccentColor:"Couleur d’accentuation Windows", explorerControlsTitle:"Réglages d’apparence", explorerColors:"Couleurs, mode clair/sombre et transparence", explorerBackground:"Arrière-plan du bureau", explorerThemes:"Thèmes Windows", explorerEffects:"Animations et effets visuels", explorerOpenSettings:"Ouvrir les paramètres", explorerLimitsTitle:"Modifications non prises en charge de manière sûre par Windows", explorerToolbarLimit:"Les API Windows prises en charge ne permettent pas de redessiner séparément la barre de l’Explorateur.", explorerFolderBackgroundLimit:"Windows ne prend pas en charge un arrière-plan différent pour chaque dossier.", explorerCornersLimit:"Le rayon des coins et les ombres propres à chaque fenêtre ne peuvent pas être réglés séparément.", explorerSafeNote:"Elia utilise les paramètres Windows et des préférences en lecture seule. Aucun fichier système protégé n’est modifié." },
  de: { explorerIntro:"Passe das von Windows verwendete Erscheinungsbild des Datei-Explorers an. Alle ursprünglichen Funktionen bleiben erhalten.", explorerSystemWide:"Diese Einstellungen gelten systemweit und können auch andere Apps beeinflussen.", explorerReadError:"Windows-Darstellungseinstellungen konnten nicht gelesen werden.", explorerAppsTheme:"App-Design", explorerWindowsTheme:"Windows-Design", explorerTransparency:"Transparenzeffekte", explorerAccentColor:"Windows-Akzentfarbe", explorerControlsTitle:"Darstellungseinstellungen", explorerColors:"Farben, heller/dunkler Modus und Transparenz", explorerBackground:"Desktophintergrund", explorerThemes:"Windows-Designs", explorerEffects:"Animationen und visuelle Effekte", explorerOpenSettings:"Einstellungen öffnen", explorerLimitsTitle:"Was Windows nicht sicher ändern lässt", explorerToolbarLimit:"Die Explorer-Symbolleiste kann mit unterstützten Windows-APIs nicht unabhängig neu gestaltet werden.", explorerFolderBackgroundLimit:"Windows unterstützt keinen eigenen Hintergrund für jeden Ordner.", explorerCornersLimit:"Eckenradius und Schatten einzelner Explorer-Fenster lassen sich nicht separat einstellen.", explorerSafeNote:"Elia verwendet Windows-Einstellungslinks und schreibgeschützte Systemwerte. Geschützte Systemdateien werden nicht verändert." },
  zh: { explorerIntro:"自定义文件资源管理器使用的 Windows 外观，同时保留资源管理器的全部原有功能。", explorerSystemWide:"这些设置作用于整个 Windows，也可能影响其他应用。", explorerReadError:"无法读取 Windows 外观首选项。", explorerAppsTheme:"应用主题", explorerWindowsTheme:"Windows 主题", explorerTransparency:"透明效果", explorerAccentColor:"Windows 强调色", explorerControlsTitle:"外观控制", explorerColors:"颜色、浅色/深色模式和透明度", explorerBackground:"桌面背景", explorerThemes:"Windows 主题", explorerEffects:"动画和视觉效果", explorerOpenSettings:"打开设置", explorerLimitsTitle:"Windows 不支持 Elia 安全更改的项目", explorerToolbarLimit:"通过受支持的 Windows API，无法单独重新设计文件资源管理器工具栏。", explorerFolderBackgroundLimit:"Windows 不支持为每个文件夹设置不同背景。", explorerCornersLimit:"无法单独设置资源管理器窗口的圆角和阴影。", explorerSafeNote:"Elia 使用 Windows 设置入口并只读取系统偏好，不注入代码或修改受保护的系统文件。" },
  "zh-TW": { explorerIntro:"自訂檔案總管使用的 Windows 外觀，同時保留檔案總管的所有原有功能。", explorerSystemWide:"這些設定適用於整個 Windows，也可能影響其他應用程式。", explorerReadError:"無法讀取 Windows 外觀偏好設定。", explorerAppsTheme:"應用程式佈景主題", explorerWindowsTheme:"Windows 佈景主題", explorerTransparency:"透明效果", explorerAccentColor:"Windows 識別色", explorerControlsTitle:"外觀控制", explorerColors:"色彩、淺色/深色模式與透明度", explorerBackground:"桌面背景", explorerThemes:"Windows 佈景主題", explorerEffects:"動畫與視覺效果", explorerOpenSettings:"開啟設定", explorerLimitsTitle:"Windows 不允許 Elia 安全變更的項目", explorerToolbarLimit:"透過受支援的 Windows API，無法單獨重新設計檔案總管工具列。", explorerFolderBackgroundLimit:"Windows 不支援為每個資料夾設定不同背景。", explorerCornersLimit:"無法單獨設定檔案總管視窗的圓角與陰影。", explorerSafeNote:"Elia 使用 Windows 設定連結並只讀取系統偏好，不會注入程式碼或修改受保護的系統檔案。" },
  hi: { explorerIntro:"फ़ाइल एक्सप्लोरर द्वारा उपयोग किए जाने वाले Windows रूप को अनुकूलित करें। इसकी मूल सुविधाएँ बनी रहेंगी।", explorerSystemWide:"ये सेटिंग पूरे Windows पर लागू होती हैं और अन्य ऐप्स को भी प्रभावित कर सकती हैं।", explorerReadError:"Windows की रूप-संबंधी प्राथमिकताएँ पढ़ी नहीं जा सकीं।", explorerAppsTheme:"ऐप थीम", explorerWindowsTheme:"Windows थीम", explorerTransparency:"पारदर्शिता प्रभाव", explorerAccentColor:"Windows एक्सेंट रंग", explorerControlsTitle:"रूप नियंत्रण", explorerColors:"रंग, हल्का/गहरा मोड और पारदर्शिता", explorerBackground:"डेस्कटॉप पृष्ठभूमि", explorerThemes:"Windows थीम", explorerEffects:"एनिमेशन और दृश्य प्रभाव", explorerOpenSettings:"सेटिंग खोलें", explorerLimitsTitle:"जिन्हें Windows सुरक्षित रूप से बदलने नहीं देता", explorerToolbarLimit:"समर्थित Windows API से फ़ाइल एक्सप्लोरर टूलबार को अलग से नया रूप नहीं दिया जा सकता।", explorerFolderBackgroundLimit:"Windows हर फ़ोल्डर के लिए अलग पृष्ठभूमि का समर्थन नहीं करता।", explorerCornersLimit:"हर Explorer विंडो के कोने और छाया अलग से सेट नहीं किए जा सकते।", explorerSafeNote:"Elia Windows सेटिंग लिंक और केवल-पठन प्राथमिकताओं का उपयोग करता है; संरक्षित सिस्टम फ़ाइलों में बदलाव नहीं करता।" },
  ar: { explorerIntro:"خصّص مظهر Windows الذي يستخدمه مستكشف الملفات، مع الحفاظ على جميع وظائفه الأصلية.", explorerSystemWide:"هذه إعدادات عامة للنظام وقد تؤثر أيضاً على التطبيقات الأخرى.", explorerReadError:"تعذرت قراءة تفضيلات مظهر Windows.", explorerAppsTheme:"سمة التطبيقات", explorerWindowsTheme:"سمة Windows", explorerTransparency:"تأثيرات الشفافية", explorerAccentColor:"لون إبراز Windows", explorerControlsTitle:"عناصر التحكم بالمظهر", explorerColors:"الألوان والوضع الفاتح/الداكن والشفافية", explorerBackground:"خلفية سطح المكتب", explorerThemes:"سمات Windows", explorerEffects:"الحركة والتأثيرات المرئية", explorerOpenSettings:"فتح الإعدادات", explorerLimitsTitle:"تغييرات لا يسمح Windows لـ Elia بتنفيذها بأمان", explorerToolbarLimit:"لا تسمح واجهات Windows المدعومة بإعادة تصميم شريط أدوات مستكشف الملفات بشكل مستقل.", explorerFolderBackgroundLimit:"لا يدعم Windows تعيين خلفية مختلفة لكل مجلد.", explorerCornersLimit:"لا يمكن ضبط زوايا وظلال كل نافذة من نوافذ المستكشف بشكل مستقل.", explorerSafeNote:"يستخدم Elia روابط إعدادات Windows وقراءة تفضيلات النظام فقط. لا يحقن تعليمات برمجية ولا يعدّل ملفات النظام المحمية." },
  bn: { explorerIntro:"ফাইল এক্সপ্লোরারের ব্যবহৃত Windows চেহারা কাস্টমাইজ করুন। এর সব মূল ফাংশন অক্ষত থাকবে।", explorerSystemWide:"এই সেটিংগুলো পুরো Windows-এ প্রযোজ্য এবং অন্য অ্যাপেও প্রভাব ফেলতে পারে।", explorerReadError:"Windows-এর চেহারার পছন্দগুলো পড়া যায়নি।", explorerAppsTheme:"অ্যাপ থিম", explorerWindowsTheme:"Windows থিম", explorerTransparency:"স্বচ্ছতার প্রভাব", explorerAccentColor:"Windows অ্যাকসেন্ট রং", explorerControlsTitle:"চেহারা নিয়ন্ত্রণ", explorerColors:"রং, হালকা/গাঢ় মোড ও স্বচ্ছতা", explorerBackground:"ডেস্কটপ পটভূমি", explorerThemes:"Windows থিম", explorerEffects:"অ্যানিমেশন ও দৃশ্যমান প্রভাব", explorerOpenSettings:"সেটিংস খুলুন", explorerLimitsTitle:"যা Windows নিরাপদে পরিবর্তন করতে দেয় না", explorerToolbarLimit:"সমর্থিত Windows API দিয়ে File Explorer টুলবার আলাদাভাবে নতুন করে সাজানো যায় না।", explorerFolderBackgroundLimit:"Windows প্রতিটি ফোল্ডারের জন্য আলাদা পটভূমি সমর্থন করে না।", explorerCornersLimit:"প্রতিটি Explorer উইন্ডোর কোণ ও ছায়া আলাদাভাবে সেট করা যায় না।", explorerSafeNote:"Elia Windows Settings লিংক ও শুধু-পঠন সিস্টেম পছন্দ ব্যবহার করে; সুরক্ষিত সিস্টেম ফাইল বদলায় না।" },
  pt: { explorerIntro:"Personalize a aparência do Windows usada pelo Explorador de Arquivos, mantendo todas as funções originais.", explorerSystemWide:"Estas preferências são do sistema e também podem afetar outros aplicativos.", explorerReadError:"Não foi possível ler as preferências de aparência do Windows.", explorerAppsTheme:"Tema dos aplicativos", explorerWindowsTheme:"Tema do Windows", explorerTransparency:"Efeitos de transparência", explorerAccentColor:"Cor de destaque do Windows", explorerControlsTitle:"Controles de aparência", explorerColors:"Cores, modo claro/escuro e transparência", explorerBackground:"Plano de fundo da área de trabalho", explorerThemes:"Temas do Windows", explorerEffects:"Animações e efeitos visuais", explorerOpenSettings:"Abrir Configurações", explorerLimitsTitle:"O que o Windows não permite alterar com segurança", explorerToolbarLimit:"As APIs compatíveis do Windows não permitem redesenhar separadamente a barra do Explorador.", explorerFolderBackgroundLimit:"O Windows não oferece um plano de fundo diferente para cada pasta.", explorerCornersLimit:"Não é possível definir separadamente os cantos e sombras de cada janela do Explorador.", explorerSafeNote:"O Elia usa links das Configurações do Windows e preferências somente de leitura. Não altera arquivos protegidos." },
  ru: { explorerIntro:"Настройте оформление Windows, используемое Проводником, сохранив все его исходные функции.", explorerSystemWide:"Эти параметры действуют во всей Windows и могут влиять на другие приложения.", explorerReadError:"Не удалось прочитать параметры оформления Windows.", explorerAppsTheme:"Тема приложений", explorerWindowsTheme:"Тема Windows", explorerTransparency:"Эффекты прозрачности", explorerAccentColor:"Акцентный цвет Windows", explorerControlsTitle:"Настройки оформления", explorerColors:"Цвета, светлая/тёмная тема и прозрачность", explorerBackground:"Фон рабочего стола", explorerThemes:"Темы Windows", explorerEffects:"Анимация и визуальные эффекты", explorerOpenSettings:"Открыть параметры", explorerLimitsTitle:"Что Windows не позволяет безопасно изменить", explorerToolbarLimit:"Поддерживаемые API Windows не позволяют отдельно изменить панель Проводника.", explorerFolderBackgroundLimit:"Windows не поддерживает отдельный фон для каждой папки.", explorerCornersLimit:"Нельзя отдельно настроить скругление и тени каждого окна Проводника.", explorerSafeNote:"Elia использует ссылки на параметры Windows и чтение системных настроек. Защищённые системные файлы не изменяются." },
  ko: { explorerIntro:"파일 탐색기에서 사용하는 Windows 모양을 사용자 지정하면서 기존 기능은 그대로 유지합니다.", explorerSystemWide:"이 설정은 Windows 전체에 적용되며 다른 앱에도 영향을 줄 수 있습니다.", explorerReadError:"Windows 모양 설정을 읽을 수 없습니다.", explorerAppsTheme:"앱 테마", explorerWindowsTheme:"Windows 테마", explorerTransparency:"투명 효과", explorerAccentColor:"Windows 강조 색상", explorerControlsTitle:"모양 설정", explorerColors:"색상, 라이트/다크 모드 및 투명도", explorerBackground:"바탕 화면 배경", explorerThemes:"Windows 테마", explorerEffects:"애니메이션 및 시각 효과", explorerOpenSettings:"설정 열기", explorerLimitsTitle:"Windows에서 안전하게 변경할 수 없는 항목", explorerToolbarLimit:"지원되는 Windows API로 파일 탐색기 도구 모음을 별도로 재설계할 수 없습니다.", explorerFolderBackgroundLimit:"Windows는 폴더별 다른 배경을 지원하지 않습니다.", explorerCornersLimit:"각 탐색기 창의 모서리와 그림자를 별도로 설정할 수 없습니다.", explorerSafeNote:"Elia는 Windows 설정 링크와 읽기 전용 시스템 기본 설정을 사용하며 보호된 시스템 파일을 수정하지 않습니다." },
  fa: { explorerIntro:"ظاهر ویندوز مورد استفادهٔ فایل اکسپلورر را شخصی‌سازی کنید و همهٔ قابلیت‌های اصلی آن را حفظ کنید.", explorerSystemWide:"این تنظیمات در سراسر ویندوز اعمال می‌شوند و ممکن است روی برنامه‌های دیگر نیز اثر بگذارند.", explorerReadError:"خواندن ترجیحات ظاهری ویندوز ممکن نبود.", explorerAppsTheme:"پوستهٔ برنامه‌ها", explorerWindowsTheme:"پوستهٔ ویندوز", explorerTransparency:"جلوه‌های شفافیت", explorerAccentColor:"رنگ تأکیدی ویندوز", explorerControlsTitle:"کنترل‌های ظاهر", explorerColors:"رنگ‌ها، حالت روشن/تیره و شفافیت", explorerBackground:"پس‌زمینهٔ دسکتاپ", explorerThemes:"پوسته‌های ویندوز", explorerEffects:"پویانمایی و جلوه‌های بصری", explorerOpenSettings:"باز کردن تنظیمات", explorerLimitsTitle:"مواردی که ویندوز اجازهٔ تغییر ایمن آن‌ها را نمی‌دهد", explorerToolbarLimit:"رابط‌های پشتیبانی‌شدهٔ ویندوز امکان بازطراحی مستقل نوار ابزار اکسپلورر را نمی‌دهند.", explorerFolderBackgroundLimit:"ویندوز از پس‌زمینهٔ جداگانه برای هر پوشه پشتیبانی نمی‌کند.", explorerCornersLimit:"گردی گوشه‌ها و سایهٔ هر پنجرهٔ اکسپلورر را نمی‌توان جداگانه تنظیم کرد.", explorerSafeNote:"Elia از پیوندهای تنظیمات ویندوز و خواندن ترجیحات سیستم استفاده می‌کند و فایل‌های محافظت‌شده را تغییر نمی‌دهد." },
  tr: { explorerIntro:"Dosya Gezgini'nin kullandığı Windows görünümünü özelleştirin; tüm özgün işlevleri koruyun.", explorerSystemWide:"Bu tercihler Windows genelinde geçerlidir ve diğer uygulamaları da etkileyebilir.", explorerReadError:"Windows görünüm tercihleri okunamadı.", explorerAppsTheme:"Uygulama teması", explorerWindowsTheme:"Windows teması", explorerTransparency:"Saydamlık efektleri", explorerAccentColor:"Windows vurgu rengi", explorerControlsTitle:"Görünüm denetimleri", explorerColors:"Renkler, açık/koyu mod ve saydamlık", explorerBackground:"Masaüstü arka planı", explorerThemes:"Windows temaları", explorerEffects:"Animasyon ve görsel efektler", explorerOpenSettings:"Ayarları aç", explorerLimitsTitle:"Windows'un güvenli biçimde değiştirilmesine izin vermediği öğeler", explorerToolbarLimit:"Desteklenen Windows API'leri Dosya Gezgini araç çubuğunun bağımsız olarak yeniden tasarlanmasına izin vermez.", explorerFolderBackgroundLimit:"Windows her klasör için farklı arka planı desteklemez.", explorerCornersLimit:"Her Gezgin penceresinin köşe yarıçapı ve gölgesi ayrı ayarlanamaz.", explorerSafeNote:"Elia, Windows Ayarları bağlantılarını ve salt okunur sistem tercihlerini kullanır; korunan sistem dosyalarını değiştirmez." }
};


const EXPLORER_STATUS_TEXTS: Record<ResolvedLanguage, ExplorerStatusTexts> = {
  en: { explorerOn:"On", explorerOff:"Off" },
  es: { explorerOn:"Activado", explorerOff:"Desactivado" },
  fr: { explorerOn:"Activé", explorerOff:"Désactivé" },
  de: { explorerOn:"Ein", explorerOff:"Aus" },
  zh: { explorerOn:"开启", explorerOff:"关闭" },
  "zh-TW": { explorerOn:"開啟", explorerOff:"關閉" },
  hi: { explorerOn:"चालू", explorerOff:"बंद" },
  ar: { explorerOn:"مفعّل", explorerOff:"متوقف" },
  bn: { explorerOn:"চালু", explorerOff:"বন্ধ" },
  pt: { explorerOn:"Ativado", explorerOff:"Desativado" },
  ru: { explorerOn:"Включено", explorerOff:"Выключено" },
  ko: { explorerOn:"켜짐", explorerOff:"꺼짐" },
  fa: { explorerOn:"روشن", explorerOff:"خاموش" },
  tr: { explorerOn:"Açık", explorerOff:"Kapalı" }
};

export function textsFor(language: ResolvedLanguage): Texts {
  return { ...TEXTS[language], ...APPEARANCE_TEXTS[language], ...EXPLORER_TEXTS[language], ...EXPLORER_STATUS_TEXTS[language] };
}
