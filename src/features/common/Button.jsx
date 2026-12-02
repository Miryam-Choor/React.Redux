import { useSelector } from 'react-redux';

/**
 * קומפוננטת כפתור משותפת:
 * מציגה כיתוב לפי השפה ב-store בתנאי מקוצר, ומחילה את fontSize מה-store.
 */
export default function Button({ hebrewText, englishText, onClick }) {
  const { language, fontSize } = useSelector((state) => state.settings);
  const label = language === 'he' ? hebrewText : englishText;

  return (
    <button
      type="button"
      onClick={onClick}
      style={{ fontSize: `${fontSize}px` }}
    >
      {label}
    </button>
  );
}