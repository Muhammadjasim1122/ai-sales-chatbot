// import { useEffect } from 'react';
// import { useTranslation } from '../context/TranslationContext';

// export const useAutoTranslate = () => {
//   const { currentLanguage, translate, isTranslating, setIsTranslating } = useTranslation();

//   useEffect(() => {
//     if (typeof document === 'undefined') return;

//     const translatePage = async () => {
//       setIsTranslating(true);

//       const selectors = [
//         'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
//         'p',
//         'span:not(:has(*))',
//         'div:not(:has(*))',
//         'a:not(:has(*))',
//         'button:not(:has(*))',
//         'label',
//         'li:not(:has(*))',
//         'td:not(:has(*))',
//         'th:not(:has(*))',
//         '[data-translate]'
//       ].join(', ');

//       const elements = document.querySelectorAll(selectors);

//       for (const element of elements) {
//         const parentTags = ['SCRIPT', 'STYLE', 'CODE', 'PRE'];
//         let parent = element.parentElement;
//         let shouldSkip = false;

//         while (parent) {
//           if (parentTags.includes(parent.tagName)) {
//             shouldSkip = true;
//             break;
//           }
//           parent = parent.parentElement;
//         }

//         if (shouldSkip) continue;

//         const text = element.textContent?.trim();
//         if (!text || text.length < 2) continue;

//         if (!element.dataset.originalText) {
//           element.dataset.originalText = text;
//         }

//         if (currentLanguage === 'en') {
//           element.textContent = element.dataset.originalText;
//         } else {
//           try {
//             const translated = await translate(element.dataset.originalText, currentLanguage);
//             if (translated && translated !== element.dataset.originalText) {
//               element.textContent = translated;
//             }
//           } catch (error) {
//             console.error('Translation error for element:', element, error);
//           }
//         }

//         await new Promise(resolve => setTimeout(resolve, 50));
//       }

//       setIsTranslating(false);
//     };

//     translatePage();
//   }, [currentLanguage, translate, setIsTranslating]);

//   return { isTranslating };
// };
