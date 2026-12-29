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
};
export type Texts = typeof en & AppearanceTexts;
export type ResolvedLanguage = Exclude<Language, "auto">;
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
    dockThemeSave:"Save theme",dockThemeApply:"Apply",dockThemeDelete:"Delete",dockThemesEmpty:"No saved themes yet."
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
    dockThemeSave:"حفظ السمة",dockThemeApply:"تطبيق",dockThemeDelete:"حذف",dockThemesEmpty:"لا توجد سمات محفوظة بعد."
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
    dockThemeSave:"Guardar tema",dockThemeApply:"Aplicar",dockThemeDelete:"Eliminar",dockThemesEmpty:"Todavía no hay temas guardados."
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
    dockThemeSave:"Enregistrer le thème",dockThemeApply:"Appliquer",dockThemeDelete:"Supprimer",dockThemesEmpty:"Aucun thème enregistré."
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
    dockThemeSave:"Design speichern",dockThemeApply:"Anwenden",dockThemeDelete:"Löschen",dockThemesEmpty:"Noch keine Designs gespeichert."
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
    dockThemeSave:"保存主题",dockThemeApply:"应用",dockThemeDelete:"删除",dockThemesEmpty:"尚未保存主题。"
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
    dockThemeSave:"儲存主題",dockThemeApply:"套用",dockThemeDelete:"刪除",dockThemesEmpty:"尚未儲存主題。"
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
    dockThemeSave:"थीम सहेजें",dockThemeApply:"लागू करें",dockThemeDelete:"हटाएँ",dockThemesEmpty:"अभी कोई थीम सहेजी नहीं गई है।"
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
    dockThemeSave:"থিম সংরক্ষণ",dockThemeApply:"প্রয়োগ",dockThemeDelete:"মুছুন",dockThemesEmpty:"এখনও কোনো থিম সংরক্ষিত নেই।"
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
    dockThemeSave:"Salvar tema",dockThemeApply:"Aplicar",dockThemeDelete:"Excluir",dockThemesEmpty:"Ainda não há temas salvos."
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
    dockThemeSave:"Сохранить тему",dockThemeApply:"Применить",dockThemeDelete:"Удалить",dockThemesEmpty:"Сохранённых тем пока нет."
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
    dockThemeSave:"테마 저장",dockThemeApply:"적용",dockThemeDelete:"삭제",dockThemesEmpty:"저장된 테마가 없습니다."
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
    dockThemeSave:"ذخیره پوسته",dockThemeApply:"اعمال",dockThemeDelete:"حذف",dockThemesEmpty:"هنوز پوسته‌ای ذخیره نشده است."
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
    dockThemeSave:"Temayı kaydet",dockThemeApply:"Uygula",dockThemeDelete:"Sil",dockThemesEmpty:"Henüz kaydedilmiş tema yok."
  }
};

export function textsFor(language: ResolvedLanguage): Texts {
  return { ...TEXTS[language], ...APPEARANCE_TEXTS[language] };
}
