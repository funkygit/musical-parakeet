import * as React from "react"
import { useEditor, EditorContent } from '@tiptap/react'
import { BubbleMenu, FloatingMenu } from '@tiptap/react/menus'
import StarterKit from '@tiptap/starter-kit'
import { Button } from './Button'
import { Bold, Italic, List, ListOrdered } from 'lucide-react'
import { cn } from "../../lib/utils"

export function RichTextEditor({ value, onChange, className, id, placeholder }) {
    const editor = useEditor({
        extensions: [
            StarterKit,
        ],
        content: value,
        editorProps: {
            attributes: {
                class: cn(
                    "prose prose-sm w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 min-h-[80px]",
                    className
                ),
                id: id
            },
        },
        onUpdate: ({ editor }) => {
            onChange(editor.getHTML())
        },
    })

    // Sync external value changes
    React.useEffect(() => {
        if (editor && value !== editor.getHTML()) {
            if (editor.getText() === "" && value === "") {
                editor.commands.setContent(value)
            }
        }
    }, [value, editor])

    // Specific fix for form reset
    React.useEffect(() => {
        if (editor && (value === "" || value === "<p></p>") && editor.getText() !== "") {
            editor.commands.setContent("");
        }
    }, [value, editor]);

    if (!editor) {
        return null
    }

    return (
        <div className="rich-text-editor-container relative border rounded-md focus-within:ring-1 focus-within:ring-ring">
            {/* Bubble Menu - appears when text is selected */}
            <BubbleMenu editor={editor} tippyOptions={{ duration: 100 }} className="flex gap-1 p-1 rounded-md border bg-background shadow-lg">
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => editor.chain().focus().toggleBold().run()}
                    disabled={!editor.can().chain().focus().toggleBold().run()}
                    className={cn("h-8 w-8 p-0", { "bg-muted": editor.isActive('bold') })}
                    title="Bold"
                >
                    <Bold className="h-4 w-4" />
                </Button>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => editor.chain().focus().toggleItalic().run()}
                    disabled={!editor.can().chain().focus().toggleItalic().run()}
                    className={cn("h-8 w-8 p-0", { "bg-muted": editor.isActive('italic') })}
                    title="Italic"
                >
                    <Italic className="h-4 w-4" />
                </Button>
            </BubbleMenu>

            {/* Floating Menu - appears on empty lines */}
            <FloatingMenu editor={editor} tippyOptions={{ duration: 100 }} className="flex gap-1 p-1 rounded-md border bg-background shadow-lg">
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => editor.chain().focus().toggleBulletList().run()}
                    className={cn("h-8 w-8 p-0", { "bg-muted": editor.isActive('bulletList') })}
                    title="Bullet List"
                >
                    <List className="h-4 w-4" />
                </Button>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => editor.chain().focus().toggleOrderedList().run()}
                    className={cn("h-8 w-8 p-0", { "bg-muted": editor.isActive('orderedList') })}
                    title="Ordered List"
                >
                    <ListOrdered className="h-4 w-4" />
                </Button>
            </FloatingMenu>

            <EditorContent editor={editor} />
        </div>
    )
}
