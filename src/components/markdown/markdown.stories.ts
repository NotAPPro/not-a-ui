import type { Meta, StoryObj } from "@storybook/react-vite";
import Markdown from ".";

const meta: Meta<typeof Markdown> = {
    title: "Display/Markdown",
    component: Markdown,
    tags: ["autodocs"],
    parameters: {
        layout: "centered",
    },
};

export default meta;
type Story = StoryObj<typeof Markdown>;

export const Default: Story = {
    args: {
        content: `# h1
## h2
### h3
#### h4
##### h5
###### h6
text text text text text text text text text text text text
\`code\`text\`code\`text\`code\`text
\`\`\`
(() => {
    console.log()
})()
\`\`\`
> blockquote is blockquote.
[Google](https://google.com)
`,
    },
};

export const Lists: Story = {
    args: {
        content: `## リスト例

### 箇条書き
- 項目1
- 項目2
- 項目3

### 番号付き
1. 最初
2. 次
3. 最後
`,
    },
};

export const CodeExamples: Story = {
    args: {
        content: `## コード例

インライン: \`console.log("hello")\`

\`\`\`javascript
function hello() {
    console.log("Hello, World!");
    return "完了";
}
\`\`\`

\`\`\`css
.example {
    color: red;
}
\`\`\`
`,
    },
};

export const FormattingCombination: Story = {
    args: {
        content: `## 装飾の組み合わせ

**太字の中に\`コード\`を含む**
*斜体と**太字**の組み合わせ*
\`コードの中は**太字にならない**\`

---

> 引用の中で**太字**や*斜体*、\`コード\`も使える
> 複数行の引用文です
`,
    },
};

export const DisabledFeatures: Story = {
    args: {
        content: `[リンク](https://example.com)は無効化されています`,
        enableLinks: true,
    },
};

export const TableExample: Story = {
    args: {
        content: `## テーブル例

| 名前 | 年齢 | 職業 |
|------|------|------|
| 田中 | 25   | エンジニア |
| 佐藤 | 30   | デザイナー |
| 鈴木 | 28   | マネージャー |

### 複雑なテーブル

| 項目 | **太字** | \`コード\` | [リンク](https://example.com) |
|------|----------|------------|-------------------------------|
| A    | **重要** | \`console.log()\` | [Google](https://google.com) |
| B    | *斜体*   | \`Array.map()\` | [GitHub](https://github.com) |
`,
    },
};

export const ImageExample: Story = {
    args: {
        content: `## 画像の例
![NotAPro](/NotAPro.png)
`,
    },
};
