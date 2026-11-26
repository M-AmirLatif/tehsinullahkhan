"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import LinkExtension from "@tiptap/extension-link";
import ImageExtension from "@tiptap/extension-image";
import {
  Bold,
  Italic,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Undo,
  Redo,
  Link as LinkIcon,
  Languages,
} from "lucide-react";

interface RtlEditorProps {
  content: string;
  onChange: (html: string) => void;
  placeholder?: string;
}

export default function RtlEditor({ content, onChange, placeholder = "یہاں اردو میں تحریر شروع کریں..." }: RtlEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [2, 3],
        },
      }),
      Placeholder.configure({
        placeholder,
      }),
      LinkExtension.configure({
        openOnClick: false,
      }),
      ImageExtension,
    ],
    content,
    editorProps: {
      attributes: {
        dir: "rtl",
        class: "focus:outline-none min-h-[300px] p-4 text-slate-100 font-nastaliq leading-[2.4] text-lg",
      },
    },
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    immediatelyRender: false,
  });

  if (!editor) return null;

  const insertLatinWrapper = () => {
    const term = window.prompt("انگریزی یا سائنسی اصطلاح درج کریں (e.g. NASA, James Webb):");
    if (term) {
      editor
        .chain()
        .focus()
        .insertContent(`<bdi dir="ltr" class="text-sky-300 px-1 font-sans font-medium">${term}</bdi> `)
        .run();
    }
  };

  const addLink = () => {
    const url = window.prompt("لنک (URL) درج کریں:");
    if (url) {
      editor.chain().focus().setLink({ href: url }).run();
    }
  };

  return (
    <div className="border border-white/15 focus-within:border-gold rounded-2xl overflow-hidden bg-space-navy/90 transition-colors">
      {/* Editor Toolbar */}
      <div className="flex flex-wrap items-center gap-1.5 p-2 bg-midnight/90 border-b border-white/10 ui-font">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`p-2 rounded-lg text-sm transition-colors ${
            editor.isActive("bold") ? "bg-gold text-space-navy font-bold" : "text-slate-300 hover:bg-white/10"
          }`}
          title="جلی (Bold)"
        >
          <Bold className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`p-2 rounded-lg text-sm transition-colors ${
            editor.isActive("italic") ? "bg-gold text-space-navy font-bold" : "text-slate-300 hover:bg-white/10"
          }`}
          title="ترچھا (Italic)"
        >
          <Italic className="w-4 h-4" />
        </button>

        <span className="w-px h-5 bg-white/15 mx-1" />

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className={`p-2 rounded-lg text-sm transition-colors ${
            editor.isActive("heading", { level: 2 }) ? "bg-gold text-space-navy font-bold" : "text-slate-300 hover:bg-white/10"
          }`}
          title="بڑی سرخی (H2)"
        >
          <Heading2 className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          className={`p-2 rounded-lg text-sm transition-colors ${
            editor.isActive("heading", { level: 3 }) ? "bg-gold text-space-navy font-bold" : "text-slate-300 hover:bg-white/10"
          }`}
          title="ذیلی سرخی (H3)"
        >
          <Heading3 className="w-4 h-4" />
        </button>

        <span className="w-px h-5 bg-white/15 mx-1" />

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`p-2 rounded-lg text-sm transition-colors ${
            editor.isActive("bulletList") ? "bg-gold text-space-navy font-bold" : "text-slate-300 hover:bg-white/10"
          }`}
          title="بلٹ لسٹ"
        >
          <List className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`p-2 rounded-lg text-sm transition-colors ${
            editor.isActive("orderedList") ? "bg-gold text-space-navy font-bold" : "text-slate-300 hover:bg-white/10"
          }`}
          title="نمبر شمار لسٹ"
        >
          <ListOrdered className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          className={`p-2 rounded-lg text-sm transition-colors ${
            editor.isActive("blockquote") ? "bg-gold text-space-navy font-bold" : "text-slate-300 hover:bg-white/10"
          }`}
          title="اقتباس (Quote)"
        >
          <Quote className="w-4 h-4" />
        </button>

        <span className="w-px h-5 bg-white/15 mx-1" />

        <button
          type="button"
          onClick={addLink}
          className={`p-2 rounded-lg text-sm transition-colors ${
            editor.isActive("link") ? "bg-gold text-space-navy" : "text-slate-300 hover:bg-white/10"
          }`}
          title="لنک شامل کریں"
        >
          <LinkIcon className="w-4 h-4" />
        </button>

        {/* English / LTR Technical term insertion */}
        <button
          type="button"
          onClick={insertLatinWrapper}
          className="p-2 rounded-lg text-xs bg-sky/20 hover:bg-sky/30 text-sky border border-sky/40 flex items-center gap-1 transition-colors"
          title="انگریزی سائنسی اصطلاح (LTR)"
        >
          <Languages className="w-3.5 h-3.5" />
          <span>انگریزی اصطلاح</span>
        </button>

        <div className="flex-1" />

        <button
          type="button"
          onClick={() => editor.chain().focus().undo().run()}
          className="p-2 text-slate-400 hover:text-white"
          title="واپس (Undo)"
        >
          <Undo className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().redo().run()}
          className="p-2 text-slate-400 hover:text-white"
          title="دوبارہ (Redo)"
        >
          <Redo className="w-4 h-4" />
        </button>
      </div>

      <EditorContent editor={editor} />
    </div>
  );
}
