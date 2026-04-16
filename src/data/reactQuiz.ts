export type QuizChoice = {
  id: string;
  label: string;
  detail: string;
  isCorrect: boolean;
};

export type QuizQuestion = {
  id: number;
  concept: string;
  level: "Starter" | "Core" | "Stretch";
  prompt: string;
  takeaway: string;
  explanation: string;
  snippet?: string;
  choices: QuizChoice[];
};

export const reactQuizQuestions: QuizQuestion[] = [
  {
    id: 1,
    concept: "JSX",
    level: "Starter",
    prompt: "JSX 内で JavaScript の値を表示したいとき、何で囲むのが正しいですか？",
    takeaway: "JSX は HTML 風ですが、式の埋め込みルールは明確に覚える必要があります。",
    explanation:
      "JSX では JavaScript の式を波かっこ `{}` で囲みます。文字列リテラルとしてではなく、式として評価されるのがポイントです。",
    choices: [
      {
        id: "a",
        label: "`{value}`",
        detail: "JSX 内で JavaScript 式を埋め込む正しい書き方です。",
        isCorrect: true,
      },
      {
        id: "b",
        label: "`(value)`",
        detail: "グループ化には使えますが、JSX の埋め込み記法ではありません。",
        isCorrect: false,
      },
      {
        id: "c",
        label: "`[value]`",
        detail: "配列リテラルの記法であり、JSX の埋め込み専用ではありません。",
        isCorrect: false,
      },
    ],
  },
  {
    id: 2,
    concept: "State Update",
    level: "Core",
    prompt: "配列 state に新しい要素を追加するとき、React で推奨される考え方はどれですか？",
    takeaway: "state は直接書き換えず、新しい値を作って更新する癖が重要です。",
    explanation:
      "React では state を直接 mutate せず、新しい配列を作って `setState` に渡します。変更検知と再レンダリングの前提がそこにあります。",
    snippet: [
      "const [items, setItems] = useState<string[]>([]);",
      "",
      "// どの更新方針が React 向き？",
    ].join("\n"),
    choices: [
      {
        id: "a",
        label: "`items.push(newItem)` して終わる",
        detail: "既存配列を直接変更するので避けたい更新です。",
        isCorrect: false,
      },
      {
        id: "b",
        label: "`setItems([...items, newItem])`",
        detail: "新しい配列を作るので React の更新モデルと相性が良いです。",
        isCorrect: true,
      },
      {
        id: "c",
        label: "`items[items.length] = newItem`",
        detail: "これも破壊的変更で、state 管理としては不適切です。",
        isCorrect: false,
      },
    ],
  },
  {
    id: 3,
    concept: "Controlled Input",
    level: "Core",
    prompt: "入力フォームを React の state で管理する controlled component の基本形はどれですか？",
    takeaway: "フォームは DOM 任せにせず、値の出所を state にそろえると扱いやすくなります。",
    explanation:
      "controlled component は `value` と `onChange` をセットで持ちます。表示中の値と内部 state を一致させるためです。",
    snippet: [
      "const [name, setName] = useState(\"\");",
      "",
      "<input ... />",
    ].join("\n"),
    choices: [
      {
        id: "a",
        label: "`<input value={name} onChange={(e) => setName(e.target.value)} />`",
        detail: "表示値と更新処理を両方 React 側で持つ基本形です。",
        isCorrect: true,
      },
      {
        id: "b",
        label: "`<input>{name}</input>`",
        detail: "input 要素は children による値指定をしません。",
        isCorrect: false,
      },
      {
        id: "c",
        label: "`<input value={name} />` だけ書く",
        detail: "値を固定するだけになり、ユーザー入力で更新できません。",
        isCorrect: false,
      },
    ],
  },
  {
    id: 4,
    concept: "Props",
    level: "Starter",
    prompt: "親コンポーネントから子コンポーネントへ値を渡す仕組みは何ですか？",
    takeaway: "React のデータフローは基本的に上から下です。",
    explanation:
      "props は親から子への入力です。子が自分で持つ可変データは state、親から受け取る設定値は props と分けて考えます。",
    choices: [
      {
        id: "a",
        label: "props",
        detail: "親から子へデータを渡すための標準的な仕組みです。",
        isCorrect: true,
      },
      {
        id: "b",
        label: "effects",
        detail: "副作用を扱う仕組みで、データ受け渡しの名前ではありません。",
        isCorrect: false,
      },
      {
        id: "c",
        label: "refs",
        detail: "DOM や値への参照用途が中心で、通常のデータ受け渡しの主役ではありません。",
        isCorrect: false,
      },
    ],
  },
  {
    id: 5,
    concept: "useEffect",
    level: "Stretch",
    prompt: "`useEffect` を使う場面として最も自然なのはどれですか？",
    takeaway: "描画中に計算できることと、副作用として扱うべきことを切り分けます。",
    explanation:
      "`useEffect` は API 呼び出し、購読、タイマー、ブラウザ外部との同期などの副作用向けです。単純な表示用計算は render 内で十分です。",
    choices: [
      {
        id: "a",
        label: "配列を `filter` して一覧表示用データを作る",
        detail: "これは描画時の純粋な計算であり、副作用ではありません。",
        isCorrect: false,
      },
      {
        id: "b",
        label: "コンポーネント表示後に API からデータ取得を始める",
        detail: "外部との同期なので `useEffect` が自然です。",
        isCorrect: true,
      },
      {
        id: "c",
        label: "JSX の中で文字列を連結する",
        detail: "副作用ではなく、その場で評価できる処理です。",
        isCorrect: false,
      },
    ],
  },
  {
    id: 6,
    concept: "List Rendering",
    level: "Core",
    prompt: "配列を `map` で描画するとき `key` を指定する主な理由は何ですか？",
    takeaway: "React が要素の対応関係を見失わないようにするための印です。",
    explanation:
      "`key` は React が再レンダリング時に各要素を識別するために使います。並び替えや追加削除がある UI ほど重要になります。",
    snippet: [
      "{todos.map((todo) => (",
      "  <TodoItem key={todo.id} todo={todo} />",
      "))}",
    ].join("\n"),
    choices: [
      {
        id: "a",
        label: "CSS を適用しやすくするため",
        detail: "スタイル指定のためではありません。",
        isCorrect: false,
      },
      {
        id: "b",
        label: "React が各要素を安定して識別するため",
        detail: "差分更新の精度に関わる本来の目的です。",
        isCorrect: true,
      },
      {
        id: "c",
        label: "子コンポーネントから親へ値を返すため",
        detail: "イベントやコールバックの話で、`key` とは別です。",
        isCorrect: false,
      },
    ],
  },
  {
    id: 7,
    concept: "Lifting State Up",
    level: "Stretch",
    prompt: "2つの兄弟コンポーネントで同じデータを共有したいときの基本方針はどれですか？",
    takeaway: "複数の場所で使う状態は、共通の親に寄せるのがまず基本です。",
    explanation:
      "共有状態は共通の親へ持ち上げて、必要な子へ props として渡すのが基本です。状態の出所を1か所にでき、同期ずれを防げます。",
    choices: [
      {
        id: "a",
        label: "それぞれの子で別々の state を持つ",
        detail: "同期が必要な値を別管理すると不整合が起きやすくなります。",
        isCorrect: false,
      },
      {
        id: "b",
        label: "共通の親コンポーネントに state を置く",
        detail: "React の基本的な状態共有パターンです。",
        isCorrect: true,
      },
      {
        id: "c",
        label: "どちらか一方の子にだけ state を持たせる",
        detail: "もう一方との共有経路が不自然になりやすいです。",
        isCorrect: false,
      },
    ],
  },
  {
    id: 8,
    concept: "Performance",
    level: "Stretch",
    prompt: "入力中の重い一覧フィルタで、入力の体感を保ちながら結果更新を少し遅らせたいときに役立つのはどれですか？",
    takeaway: "すべてを最適化するのではなく、重い更新を後ろへずらす発想があります。",
    explanation:
      "`useDeferredValue` は優先度の低い値更新を遅らせることで、入力そのものの応答性を保ちやすくします。大量一覧の絞り込みなどで有効です。",
    choices: [
      {
        id: "a",
        label: "`useDeferredValue`",
        detail: "入力と重い描画を少し切り離したい場面で有効です。",
        isCorrect: true,
      },
      {
        id: "b",
        label: "`useId`",
        detail: "アクセシビリティ用の安定 ID が主目的です。",
        isCorrect: false,
      },
      {
        id: "c",
        label: "`useRef`",
        detail: "参照保持には使えますが、この用途の直接解ではありません。",
        isCorrect: false,
      },
    ],
  },
];
