import { useState, useEffect } from "react";

const TEXT = {
  mn: {
    title: "Суралцах самбар",
    todo: "Өнөөдрийн даалгавар",
    pomodoro: "Pomodoro таймер",
    vocab: "Өдрийн 10 үг",
    korea: "Солонгост сурах",
    start: "Эхлэх",
    reset: "Дахин",
    add: "Нэмэх",
    delete: "Устгах",
    placeholder: "Даалгавар бич",
    done: "Дууссан",
  },
  en: {
    title: "Study Dashboard",
    todo: "Today's Tasks",
    pomodoro: "Pomodoro Timer",
    vocab: "Daily 10 Words",
    korea: "Learning Korea",
    start: "Start",
    reset: "Reset",
    add: "Add",
    delete: "Delete",
    placeholder: "New task",
    done: "Completed",
  },
  kr: {
    title: "학습 대시보드",
    todo: "오늘의 할 일",
    pomodoro: "포모도로 타이머",
    vocab: "오늘의 단어 10개",
    korea: "한국 유학",
    start: "시작",
    reset: "리셋",
    add: "추가",
    delete: "삭제",
    placeholder: "할 일 입력",
    done: "완료",
  },
};

const VOCABS = [
  { kr: "공부하다", mn: "суралцах", en: "study" },
  { kr: "목표", mn: "зорилго", en: "goal" },
  { kr: "노력", mn: "хичээл зүтгэл", en: "effort" },
  { kr: "계획", mn: "төлөвлөгөө", en: "plan" },
  { kr: "시간", mn: "цаг", en: "time" },
  { kr: "집중", mn: "төвлөрөл", en: "focus" },
  { kr: "성장", mn: "өсөлт", en: "growth" },
  { kr: "도전", mn: "сорилт", en: "challenge" },
  { kr: "습관", mn: "дадлага", en: "habit" },
  { kr: "성공", mn: "амжилт", en: "success" },
  { kr: "미래", mn: "ирээдүй", en: "future" },
  { kr: "꾸준히", mn: "тууштай", en: "consistently" },
];

export default function StudyDashboard() {
  const [lang, setLang] = useState("mn");

  /* Pomodoro */
  const [time, setTime] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!running) return;
    if (time === 0) {
      setRunning(false);
      setCount((c) => c + 1);
      setTime(5 * 60);
      return;
    }
    const t = setInterval(() => setTime((t) => t - 1), 1000);
    return () => clearInterval(t);
  }, [running, time]);

  /* Todo */
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    if (!task) return;
    setTodos([...todos, { text: task }]);
    setTask("");
  };

  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  /* Daily vocab – 10 per day */
  const start = new Date().getDate() % VOCABS.length;
  const dailyVocabs = Array.from({ length: 10 }, (_, i) => VOCABS[(start + i) % VOCABS.length]);

  return (
    <div
      className="min-h-screen bg-cover bg-center text-neutral-100"
      style={{
        backgroundImage:
          "linear-gradient(rgba(10,10,10,0.75), rgba(10,10,10,0.75)), url('https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4')",
      }}
    >
      <div className="max-w-5xl mx-auto p-6 space-y-6">
        <h1 className="text-3xl font-semibold">{TEXT[lang].title}</h1>

        {/* Language */}
        <div className="flex gap-2">
          {['mn','kr','en'].map(l => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className="px-3 py-1 rounded-xl bg-white/10 backdrop-blur shadow hover:scale-105 transition"
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Pomodoro */}
          <div className="bg-white/10 backdrop-blur p-5 rounded-2xl shadow-xl">
            <h2>{TEXT[lang].pomodoro}</h2>
            <div className="text-4xl text-center my-4">
              {Math.floor(time / 60)}:{String(time % 60).padStart(2, '0')}
            </div>
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => setRunning(!running)}
                className="px-4 py-2 rounded-xl bg-neutral-900 shadow-lg hover:translate-y-[-2px] transition"
              >
                {TEXT[lang].start}
              </button>
              <button
                onClick={() => setTime(25 * 60)}
                className="px-4 py-2 rounded-xl bg-white/20"
              >
                {TEXT[lang].reset}
              </button>
            </div>
            <p className="text-sm mt-3">Pomodoro today: {count}</p>
          </div>

          {/* Todo */}
          <div className="bg-white/10 backdrop-blur p-5 rounded-2xl shadow-xl">
            <h2>{TEXT[lang].todo}</h2>
            <div className="flex gap-2 my-3">
              <input
                value={task}
                onChange={(e) => setTask(e.target.value)}
                placeholder={TEXT[lang].placeholder}
                className="flex-1 px-2 py-1 rounded bg-white/20"
              />
              <button onClick={addTodo} className="px-3 rounded bg-neutral-900">
                {TEXT[lang].add}
              </button>
            </div>
            <ul className="space-y-2">
              {todos.map((t, i) => (
                <li key={i} className="flex justify-between items-center">
                  <span>{t.text}</span>
                  <button
                    onClick={() => deleteTodo(i)}
                    className="text-xs px-2 py-1 rounded bg-red-500/70"
                  >
                    {TEXT[lang].delete}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Vocabulary */}
          <div className="bg-white/10 backdrop-blur p-5 rounded-2xl shadow-xl md:col-span-2">
            <h2>{TEXT[lang].vocab}</h2>
            <div className="grid md:grid-cols-2 gap-3 mt-3">
              {dailyVocabs.map((v, i) => (
                <div key={i} className="bg-white/10 p-3 rounded-xl">
                  <b>{v.kr}</b> — {v.mn} / {v.en}
                </div>
              ))}
            </div>
          </div>
        </div>

        <footer className="text-xs text-neutral-300 text-center pt-6">
          Cozy jazz club vibe · Focused study mode
        </footer>
      </div>
    </div>
  );
}
