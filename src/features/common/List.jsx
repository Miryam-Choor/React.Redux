import { useSelector } from 'react-redux';

/**
 * קומפוננטת רשימה משותפת:
 * מציגה רשימת פריטים לפי השפה ב-store בתנאי מקוצר, ומחילה את fontSize מה-store.
 */
export default function List({ hebrewItems = [], englishItems = [] }) {
  const { language, fontSize } = useSelector((state) => state.settings);
  const items = language === 'he' ? hebrewItems : englishItems;

  return (
    <ul style={{ fontSize: `${fontSize}px` }}>
      {items.map((item, index) => (
        <li key={`${item}-${index}`}>{item}</li>
      ))}
    </ul>
  );
}