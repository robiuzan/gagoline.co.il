import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { EmailText } from "@/components/ui/EmailAddress";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy/" },
  title: "מדיניות פרטיות",
  description: "מדיניות הפרטיות של אתר גגוליין.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        title="מדיניות פרטיות"
        crumbs={[{ label: "בית", href: "/" }, { label: "מדיניות פרטיות" }]}
      />
      <Section tone="white">
        <div className="mx-auto max-w-3xl space-y-4 text-gray-700">
          <p>
            אנו ב{siteConfig.name} מכבדים את פרטיותכם. עמוד זה מסביר איזה מידע אנו אוספים
            וכיצד אנו עושים בו שימוש.
          </p>
          <p className="text-sm text-gray-500">עודכן לאחרונה: 15/12/2026.</p>
          <h2 className="font-heading text-lg font-bold text-primary">
            איזה מידע אנו אוספים
          </h2>
          <p>
            כאשר אתם פונים אלינו דרך הטופס, הטלפון או הוואטסאפ, אנו אוספים את הפרטים
            שמסרתם (שם, טלפון ופרטי הפנייה) לצורך מתן מענה והצעת מחיר בלבד.
          </p>
          <h2 className="font-heading text-lg font-bold text-primary">
            מה נשלח כשאתם ממלאים את טופס הפנייה?
          </h2>
          <p>
            הטופס שולח אלינו את השם ואת מספר הטלפון שמילאתם. אם בחרתם שירות, סימנתם שיש
            נזילה פעילה או כתבתם פרטים על הבעיה, גם הם נשלחים.
          </p>
          <p>
            בנוסף נשלחים העמוד באתר שממנו שלחתם את הטופס, האתר שהפנה אתכם אלינו אם יש כזה,
            ותגיות קמפיין שבכתובת הקישור, למשל <span dir="ltr">utm_source</span>. אם הגעתם
            ממודעה, נשלח גם מזהה הקליק שלה. כך אנחנו יודעים אילו עמודים וערוצים מביאים
            לקוחות ועל איזה שירות מדובר.
          </p>
          <p>
            הפרטים עוברים בשתי דרכים במקביל. שירות חיצוני לשליחת טפסים,{" "}
            <span dir="ltr">Web3Forms</span>, שולח אותם כהודעת דוא״ל לתיבת הדואר של העסק.
            ובנוסף הם נשמרים ב-<span dir="ltr">WebSquad</span>, מערכת ניהול הפניות שלנו.
          </p>
          <p>
            הטופס מופעל מול בדיקת הגנה מרובוטים של <span dir="ltr">Cloudflare</span>,{" "}
            <span dir="ltr">Turnstile</span>. הבדיקה נטענת כשמתחילים למלא את הטופס, בדרך
            כלל עוברת בלי שתרגישו, ובודקת מנתונים טכניים של הדפדפן והחיבור שהפנייה נשלחת
            על ידי אדם.
          </p>
          <p>
            אם השליחה נכשלת, הטופס פותח את הוואטסאפ עם אותם פרטים. ההודעה יוצאת רק אם
            תלחצו בעצמכם על שליחה.
          </p>
          <h2 className="font-heading text-lg font-bold text-primary">שימוש במידע</h2>
          <p>
            המידע משמש ליצירת קשר חוזר ולמתן השירות המבוקש. איננו מוכרים או מעבירים את
            פרטיכם לצדדים שלישיים שלא לצורך מתן השירות.
          </p>
          <h2 className="font-heading text-lg font-bold text-primary">
            מי מקבל את המידע?
          </h2>
          <p>
            ספקי שירות שלנו, רק לצורך הפעלת האתר והטיפול בפנייה:{" "}
            <span dir="ltr">Web3Forms</span> (שליחת הטופס בדוא״ל),{" "}
            <span dir="ltr">WebSquad</span> (מערכת ניהול הפניות שלנו) ו-
            <span dir="ltr">Cloudflare</span> (אחסון האתר ובדיקת ההגנה מרובוטים).
          </p>
          <p>חלק מהספקים שומרים מידע מחוץ לישראל, למשל בארה״ב. איננו מוכרים מידע אישי.</p>
          <h2 className="font-heading text-lg font-bold text-primary">
            כמה זמן נשמר המידע?
          </h2>
          <p>
            פרטי הקשר שמסרתם נשמרים 36 חודשים מהפנייה האחרונה. אם ביצענו עבורכם עבודה,
            נשמור רשומות עסקיות כנדרש בחוק. עותקים שנשלחו בדוא״ל נשארים בתיבת הדואר עד
            שנמחקו.
          </p>
          <h2 className="font-heading text-lg font-bold text-primary">
            זכויותיכם ויצירת קשר
          </h2>
          <p>
            אתם רשאים לבקש לעיין במידע שלכם, לתקן אותו או למחוק אותו. אינכם חייבים למסור
            לנו מידע, אבל בלי שם ומספר טלפון לא נוכל לחזור אליכם. לשאלה או לבקשה בנוגע
            לפרטים שמסרתם, פנו אלינו ונשיב תוך 30 יום. אפשר גם לפנות לרשות להגנת הפרטיות.
          </p>
          <p>
            בכל שאלה בנושא פרטיות ניתן לפנות אלינו בטלפון{" "}
            <span dir="ltr">{siteConfig.phone}</span> או בדוא״ל <EmailText />.
          </p>
        </div>
      </Section>
    </>
  );
}
