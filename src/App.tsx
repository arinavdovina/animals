import { useState, useEffect } from 'react';
import { 
  Copy, 
  Check, 
  Settings, 
  BookOpen, 
  Target, 
  Layers, 
  Brain, 
  Wand2,
  AlertTriangle,
  Lightbulb,
  Rocket
} from 'lucide-react';

const LEVEL_OPTIONS = ["A1", "A2", "B1", "B2", "C1", "C2", "Mixed-ability"];
const AGE_OPTIONS = ["Дошкольники", "Младшие школьники", "Подростки", "Взрослые"];
const FORMAT_OPTIONS = ["Онлайн (Zoom/Miro)", "Офлайн", "Гибрид (Blended)"];
const DURATION_OPTIONS = ["30 мин", "45 мин", "60 мин", "90 мин", "120 мин", "Серия уроков"];
const SKILL_OPTIONS = ["Speaking", "Writing", "Reading", "Listening", "Vocabulary", "Grammar", "Integrated Skills"];
const AUTONOMY_OPTIONS = ["Низкая (Teacher-led)", "Средняя (Scaffolded)", "Высокая (Student-led)"];
const THINKING_OPTIONS = ["Базовая (LOTS - Remember, Understand)", "Средняя (Apply, Analyze)", "Высокая (HOTS - Evaluate, Create)"];
const INTERACTION_OPTIONS = ["Индивидуальная", "Парная", "Групповая", "Смешанная"];

const FOCUS_OPTIONS = [
  { id: "universal", label: "Универсальный", desc: "Базовый сбалансированный урок" },
  { id: "speaking", label: "Speaking", desc: "Дискуссии, ролевые игры, fluency" },
  { id: "writing", label: "Writing", desc: "Эссе, статьи, сторителлинг" },
  { id: "project", label: "Project-based", desc: "PBL, создание продукта, исследование" },
  { id: "debate", label: "Debate", desc: "Аргументация, дебаты, критический анализ" },
  { id: "game", label: "Gamified", desc: "Квесты, баллы, игровая механика" },
  { id: "exam", label: "Exam Prep", desc: "Фокус на формат экзаменов (IELTS/FCE)" },
  { id: "clil", label: "CLIL", desc: "Предметно-языковое интегрированное обучение" },
  { id: "softskills", label: "Soft Skills", desc: "Коллаборация, лидерство, эмпатия" }
];

export default function App() {
  const [material, setMaterial] = useState('');
  const [isMeta, setIsMeta] = useState(false);
  const [copied, setCopied] = useState(false);
  
  // Params
  const [level, setLevel] = useState("B1");
  const [age, setAge] = useState("Взрослые");
  const [format, setFormat] = useState("Онлайн (Zoom/Miro)");
  const [duration, setDuration] = useState("60 мин");
  const [coreSkill, setCoreSkill] = useState("Speaking");
  const [autonomy, setAutonomy] = useState("Средняя (Scaffolded)");
  const [thinking, setThinking] = useState("Средняя (Apply, Analyze)");
  const [interaction, setInteraction] = useState("Смешанная");
  
  // Focus & Depth
  const [focus, setFocus] = useState("universal");
  const [depthBloom, setDepthBloom] = useState(false);
  const [depthCefr, setDepthCefr] = useState(false);
  const [depthAssessment, setDepthAssessment] = useState(false);
  const [depthTheory, setDepthTheory] = useState(false);
  const [depthDetail, setDepthDetail] = useState(false);

  const [generatedPrompt, setGeneratedPrompt] = useState("");

  useEffect(() => {
    generatePrompt();
  }, [
    material, isMeta, level, age, format, duration, coreSkill, 
    autonomy, thinking, interaction, focus, 
    depthBloom, depthCefr, depthAssessment, depthTheory, depthDetail
  ]);

  const generatePrompt = () => {
    const materialText = material.trim() 
      ? `\n\n[МАТЕРИАЛ ДЛЯ АНАЛИЗА]:\n"${material}"` 
      : `\n\n[ВСТАВЬТЕ СЮДА ВАШ ТЕКСТ, ОПИСАНИЕ ИЛИ ПРИКРЕПИТЕ ФОТО/ФАЙЛ МАТЕРИАЛА]`;

    let prompt = "";

    if (isMeta) {
      prompt = `Ты — архитектор образовательных систем, эксперт по instructional design и методист по преподаванию иностранных языков.
Твоя задача — создать **модульный конструктор урока с ветвлениями** на основе предоставленного материала.${materialText}

Параметры целевой аудитории и среды:
- Уровень: ${level}
- Возраст: ${age}
- Формат: ${format}
- Доступное время: ${duration}

Разработай методическую систему, которая позволит преподавателю выбирать разные пути проведения урока на основе этого материала. 

Твой ответ должен содержать следующие блоки:

1. МАТРИЦА АНАЛИЗА МАТЕРИАЛА:
- Лексико-грамматический потенциал.
- Тематический и когнитивный потенциал.
- Возможные "bottlenecks" (сложности для студентов).

2. ТОЧКИ ВЕТВЛЕНИЯ (МАРШРУТЫ):
Разработай 3 разных сценария (маршрута) урока, например:
- Маршрут А (фокус на ${coreSkill} + ${focus !== 'universal' ? FOCUS_OPTIONS.find(f => f.id === focus)?.label : 'погружение в тему'})
- Маршрут Б (фокус на другой навык)
- Маршрут В (смещение в сторону автономии: ${autonomy})

3. КОНСТРУКТОР МОДУЛЕЙ:
Опиши блоки, которые можно менять местами или заменять (Warm-up, Lead-in, Presentation, Practice, Production, Cooler). Дай по 2-3 варианта активности для ключевых этапов. Формат взаимодействия для активностей должен варьироваться, но включать: ${interaction}.

4. ВАРИАТИВНОСТЬ КОНЕЧНЫХ ПРОДУКТОВ (ФИНАЛЬНЫХ ЗАДАНИЙ):
Предложи 3-5 разных вариантов финального продукта урока (с разным уровнем сложности, креативности и глубины критического мышления - целевой уровень: ${thinking}).`;

    } else {
      prompt = `Ты — эксперт по instructional design и методист по преподаванию иностранных языков.
Твоя задача — разработать концепцию урока на основе следующего материала.${materialText}

УЧЕБНЫЕ ПАРАМЕТРЫ:
- Уровень: ${level}
- Возраст: ${age}
- Формат проведения: ${format}
- Длительность: ${duration}
- Центральный навык: ${coreSkill}
- Формат взаимодействия: ${interaction}
- Степень автономии: ${autonomy}
- Глубина критического мышления: ${thinking}`;

      // Variations block
      if (focus !== "universal") {
        prompt += `\n\nМЕТОДИЧЕСКИЙ ФОКУС: ${FOCUS_OPTIONS.find(f => f.id === focus)?.label}\n`;
        switch(focus) {
          case 'speaking':
            prompt += `Адаптируй урок так, чтобы 70% времени (STT) занимала устная практика. Включи коммуникативные задания, gap-activities, ролевые игры или дискуссии. Сведи фронтальную работу к минимуму.`;
            break;
          case 'writing':
            prompt += `Выстрой логику урока вокруг подготовки к созданию письменного текста. Включи этапы brainstorming, анализ модели (genre analysis), drafting и peer-review.`;
            break;
          case 'project':
            prompt += `Урок должен быть построен по принципам Project-Based Learning. Студенты должны решить реальную проблему или создать осязаемый продукт (презентацию, манифест, макет). Распиши этапы проекта.`;
            break;
          case 'debate':
            prompt += `Сделай акцент на аргументации и дебатах. Добавь язык для выражения мнений, согласия/несогласия. Запланируй этап подготовки аргументов и сам формат дебатов.`;
            break;
          case 'game':
            prompt += `Интегрируй элементы геймификации. Добавь игровую механику (баллы, уровни, командное соревнование, сюжетный квест или mystery), чтобы повысить вовлеченность.`;
            break;
          case 'exam':
            prompt += `Адаптируй активности под форматы международных экзаменов. Используй типичные задания (например, multiple choice, speaking part 2/3) и дай стратегии выполнения.`;
            break;
          case 'clil':
            prompt += `Используй подход CLIL. Интегрируй изучение неязыкового предмета через английский. Сфокусируйся как на content (содержании), так и на language (языке).`;
            break;
          case 'softskills':
            prompt += `Интегрируй развитие Soft Skills (коммуникация, командная работа, лидерство, эмоциональный интеллект). Активности должны требовать сотрудничества и рефлексии.`;
            break;
        }
      }

      prompt += `\n\nЧТО ДОЛЖЕН СОДЕРЖАТЬ ТВОЙ ОТВЕТ:
1. Краткий анализ материала (что в нем ценного для этого уровня).
2. 3 разные идеи/концепции урока на выбор.
3. Варианты конечного продукта для учеников.
4. Языковой фокус (Target Language: лексика/грамматика/функции).
5. Когнитивный фокус (какие мыслительные процессы задействуем).`;
    }

    // Depth Add-ons
    let depthSection = [];
    if (depthBloom) depthSection.push(`- Примени таксономию Блума к целям и активностям (укажи уровни и используй соответствующие глаголы).`);
    if (depthCefr) depthSection.push(`- Сопоставь цели урока с официальными дескрипторами CEFR для уровня ${level}.`);
    if (depthAssessment) depthSection.push(`- Разработай критерии оценивания (Assessment Criteria/Rubrics) для финального продукта.`);
    if (depthTheory) depthSection.push(`- Добавь краткое теоретическое/методическое обоснование выбора ключевых активностей.`);
    if (depthDetail) depthSection.push(`- Пропиши детальный план урока с четким таймингом, паттернами взаимодействия (T-S, S-S) и инструкциями преподавателя (ICQs).`);

    if (depthSection.length > 0) {
      prompt += `\n\nДОПОЛНИТЕЛЬНЫЕ МЕТОДИЧЕСКИЕ ТРЕБОВАНИЯ:\n` + depthSection.join("\n");
    }

    prompt += `\n\nВыдай ответ структурированно, профессиональным языком, без "воды". Не пиши за меня сам урок (тексты/упражнения), дай именно архитектуру и методический дизайн.`;

    setGeneratedPrompt(prompt);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-indigo-600">
            <Wand2 className="w-6 h-6" />
            <h1 className="text-xl font-bold tracking-tight">Lesson Prompt Constructor</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-slate-500 hidden sm:inline-block">
              Генератор промптов для AI-методиста
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col lg:flex-row gap-8">
        
        {/* LEFT COLUMN: CONTROLS */}
        <div className="w-full lg:w-5/12 space-y-6">
          
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <h2 className="text-lg font-semibold flex items-center gap-2 mb-4">
              <Settings className="w-5 h-5 text-indigo-500" />
              Тип генерации
            </h2>
            <div className="flex bg-slate-100 p-1 rounded-lg">
              <button 
                onClick={() => setIsMeta(false)}
                className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${!isMeta ? 'bg-white shadow-sm text-indigo-700' : 'text-slate-600 hover:text-slate-900'}`}
              >
                Концепция урока
              </button>
              <button 
                onClick={() => setIsMeta(true)}
                className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${isMeta ? 'bg-white shadow-sm text-indigo-700' : 'text-slate-600 hover:text-slate-900'}`}
              >
                Метапромпт (Ветвления)
              </button>
            </div>
            {isMeta && (
              <p className="text-xs text-slate-500 mt-2 px-1">
                Генерирует мощный промпт, который заставит AI создать вариативную систему (конструктор), а не линейный урок. Идеально для масштабирования материалов.
              </p>
            )}
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <h2 className="text-lg font-semibold flex items-center gap-2 mb-4">
              <BookOpen className="w-5 h-5 text-indigo-500" />
              Материал (опционально)
            </h2>
            <textarea 
              value={material}
              onChange={(e) => setMaterial(e.target.value)}
              placeholder="Опишите материал, вставьте текст статьи или оставьте пустым, чтобы прикрепить файл позже при общении с AI..."
              className="w-full h-24 p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm resize-none"
            />
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <h2 className="text-lg font-semibold flex items-center gap-2 mb-4">
              <Target className="w-5 h-5 text-indigo-500" />
              Базовые параметры
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Уровень</label>
                <select value={level} onChange={e => setLevel(e.target.value)} className="w-full text-sm rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2 px-3 border bg-white">
                  {LEVEL_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Возраст</label>
                <select value={age} onChange={e => setAge(e.target.value)} className="w-full text-sm rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2 px-3 border bg-white">
                  {AGE_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Формат</label>
                <select value={format} onChange={e => setFormat(e.target.value)} className="w-full text-sm rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2 px-3 border bg-white">
                  {FORMAT_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Длительность</label>
                <select value={duration} onChange={e => setDuration(e.target.value)} className="w-full text-sm rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2 px-3 border bg-white">
                  {DURATION_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Главный навык</label>
                <select value={coreSkill} onChange={e => setCoreSkill(e.target.value)} className="w-full text-sm rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2 px-3 border bg-white">
                  {SKILL_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Взаимодействие</label>
                <select value={interaction} onChange={e => setInteraction(e.target.value)} className="w-full text-sm rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2 px-3 border bg-white">
                  {INTERACTION_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
            </div>
            
            <div className="mt-4 space-y-4 border-t border-slate-100 pt-4">
               <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Автономия учеников</label>
                <select value={autonomy} onChange={e => setAutonomy(e.target.value)} className="w-full text-sm rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2 px-3 border bg-white">
                  {AUTONOMY_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Критическое мышление</label>
                <select value={thinking} onChange={e => setThinking(e.target.value)} className="w-full text-sm rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2 px-3 border bg-white">
                  {THINKING_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
            </div>
          </div>

          {!isMeta && (
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
              <h2 className="text-lg font-semibold flex items-center gap-2 mb-4">
                <Layers className="w-5 h-5 text-indigo-500" />
                Методический фокус
              </h2>
              <div className="grid grid-cols-1 gap-2">
                {FOCUS_OPTIONS.map(opt => (
                  <label key={opt.id} className={`flex items-start p-3 rounded-lg border cursor-pointer transition-colors ${focus === opt.id ? 'border-indigo-500 bg-indigo-50' : 'border-slate-200 hover:bg-slate-50'}`}>
                    <input 
                      type="radio" 
                      name="focus" 
                      value={opt.id} 
                      checked={focus === opt.id}
                      onChange={() => setFocus(opt.id)}
                      className="mt-1 mr-3 text-indigo-600 focus:ring-indigo-500" 
                    />
                    <div>
                      <div className="text-sm font-semibold text-slate-900">{opt.label}</div>
                      <div className="text-xs text-slate-500">{opt.desc}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          )}

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <h2 className="text-lg font-semibold flex items-center gap-2 mb-4">
              <Brain className="w-5 h-5 text-indigo-500" />
              Глубина и детализация
            </h2>
            <div className="space-y-3">
              <label className="flex items-center">
                <input type="checkbox" checked={depthBloom} onChange={e => setDepthBloom(e.target.checked)} className="rounded text-indigo-600 focus:ring-indigo-500 mr-3" />
                <span className="text-sm">Интегрировать таксономию Блума</span>
              </label>
              <label className="flex items-center">
                <input type="checkbox" checked={depthCefr} onChange={e => setDepthCefr(e.target.checked)} className="rounded text-indigo-600 focus:ring-indigo-500 mr-3" />
                <span className="text-sm">Связать с дескрипторами CEFR</span>
              </label>
              <label className="flex items-center">
                <input type="checkbox" checked={depthAssessment} onChange={e => setDepthAssessment(e.target.checked)} className="rounded text-indigo-600 focus:ring-indigo-500 mr-3" />
                <span className="text-sm">Разработать критерии оценки (Rubrics)</span>
              </label>
              <label className="flex items-center">
                <input type="checkbox" checked={depthTheory} onChange={e => setDepthTheory(e.target.checked)} className="rounded text-indigo-600 focus:ring-indigo-500 mr-3" />
                <span className="text-sm">Добавить теоретическое обоснование</span>
              </label>
              <label className="flex items-center">
                <input type="checkbox" checked={depthDetail} onChange={e => setDepthDetail(e.target.checked)} className="rounded text-indigo-600 focus:ring-indigo-500 mr-3" />
                <span className="text-sm">Максимальная детализация (timing, ICQs)</span>
              </label>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: PREVIEW & INFO */}
        <div className="w-full lg:w-7/12 flex flex-col gap-6">
          
          <div className="bg-slate-900 rounded-xl shadow-lg border border-slate-800 overflow-hidden flex flex-col sticky top-24">
            <div className="bg-slate-800 px-4 py-3 border-b border-slate-700 flex justify-between items-center">
              <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                Сгенерированный промпт
              </h3>
              <button
                onClick={copyToClipboard}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 ${copied ? 'bg-emerald-500/20 text-emerald-400' : 'bg-indigo-500/20 text-indigo-300 hover:bg-indigo-500/30'}`}
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Скопировано!' : 'Копировать'}
              </button>
            </div>
            <div className="p-5">
              <textarea 
                readOnly
                value={generatedPrompt}
                className="w-full h-[50vh] min-h-[400px] bg-transparent text-slate-300 text-[13px] font-mono resize-none focus:outline-none custom-scrollbar"
                spellCheck={false}
              />
            </div>
          </div>

          {/* Info blocks */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-5">
              <h4 className="text-sm font-bold text-indigo-900 flex items-center gap-2 mb-2">
                <Lightbulb className="w-4 h-4 text-indigo-500" />
                Как использовать
              </h4>
              <ul className="text-xs text-indigo-800 space-y-2 list-disc pl-4">
                <li>Настройте параметры урока в меню слева.</li>
                <li>Скопируйте полученный промпт.</li>
                <li>Вставьте его в Claude, ChatGPT или другой AI.</li>
                <li>Прикрепите PDF, изображение или ссылку на материал в чат с AI.</li>
                <li>Наслаждайтесь профессиональным методическим анализом!</li>
              </ul>
            </div>
            
            <div className="bg-amber-50 border border-amber-100 rounded-xl p-5">
              <h4 className="text-sm font-bold text-amber-900 flex items-center gap-2 mb-2">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                Типичные ошибки
              </h4>
              <ul className="text-xs text-amber-800 space-y-2 list-disc pl-4">
                <li>Просьба сгенерировать <strong>сразу весь урок</strong> с текстами (AI теряет качество и логику).</li>
                <li>Отсутствие четкого фокуса (попытка уместить всё в 45 минут).</li>
                <li>Слишком много галочек в "Глубине" (ответ будет перегружен, выбирайте только необходимое).</li>
              </ul>
            </div>

            <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-5 md:col-span-2">
              <h4 className="text-sm font-bold text-emerald-900 flex items-center gap-2 mb-2">
                <Rocket className="w-4 h-4 text-emerald-500" />
                Масштабирование (Метапромпт)
              </h4>
              <p className="text-xs text-emerald-800 mb-2">
                Если вам нужно не просто провести один урок, а создать базу для курса на основе одного богатого материала (например, фильма или длинной статьи), используйте режим <strong>"Метапромпт"</strong>.
              </p>
              <p className="text-xs text-emerald-800">
                AI создаст матрицу с ветвлениями. Вы сможете просить: "Распиши маршрут А детально", а затем "Теперь распиши маршрут В". Это превратит AI в вашего персонального ассистента-архитектора образовательных программ.
              </p>
            </div>
          </div>
          
        </div>
      </main>

      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar { width: 8px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #334155; border-radius: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #475569; }
      `}} />
    </div>
  );
}
