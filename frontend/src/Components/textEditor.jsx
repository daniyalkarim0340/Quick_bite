import { useEffect } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import UnderlineExtension from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";
import { 
  Bold, 
  Italic, 
  Underline, 
  Strikethrough, 
  List, 
  ListOrdered,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Code,
  Undo,
  Redo
} from "lucide-react";

const TextEditor = ({ value, onChange }) => {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        // Heading or code block custom setups can go here if needed
        codeBlock: {
          HTMLAttributes: {
            class: "bg-gray-100 rounded-md p-3 font-mono text-sm text-red-600 my-2",
          },
        },
      }),
      UnderlineExtension,
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
    ],
    content: value || "",
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: "prose max-w-none focus:outline-none min-h-[200px] p-4 bg-white text-gray-800 leading-relaxed",
      },
    },
  });

  // Keep internal editor in sync with outer form/state changes safely
  useEffect(() => {
    if (!editor) return;
    if (value !== editor.getHTML()) {
      editor.commands.setContent(value || "", false);
    }
  }, [value, editor]);

  if (!editor) return null;

  // Action wrapper to prevent form submissions or focus loss
  const handleAction = (e, action) => {
    e.preventDefault();
    action();
  };

  // Helper to determine button styling dynamically
  const getBtnClass = (name, attributes = {}) => {
    const isActive = editor.isActive(name, attributes);
    return `p-2 rounded hover:bg-gray-200 transition-colors ${
      isActive ? "bg-blue-50 text-blue-600 font-bold" : "text-gray-600"
    }`;
  };

  return (
    <div className="w-full border border-gray-200 rounded-xl shadow-sm bg-gray-50 overflow-hidden focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 transition-all">
      
      {/* TOOLBAR */}
      <div className="flex flex-wrap items-center gap-1 bg-gray-50 border-b border-gray-200 p-2 sm:p-3 select-none">
        
        {/* GROUP 1: HISTORY */}
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            disabled={!editor.can().undo()}
            onClick={(e) => handleAction(e, () => editor.chain().focus().undo().run())}
            className="p-2 rounded hover:bg-gray-200 text-gray-600 disabled:opacity-30 disabled:hover:bg-transparent"
            title="Undo"
          >
            <Undo size={17} />
          </button>
          <button
            type="button"
            disabled={!editor.can().redo()}
            onClick={(e) => handleAction(e, () => editor.chain().focus().redo().run())}
            className="p-2 rounded hover:bg-gray-200 text-gray-600 disabled:opacity-30 disabled:hover:bg-transparent"
            title="Redo"
          >
            <Redo size={17} />
          </button>
        </div>

        <div className="w-[1px] h-5 bg-gray-300 mx-1" />

        {/* GROUP 2: INLINE TEXT FORMATTING */}
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={(e) => handleAction(e, () => editor.chain().focus().toggleBold().run())}
            className={getBtnClass("bold")}
            title="Bold"
          >
            <Bold size={17} />
          </button>

          <button
            type="button"
            onClick={(e) => handleAction(e, () => editor.chain().focus().toggleItalic().run())}
            className={getBtnClass("italic")}
            title="Italic"
          >
            <Italic size={17} />
          </button>

          <button
            type="button"
            onClick={(e) => handleAction(e, () => editor.chain().focus().toggleUnderline().run())}
            className={getBtnClass("underline")}
            title="Underline"
          >
            <Underline size={17} />
          </button>

          <button
            type="button"
            onClick={(e) => handleAction(e, () => editor.chain().focus().toggleStrike().run())}
            className={getBtnClass("strike")}
            title="Strikethrough"
          >
            <Strikethrough size={17} />
          </button>
        </div>

        <div className="w-[1px] h-5 bg-gray-300 mx-1" />

        {/* GROUP 3: ALIGNMENT */}
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={(e) => handleAction(e, () => editor.chain().focus().setTextAlign("left").run())}
            className={getBtnClass({ textAlign: "left" })}
            title="Align Left"
          >
            <AlignLeft size={17} />
          </button>
          <button
            type="button"
            onClick={(e) => handleAction(e, () => editor.chain().focus().setTextAlign("center").run())}
            className={getBtnClass({ textAlign: "center" })}
            title="Align Center"
          >
            <AlignCenter size={17} />
          </button>
          <button
            type="button"
            onClick={(e) => handleAction(e, () => editor.chain().focus().setTextAlign("right").run())}
            className={getBtnClass({ textAlign: "right" })}
            title="Align Right"
          >
            <AlignRight size={17} />
          </button>
          <button
            type="button"
            onClick={(e) => handleAction(e, () => editor.chain().focus().setTextAlign("justify").run())}
            className={getBtnClass({ textAlign: "justify" })}
            title="Justify"
          >
            <AlignJustify size={17} />
          </button>
        </div>

        <div className="w-[1px] h-5 bg-gray-300 mx-1" />

        {/* GROUP 4: LISTS & BLOCKS */}
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={(e) => handleAction(e, () => editor.chain().focus().toggleBulletList().run())}
            className={getBtnClass("bulletList")}
            title="Bullet List"
          >
            <List size={17} />
          </button>

          <button
            type="button"
            onClick={(e) => handleAction(e, () => editor.chain().focus().toggleOrderedList().run())}
            className={getBtnClass("orderedList")}
            title="Numbered List"
          >
            <ListOrdered size={17} />
          </button>

          
        </div>

      </div>

      {/* EDITABLE CONTENT AREA */}
      <div className="bg-white">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
};

export default TextEditor;