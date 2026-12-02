import { useState } from 'react';
import { useSelector } from 'react-redux';
import Settings from './features/settings/Settings';
import Button from './features/common/Button';
import List from './features/common/List';
import './App.css'

function App() {
  const { language } = useSelector((state) => state.settings);
  const [clickCount, setClickCount] = useState(0);

  const hebrewItems = ['פריט ראשון', 'פריט שני', 'פריט שלישי'];
  const englishItems = ['First item', 'Second item', 'Third item'];

  return (
    <main dir={language === 'he' ? 'rtl' : 'ltr'}>
      <h1>{language === 'he' ? 'ניהול הגדרות עם Redux' : 'Redux Settings Demo'}</h1>

      <Settings />

      <hr />

      <section>
        <h2>{language === 'he' ? 'תצוגת קומפוננטות' : 'Components Preview'}</h2>

        <Button
          hebrewText="לחץ עליי"
          englishText="Click me"
          onClick={() => setClickCount((prev) => prev + 1)}
        />

        <p>
          {language === 'he'
            ? `מספר לחיצות על הכפתור: ${clickCount}`
            : `Button clicks: ${clickCount}`}
        </p>

        <List hebrewItems={hebrewItems} englishItems={englishItems} />
      </section>
    </main>
  );
}
export default App
