import { useDispatch, useSelector } from 'react-redux';
import { toggleLanguage, setFontSize, resetSettings } from './settingsSlice';

/**
 * קומפוננטת Settings לניהול הגדרות התצוגה של האפליקציה (ללא theme):
 * החלפת שפה, בחירת גודל כתב (10-30px) ואיפוס ההגדרות.
 */
export default function Settings() {
  const dispatch = useDispatch();
  const { language, fontSize } = useSelector((state) => state.settings);

  const isHebrew = language === 'he';

  const handleFontSizeChange = (event) => {
    const nextSize = Number(event.target.value);
    if (!Number.isNaN(nextSize)) {
      dispatch(setFontSize(nextSize));
    }
  };

  return (
    <section dir={isHebrew ? 'rtl' : 'ltr'}>
      <h2>{isHebrew ? 'הגדרות תצוגה' : 'Display Settings'}</h2>

      <div>
        <span>
          {isHebrew
            ? `שפה נוכחית: עברית (${language})`
            : `Current language: English (${language})`}
        </span>
        <button type="button" onClick={() => dispatch(toggleLanguage())}>
          {isHebrew ? 'החלף לאנגלית' : 'Switch to Hebrew'}
        </button>
      </div>

      <div>
        <label htmlFor="font-size-input">
          {isHebrew
            ? `גודל כתב (${fontSize}px, בין 10 ל-30): `
            : `Font size (${fontSize}px, 10 to 30): `}
        </label>
        <input
          id="font-size-input"
          type="number"
          min={10}
          max={30}
          value={fontSize}
          onChange={handleFontSizeChange}
        />
        <input
          type="range"
          min={10}
          max={30}
          value={fontSize}
          onChange={handleFontSizeChange}
        />
      </div>

      <div>
        <button type="button" onClick={() => dispatch(resetSettings())}>
          {isHebrew ? 'איפוס כל ההגדרות' : 'Reset All Settings'}
        </button>
      </div>
    </section>
  );
}